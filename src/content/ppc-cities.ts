/**
 * PPC city pages: law firm PPC and Google Ads searches that name a city, e.g. "ppc agency for lawyers tampa".
 *
 * URL: /law-firm-ppc-agency/{slug}/ (the /law-firm-ppc-agency/ service page links to every one).
 *
 * Keyword rules:
 * - City + PPC / Google Ads / paid ads → this page. City + SEO or marketing → the city hub in city-hubs.ts.
 * - Each page links to the SEO hub and the practice-city pages in the same city.
 * - Every number comes from a published case study.
 */

import type { CityHub } from "./city-hubs";
import type { Faq } from "./services";

const costFaq = (name: string): Faq => ({
  q: `How much does a law firm PPC agency cost in ${name}?`,
  a: "Our Client Generator plan is $1,500 a month plus ad spend. We set the ad budget by city, service and case type after a free audit.",
});

const lsaFaq: Faq = {
  q: "Do you manage Google Local Services Ads?",
  a: "Yes: Google Screened setup, job types, service areas, budgets and lead disputes. For one immigration firm, Local Services Ads leads cost about $29 each.",
};

const closing = (name: string) => ({
  heading: `What are your ads costing you in ${name}?`,
  text: `Get a free AI lead audit: a short video review of your Google Ads, landing pages and call handling in ${name}, with the first changes we'd make.`,
});

export const ppcCities: CityHub[] = [
  {
    slug: "tampa-fl",
    kind: "city",
    name: "Tampa",
    state: "Florida",
    stateCode: "FL",
    metaTitle: "PPC Agency for Lawyers in Tampa, FL",
    metaDescription: "PPC agency for lawyers in Tampa and St. Petersburg: Google Search, call and Local Services Ads for injury, immigration and bankruptcy firms. Free ad audit.",
    primaryKeyword: "ppc agency for lawyers tampa",
    secondaryKeywords: ["legal ppc agency tampa", "ppc agency for attorneys tampa", "law firm ppc agency tampa", "law firm ppc florida", "google ads for lawyers tampa"],
    eyebrow: "Tampa, FL · Tampa Bay",
    h1: { lead: "PPC and Google Ads for Lawyers in", emphasis: "Tampa, FL" },
    answer:
      "Law Pro Digital is a PPC agency for lawyers in Tampa, St. Petersburg and Clearwater. We run Google Search, call and Local Services Ads for injury, immigration and bankruptcy firms, track every call, and move budget each month to the campaigns with the lowest cost per signed client.",
    sections: [
      {
        kind: "prose",
        heading: "How do Tampa law firms get more from Google Ads?",
        paragraphs: [
          "Tampa Bay is one market on the map but several on Google: Tampa, St. Petersburg, Clearwater and Brandon searchers see different ads. Firms that waste less build campaigns and landing pages for the areas they actually serve, instead of one ad for all of Tampa Bay.",
          "Florida Bar rules apply to every ad, so ad copy stays factual, avoids promises and carries the disclaimers the Bar requires.",
        ],
      },
      {
        kind: "points",
        heading: "What works for Tampa firms",
        items: [
          { title: "Local Services Ads first", text: "Pay per lead, with the Google Screened badge above the regular ads." },
          { title: "A campaign per case type", text: "Car accidents, Chapter 7 and green cards each get their own ads and budget." },
          { title: "Calls answered fast", text: "AI intake replies in seconds, so paid clicks don't go to the next firm." },
        ],
      },
    ],
    practicePages: {
      "personal-injury": ["tampa-fl", "st-petersburg-fl", "clearwater-fl"],
      immigration: ["tampa-fl"],
      bankruptcy: ["tampa-fl"],
    },
    related: ["los-angeles-ca", "austin-tx"],
    guides: ["florida-bar-advertising-rules", "google-local-services-ads-for-lawyers", "law-firm-intake-speed-to-lead"],
    faq: [
      costFaq("Tampa"),
      lsaFaq,
      { q: "Do your Tampa ads follow Florida Bar rules?", a: "We keep ads factual, add the required disclaimers and never promise outcomes. Your firm approves every ad before it runs." },
    ],
    closing: closing("Tampa"),
    updated: "2026-12-24",
  },
  {
    slug: "los-angeles-ca",
    kind: "city",
    name: "Los Angeles",
    state: "California",
    stateCode: "CA",
    metaTitle: "PPC Agency for Lawyers in Los Angeles, CA",
    metaDescription: "PPC agency for lawyers in Los Angeles: Google Search, call and Local Services Ads in English and Spanish, judged by cost per signed client. Free ad audit.",
    primaryKeyword: "ppc agency for lawyers los angeles",
    secondaryKeywords: ["legal ppc agency los angeles", "ppc agency for attorneys los angeles", "law firm ppc management los angeles", "google ads for lawyers los angeles"],
    eyebrow: "Los Angeles, CA · LA County",
    h1: { lead: "PPC and Google Ads for Lawyers in", emphasis: "Los Angeles, CA" },
    answer:
      "Law Pro Digital is a PPC agency for lawyers in Los Angeles. We run Google Search, call and Local Services Ads in English and Spanish for immigration, injury and bankruptcy firms across LA County, and judge every campaign by cost per signed client, not cost per click.",
    sections: [
      {
        kind: "prose",
        heading: "How do Los Angeles law firms keep PPC costs down?",
        paragraphs: [
          "Legal clicks in Los Angeles are expensive, so the waste is in the details: ads shown in areas you don't serve, searches from job seekers, and calls no one answers. We target the parts of LA County you actually serve and block the searches that never become clients.",
          "California tightened its lawyer advertising law in 2026, so every claim in your ads and landing pages needs to be true and provable.",
        ],
      },
      {
        kind: "points",
        heading: "What works for LA firms",
        items: [
          { title: "Spanish campaigns", text: "Spanish ads and landing pages reach clients who search in Spanish." },
          { title: "Area targeting", text: "Separate campaigns for the Valley, East LA or Long Beach when you serve them." },
          { title: "Cost per signed client", text: "Budget follows signed cases, not the cheapest clicks." },
        ],
      },
    ],
    related: ["tampa-fl", "austin-tx"],
    guides: ["google-local-services-ads-for-lawyers", "spanish-marketing-for-law-firms", "law-firm-marketing-budget"],
    faq: [
      costFaq("Los Angeles"),
      lsaFaq,
      { q: "Do you run Spanish Google Ads in Los Angeles?", a: "Yes. We build Spanish ads and landing pages and route those calls to someone who speaks Spanish." },
    ],
    closing: closing("Los Angeles"),
    updated: "2026-12-24",
  },
  {
    slug: "austin-tx",
    kind: "city",
    name: "Austin",
    state: "Texas",
    stateCode: "TX",
    metaTitle: "PPC Agency for Lawyers in Austin, TX",
    metaDescription: "PPC agency for lawyers in Austin, TX: Google Search, call and Local Services Ads for injury, immigration and bankruptcy firms, tracked to signed cases.",
    primaryKeyword: "ppc agency for lawyers austin",
    secondaryKeywords: ["legal ppc agency austin", "ppc agency for attorneys austin", "law firm google ads agency austin", "personal injury lawyer google ads agency austin"],
    eyebrow: "Austin, TX · Travis County",
    h1: { lead: "PPC and Google Ads for Lawyers in", emphasis: "Austin, TX" },
    answer:
      "Law Pro Digital is a PPC agency for lawyers in Austin, Round Rock and the rest of Central Texas. We run Google Search, call and Local Services Ads for injury, immigration and bankruptcy firms, track every call, and move budget to the campaigns that sign clients.",
    sections: [
      {
        kind: "prose",
        heading: "How do Austin law firms win on Google Ads?",
        paragraphs: [
          "Austin keeps growing outward, into Round Rock, Pflugerville, Cedar Park and San Marcos. Firms that get more from their budget target the areas they serve and send each ad to a page about that service, not to the home page.",
          "Texas lawyer advertising rules apply to search ads too, so ad copy stays factual and every claim is something your firm can back up.",
        ],
      },
      {
        kind: "points",
        heading: "What works for Austin firms",
        items: [
          { title: "A page per service", text: "The ad and the landing page answer the same question." },
          { title: "Negative keywords", text: "Block job seekers, free-form searches and cases you don't take." },
          { title: "Fast intake", text: "Answer every paid call within minutes, day or night." },
        ],
      },
    ],
    practicePages: {
      "personal-injury": ["austin-tx"],
    },
    related: ["tampa-fl", "los-angeles-ca"],
    guides: ["texas-attorney-advertising-rules", "google-local-services-ads-for-lawyers", "law-firm-intake-speed-to-lead"],
    faq: [
      costFaq("Austin"),
      lsaFaq,
      { q: "Do your Austin ads follow Texas advertising rules?", a: "We keep ads factual, add the required disclaimers and never promise outcomes. Your firm approves every ad before it runs." },
    ],
    closing: closing("Austin"),
    updated: "2026-12-24",
  },
];

export const ppcCityHref = (slug: string) => `/law-firm-ppc-agency/${slug}/`;

export const getPpcCity = (slug: string) => ppcCities.find((c) => c.slug === slug);
