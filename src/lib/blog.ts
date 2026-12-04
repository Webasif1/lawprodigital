import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

/**
 * Blog posts live as Markdown in `src/content/blog/{slug}.md` and are parsed at build time.
 *
 *   ---
 *   title: …            (SEO title, 49–60 characters)
 *   description: …      (meta description)
 *   primary_keyword: …  secondary_keywords: a; b; c
 *   published: YYYY-MM-DD   updated: YYYY-MM-DD
 *   ---
 *   # H1
 *   **Short answer:** 40–60 words (shown in the answer box, marked as speakable)
 *   ## Question-style H2s, paragraphs, lists, tables, > quotes
 *   ## FAQ   **Question?** followed by an answer paragraph (FAQPage schema)
 *
 * Inline markup: **bold**, *italic*, [text](/path/) links. Rendered by <BlogRich>.
 */

export type BlogBlock =
  | { type: "h2"; id: string; text: string }
  | { type: "h3"; id: string; text: string }
  | { type: "p"; text: string }
  | { type: "list"; ordered: boolean; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "quote"; text: string };

export type BlogPost = {
  slug: string;
  href: string;
  title: string;
  description: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  published: string;
  updated: string;
  h1: string;
  shortAnswer: string;
  blocks: BlogBlock[];
  faqs: { q: string; a: string }[];
  /** Internal paths the post links to (used for "related guides" on other pages). */
  links: string[];
  readingMinutes: number;
};

const DIR = path.join(process.cwd(), "src", "content", "blog");

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[*[\]()]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Removes inline markers: for meta, schema and headings. */
export const plainText = (s: string) =>
  s
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1")
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/\*(.+?)\*/g, "$1");

const cells = (line: string) =>
  line
    .trim()
    .replace(/^\||\|$/g, "")
    .split("|")
    .map((c) => c.trim());

function parseFrontMatter(raw: string) {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error("Blog post is missing front matter");
  const fm: Record<string, string> = {};
  for (const line of m[1].split("\n")) {
    const i = line.indexOf(":");
    if (i > 0) fm[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  return { fm, body: m[2] };
}

function parseBody(body: string) {
  const lines = body.split("\n");
  const blocks: BlogBlock[] = [];
  let h1 = "";
  let i = 0;
  const isBreak = (l: string) => l.trim() === "" || /^(#{1,3} |\s*[-*] |\s*\d+\. |\||> )/.test(l);

  while (i < lines.length) {
    const line = lines[i];
    if (line.trim() === "") {
      i++;
      continue;
    }
    if (line.startsWith("# ")) {
      h1 = line.slice(2).trim();
      i++;
    } else if (line.startsWith("## ")) {
      const text = line.slice(3).trim();
      blocks.push({ type: "h2", id: slugify(plainText(text)), text });
      i++;
    } else if (line.startsWith("### ")) {
      const text = line.slice(4).trim();
      blocks.push({ type: "h3", id: slugify(plainText(text)), text });
      i++;
    } else if (/^\s*[-*] /.test(line) || /^\s*\d+\. /.test(line)) {
      const ordered = /^\s*\d+\. /.test(line);
      const items: string[] = [];
      while (i < lines.length && (ordered ? /^\s*\d+\. /.test(lines[i]) : /^\s*[-*] /.test(lines[i]))) {
        items.push(lines[i].replace(/^\s*([-*]|\d+\.)\s+/, "").trim());
        i++;
      }
      blocks.push({ type: "list", ordered, items });
    } else if (line.startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].startsWith("|")) {
        if (!/^\|\s*-{3}/.test(lines[i])) rows.push(cells(lines[i]));
        i++;
      }
      blocks.push({ type: "table", head: rows[0] ?? [], rows: rows.slice(1) });
    } else if (line.startsWith("> ")) {
      const parts: string[] = [];
      while (i < lines.length && lines[i].startsWith(">")) {
        parts.push(lines[i].replace(/^>\s?/, ""));
        i++;
      }
      blocks.push({ type: "quote", text: parts.join(" ").trim() });
    } else {
      // A line that is only a bold question ("**How …?**"), or that opens with a bold label
      // ("**Result:** …"), stands as its own paragraph even without a blank line before it.
      const ownLine = (l: string) => /^\*\*[^*]+\?\*\*$/.test(l.trim()) || /^\*\*[^*]+:\*\*/.test(l.trim());
      const parts: string[] = [lines[i].trim()];
      i++;
      if (!/^\*\*[^*]+\?\*\*$/.test(parts[0])) {
        while (i < lines.length && !isBreak(lines[i]) && !ownLine(lines[i])) {
          parts.push(lines[i].trim());
          i++;
        }
      }
      blocks.push({ type: "p", text: parts.join(" ") });
    }
  }
  return { h1, blocks };
}

/** Pulls the "**Short answer:** …" paragraph out of the body and the Q&A pairs out of the FAQ section. */
function extract(blocks: BlogBlock[]) {
  let shortAnswer = "";
  const rest: BlogBlock[] = [];
  for (const b of blocks) {
    if (!shortAnswer && b.type === "p" && /^\*\*Short answer:\*\*/.test(b.text)) {
      shortAnswer = b.text.replace(/^\*\*Short answer:\*\*\s*/, "");
      continue;
    }
    rest.push(b);
  }

  const faqs: { q: string; a: string }[] = [];
  const faqStart = rest.findIndex((b) => b.type === "h2" && /^faq$/i.test(plainText(b.text)));
  if (faqStart >= 0) {
    for (let j = faqStart + 1; j < rest.length - 1; j++) {
      const q = rest[j];
      const a = rest[j + 1];
      if (q.type === "h2") break;
      if (q.type === "p" && /^\*\*[^*]+\?\*\*$/.test(q.text) && a.type === "p") {
        faqs.push({ q: plainText(q.text), a: plainText(a.text) });
      }
    }
  }
  return { shortAnswer, blocks: rest, faqs };
}

let cache: BlogPost[] | null = null;

export function getPosts(): BlogPost[] {
  if (cache) return cache;
  const files = readdirSync(DIR).filter((f) => f.endsWith(".md"));
  const posts = files.map((file): BlogPost => {
    const slug = file.replace(/\.md$/, "");
    const { fm, body } = parseFrontMatter(readFileSync(path.join(DIR, file), "utf8"));
    const parsed = parseBody(body);
    const { shortAnswer, blocks, faqs } = extract(parsed.blocks);
    const links = [...new Set([...body.matchAll(/\]\((\/[^)\s#]*)\)/g)].map((m) => m[1]))];
    const words = body.split(/\s+/).length;
    return {
      slug,
      href: `/blog/${slug}/`,
      title: fm.title,
      description: fm.description,
      primaryKeyword: fm.primary_keyword ?? "",
      secondaryKeywords: (fm.secondary_keywords ?? "")
        .split(";")
        .map((s) => s.trim())
        .filter(Boolean),
      published: fm.published,
      updated: fm.updated ?? fm.published,
      h1: parsed.h1 || fm.title,
      shortAnswer,
      blocks,
      faqs,
      links,
      readingMinutes: Math.max(1, Math.round(words / 220)),
    };
  });
  cache = posts.sort((a, b) => b.published.localeCompare(a.published) || a.title.localeCompare(b.title));
  return cache;
}

export const getPost = (slug: string) => getPosts().find((p) => p.slug === slug);

/** Posts that link to a page: shown as "Guides" on service, city and hub pages. */
export const postsLinkingTo = (path: string, limit = 3) => getPosts().filter((p) => p.links.includes(path)).slice(0, limit);

/** Most recent date any post changed, for the sitemap. */
export const blogUpdated = () => getPosts().reduce((d, p) => (p.updated > d ? p.updated : d), "2026-12-04");
