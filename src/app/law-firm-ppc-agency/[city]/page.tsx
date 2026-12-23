import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CityHubPage, type HubVariant } from "@/components/city-hub/CityHubPage";
import { cityHubHref, getCityHub } from "@/content/city-hubs";
import { getPpcCity, ppcCities, ppcCityHref } from "@/content/ppc-cities";
import { pageMetadata } from "@/lib/seo";

/** PPC city pages, e.g. /law-firm-ppc-agency/tampa-fl/. The parent is the /law-firm-ppc-agency/ service page. Unknown slugs are a 404. */
export const dynamicParams = false;

const ppcVariant: HubVariant = {
  parent: { name: "Law Firm PPC", path: "/law-firm-ppc-agency/" },
  serviceName: (place) => `Law firm PPC and Google Ads in ${place}`,
  serviceType: "Law firm PPC and paid advertising",
  services: [
    "law-firm-ppc-agency",
    "local-services-ads-management",
    "facebook-instagram-ads-for-law-firms",
    "law-firm-advertising-agency",
    "google-ads-for-immigration-lawyers",
    "ppc-for-personal-injury-lawyers",
    "law-firm-lead-generation",
    "law-firm-seo",
  ],
  href: ppcCityHref,
  getRelated: getPpcCity,
  relatedHeading: "Law firm PPC in other cities",
  relatedLabel: (h) => `PPC for lawyers in ${h.name}, ${h.stateCode}`,
  faqHeading: (name) => `Law firm PPC in ${name}: FAQ`,
  sibling: (slug) => {
    const hub = getCityHub(slug);
    return hub ? { label: `Law firm SEO in ${hub.name}, ${hub.stateCode}`, href: cityHubHref(hub.slug) } : undefined;
  },
};

export function generateStaticParams() {
  return ppcCities.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
  const { city } = await params;
  const page = getPpcCity(city);
  if (!page) return {};
  return pageMetadata({ title: page.metaTitle, description: page.metaDescription, path: ppcCityHref(page.slug) });
}

export default async function PpcCityRoute({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params;
  const page = getPpcCity(city);
  if (!page) notFound();
  return <CityHubPage hub={page} variant={ppcVariant} />;
}
