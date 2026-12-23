import { describe, expect, it } from "vitest";
import { cityHubHref, cityHubs, hubForLocation } from "@/content/city-hubs";
import { getLocation, locationHref, locations, practiceHubs } from "@/content/locations";
import { ppcCities, ppcCityHref } from "@/content/ppc-cities";
import { services } from "@/content/services";
import { getPosts } from "@/lib/blog";
import { getStories } from "@/lib/stories";

/** Every page path the site serves, for checking internal links in content. */
function knownPaths() {
  return new Set<string>([
    "/",
    "/ai-solutions/",
    "/case-study/",
    "/pricing/",
    "/about-us/",
    "/contact-us/",
    "/book-a-call/",
    "/privacy-policy/",
    "/terms/",
    "/blog/",
    ...services.map((s) => `/${s.slug}/`),
    ...Object.values(practiceHubs).map((h) => `/${h.slug}/`),
    ...locations.map(locationHref),
    ...cityHubs.map((h) => cityHubHref(h.slug)),
    ...ppcCities.map((c) => ppcCityHref(c.slug)),
    ...getPosts().map((p) => p.href),
    ...getStories().map((s) => s.href),
  ]);
}

describe("city hubs", () => {
  it("have unique slugs and primary keywords", () => {
    expect(new Set(cityHubs.map((h) => h.slug)).size).toBe(cityHubs.length);
    expect(new Set(cityHubs.map((h) => h.primaryKeyword)).size).toBe(cityHubs.length);
  });

  it("don't share a primary keyword with any practice-city page", () => {
    const cityKeywords = new Set(locations.map((l) => l.primaryKeyword));
    for (const h of cityHubs) expect(cityKeywords.has(h.primaryKeyword), h.slug).toBe(false);
  });

  it("have search-sized titles and descriptions, an answer and an FAQ", () => {
    for (const h of cityHubs) {
      expect(h.metaTitle.length, h.slug).toBeLessThanOrEqual(60);
      expect(h.metaDescription.length, h.slug).toBeGreaterThanOrEqual(120);
      expect(h.metaDescription.length, h.slug).toBeLessThanOrEqual(170);
      expect(h.answer.split(/\s+/).length, h.slug).toBeGreaterThanOrEqual(30);
      expect(h.faq.length, h.slug).toBeGreaterThanOrEqual(3);
    }
  });

  it("link only to practice pages, hubs and guides that exist", () => {
    const posts = new Set(getPosts().map((p) => p.slug));
    for (const h of cityHubs) {
      for (const [practice, slugs] of Object.entries(h.practicePages ?? {})) {
        for (const slug of slugs) expect(getLocation(practice as keyof typeof practiceHubs, slug), `${h.slug} → ${practice}/${slug}`).toBeDefined();
      }
      for (const r of h.related) expect(cityHubs.some((x) => x.slug === r), `${h.slug} → hub ${r}`).toBe(true);
      for (const g of h.guides) expect(posts.has(g), `${h.slug} → guide ${g}`).toBe(true);
    }
  });

  it("give every Houston practice page a way back up to the Houston hub", () => {
    expect(hubForLocation("immigration", "sugar-land-tx")?.slug).toBe("houston-tx");
    expect(hubForLocation("bankruptcy", "houston-tx")?.slug).toBe("houston-tx");
  });
});

describe("PPC city pages", () => {
  it("have unique slugs and primary keywords that no hub or practice-city page uses", () => {
    expect(new Set(ppcCities.map((c) => c.slug)).size).toBe(ppcCities.length);
    const others = new Set([...cityHubs.map((h) => h.primaryKeyword), ...locations.map((l) => l.primaryKeyword)]);
    for (const c of ppcCities) expect(others.has(c.primaryKeyword), c.slug).toBe(false);
    expect(new Set(ppcCities.map((c) => c.primaryKeyword)).size).toBe(ppcCities.length);
  });

  it("have search-sized titles and descriptions, an answer and an FAQ", () => {
    for (const c of ppcCities) {
      expect(c.metaTitle.length, c.slug).toBeLessThanOrEqual(60);
      expect(c.metaDescription.length, c.slug).toBeGreaterThanOrEqual(120);
      expect(c.metaDescription.length, c.slug).toBeLessThanOrEqual(170);
      expect(c.answer.split(/\s+/).length, c.slug).toBeGreaterThanOrEqual(30);
      expect(c.faq.length, c.slug).toBeGreaterThanOrEqual(3);
    }
  });

  it("link only to practice pages, PPC pages and guides that exist", () => {
    const posts = new Set(getPosts().map((p) => p.slug));
    for (const c of ppcCities) {
      for (const [practice, slugs] of Object.entries(c.practicePages ?? {})) {
        for (const slug of slugs) expect(getLocation(practice as keyof typeof practiceHubs, slug), `${c.slug} → ${practice}/${slug}`).toBeDefined();
      }
      for (const r of c.related) expect(ppcCities.some((x) => x.slug === r), `${c.slug} → ${r}`).toBe(true);
      for (const g of c.guides) expect(posts.has(g), `${c.slug} → guide ${g}`).toBe(true);
    }
  });
});

describe("service pages", () => {
  it("have unique slugs and search-sized titles and descriptions", () => {
    expect(new Set(services.map((s) => s.slug)).size).toBe(services.length);
    for (const s of services.filter((x) => ["law-firm-advertising-agency", "google-ads-for-immigration-lawyers", "ppc-for-personal-injury-lawyers", "local-services-ads-management", "law-firm-ppc-agency"].includes(x.slug))) {
      expect(s.metaTitle.length, s.slug).toBeLessThanOrEqual(60);
      expect(s.metaDescription.length, s.slug).toBeGreaterThanOrEqual(120);
      expect(s.metaDescription.length, s.slug).toBeLessThanOrEqual(170);
    }
  });
});

describe("bankruptcy city pages", () => {
  it("exist for Houston, Dallas, Tampa and Miami and only link to existing bankruptcy pages", () => {
    const pages = locations.filter((l) => l.practice === "bankruptcy");
    expect(pages.map((l) => l.slug).sort()).toEqual(["dallas-tx", "houston-tx", "miami-fl", "tampa-fl"]);
    for (const l of pages) {
      expect(locationHref(l)).toBe(`/bankruptcy-law-firm-marketing/${l.slug}/`);
      for (const r of l.related) expect(getLocation("bankruptcy", r), `${l.slug} → ${r}`).toBeDefined();
    }
  });

  it("keep practice-city primary keywords unique", () => {
    expect(new Set(locations.map((l) => `${l.practice}:${l.primaryKeyword}`)).size).toBe(locations.length);
  });
});

describe("blog", () => {
  const posts = getPosts();

  it("parses every post with SEO fields, an H1, a short answer and an FAQ", () => {
    expect(posts.length).toBeGreaterThanOrEqual(18);
    expect(new Set(posts.map((p) => p.slug)).size).toBe(posts.length);
    for (const p of posts) {
      expect(p.title.length, p.slug).toBeLessThanOrEqual(60);
      expect(p.description.length, p.slug).toBeLessThanOrEqual(170);
      expect(p.h1.length, p.slug).toBeGreaterThan(10);
      expect(p.shortAnswer.length, p.slug).toBeGreaterThan(100);
      expect(p.faqs.length, p.slug).toBeGreaterThanOrEqual(2);
      expect(p.published).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it("uses a different primary keyword on every post", () => {
    expect(new Set(posts.map((p) => p.primaryKeyword)).size).toBe(posts.length);
  });

  it("only links to pages that exist", () => {
    const known = knownPaths();
    for (const p of posts) for (const link of p.links) expect(known.has(link), `${p.slug} → ${link}`).toBe(true);
  });
});
