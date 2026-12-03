import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CityHubPage } from "@/components/city-hub/CityHubPage";
import { cityHubHref, cityHubs, getCityHub } from "@/content/city-hubs";
import { pageMetadata } from "@/lib/seo";

/** City and state hubs, e.g. /law-firm-seo/houston-tx/ and /law-firm-seo/texas/. The parent is the /law-firm-seo/ service page. Unknown slugs are a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return cityHubs.map((h) => ({ city: h.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
  const { city } = await params;
  const hub = getCityHub(city);
  if (!hub) return {};
  return pageMetadata({ title: hub.metaTitle, description: hub.metaDescription, path: cityHubHref(hub.slug) });
}

export default async function CityHubRoute({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params;
  const hub = getCityHub(city);
  if (!hub) notFound();
  return <CityHubPage hub={hub} />;
}
