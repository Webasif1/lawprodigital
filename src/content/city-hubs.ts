/**
 * City hubs: one page per city (and per state) for law firm SEO and marketing searches that don't name a
 * practice area, e.g. "law firm seo houston", "lawyer seo st pete", "law firm marketing florida".
 *
 * URL: /law-firm-seo/{slug}/ (the /law-firm-seo/ service page links to every hub).
 *
 * Keyword rules (see docs/seo-content/README.md):
 * - City + no practice area → this hub. City + practice area → the practice-city page in locations.ts.
 * - Hub titles never name a practice area; practice-city titles always do.
 * - Each hub links down to every practice-city page in its area, and those pages link back up.
 * - Every number comes from a published case study or a public source.
 */

import type { Faq } from "./services";
import type { Practice } from "./locations";

export type HubSection =
  | { kind: "prose"; heading: string; paragraphs: string[] }
  | { kind: "points"; heading: string; intro?: string; items: { title: string; text: string }[] };

export type CityHub = {
  slug: string;
  kind: "city" | "state";
  /** Display name: "Houston" or "Texas". */
  name: string;
  state: string;
  stateCode: string;
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  eyebrow: string;
  h1: { lead: string; emphasis: string };
  /** 40–60 word direct answer, shown under the H1 and marked as speakable. */
  answer: string;
  sections: HubSection[];
  /** Practice-city pages this hub links to. State hubs list every page in the state automatically. */
  practicePages?: Partial<Record<Practice, string[]>>;
  /** Nearby hubs (slugs). */
  related: string[];
  /** Blog posts to recommend (slugs in src/content/blog). */
  guides: string[];
  faq: Faq[];
  closing: { heading: string; text: string };
  updated: string;
};

const UPDATED = "2026-12-04";

const costFaq = (name: string): Faq => ({
  q: `How much does law firm SEO cost in ${name}?`,
  a: "Our SEO and AI search plan (Authority Builder) is $2,500 a month. Ads and AI intake start at $1,500 a month plus ad spend, and most firms that want both choose a custom package.",
});

const aiFaq: Faq = {
  q: "Can you get our firm recommended by ChatGPT and Google's AI?",
  a: "No one can guarantee it, but AI tools name firms they can verify and quote. We publish answer-first pages, keep your firm's details consistent across the web and add FAQ and schema markup. One immigration firm we work with doubled its visitors from ChatGPT.",
};

const closing = (name: string) => ({
  heading: `Where does your firm rank in ${name} today?`,
  text: `Get a free AI lead audit: a short video showing how your firm appears on Google, Google Maps and ChatGPT in ${name}, and the first fixes we'd make.`,
});

export const cityHubs: CityHub[] = [
  {
    slug: "houston-tx",
    kind: "city",
    name: "Houston",
    state: "Texas",
    stateCode: "TX",
    metaTitle: "Law Firm SEO & Marketing in Houston, TX",
    metaDescription: "Houston law firm SEO and marketing: Google Maps, AI search, Google and Meta ads and AI intake for immigration, injury and bankruptcy firms. Free audit.",
    primaryKeyword: "law firm seo houston",
    secondaryKeywords: ["law firm marketing houston", "lawyer seo houston", "attorney seo houston", "seo for attorneys houston tx", "legal marketing houston"],
    eyebrow: "Houston, TX · Harris County",
    h1: { lead: "Law Firm SEO and Marketing in", emphasis: "Houston, TX" },
    answer:
      "Law Pro Digital helps Houston law firms get found on Google, Google Maps and AI tools like ChatGPT, then turns those searches into signed cases with Google and Meta ads and AI intake that replies in seconds. We work only with law firms, mainly immigration, personal injury and bankruptcy practices.",
    sections: [
      {
        kind: "prose",
        heading: "How do Houston law firms rank on Google?",
        paragraphs: [
          "Houston is one of the most crowded legal search markets in Texas. Firms that rank do three things well: they win the Google map pack near each office, they publish a real page for every case type and suburb they serve, and they answer questions in Spanish as well as English.",
          "Billboard budgets don't decide the map pack. Distance, relevance and reviews do, which is why a focused firm in Sugar Land or Pearland can outrank a much bigger downtown firm for searches near its office.",
        ],
      },
      {
        kind: "points",
        heading: "Where Houston law firms lose cases",
        items: [
          { title: "One page for the whole city", text: "A single \"Houston\" page can't rank in Katy, Sugar Land, Pasadena and Pearland. Each suburb needs its own page with local detail." },
          { title: "English-only marketing", text: "Nearly half of Houston speaks another language at home. Spanish pages, ads and intake reach clients your competitors miss." },
          { title: "Slow replies", text: "Clients message several firms at once. The first firm to answer, day or night, usually signs the case." },
        ],
      },
    ],
    practicePages: {
      immigration: ["houston-tx", "sugar-land-tx", "katy-tx", "pasadena-tx"],
      "personal-injury": ["houston-tx", "the-woodlands-tx", "pearland-tx", "spring-tx"],
      bankruptcy: ["houston-tx"],
    },
    related: ["dallas-tx", "austin-tx", "san-antonio-tx", "katy-tx", "the-woodlands-tx", "texas"],
    guides: ["how-to-market-a-law-firm", "spanish-marketing-for-law-firms", "google-business-profile-categories-for-lawyers"],
    faq: [
      costFaq("Houston"),
      { q: "How long does it take to rank in Houston?", a: "Map pack gains in the suburbs often show within a few months. Citywide terms take longer. In our case study, a firm's Google clicks rose 81% in about six months." },
      { q: "Which practice areas do you work with in Houston?", a: "Mainly immigration, personal injury and bankruptcy. Each has its own Houston page, linked below." },
      aiFaq,
    ],
    closing: closing("Houston"),
    updated: UPDATED,
  },
  {
    slug: "dallas-tx",
    kind: "city",
    name: "Dallas",
    state: "Texas",
    stateCode: "TX",
    metaTitle: "Law Firm SEO & Marketing in Dallas, TX",
    metaDescription: "Dallas law firm SEO and marketing: Google Maps, AI search, Local Services Ads, Meta ads and AI intake for immigration, injury and bankruptcy firms in DFW.",
    primaryKeyword: "law firm seo dallas",
    secondaryKeywords: ["dallas law firm seo", "law firm marketing dallas", "legal marketing dallas", "attorney seo dallas"],
    eyebrow: "Dallas, TX · Dallas–Fort Worth",
    h1: { lead: "Law Firm SEO and Marketing in", emphasis: "Dallas, TX" },
    answer:
      "Law Pro Digital helps Dallas–Fort Worth law firms rank on Google, Google Maps and AI answers and sign more of the people who find them. We pair SEO with Local Services Ads, Meta ads and AI intake, and report cost per signed case every month.",
    sections: [
      {
        kind: "prose",
        heading: "Why \"DFW\" is the wrong target",
        paragraphs: [
          "People don't search for a lawyer in \"DFW\". They search in Dallas, Irving, Garland, Arlington, Plano or Fort Worth, and Google answers with the closest relevant firms.",
          "A firm that builds a real page and a strong Google profile for each city it serves beats a firm with one metro-wide page.",
        ],
      },
      {
        kind: "points",
        heading: "Where Dallas law firms lose cases",
        items: [
          { title: "Buying shared leads", text: "Purchased leads are often sold to several firms. Your own Local Services Ads and map listing produce leads only you receive." },
          { title: "Broad keywords", text: "\"Lawyer Dallas\" is expensive and vague. Case-type and suburb keywords cost less and sign more." },
          { title: "No tracking to signed cases", text: "Without call tracking and intake data, budgets follow clicks instead of clients." },
        ],
      },
    ],
    practicePages: {
      immigration: ["dallas-tx", "irving-tx", "garland-tx", "arlington-tx"],
      "personal-injury": ["dallas-tx", "fort-worth-tx", "plano-tx"],
      bankruptcy: ["dallas-tx"],
    },
    related: ["houston-tx", "austin-tx", "san-antonio-tx", "texas"],
    guides: ["law-firm-marketing-kpis", "google-local-services-ads-for-lawyers", "how-to-market-a-law-firm"],
    faq: [
      costFaq("Dallas"),
      { q: "Can one plan cover Dallas and Fort Worth?", a: "Yes. We build separate pages and Google profiles for each city inside one plan." },
      { q: "Do you guarantee rankings?", a: "No honest agency can. We report rankings, calls and signed cases every month so you can judge the trend." },
      aiFaq,
    ],
    closing: closing("Dallas"),
    updated: UPDATED,
  },
  {
    slug: "miami-fl",
    kind: "city",
    name: "Miami",
    state: "Florida",
    stateCode: "FL",
    metaTitle: "Law Firm SEO & Marketing in Miami, FL",
    metaDescription: "Miami law firm SEO and marketing in Spanish and English: Google Maps, AI search, Meta and Google ads and AI intake for immigration, injury and bankruptcy firms.",
    primaryKeyword: "law firm seo miami",
    secondaryKeywords: ["miami law firm seo", "law firm marketing miami", "legal marketing miami", "lawyer seo miami"],
    eyebrow: "Miami, FL · Miami-Dade County",
    h1: { lead: "Law Firm SEO and Marketing in", emphasis: "Miami, FL" },
    answer:
      "Law Pro Digital helps Miami law firms get found and hired in Spanish and English. We rank your firm on Google, Google Maps and AI answers, run Meta and Google ads, and reply to every WhatsApp and Messenger inquiry in seconds with AI intake.",
    sections: [
      {
        kind: "prose",
        heading: "Spanish first, English close behind",
        paragraphs: [
          "More than three in four Miami residents speak a language other than English at home. Clients search, message and decide in Spanish.",
          "A Miami firm needs Spanish practice pages, Spanish Google posts, Spanish ads and Spanish intake, not one translated page.",
        ],
      },
      {
        kind: "points",
        heading: "Where Miami law firms lose cases",
        items: [
          { title: "Directories rank first", text: "Directories and out-of-state firms take broad searches, burying local firms with thin sites." },
          { title: "WhatsApp messages wait overnight", text: "Busy firms can't answer every message. AI intake replies in seconds and books qualified consultations." },
          { title: "Pages that describe old rules", text: "Florida's 2023 tort reform (HB 837) changed injury deadlines and fault rules. Pages that still describe the old rules lose trust." },
        ],
      },
    ],
    practicePages: {
      immigration: ["miami-fl", "doral-fl", "hialeah-fl", "hollywood-fl", "fort-lauderdale-fl"],
      "personal-injury": ["miami-fl", "fort-lauderdale-fl"],
      bankruptcy: ["miami-fl"],
    },
    related: ["fort-lauderdale-fl", "orlando-fl", "tampa-fl", "florida"],
    guides: ["spanish-marketing-for-law-firms", "florida-bar-advertising-rules", "law-firm-intake-speed-to-lead"],
    faq: [
      { q: "Do you write Spanish content?", a: "Yes. Pages, Google posts, ad copy, video scripts and AI intake can all run in Spanish." },
      costFaq("Miami"),
      { q: "Can you cover all of South Florida?", a: "Yes. One plan can cover Miami-Dade and Broward, with a page for each city." },
      aiFaq,
    ],
    closing: closing("Miami"),
    updated: UPDATED,
  },
  {
    slug: "tampa-fl",
    kind: "city",
    name: "Tampa",
    state: "Florida",
    stateCode: "FL",
    metaTitle: "Law Firm Marketing & SEO in Tampa, FL",
    metaDescription: "Tampa Bay law firm marketing and SEO: Google Maps, Local Services Ads, AI search, Meta ads and AI intake for injury, bankruptcy and immigration firms.",
    primaryKeyword: "law firm marketing tampa",
    secondaryKeywords: ["tampa law firm marketing", "law firm seo tampa", "lawyer seo tampa", "legal marketing tampa"],
    eyebrow: "Tampa, FL · Hillsborough County",
    h1: { lead: "Law Firm Marketing and SEO in", emphasis: "Tampa, FL" },
    answer:
      "Law Pro Digital helps Tampa Bay law firms win local cases from the big TV advertisers. We rank your firm in Google Maps and AI answers, run Local Services Ads and Meta ads, and reply to every inquiry in seconds with AI intake.",
    sections: [
      {
        kind: "prose",
        heading: "Tampa Bay is four markets, not one",
        paragraphs: [
          "Tampa, St. Petersburg, Clearwater and Brandon each have their own searches, courts and competitors.",
          "A firm with a real page and Google profile in each one outranks a firm with a single \"Tampa Bay\" page.",
        ],
      },
      {
        kind: "points",
        heading: "Where Tampa law firms lose cases",
        items: [
          { title: "TV firms own the broad terms", text: "Smaller firms win on case types and neighborhoods instead of \"lawyer Tampa\"." },
          { title: "No Local Services Ads", text: "LSA charges per lead and sits above the regular ads. For one bankruptcy firm, $1,855 produced 14 qualified leads at $132 each." },
          { title: "Slow after-hours replies", text: "Accident and debt inquiries come in at night. AI intake answers first." },
        ],
      },
    ],
    practicePages: {
      immigration: ["tampa-fl"],
      "personal-injury": ["tampa-fl", "brandon-fl", "st-petersburg-fl", "clearwater-fl"],
      bankruptcy: ["tampa-fl"],
    },
    related: ["st-petersburg-fl", "clearwater-fl", "orlando-fl", "florida"],
    guides: ["google-local-services-ads-for-lawyers", "law-firm-marketing-budget", "how-to-market-a-law-firm"],
    faq: [
      costFaq("Tampa"),
      { q: "Do Local Services Ads work in Tampa?", a: "They work well for bankruptcy and injury firms that answer quickly, because you pay per lead, not per click." },
      { q: "Can you cover Brandon and Wesley Chapel?", a: "Yes. One plan covers the Tampa side of the bay, and St. Petersburg and Clearwater have their own pages." },
      aiFaq,
    ],
    closing: closing("Tampa"),
    updated: UPDATED,
  },
  {
    slug: "austin-tx",
    kind: "city",
    name: "Austin",
    state: "Texas",
    stateCode: "TX",
    metaTitle: "Law Firm SEO & Marketing in Austin, TX",
    metaDescription: "Austin law firm SEO: Google Maps, case-type pages, AI search, website design and AI intake for injury, bankruptcy and immigration firms. Free audit.",
    primaryKeyword: "law firm seo austin tx",
    secondaryKeywords: ["austin law firm seo", "austin lawyer seo company", "seo for attorneys in austin tx", "law firm marketing austin"],
    eyebrow: "Austin, TX · Travis County",
    h1: { lead: "Law Firm SEO in", emphasis: "Austin, Texas" },
    answer:
      "Law Pro Digital helps Austin law firms rank on Google, Google Maps and AI answers with fast websites, real case-type pages and steady reviews, then turns visitors into consultations with AI intake that replies in seconds.",
    sections: [
      {
        kind: "prose",
        heading: "Austin clients research before they call",
        paragraphs: [
          "Austin clients compare several firms online and read reviews before they pick up the phone. Clear pages, a fast mobile site and recent reviews matter more here than ad volume.",
          "Many also ask ChatGPT or Google's AI for a recommendation first, so answer-first content and consistent firm details count twice.",
        ],
      },
      {
        kind: "points",
        heading: "Where Austin law firms lose cases",
        items: [
          { title: "Slow, dated websites", text: "Sites that bury the phone number and booking button lose visitors who are ready to call." },
          { title: "One \"practice areas\" page", text: "Each case type needs its own page that answers what clients ask." },
          { title: "No AI search presence", text: "Firms with vague pages rarely get named in AI answers." },
        ],
      },
    ],
    practicePages: { "personal-injury": ["austin-tx"] },
    related: ["san-antonio-tx", "houston-tx", "dallas-tx", "texas"],
    guides: ["law-firm-website-design-examples", "how-to-market-a-law-firm", "law-firm-marketing-plan"],
    faq: [
      costFaq("Austin"),
      { q: "Do you redesign websites too?", a: "Yes. A site built to convert often lowers cost per case faster than more ads." },
      { q: "Will a redesign hurt our rankings?", a: "Not when redirects, page structure and content are moved carefully. We plan migrations before launch." },
      aiFaq,
    ],
    closing: closing("Austin"),
    updated: UPDATED,
  },
  {
    slug: "san-antonio-tx",
    kind: "city",
    name: "San Antonio",
    state: "Texas",
    stateCode: "TX",
    metaTitle: "Law Firm SEO & Marketing in San Antonio, TX",
    metaDescription: "San Antonio law firm SEO: bilingual pages, Google Maps, AI search, attorney video and AI intake for immigration and personal injury firms in Bexar County.",
    primaryKeyword: "law firm seo san antonio",
    secondaryKeywords: ["lawyer seo san antonio", "attorney seo san antonio", "law firm marketing san antonio"],
    eyebrow: "San Antonio, TX · Bexar County",
    h1: { lead: "Law Firm SEO in", emphasis: "San Antonio, TX" },
    answer:
      "Law Pro Digital helps San Antonio law firms rank on Google, Google Maps and AI answers in English and Spanish, earn trust with attorney video, and sign more cases with AI intake that replies in seconds.",
    sections: [
      {
        kind: "prose",
        heading: "Trust is earned in Spanish and on camera",
        paragraphs: [
          "San Antonio is a bilingual city. Many families want to hear an attorney explain their options in Spanish before they call.",
          "Bilingual pages and short attorney videos do that work before the consultation, and they give Google and AI tools more to rank and quote.",
        ],
      },
      {
        kind: "points",
        heading: "Where San Antonio law firms lose cases",
        items: [
          { title: "Multi-office firms own the results", text: "Firms with offices across Texas take much of page one. Local firms need a clear reason to be chosen." },
          { title: "No face behind the firm", text: "Families trust the attorney they've seen and heard. Video closes that gap." },
          { title: "English-only intake", text: "Calls and messages in Spanish need an answer in Spanish." },
        ],
      },
    ],
    practicePages: { immigration: ["san-antonio-tx"], "personal-injury": ["san-antonio-tx"] },
    related: ["austin-tx", "houston-tx", "el-paso-tx", "texas"],
    guides: ["attorney-video-ideas", "spanish-marketing-for-law-firms", "how-to-grow-a-small-or-new-law-firm"],
    faq: [
      costFaq("San Antonio"),
      { q: "Do you make attorney videos?", a: "We plan topics, write short scripts and edit. Your attorney records on a phone or with a local videographer." },
      { q: "Do you cover New Braunfels?", a: "Yes, along the I-35 corridor." },
      aiFaq,
    ],
    closing: closing("San Antonio"),
    updated: UPDATED,
  },
  {
    slug: "st-petersburg-fl",
    kind: "city",
    name: "St. Petersburg",
    state: "Florida",
    stateCode: "FL",
    metaTitle: "Law Firm SEO in St. Petersburg, FL: Maps & AI",
    metaDescription: "St. Petersburg law firm SEO: Google Maps, local pages, reviews, AI search and AI intake for injury and other law firms in Pinellas County. Free audit.",
    primaryKeyword: "law firm seo st petersburg",
    secondaryKeywords: ["lawyer seo st pete", "attorney seo st petersburg", "best lawyer seo st petersburg"],
    eyebrow: "St. Petersburg, FL · Pinellas County",
    h1: { lead: "Law Firm SEO in", emphasis: "St. Petersburg, FL" },
    answer:
      "Law Pro Digital helps St. Petersburg law firms rank in the Google map pack and AI answers across Pinellas County. We optimize your Google Business Profile, build real local pages, grow reviews and reply to every inquiry in seconds with AI intake.",
    sections: [
      {
        kind: "prose",
        heading: "St. Pete searches are local",
        paragraphs: [
          "People search \"lawyer St. Pete\" or \"attorney near me\", not \"Tampa Bay\". Google answers with the closest relevant firms.",
          "A strong St. Petersburg profile and page beat a Tampa page that mentions St. Pete once.",
        ],
      },
      {
        kind: "points",
        heading: "What decides the St. Pete map pack",
        items: [
          { title: "The right category", text: "A specific primary category on your Google Business Profile, such as \"Personal injury attorney\"." },
          { title: "Steady reviews", text: "Recent reviews every month, with a reply to each one." },
          { title: "A page for the search", text: "A St. Petersburg page with local detail that matches what people type." },
        ],
      },
    ],
    practicePages: { "personal-injury": ["st-petersburg-fl", "clearwater-fl"] },
    related: ["clearwater-fl", "tampa-fl", "florida"],
    guides: ["google-business-profile-categories-for-lawyers", "how-to-get-more-google-reviews-for-a-law-firm", "how-to-market-a-law-firm"],
    faq: [
      costFaq("St. Petersburg"),
      { q: "How long does it take to rank in the St. Pete map pack?", a: "Often a few months with an active profile and steady reviews." },
      { q: "Do you work with firms in Pinellas Park and Largo?", a: "Yes. One plan covers Pinellas County." },
      aiFaq,
    ],
    closing: closing("St. Petersburg"),
    updated: UPDATED,
  },
  {
    slug: "clearwater-fl",
    kind: "city",
    name: "Clearwater",
    state: "Florida",
    stateCode: "FL",
    metaTitle: "Law Firm SEO in Clearwater, FL: Google Maps & AI",
    metaDescription: "Clearwater law firm SEO: Google Business Profile, local pages, reviews and AI search for injury and other law firms in north Pinellas. Free AI lead audit.",
    primaryKeyword: "law firm seo clearwater",
    secondaryKeywords: ["lawyer seo clearwater", "attorney seo clearwater", "best attorney seo clearwater"],
    eyebrow: "Clearwater, FL · Pinellas County",
    h1: { lead: "Law Firm SEO in", emphasis: "Clearwater, FL" },
    answer:
      "Law Pro Digital helps Clearwater law firms show up first in Google Maps and AI answers for searches in north Pinellas County, with a strong Google Business Profile, real local pages, steady reviews and AI intake that replies in seconds.",
    sections: [
      {
        kind: "prose",
        heading: "Clearwater's mix of residents and visitors",
        paragraphs: [
          "Clearwater searches come from residents, retirees and beach visitors.",
          "Premises and slip-and-fall content, plus clear answers for people hurt on vacation, reach the visitors who don't know a local lawyer.",
        ],
      },
      {
        kind: "points",
        heading: "What wins Clearwater searches",
        items: [
          { title: "A complete profile", text: "The right category, services, photos and weekly posts." },
          { title: "Visitor-focused answers", text: "What to do if you were hurt in Clearwater but live in another state." },
          { title: "Fast replies", text: "Visitors leave town quickly. The first firm to answer signs the case." },
        ],
      },
    ],
    practicePages: { "personal-injury": ["clearwater-fl", "st-petersburg-fl"] },
    related: ["st-petersburg-fl", "tampa-fl", "florida"],
    guides: ["google-business-profile-categories-for-lawyers", "law-firm-intake-speed-to-lead", "how-to-get-more-google-reviews-for-a-law-firm"],
    faq: [
      costFaq("Clearwater"),
      { q: "Do you cover Dunedin and Palm Harbor?", a: "Yes. One plan covers north Pinellas." },
      { q: "What matters most for the Clearwater map pack?", a: "A complete profile in the right category, steady recent reviews and a page that matches each search." },
      aiFaq,
    ],
    closing: closing("Clearwater"),
    updated: UPDATED,
  },
  {
    slug: "atlanta-ga",
    kind: "city",
    name: "Atlanta",
    state: "Georgia",
    stateCode: "GA",
    metaTitle: "Law Firm Marketing & SEO in Atlanta, GA",
    metaDescription: "Atlanta law firm marketing and SEO: Google Maps, AI search, Meta and Google ads and AI intake for immigration and injury firms across metro Atlanta.",
    primaryKeyword: "law firm marketing atlanta",
    secondaryKeywords: ["atlanta legal marketing", "law firm seo atlanta", "lawyer seo atlanta"],
    eyebrow: "Atlanta, GA · Fulton County",
    h1: { lead: "Law Firm Marketing and SEO in", emphasis: "Atlanta, GA" },
    answer:
      "Law Pro Digital helps Atlanta law firms generate their own leads across the metro, not only inside the city limits. We rank your firm in Google Maps and AI answers, run Google and Meta ads by county, and reply to every inquiry in seconds with AI intake.",
    sections: [
      {
        kind: "prose",
        heading: "Atlanta's clients live in the suburbs",
        paragraphs: [
          "Many clients live in Gwinnett, DeKalb and Cobb. Campaigns and pages aimed only at \"Atlanta\" miss Duluth, Norcross, Marietta and Decatur.",
          "Build pages and campaigns for the communities your clients actually live in.",
        ],
      },
      {
        kind: "points",
        heading: "Where Atlanta law firms lose cases",
        items: [
          { title: "Marketplaces take the clicks", text: "Lead marketplaces and directories fill the results, and firms end up paying for shared leads." },
          { title: "Campaigns stop at the city limits", text: "Most of the demand is in the surrounding counties." },
          { title: "No tracking to signed cases", text: "Without it, firms can't tell which channel actually signs." },
        ],
      },
    ],
    practicePages: { immigration: ["atlanta-ga", "duluth-ga", "norcross-ga"], "personal-injury": ["atlanta-ga"] },
    related: ["houston-tx", "dallas-tx", "miami-fl"],
    guides: ["how-to-choose-a-law-firm-marketing-agency", "law-firm-marketing-kpis", "how-to-market-a-law-firm"],
    faq: [
      costFaq("Atlanta"),
      { q: "Are your Atlanta leads shared?", a: "No. Campaigns run in your own accounts, so every lead is yours." },
      { q: "Do you cover Gwinnett and Cobb?", a: "Yes. One plan covers the metro." },
      aiFaq,
    ],
    closing: closing("Atlanta"),
    updated: UPDATED,
  },
  {
    slug: "orlando-fl",
    kind: "city",
    name: "Orlando",
    state: "Florida",
    stateCode: "FL",
    metaTitle: "Law Firm SEO & Marketing in Orlando, FL",
    metaDescription: "Orlando law firm SEO and marketing: Google Maps, Google Ads, AI search and AI intake for immigration and personal injury firms in Central Florida.",
    primaryKeyword: "law firm seo orlando",
    secondaryKeywords: ["law firm marketing orlando", "lawyer seo orlando", "attorney seo orlando"],
    eyebrow: "Orlando, FL · Orange County",
    h1: { lead: "Law Firm SEO and Marketing in", emphasis: "Orlando, FL" },
    answer:
      "Law Pro Digital helps Orlando law firms rank on Google, Google Maps and AI answers, run Google Ads tracked to signed cases, and reply to every inquiry in seconds with AI intake, in English, Spanish and Portuguese.",
    sections: [
      {
        kind: "prose",
        heading: "Ads now, SEO for the long run",
        paragraphs: [
          "Orlando firms compete with statewide advertisers. Tight Google Ads bring cases this month; SEO, Google Maps and AI search lower the cost of each case over time.",
          "The firms that grow fastest run both and move budget every month to whatever signs.",
        ],
      },
      {
        kind: "points",
        heading: "Where Orlando law firms lose cases",
        items: [
          { title: "Broad keywords burn budget", text: "Bidding on \"lawyer\" or \"immigration\" alone pays for job seekers and form searches." },
          { title: "No pages for visitors", text: "People hurt or in trouble while visiting Orlando need answers for out-of-state clients." },
          { title: "Ads with no link to retainers", text: "Without call tracking and intake data, firms judge ads by clicks." },
        ],
      },
    ],
    practicePages: { immigration: ["orlando-fl", "kissimmee-fl"], "personal-injury": ["orlando-fl"] },
    related: ["tampa-fl", "miami-fl", "florida"],
    guides: ["google-local-services-ads-for-lawyers", "law-firm-marketing-plan", "law-firm-marketing-budget"],
    faq: [
      costFaq("Orlando"),
      { q: "Should we run Google Ads or SEO first?", a: "Ads bring cases this month; SEO lowers cost per case over time. Most Orlando firms start with tight ads and build SEO alongside." },
      { q: "Do you cover Kissimmee and Sanford?", a: "Yes. One plan covers Central Florida." },
      aiFaq,
    ],
    closing: closing("Orlando"),
    updated: UPDATED,
  },
  {
    slug: "fort-lauderdale-fl",
    kind: "city",
    name: "Fort Lauderdale",
    state: "Florida",
    stateCode: "FL",
    metaTitle: "Law Firm SEO & Marketing in Fort Lauderdale, FL",
    metaDescription: "Fort Lauderdale law firm SEO and marketing: Google Maps, AI search, Google and Meta ads and AI intake for immigration and injury firms across Broward.",
    primaryKeyword: "law firm seo fort lauderdale",
    secondaryKeywords: ["law firm marketing fort lauderdale", "lawyer seo broward", "attorney seo fort lauderdale"],
    eyebrow: "Fort Lauderdale, FL · Broward County",
    h1: { lead: "Law Firm SEO and Marketing in", emphasis: "Fort Lauderdale, FL" },
    answer:
      "Law Pro Digital helps Fort Lauderdale and Broward law firms rank in Google Maps and AI answers, run Google and Meta ads, and reply to every inquiry in seconds, so Miami firms don't take your local cases.",
    sections: [
      {
        kind: "prose",
        heading: "Broward is its own market",
        paragraphs: [
          "Large Miami firms advertise across South Florida. Without Broward-specific pages and a strong local profile, Fort Lauderdale firms pay Miami prices.",
          "Google favors the closest relevant firm in the map pack, so real Broward pages and reviews beat a Miami page that mentions Broward once.",
        ],
      },
      {
        kind: "points",
        heading: "What wins Broward searches",
        items: [
          { title: "Local pages", text: "Fort Lauderdale, Hollywood and Pompano Beach each get their own page." },
          { title: "Spanish and Creole reach", text: "Broward families search in several languages." },
          { title: "Fast intake", text: "The first firm to answer usually signs the case." },
        ],
      },
    ],
    practicePages: { immigration: ["fort-lauderdale-fl", "hollywood-fl"], "personal-injury": ["fort-lauderdale-fl"] },
    related: ["miami-fl", "orlando-fl", "florida"],
    guides: ["spanish-marketing-for-law-firms", "google-business-profile-categories-for-lawyers", "law-firm-intake-speed-to-lead"],
    faq: [
      costFaq("Fort Lauderdale"),
      { q: "Can we outrank Miami firms locally?", a: "Yes, near your office. Google favors the closest relevant firm in the map pack." },
      { q: "Do you cover all of Broward?", a: "Yes. One plan can cover Broward County." },
      aiFaq,
    ],
    closing: closing("Fort Lauderdale"),
    updated: UPDATED,
  },
  {
    slug: "el-paso-tx",
    kind: "city",
    name: "El Paso",
    state: "Texas",
    stateCode: "TX",
    metaTitle: "Law Firm SEO & Marketing in El Paso, TX",
    metaDescription: "El Paso law firm SEO and marketing: Spanish-first pages, Google Maps, AI search, ads and AI intake for immigration and other law firms in El Paso County.",
    primaryKeyword: "law firm seo el paso",
    secondaryKeywords: ["law firm marketing el paso", "lawyer seo el paso", "attorney seo el paso"],
    eyebrow: "El Paso, TX · El Paso County",
    h1: { lead: "Law Firm SEO and Marketing in", emphasis: "El Paso, TX" },
    answer:
      "Law Pro Digital helps El Paso law firms reach clients in Spanish and English: Spanish-first pages, Google Maps, AI search, ads and intake that replies in seconds, measured to signed cases.",
    sections: [
      {
        kind: "prose",
        heading: "A border city that searches in Spanish",
        paragraphs: [
          "Many El Paso searches are urgent and in Spanish: a detained family member, a bond hearing, a visa problem at the border.",
          "Spanish-first pages, plain answers and an immediate reply win those clients.",
        ],
      },
      {
        kind: "points",
        heading: "What wins El Paso searches",
        items: [
          { title: "Spanish-first everything", text: "Website, ads, videos and intake." },
          { title: "Plain answers to urgent questions", text: "What to do, what it costs, what happens next." },
          { title: "Immediate response", text: "A missed call often means a lost case within the hour." },
        ],
      },
    ],
    practicePages: { immigration: ["el-paso-tx"] },
    related: ["san-antonio-tx", "houston-tx", "texas"],
    guides: ["spanish-marketing-for-law-firms", "law-firm-intake-speed-to-lead", "how-to-market-a-law-firm"],
    faq: [
      costFaq("El Paso"),
      { q: "Do you run Spanish campaigns?", a: "Yes. Pages, ads, video scripts and intake in Spanish." },
      { q: "Do you cover all of El Paso County?", a: "Yes. One plan covers El Paso County." },
      aiFaq,
    ],
    closing: closing("El Paso"),
    updated: UPDATED,
  },
  {
    slug: "the-woodlands-tx",
    kind: "city",
    name: "The Woodlands",
    state: "Texas",
    stateCode: "TX",
    metaTitle: "Law Firm SEO & Marketing in The Woodlands, TX",
    metaDescription: "Law firm SEO and marketing in The Woodlands, TX: Google Maps, AI search, ads and AI intake for injury, immigration and bankruptcy firms. Free audit.",
    primaryKeyword: "law firm seo the woodlands",
    secondaryKeywords: ["seo for lawyers the woodlands", "law firm marketing the woodlands", "attorney seo the woodlands tx", "lawyer seo conroe"],
    eyebrow: "The Woodlands, TX · Montgomery County",
    h1: { lead: "Law Firm SEO and Marketing in", emphasis: "The Woodlands, TX" },
    answer:
      "Law Pro Digital helps law firms in The Woodlands, Spring and Conroe get found on Google, Google Maps and AI tools like ChatGPT, then turns those searches into signed cases with Google and Meta ads and AI intake that replies in seconds. We work only with law firms, mainly injury, immigration and bankruptcy practices.",
    sections: [
      {
        kind: "prose",
        heading: "How do law firms in The Woodlands rank on Google?",
        paragraphs: [
          "The Woodlands sits on the I-45 corridor north of Houston, and most local searches end in the Google map pack. A firm with an office here competes with Houston firms that target the whole metro, so a page and a Google Business Profile built around The Woodlands, Spring, Conroe and Tomball give a local firm the edge.",
          "Clients here compare firms on reviews and on how fast someone answers. Ranking brings the call; a quick, clear reply signs the case.",
        ],
      },
      {
        kind: "points",
        heading: "What works for firms in The Woodlands",
        items: [
          { title: "A page for each nearby city", text: "Spring, Conroe, Magnolia and Tomball searches need their own pages, not one Houston page." },
          { title: "Reviews that name the service", text: "Ask clients to mention the case type and the area. It helps the map pack and AI answers." },
          { title: "Fast intake", text: "Injury clients often call several firms after a crash. AI intake answers in seconds, day or night." },
        ],
      },
    ],
    practicePages: {
      "personal-injury": ["the-woodlands-tx", "spring-tx"],
    },
    related: ["houston-tx", "katy-tx", "texas"],
    guides: ["how-to-get-more-google-reviews-for-a-law-firm", "law-firm-intake-speed-to-lead", "google-business-profile-categories-for-lawyers"],
    faq: [
      costFaq("The Woodlands"),
      { q: "Can a firm in The Woodlands outrank Houston firms?", a: "For searches near your office, yes. Google weighs distance, relevance and reviews in the map pack, so a well-built local page and profile can beat bigger downtown firms." },
      { q: "Which practice areas do you work with in The Woodlands?", a: "Mainly personal injury, immigration and bankruptcy. Our injury pages for The Woodlands and Spring are linked below." },
      aiFaq,
    ],
    closing: closing("The Woodlands"),
    updated: "2026-12-24",
  },
  {
    slug: "katy-tx",
    kind: "city",
    name: "Katy",
    state: "Texas",
    stateCode: "TX",
    metaTitle: "Law Firm SEO & Marketing in Katy, TX",
    metaDescription: "Law firm SEO and marketing in Katy, TX and west Houston: Google Maps, AI search, Spanish ads and AI intake for immigration and injury firms. Free audit.",
    primaryKeyword: "law firm seo katy",
    secondaryKeywords: ["law firm marketing katy", "lawyer seo katy tx", "attorney seo katy", "seo for lawyers katy tx"],
    eyebrow: "Katy, TX · West Houston",
    h1: { lead: "Law Firm SEO and Marketing in", emphasis: "Katy, TX" },
    answer:
      "Law Pro Digital helps law firms in Katy, Cinco Ranch, Fulshear and west Houston get found on Google, Google Maps and AI tools like ChatGPT, and turns those searches into signed cases with Google and Meta ads and AI intake. We work only with law firms, mainly immigration, injury and bankruptcy practices.",
    sections: [
      {
        kind: "prose",
        heading: "How do Katy law firms get found on Google?",
        paragraphs: [
          "The Katy area stretches along I-10 across Harris, Fort Bend and Waller counties, and it keeps growing. Clients search by neighborhood, so firms that rank publish pages for Katy, Cinco Ranch, Fulshear and Richmond and keep a Google Business Profile with reviews that mention them.",
          "Many Katy families speak Spanish or another language at home. Pages, ads and intake in Spanish reach clients that English-only firms miss.",
        ],
      },
      {
        kind: "points",
        heading: "Where Katy firms lose cases",
        items: [
          { title: "Ranking only for Houston", text: "A Houston page rarely wins the Katy map pack. Katy needs its own page and profile." },
          { title: "English-only marketing", text: "Spanish pages, ads and replies bring in clients who compare firms in their own language." },
          { title: "Slow replies", text: "Clients message several firms at once. The first firm to answer usually signs the case." },
        ],
      },
    ],
    practicePages: {
      immigration: ["katy-tx", "sugar-land-tx"],
    },
    related: ["houston-tx", "the-woodlands-tx", "texas"],
    guides: ["spanish-marketing-for-law-firms", "law-firm-intake-speed-to-lead", "how-to-market-a-law-firm"],
    faq: [
      costFaq("Katy"),
      { q: "Do you build Spanish pages for Katy law firms?", a: "Yes: pages, ads and intake in Spanish, written for each practice area." },
      { q: "Which practice areas do you work with in Katy?", a: "Mainly immigration, personal injury and bankruptcy. Our immigration pages for Katy and Sugar Land are linked below." },
      aiFaq,
    ],
    closing: closing("Katy"),
    updated: "2026-12-24",
  },
  {
    slug: "new-york-ny",
    kind: "city",
    name: "New York City",
    state: "New York",
    stateCode: "NY",
    metaTitle: "Law Firm SEO & Marketing in New York City, NY",
    metaDescription: "Law firm SEO and marketing in New York City: rank by borough on Google, Google Maps and AI search, with ads and AI intake for immigration and injury firms.",
    primaryKeyword: "law firm seo nyc",
    secondaryKeywords: ["law firm seo new york", "law firm marketing nyc", "law firm seo agency nyc", "law firm seo company nyc", "lawyer seo new york"],
    eyebrow: "New York City, NY · Five boroughs",
    h1: { lead: "Law Firm SEO and Marketing in", emphasis: "New York City" },
    answer:
      "Law Pro Digital helps New York City law firms rank on Google, Google Maps and AI tools like ChatGPT borough by borough, then turns those searches into signed cases with Google and Meta ads and AI intake that replies in seconds. We work only with law firms, mainly immigration, injury and bankruptcy practices.",
    sections: [
      {
        kind: "prose",
        heading: "How do law firms rank on Google in New York City?",
        paragraphs: [
          "New York is one of the most competitive legal search markets in the country, and a single \"NYC\" page rarely wins. Firms that rank build pages and profiles for the borough and neighborhoods they serve, such as Queens, Brooklyn or the Bronx, and earn reviews and links from local sources.",
          "New York's lawyer advertising rules also apply online. Many ads must carry the words \"Attorney Advertising\" and copies must be kept, so every page and ad should be factual and reviewed before it runs.",
        ],
      },
      {
        kind: "points",
        heading: "What works for New York firms",
        items: [
          { title: "Borough pages, not one city page", text: "Searchers add the borough or neighborhood. Match it with a page and local proof." },
          { title: "Languages", text: "Spanish, Chinese, Russian, Bengali and other language pages reach clients other firms miss." },
          { title: "AI answers", text: "Clients ask ChatGPT for a lawyer in their borough. Clear, consistent firm details help AI tools name you." },
        ],
      },
    ],
    related: ["los-angeles-ca", "chicago-il"],
    guides: ["attorney-advertising-rules", "spanish-marketing-for-law-firms", "how-to-choose-a-law-firm-marketing-agency"],
    faq: [
      costFaq("New York City"),
      { q: "Do you follow New York's attorney advertising rules?", a: "Yes. We keep ads factual, add required labels and disclaimers, and never promise results. Your firm reviews every ad before it runs." },
      { q: "Which practice areas do you work with in New York?", a: "Mainly immigration, personal injury and bankruptcy, in all five boroughs." },
      aiFaq,
    ],
    closing: closing("New York City"),
    updated: "2026-12-24",
  },
  {
    slug: "los-angeles-ca",
    kind: "city",
    name: "Los Angeles",
    state: "California",
    stateCode: "CA",
    metaTitle: "Law Firm SEO & Marketing in Los Angeles, CA",
    metaDescription: "Law firm SEO and marketing in Los Angeles: Google Maps, AI search, Google Ads and AI intake for immigration and injury firms across LA County. Free audit.",
    primaryKeyword: "law firm seo los angeles",
    secondaryKeywords: ["law firm marketing los angeles", "lawyer seo los angeles", "attorney seo los angeles", "legal marketing los angeles"],
    eyebrow: "Los Angeles, CA · LA County",
    h1: { lead: "Law Firm SEO and Marketing in", emphasis: "Los Angeles, CA" },
    answer:
      "Law Pro Digital helps Los Angeles law firms rank on Google, Google Maps and AI tools like ChatGPT across LA County, then turns those searches into signed cases with Google and Meta ads and AI intake that replies in seconds. We work only with law firms, mainly immigration, injury and bankruptcy practices.",
    sections: [
      {
        kind: "prose",
        heading: "How do Los Angeles law firms win local searches?",
        paragraphs: [
          "LA County is a set of very different markets, from the San Fernando Valley to Long Beach. Firms that rank target the areas they actually serve with their own pages and profiles, rather than one page for all of Los Angeles.",
          "California tightened its lawyer advertising law in 2026 (SB 37). Social posts and messages can count as advertising, and misleading ads can lead to lawsuits, so every claim on your pages and ads needs to be true and provable.",
        ],
      },
      {
        kind: "points",
        heading: "What works for LA firms",
        items: [
          { title: "Neighborhood pages", text: "Glendale, Pasadena, the Valley and East LA searches need their own pages." },
          { title: "Spanish and other languages", text: "Spanish, Korean, Armenian and other language content reaches clients in their own words." },
          { title: "Ads judged by signed cases", text: "LA clicks are expensive. Track cost per signed client, not cost per click." },
        ],
      },
    ],
    related: ["new-york-ny", "chicago-il"],
    guides: ["law-firm-marketing-budget", "spanish-marketing-for-law-firms", "how-to-choose-a-law-firm-marketing-agency"],
    faq: [
      costFaq("Los Angeles"),
      { q: "Do you follow California's lawyer advertising rules?", a: "Yes. We keep ads factual, include required disclosures and never promise outcomes. Your firm reviews every ad before it runs." },
      { q: "Do you run Google Ads for Los Angeles law firms?", a: "Yes: search ads, call ads and Local Services Ads, reported by cost per signed client." },
      aiFaq,
    ],
    closing: closing("Los Angeles"),
    updated: "2026-12-24",
  },
  {
    slug: "chicago-il",
    kind: "city",
    name: "Chicago",
    state: "Illinois",
    stateCode: "IL",
    metaTitle: "Law Firm SEO & Marketing in Chicago, IL",
    metaDescription: "Law firm SEO and marketing in Chicago: Google Maps, AI search, ads and AI intake for immigration and injury firms in the city and suburbs. Free audit.",
    primaryKeyword: "law firm seo chicago",
    secondaryKeywords: ["attorney seo chicago", "lawyer seo chicago", "law firm marketing chicago", "legal marketing chicago"],
    eyebrow: "Chicago, IL · Cook County",
    h1: { lead: "Law Firm SEO and Marketing in", emphasis: "Chicago, IL" },
    answer:
      "Law Pro Digital helps Chicago law firms rank on Google, Google Maps and AI tools like ChatGPT in the city and the suburbs, then turns those searches into signed cases with Google and Meta ads and AI intake that replies in seconds. We work only with law firms, mainly immigration, injury and bankruptcy practices.",
    sections: [
      {
        kind: "prose",
        heading: "How do Chicago law firms rank on Google?",
        paragraphs: [
          "Chicago searches split between the city's neighborhoods and suburbs like Cicero, Evanston, Naperville and Schaumburg. Firms that rank publish a page for each area they serve and keep a Google Business Profile for each real office.",
          "Spanish and Polish are widely spoken across Chicagoland. Content and intake in those languages reach clients that English-only firms miss.",
        ],
      },
      {
        kind: "points",
        heading: "What works for Chicago firms",
        items: [
          { title: "Suburb pages", text: "Suburban searches rarely show downtown firms. A page per suburb you serve wins those clicks." },
          { title: "Reviews with detail", text: "Reviews that mention the case type and area help the map pack and AI answers." },
          { title: "Fast intake", text: "The first firm to reply usually signs the case, so answer within minutes, day or night." },
        ],
      },
    ],
    related: ["new-york-ny", "los-angeles-ca"],
    guides: ["how-to-market-a-law-firm", "how-to-get-more-google-reviews-for-a-law-firm", "law-firm-intake-speed-to-lead"],
    faq: [
      costFaq("Chicago"),
      { q: "Do you work with law firms in the Chicago suburbs?", a: "Yes. We build pages and profiles for each suburb and office you serve." },
      { q: "Which practice areas do you work with in Chicago?", a: "Mainly immigration, personal injury and bankruptcy." },
      aiFaq,
    ],
    closing: closing("Chicago"),
    updated: "2026-12-24",
  },
  {
    slug: "texas",
    kind: "state",
    name: "Texas",
    state: "Texas",
    stateCode: "TX",
    metaTitle: "Law Firm Marketing & SEO in Texas",
    metaDescription: "Law firm marketing and SEO across Texas: Houston, Dallas, Austin, San Antonio and the border. Google Maps, AI search, ads and AI intake for law firms.",
    primaryKeyword: "law firm marketing texas",
    secondaryKeywords: ["law firm seo texas", "legal marketing texas", "law firm seo agency tx"],
    eyebrow: "Texas · statewide",
    h1: { lead: "Law Firm Marketing and SEO in", emphasis: "Texas" },
    answer:
      "Law Pro Digital helps Texas law firms rank on Google, Google Maps and AI answers city by city, run Google and Meta ads in English and Spanish, and sign more cases with AI intake. We cover Houston, Dallas–Fort Worth, Austin, San Antonio and the border cities.",
    sections: [
      {
        kind: "prose",
        heading: "Texas is many markets",
        paragraphs: [
          "A firm in Sugar Land, one in Plano and one in McAllen need different plans. Clients, languages, competitors and case types change from city to city.",
          "Lawyer advertising in Texas also follows the Texas Disciplinary Rules of Professional Conduct and the State Bar's advertising review, so every ad and page should stay factual and never promise results.",
        ],
      },
    ],
    related: ["houston-tx", "dallas-tx", "austin-tx", "san-antonio-tx", "el-paso-tx", "katy-tx", "the-woodlands-tx"],
    guides: ["texas-attorney-advertising-rules", "spanish-marketing-for-law-firms", "how-to-market-a-law-firm"],
    faq: [
      { q: "Do you work with firms in every Texas city?", a: "Yes. The cities on this page have dedicated pages; other cities are covered in a custom plan." },
      { q: "Do you run Spanish campaigns in Texas?", a: "Yes: pages, ads, video and intake." },
      costFaq("Texas"),
      aiFaq,
    ],
    closing: closing("Texas"),
    updated: UPDATED,
  },
  {
    slug: "florida",
    kind: "state",
    name: "Florida",
    state: "Florida",
    stateCode: "FL",
    metaTitle: "Law Firm Marketing & SEO in Florida",
    metaDescription: "Law firm marketing and SEO across Florida: Miami, Broward, Tampa Bay and Orlando. Google Maps, AI search, ads and AI intake for immigration and injury firms.",
    primaryKeyword: "law firm marketing florida",
    secondaryKeywords: ["law firm seo florida", "law firm marketing agency florida", "attorney marketing florida", "legal marketing florida"],
    eyebrow: "Florida · statewide",
    h1: { lead: "Law Firm Marketing and SEO in", emphasis: "Florida" },
    answer:
      "Law Pro Digital helps Florida law firms rank on Google, Google Maps and AI answers, run Spanish and English campaigns, and sign more cases with AI intake. We cover Miami, Broward, Tampa Bay and Orlando.",
    sections: [
      {
        kind: "prose",
        heading: "Florida rules your marketing must follow",
        paragraphs: [
          "Florida Bar advertising rules apply to websites, ads and social posts, and many ads must be filed for review.",
          "Florida's 2023 tort reform (HB 837) also changed what injury pages should say about deadlines and fault. Pages that still describe the old rules lose trust.",
        ],
      },
    ],
    related: ["miami-fl", "tampa-fl", "orlando-fl", "st-petersburg-fl", "clearwater-fl", "fort-lauderdale-fl"],
    guides: ["florida-bar-advertising-rules", "spanish-marketing-for-law-firms", "how-to-market-a-law-firm"],
    faq: [
      { q: "Do you follow Florida Bar advertising rules?", a: "Yes. We keep ads factual, avoid outcome promises and help you with the Bar's filing requirements." },
      { q: "Do you write Spanish content for Florida firms?", a: "Yes." },
      costFaq("Florida"),
      aiFaq,
    ],
    closing: closing("Florida"),
    updated: UPDATED,
  },
];

export const cityHubHref = (slug: string) => `/law-firm-seo/${slug}/`;

export const getCityHub = (slug: string) => cityHubs.find((h) => h.slug === slug);

/** The city hub a practice-city page belongs to: the hub with the same slug first, then any hub that lists it. */
export function hubForLocation(practice: Practice, slug: string): CityHub | undefined {
  const cityHubsOnly = cityHubs.filter((h) => h.kind === "city");
  return (
    cityHubsOnly.find((h) => h.slug === slug && h.practicePages?.[practice]?.includes(slug)) ??
    cityHubsOnly.find((h) => h.practicePages?.[practice]?.includes(slug))
  );
}
