import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import { getPosts, plainText } from "@/lib/blog";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink } from "@/components/ui/Button";
import { absoluteUrl, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Law Firm Marketing Blog: Guides for Firm Owners",
  description: "Plain-English guides for law firm owners: getting clients, Google Maps, Local Services Ads, AI search, intake, budgets, advertising rules and more.",
  path: "/blog/",
});

export default function BlogIndexPage() {
  const posts = getPosts();
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([{ name: "Blog", path: "/blog/" }]),
          {
            "@context": "https://schema.org",
            "@type": "Blog",
            name: `${site.name} blog`,
            url: absoluteUrl("/blog/"),
            publisher: { "@id": `${site.url}/#organization` },
            blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: plainText(p.h1), url: absoluteUrl(p.href), datePublished: p.published, dateModified: p.updated })),
          },
        ]}
      />
      <PageHero
        eyebrow="Blog"
        crumbs={[{ name: "Blog", path: "/blog/" }]}
        title={
          <>
            Guides for <em className="text-gold">law firm owners</em>
          </>
        }
        intro="How law firms get clients from Google, Google Maps, AI search, ads and fast intake. Every number links to a real case study."
        actions={<ButtonLink href={site.primaryCta.href}>{site.primaryCta.label}</ButtonLink>}
      />
      <section aria-labelledby="posts-heading" className="bg-paper">
        <div className="container-x section-y">
          <h2 id="posts-heading" className="sr-only">
            All guides
          </h2>
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <li key={p.slug}>
                <Link href={p.href} className="group flex h-full flex-col rounded-card bg-surface p-7 ring-1 ring-line transition-colors hover:ring-navy">
                  <span className="font-display text-xl font-bold leading-snug group-hover:text-brass">{plainText(p.h1)}</span>
                  <span className="mt-3 leading-relaxed text-muted">{p.description}</span>
                  <span className="mt-auto pt-5 text-sm text-muted">{p.readingMinutes} min read</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
