import Link from "next/link";
import { type CityHub, cityHubHref, getCityHub } from "@/content/city-hubs";
import { founder } from "@/content/home";
import { entitySentence, getLocation, type Location, locationHref, locationProof, locations, type Practice, practiceHubs } from "@/content/locations";
import { getService, serviceHref } from "@/content/services";
import { contact, site } from "@/content/site";
import { getPost, plainText } from "@/lib/blog";
import { ContactForm } from "@/app/contact-us/ContactForm";
import { BlogRich } from "@/components/blog/BlogRich";
import { CtaBand } from "@/components/sections/CtaBand";
import { FaqList } from "@/components/sections/FaqList";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { absoluteUrl, breadcrumbJsonLd, faqJsonLd } from "@/lib/seo";

const PRACTICES: Practice[] = ["immigration", "personal-injury", "bankruptcy"];

/** Services every hub links to, in this order (the /law-firm-seo/ parent first). */
const HUB_SERVICES = [
  "law-firm-seo",
  "local-seo-for-law-firms",
  "ai-search-optimization-for-lawyers",
  "law-firm-ppc-agency",
  "facebook-instagram-ads-for-law-firms",
  "law-firm-lead-generation",
  "website-design",
  "video-marketing-for-law-firms",
];

/** What changes between the SEO hubs (/law-firm-seo/[city]/) and the PPC city pages (/law-firm-ppc-agency/[city]/). */
export type HubVariant = {
  parent: { name: string; path: string };
  serviceName: (place: string) => string;
  serviceType: string;
  services: string[];
  href: (slug: string) => string;
  getRelated: (slug: string) => CityHub | undefined;
  relatedHeading: string;
  relatedLabel: (h: CityHub) => string;
  faqHeading: (name: string) => string;
  /** The SEO hub for the same city, if any, linked from the PPC page. */
  sibling?: (slug: string) => { label: string; href: string } | undefined;
};

export const seoHubVariant: HubVariant = {
  parent: { name: "Law Firm SEO", path: "/law-firm-seo/" },
  serviceName: (place) => `Law firm SEO and marketing in ${place}`,
  serviceType: "Law firm SEO and digital marketing",
  services: HUB_SERVICES,
  href: cityHubHref,
  getRelated: getCityHub,
  relatedHeading: "Law firm SEO nearby",
  relatedLabel: (h) => (h.kind === "state" ? `Law firm marketing in ${h.name}` : `Law firm SEO in ${h.name}, ${h.stateCode}`),
  faqHeading: (name) => `Law firm SEO in ${name}: FAQ`,
};

const formatDate = (d: string) => new Date(d + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

/** Practice-city pages under a hub: the explicit list for city hubs, every page in the state for state hubs. */
export function hubPracticePages(hub: CityHub): { practice: Practice; pages: Location[] }[] {
  return PRACTICES.map((practice) => {
    const pages =
      hub.kind === "state"
        ? locations.filter((l) => l.practice === practice && l.stateCode === hub.stateCode).sort((a, b) => a.city.localeCompare(b.city))
        : (hub.practicePages?.[practice] ?? []).map((slug) => getLocation(practice, slug)).filter((x): x is Location => Boolean(x));
    return { practice, pages };
  }).filter((g) => g.pages.length > 0);
}

/**
 * City / state hub: answer first (speakable), proof and entity sentence, local context, services,
 * every practice-city page in the area, nearby hubs, guides, FAQ, contact form.
 */
export function CityHubPage({ hub, variant = seoHubVariant }: { hub: CityHub; variant?: HubVariant }) {
  const path = variant.href(hub.slug);
  const place = hub.kind === "state" ? hub.state : `${hub.name}, ${hub.stateCode}`;
  const groups = hubPracticePages(hub);
  const related = hub.related.map(variant.getRelated).filter((h): h is CityHub => Boolean(h));
  const guides = hub.guides.map(getPost).filter((p): p is NonNullable<ReturnType<typeof getPost>> => Boolean(p));
  const sibling = variant.sibling?.(hub.slug);
  const services = variant.services.map(getService).filter((s): s is NonNullable<ReturnType<typeof getService>> => Boolean(s));

  const jsonLd: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: variant.serviceName(place),
      serviceType: variant.serviceType,
      description: hub.metaDescription,
      url: absoluteUrl(path),
      provider: { "@id": `${site.url}/#organization` },
      areaServed:
        hub.kind === "state"
          ? { "@type": "State", name: hub.state }
          : { "@type": "City", name: hub.name, containedInPlace: { "@type": "State", name: hub.state } },
      audience: { "@type": "Audience", audienceType: "Law firms and lawyers" },
      offers: { "@type": "Offer", priceCurrency: "USD", price: "1500", description: "Monthly plans from $1,500 plus ad spend", url: absoluteUrl("/pricing/") },
    },
    breadcrumbJsonLd([
      { name: variant.parent.name, path: variant.parent.path },
      { name: place, path },
    ]),
    faqJsonLd(hub.faq),
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${absoluteUrl(path)}#webpage`,
      url: absoluteUrl(path),
      name: hub.metaTitle,
      description: hub.metaDescription,
      inLanguage: "en-US",
      isPartOf: { "@type": "WebSite", url: site.url, name: site.name },
      about: { "@id": `${site.url}/#organization` },
      reviewedBy: { "@id": `${site.url}/#founder` },
      dateModified: hub.updated,
      keywords: [hub.primaryKeyword, ...hub.secondaryKeywords].join(", "),
      speakable: { "@type": "SpeakableSpecification", cssSelector: ["#hub-answer"] },
    },
  ];

  return (
    <>
      <JsonLd data={jsonLd} />

      <PageHero
        eyebrow={hub.eyebrow}
        crumbs={[
          { name: variant.parent.name, path: variant.parent.path },
          { name: place, path },
        ]}
        title={
          <>
            {hub.h1.lead} <em className="text-gold">{hub.h1.emphasis}</em>
          </>
        }
        intro={<span id="hub-answer">{hub.answer}</span>}
        actions={
          <>
            <ButtonLink href="#contact">{site.primaryCta.label}</ButtonLink>
            <ButtonLink href="/case-study/" variant="ghost-dark" arrow={false}>
              See case studies
            </ButtonLink>
          </>
        }
      />

      {/* Proof strip + entity sentence + reviewer */}
      <section aria-label="Results" className="border-b border-line bg-paper">
        <div className="container-x py-12">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {locationProof.map((p) => (
              <li key={p.label}>
                <Link href={p.href} className="group block h-full rounded-card bg-surface p-6 ring-1 ring-line transition-colors hover:ring-navy">
                  <span className="figure block font-display text-3xl font-bold tabular-nums text-navy">{p.value}</span>
                  <span className="mt-2 block leading-snug text-muted group-hover:text-ink">{p.label}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-3xl text-lg leading-relaxed text-ink/80">{entitySentence}</p>
          <p className="mt-3 text-sm text-muted">
            Reviewed by{" "}
            <Link href="/about-us/" className="font-semibold text-navy underline decoration-gold underline-offset-4">
              {founder.name}
            </Link>
            , {founder.role} · Updated <time dateTime={hub.updated}>{formatDate(hub.updated)}</time>
          </p>
        </div>
      </section>

      {/* Local context */}
      {hub.sections.map((s, i) => (
        <section key={s.heading} aria-labelledby={`hub-section-${i}`} className={i % 2 === 0 ? "bg-wash" : "bg-paper"}>
          <div className="container-x section-y">
            <SectionHeading eyebrow={i === 0 ? `The ${hub.name} market` : "What we see"} title={<span id={`hub-section-${i}`}>{s.heading}</span>} intro={s.kind === "points" ? s.intro : undefined} />
            {s.kind === "prose" ? (
              <div className="mt-8 grid max-w-3xl gap-5">
                {s.paragraphs.map((p) => (
                  <p key={p} className="text-lg leading-relaxed text-ink/80">
                    <BlogRich text={p} />
                  </p>
                ))}
              </div>
            ) : (
              <ol className="mt-12 grid gap-6 lg:grid-cols-3">
                {s.items.map((item, k) => (
                  <li key={item.title} className="rounded-card bg-surface p-7 ring-1 ring-line">
                    <span className="figure text-sm tabular-nums text-brass">{String(k + 1).padStart(2, "0")}</span>
                    <h3 className="mt-3 font-display text-xl font-bold leading-snug">{item.title}</h3>
                    <p className="mt-3 leading-relaxed text-muted">{item.text}</p>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </section>
      ))}

      {/* Services */}
      <section aria-labelledby="hub-services-heading" className="bg-paper">
        <div className="container-x section-y">
          <SectionHeading align="split" eyebrow="Services" title={<span id="hub-services-heading">{`What we do for law firms in ${place}`}</span>} intro="Every service is measured to signed cases, in one monthly scorecard." />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={serviceHref(s.slug)} className="group flex h-full flex-col rounded-card bg-surface p-6 ring-1 ring-line transition-colors hover:ring-navy">
                  <span className="font-display text-lg font-bold leading-snug group-hover:text-brass">{s.navLabel}</span>
                  <span className="mt-2 leading-relaxed text-muted">{s.summary}</span>
                </Link>
              </li>
            ))}
            <li>
              <Link href="/ai-solutions/" className="group flex h-full flex-col rounded-card bg-surface p-6 ring-1 ring-line transition-colors hover:ring-navy">
                <span className="font-display text-lg font-bold leading-snug group-hover:text-brass">AI client intake</span>
                <span className="mt-2 leading-relaxed text-muted">Every inquiry gets a reply in seconds, day or night.</span>
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* Practice-city pages */}
      {groups.length > 0 && (
        <section aria-labelledby="hub-practice-heading" className="bg-wash">
          <div className="container-x section-y">
            <SectionHeading eyebrow="By practice area" title={<span id="hub-practice-heading">{`Law firm marketing in ${place} by practice area`}</span>} />
            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {groups.map((g) => (
                <section key={g.practice} aria-labelledby={`hub-group-${g.practice}`} className="rounded-card bg-surface p-7 ring-1 ring-line">
                  <h3 id={`hub-group-${g.practice}`} className="font-display text-xl font-bold">
                    <Link href={`/${practiceHubs[g.practice].slug}/`} className="hover:text-brass">
                      {practiceHubs[g.practice].label}
                    </Link>
                  </h3>
                  <ul className="mt-4 grid gap-2">
                    {g.pages.map((l) => (
                      <li key={`${l.practice}-${l.slug}`}>
                        <Link href={locationHref(l)} className="font-semibold text-navy underline decoration-gold underline-offset-4 hover:text-brass">
                          {`${practiceHubs[l.practice].short} law firm marketing in ${l.city}, ${l.stateCode}`}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Nearby hubs + guides */}
      <section aria-labelledby="hub-more-heading" className="bg-paper">
        <div className="container-x section-y grid gap-12 lg:grid-cols-2">
          {(related.length > 0 || sibling) && (
            <div>
              <h2 id="hub-more-heading" className="font-display text-2xl font-bold">
                {variant.relatedHeading}
              </h2>
              <ul className="mt-6 flex flex-wrap gap-3">
                {sibling && (
                  <li>
                    <Link href={sibling.href} className="inline-flex min-h-11 items-center rounded-tag bg-surface px-4 font-medium ring-1 ring-line hover:ring-gold">
                      {sibling.label}
                    </Link>
                  </li>
                )}
                {related.map((h) => (
                  <li key={h.slug}>
                    <Link href={variant.href(h.slug)} className="inline-flex min-h-11 items-center rounded-tag bg-surface px-4 font-medium ring-1 ring-line hover:ring-gold">
                      {variant.relatedLabel(h)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {guides.length > 0 && (
            <div>
              <h2 className="font-display text-2xl font-bold">Guides for {hub.name} firm owners</h2>
              <ul className="mt-6 grid gap-3">
                {guides.map((p) => (
                  <li key={p.slug}>
                    <Link href={p.href} className="font-semibold text-navy underline decoration-gold underline-offset-4 hover:text-brass">
                      {plainText(p.h1)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <FaqList items={hub.faq} heading={variant.faqHeading(hub.name)} id="hub-faq-heading" />

      <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-24 bg-wash">
        <div className="container-x section-y grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Free strategy call" title={<span id="contact-heading">{hub.closing.heading}</span>} intro={hub.closing.text} />
            {contact.email && (
              <p className="mt-8 text-lg">
                Email:{" "}
                <a href={`mailto:${contact.email}`} className="font-semibold text-navy underline decoration-gold underline-offset-4">
                  {contact.email}
                </a>
              </p>
            )}
          </div>
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>

      <CtaBand heading={hub.closing.heading} text={hub.closing.text} />
    </>
  );
}
