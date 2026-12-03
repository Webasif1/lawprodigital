import Link from "next/link";
import { Fragment, type ReactNode } from "react";

/**
 * Inline markup used in blog posts and city hubs: `**bold**`, `*italic*` and `[text](href)` links.
 * Internal links (starting with "/") use next/link; anything else opens normally with rel="noopener".
 */
export function BlogRich({ text }: { text: string }) {
  return <>{renderInline(text)}</>;
}

const linkClass = "font-medium text-navy-2 underline decoration-gold decoration-2 underline-offset-4 hover:text-brass";

function renderInline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*(.+?)\*\*|\*(.+?)\*/g;
  let last = 0;
  let k = 0;
  for (const m of text.matchAll(re)) {
    if (m.index > last) out.push(<Fragment key={k++}>{text.slice(last, m.index)}</Fragment>);
    if (m[1] !== undefined) {
      const href = m[2];
      out.push(
        href.startsWith("/") ? (
          <Link key={k++} href={href} className={linkClass}>
            {renderInline(m[1])}
          </Link>
        ) : (
          <a key={k++} href={href} rel="noopener" target="_blank" className={linkClass}>
            {renderInline(m[1])}
          </a>
        ),
      );
    } else if (m[3] !== undefined) {
      out.push(
        <strong key={k++} className="font-semibold text-ink">
          {renderInline(m[3])}
        </strong>,
      );
    } else {
      out.push(<em key={k++}>{renderInline(m[4])}</em>);
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(<Fragment key={k++}>{text.slice(last)}</Fragment>);
  return out;
}
