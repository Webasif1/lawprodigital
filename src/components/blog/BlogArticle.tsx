import Link from "next/link";
import { founder } from "@/content/home";
import { site } from "@/content/site";
import { type BlogPost, getPosts, plainText } from "@/lib/blog";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink } from "@/components/ui/Button";
import { absoluteUrl, breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";
import { BlogBlocks } from "./BlogBlocks";
import { BlogRich } from "./BlogRich";

const formatDate = (d: string) => new Date(d + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

/**
 * Blog article: H1 + short answer (AEO box, speakable) → author and dates → table of contents →
 * body → related guides → CTA. Article, FAQPage and BreadcrumbList schema.
 */
export function BlogArticle({ post }: { post: BlogPost }) {
  const toc = post.blocks.filter((b) => b.type === "h2" && !/^faq$/i.test(plainText(b.text)));
  const others = getPosts().filter((p) => p.slug !== post.slug);
  // Related: posts sharing the most internal links with this one, then the newest.
  const related = others
    .map((p) => ({ p, score: p.links.filter((l) => post.links.includes(l)).length }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((x) => x.p);

  return (
    <article>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            "@id": `${absoluteUrl(post.href)}#article`,
            headline: plainText(post.h1),
            description: post.description,
            datePublished: post.published,
            dateModified: post.updated,
            mainEntityOfPage: absoluteUrl(post.href),
            author: { "@id": `${site.url}/#founder` },
            publisher: { "@id": `${site.url}/#organization` },
            about: post.primaryKeyword,
            keywords: [post.primaryKeyword, ...post.secondaryKeywords].join(", "),
            inLanguage: "en-US",
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["#short-answer"] },
          },
          breadcrumbJsonLd([
            { name: "Blog", path: "/blog/" },
            { name: plainText(post.h1), path: post.href },
          ]),
          ...(post.faqs.length ? [faqJsonLd(post.faqs)] : []),
        ]}
      />

      <PageHero
        eyebrow="Law firm marketing guide"
        crumbs={[
          { name: "Blog", path: "/blog/" },
          { name: plainText(post.h1), path: post.href },
        ]}
        title={plainText(post.h1)}
        intro={post.description}
      />

      <div className="bg-paper">
        <div className="container-x section-y grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="text-sm text-muted">
                By{" "}
                <Link href="/about-us/" className="font-semibold text-navy underline decoration-gold underline-offset-4">
                  {founder.name}
                </Link>
                , {founder.role}
              </p>
              <p className="mt-1 text-sm text-muted">
                Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time> · {post.readingMinutes} min read
              </p>
              {toc.length > 2 && (
                <nav aria-labelledby="toc-heading" className="mt-8 rounded-card bg-surface p-6 ring-1 ring-line">
                  <h2 id="toc-heading" className="eyebrow text-brass">
                    In this guide
                  </h2>
                  <ol className="mt-4 grid gap-2 text-sm">
                    {toc.map((h) =>
                      h.type === "h2" ? (
                        <li key={h.id}>
                          <a href={`#${h.id}`} className="leading-snug text-ink/80 hover:text-brass">
                            {plainText(h.text)}
                          </a>
                        </li>
                      ) : null,
                    )}
                  </ol>
                </nav>
              )}
            </div>
          </aside>

          <div className="min-w-0 lg:col-span-8">
            {post.shortAnswer && (
              <div className="mb-10 rounded-card bg-navy p-6 text-white sm:p-8">
                <p className="eyebrow text-gold">Short answer</p>
                <p id="short-answer" className="mt-3 text-lg leading-relaxed text-white/90 [&_a]:text-gold [&_strong]:text-white">
                  <BlogRich text={post.shortAnswer} />
                </p>
              </div>
            )}
            <BlogBlocks blocks={post.blocks} />
            <div className="mt-12 rounded-card bg-surface p-6 ring-1 ring-line sm:p-8">
              <p className="font-display text-xl font-bold">Want this done for your firm?</p>
              <p className="mt-2 leading-relaxed text-muted">Get a free AI lead audit: a short video of how your firm shows up on Google, Maps and ChatGPT, and the first fixes we&apos;d make.</p>
              <div className="mt-5">
                <ButtonLink href={site.primaryCta.href}>{site.primaryCta.label}</ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <nav aria-labelledby="related-guides" className="border-t border-line bg-wash">
          <div className="container-x section-y">
            <h2 id="related-guides" className="font-display text-2xl font-bold">
              Related guides
            </h2>
            <ul className="mt-8 grid gap-4 md:grid-cols-3">
              {related.map((p) => (
                <li key={p.slug}>
                  <Link href={p.href} className="group block h-full rounded-card bg-surface p-6 ring-1 ring-line transition-colors hover:ring-navy">
                    <span className="font-display text-lg font-bold leading-snug group-hover:text-brass">{plainText(p.h1)}</span>
                    <span className="mt-2 block text-sm leading-relaxed text-muted">{p.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      )}

      <CtaBand />
    </article>
  );
}
