# Law Pro Digital — SEO content drafts index

Last updated: Dec 3, 2026. Publish only after Asif builds the `/blog/[slug]/` and `/law-firm-seo/[city]/` routes (and a bankruptcy practice for city pages).

## Status

| Wave | Content | Where | Status |
| --- | --- | --- | --- |
| 1 | 4 service pages, FAQs, title fixes | `src/content/services.ts`, PR #11 | Committed, waiting for Asif to merge |
| 1 | 5 injury city pages (Miami, Orlando, San Antonio, Atlanta, Fort Lauderdale) | `src/content/locations.ts`, PR #11 | Committed, waiting for Asif to merge |
| 1 | 12 city hubs + 10 blog posts | `docs/seo-content/` on lawprodigital-seo, PR #11 | Committed as drafts; needs routes |
| 2 | 8 new blog posts (list below) | `docs/seo-content/blog/` | DRAFT on GitHub; needs `/blog/` route |
| 3 | 4 bankruptcy city pages + 2 low-priority hubs | `docs/seo-content/bankruptcy-cities/` | DRAFT on GitHub; needs bankruptcy practice in code |

### Wave 2 blog drafts

| URL | Primary keyword |
| --- | --- |
| /blog/google-local-services-ads-for-lawyers/ | google local services ads for lawyers |
| /blog/law-firm-intake-speed-to-lead/ | law firm intake process |
| /blog/spanish-marketing-for-law-firms/ | spanish marketing for law firms |
| /blog/how-to-choose-a-law-firm-marketing-agency/ | how to choose a law firm marketing agency |
| /blog/law-firm-marketing-kpis/ | law firm marketing kpis |
| /blog/google-business-profile-categories-for-lawyers/ | google business profile categories for lawyers |
| /blog/attorney-video-ideas/ | attorney video ideas |
| /blog/law-firm-marketing-plan/ | law firm marketing plan |

No primary keyword above is used by any other page (checked against the keyword-page map).

## On-page SEO checklist for every page (apply when publishing)

- [ ] Primary keyword in the URL, title tag, H1, and first 100 words.
- [ ] Title tag 49–60 characters (shorter titles get " | Law Pro Digital" added automatically).
- [ ] Meta description 140–160 characters, with the primary keyword and a reason to click.
- [ ] One H1. H2s written as the questions people ask.
- [ ] Short answer (40–60 words) right under the H1, in the highlighted answer box.
- [ ] 3–6 internal links out, with descriptive anchors (listed in each draft's front matter).
- [ ] Every page in `internal_links_in` gets a link added back to the new page.
- [ ] FAQ section marked up as FAQPage; Article + BreadcrumbList schema.
- [ ] Image with descriptive alt text (suggested in front matter).
- [ ] Every number links to its case study. No invented results or reviews.
- [ ] `npm run lint:copy` passes (no banned words).
- [ ] Added to sitemap; request indexing in Search Console after deploy.

## Internal link hubs (how the content connects)

- **/law-firm-seo/** → every city hub → every practice-city page in that city → back up to the hub.
- **/local-seo-for-law-firms/** ↔ GBP categories post ↔ Google reviews post ↔ LSA post.
- **/law-firm-ppc-agency/** ↔ LSA post ↔ marketing budget post ↔ KPIs post.
- **/ai-solutions/** ↔ intake speed post.
- **/video-marketing-for-law-firms/** ↔ attorney video ideas ↔ social media post ideas.
- **How to market a law firm** (pillar) → every other blog post.
- **Advertising rules** (pillar) → Texas rules → Texas hub; Florida rules → Florida hub.
