import type { BlogBlock } from "@/lib/blog";
import { BlogRich } from "./BlogRich";

/** Article body: question-style H2s, readable paragraphs, lists, real HTML tables (so AI tools can read the numbers) and quotes. */
export function BlogBlocks({ blocks }: { blocks: BlogBlock[] }) {
  return (
    <div className="grid grid-cols-1 gap-6">
      {blocks.map((block, i) => (
        <Block key={i} block={block} />
      ))}
    </div>
  );
}

function Block({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case "h2":
      return (
        <h2 id={block.id} className="mt-8 scroll-mt-28 font-display text-2xl font-bold leading-tight tracking-tight text-ink text-balance sm:text-[1.75rem]">
          <BlogRich text={block.text} />
        </h2>
      );
    case "h3":
      return (
        <h3 id={block.id} className="mt-4 scroll-mt-28 font-display text-xl font-bold leading-snug text-ink">
          <BlogRich text={block.text} />
        </h3>
      );
    case "p":
      return (
        <p className="text-[1.0625rem] leading-[1.8] text-ink/80 sm:text-lg sm:leading-[1.8]">
          <BlogRich text={block.text} />
        </p>
      );
    case "quote":
      return (
        <blockquote className="border-l-2 border-gold bg-surface py-4 pr-4 pl-6 text-lg leading-relaxed text-ink/80 ring-1 ring-line">
          <BlogRich text={block.text} />
        </blockquote>
      );
    case "list":
      return block.ordered ? (
        <ol className="grid gap-3">
          {block.items.map((item, k) => (
            <li key={k} className="flex gap-4 rounded-field border border-line bg-surface p-5">
              <span className="figure grid size-9 shrink-0 place-items-center rounded-tag bg-paper text-sm text-brass">{String(k + 1).padStart(2, "0")}</span>
              <span className="pt-1.5 leading-relaxed text-ink/80">
                <BlogRich text={item} />
              </span>
            </li>
          ))}
        </ol>
      ) : (
        <ul className="grid gap-3">
          {block.items.map((item, k) => (
            <li key={k} className="relative pl-7 text-[1.0625rem] leading-[1.75] text-ink/80">
              <span aria-hidden className="absolute left-0 top-[0.7em] h-0.5 w-3.5 rounded bg-gold" />
              <BlogRich text={item} />
            </li>
          ))}
        </ul>
      );
    case "table":
      return (
        <div tabIndex={0} role="region" aria-label={`Table: ${block.head.join(", ")}`} className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          <table className="w-full min-w-[34rem] border-collapse overflow-hidden rounded-card bg-surface text-left text-sm ring-1 ring-line sm:min-w-0">
            <thead>
              <tr className="bg-navy text-white">
                {block.head.map((h, k) => (
                  <th key={k} scope="col" className="px-4 py-3.5 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} className="border-t border-line even:bg-paper/60">
                  {row.map((cell, k) => (
                    <td key={k} className={`px-4 py-3 align-top ${k === 0 ? "font-medium text-ink" : "text-ink/80"}`}>
                      <BlogRich text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}
