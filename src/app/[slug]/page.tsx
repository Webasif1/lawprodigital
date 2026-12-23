import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { type PlaceLink, ServicePage } from "@/components/service/ServicePage";
import { cityHubHref, cityHubs } from "@/content/city-hubs";
import { locationHref, locations } from "@/content/locations";
import { ppcCities, ppcCityHref } from "@/content/ppc-cities";
import { plainText, postsLinkingTo } from "@/lib/blog";
import { getService, services } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

/**
 * Service pages live at the root, as on the original site (e.g. /website-design/).
 * Case studies moved to /case-study/[slug]/; their old root URLs are 301s in next.config.ts.
 * Only known slugs are generated; anything else is a 404.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({ title: service.metaTitle, description: service.metaDescription, path: `/${slug}/` });
}

export default async function SlugPage({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const guides: PlaceLink[] = postsLinkingTo(`/${slug}/`).map((p) => ({ label: plainText(p.h1), href: p.href }));
  return <ServicePage service={service} places={placesFor(slug)} guides={guides} />;
}

/** The paid media pages, linked to each other so each one is a click away from the rest. */
const PAID_PAGES = [
  { label: "Law firm advertising agency", href: "/law-firm-advertising-agency/" },
  { label: "Law firm PPC agency", href: "/law-firm-ppc-agency/" },
  { label: "Facebook and Instagram ads for law firms", href: "/facebook-instagram-ads-for-law-firms/" },
  { label: "Local Services Ads management", href: "/local-services-ads-management/" },
  { label: "Google Ads for immigration lawyers", href: "/google-ads-for-immigration-lawyers/" },
  { label: "PPC for personal injury lawyers", href: "/ppc-for-personal-injury-lawyers/" },
];

/** City pages that hang off a service page, so each one is a click away from its parent. */
function placesFor(slug: string) {
  if (slug === "law-firm-seo")
    return {
      heading: "Law firm SEO by city and state",
      intro: "Local pages for the markets we serve, each linking to its immigration, injury and bankruptcy pages.",
      links: cityHubs.map((h) => ({ label: h.kind === "state" ? `Law firm marketing in ${h.name}` : `Law firm SEO in ${h.name}, ${h.stateCode}`, href: cityHubHref(h.slug) })),
    };
  if (slug === "law-firm-ppc-agency")
    return {
      heading: "Law firm PPC by city and practice area",
      links: [
        ...ppcCities.map((c) => ({ label: `PPC for lawyers in ${c.name}, ${c.stateCode}`, href: ppcCityHref(c.slug) })),
        ...PAID_PAGES.filter((p) => p.href !== "/law-firm-ppc-agency/"),
      ],
    };
  if (PAID_PAGES.some((p) => p.href === `/${slug}/`))
    return {
      eyebrow: "Paid media",
      heading: "More paid media for law firms",
      links: PAID_PAGES.filter((p) => p.href !== `/${slug}/`),
    };
  if (slug === "bankruptcy-law-firm-marketing")
    return {
      heading: "Bankruptcy law firm marketing by city",
      links: locations.filter((l) => l.practice === "bankruptcy").map((l) => ({ label: `Bankruptcy law firm marketing in ${l.city}, ${l.stateCode}`, href: locationHref(l) })),
    };
  return undefined;
}
