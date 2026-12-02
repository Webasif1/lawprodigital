# SEO content drafts (lawprodigital-seo branch)

Written December 2026 from the keyword research and page map. Everything here is ready-to-publish copy for **two new page types that the site doesn't have yet**. Nothing in this folder is read by the build, so it can be merged safely before the routes exist.

## 1. City hub pages: `/law-firm-seo/[city]/`

File: `city-hubs.md` (12 pages).

Why: Google shows real search demand for "law firm SEO / lawyer SEO / attorney SEO / law firm marketing + city" (Houston, Dallas, Miami, Tampa, Austin, San Antonio, St. Petersburg, Clearwater, Atlanta, Orlando, Texas, Florida). The existing city pages are practice-specific (immigration or injury), so this demand has no page.

Suggested build:
- Route `src/app/law-firm-seo/[city]/page.tsx`, data in `src/content/city-hubs.ts`.
- Same layout family as `LocationPage`: hero with H1 + short answer box, "what we do" cards, a "practice pages in this city" block, FAQ, closing CTA.
- Each hub lists and links to every practice-city page in that city (immigration and personal injury). Each practice-city page should link back up to its city hub ("All law firm marketing in Houston").
- `/law-firm-seo/` (service page) gets a "Cities we serve" block linking to every hub. No city names in its title, H1 or intro.
- Schema: `ProfessionalService` with `areaServed` = the city, `BreadcrumbList` (Home > Law Firm SEO > City), `FAQPage`.
- Sitemap: add every hub, priority 0.8.
- Meta titles are 49–60 characters, so `pageMetadata` drops the brand suffix.

## 2. Blog: `/blog/[slug]/`

Files: `blog/*.md` (10 posts). Front matter at the top of each file has the URL, title, description, primary and secondary keywords and the pages it must link to.

Suggested build:
- Route `src/app/blog/[slug]/page.tsx` + index `src/app/blog/page.tsx`, parsing the Markdown at build time (the same idea as `source/case-studies.md`).
- Schema: `Article` (author = founder, `datePublished`, `dateModified`) + `FAQPage` from each post's FAQ section + `BreadcrumbList`.
- Add "Blog" to the footer quick links and to the sitemap.

## Cannibalization rules (keep these when publishing)

1. City + no practice area → city hub. City + practice area → the practice-city page.
2. A question with the same intent as a service page lives in that page's FAQ, not in a blog post. That is why there is no "how to show up in ChatGPT" post: `/ai-search-optimization-for-lawyers/` owns it.
3. Blog titles never reuse a service page's primary keyword. Every post links to its matching service page.

## Copy rules

All copy follows `src/content/COPY_RULES.md` (no banned words). Every number comes from a published case study and should link to it.

## Already live in this PR (no new routes needed)

- New service pages: /bankruptcy-law-firm-marketing/, /personal-injury-lawyer-seo/, /law-firm-lead-generation/, /local-seo-for-law-firms/ (src/content/services.ts)
- New personal injury city pages: Miami, Orlando, San Antonio, Atlanta, Fort Lauderdale (src/content/locations.ts)
