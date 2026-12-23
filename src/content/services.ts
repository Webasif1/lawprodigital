/**
 * Service pages. Copy is carried over from the previous lawprodigital.com
 * pages. Unverifiable figures (e.g. "5 Years Experience", "15 Law Firms",
 * "5+ Law Firms Served", "$50000+ Ad Spend Managed", unattributed percentage
 * results) and placeholder testimonials were intentionally not carried over.
 */

export type Feature = { title: string; text?: string };
export type Step = { title: string; text: string };
export type Faq = { q: string; a: string };

export type ServiceSection =
  | { kind: "features"; id: string; eyebrow?: string; heading: string; intro?: string; items: Feature[] }
  | { kind: "prose"; id: string; eyebrow?: string; heading: string; paragraphs: string[]; bullets?: string[]; closing?: string }
  | { kind: "process"; id: string; eyebrow?: string; heading: string; intro?: string; steps: Step[] }
  | { kind: "tags"; id: string; eyebrow?: string; heading: string; intro?: string; items: string[]; closing?: string }
  | { kind: "faq"; id: string; heading: string; items: Faq[] };

export type Service = {
  slug: string;
  navLabel: string;
  /** <title> (brand suffix is added by the layout template). */
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  headline: { lead: string; emphasis: string; tail: string };
  intro: string;
  /** One-line summary used in listings. */
  summary: string;
  sections: ServiceSection[];
  closing?: { heading: string; text: string };
  /** Story numbers from the case study library (src/content/source/case-studies.md). */
  relatedStories: number[];
  /** Set false to leave a narrow page out of the chatbot's service list (its prompt has a size budget). */
  inChat?: boolean;
};

export const services: Service[] = [
  {
    slug: "law-firm-seo",
    navLabel: "Law Firm SEO",
    metaTitle: "Law Firm SEO — Rank Higher & Win More Clients",
    metaDescription:
      "SEO for law firms: local SEO, Google Business Profile optimization, legal keyword research, on-page and technical SEO, content and reputation management — built for lawyers.",
    eyebrow: "Law Firm SEO",
    headline: { lead: "SEO that gets your law firm", emphasis: "found", tail: "by the clients searching for you" },
    intro:
      "Rank on page one for your legal services and local searches. Law Pro Digital builds SEO for lawyers in Immigration, Bankruptcy, Injury, Criminal, Sexual Harassment and other practice areas.",
    summary: "Rank on page one for your legal services and local searches.",
    sections: [
      {
        kind: "prose",
        id: "why",
        eyebrow: "Why it matters",
        heading: "Clients are searching Google for a lawyer right now",
        paragraphs: [
          "Legal problems are urgent, and clients turn to search first. If your firm isn’t showing up locally, you’re missing out — but the right law-firm-focused SEO strategy can change that.",
        ],
        bullets: [
          "Rank higher in local search results where clients are looking now",
          "Build trust with content that answers your clients’ toughest questions",
          "Build a strong and trustworthy online reputation",
          "Convert website visitors into paying clients",
        ],
      },
      {
        kind: "features",
        id: "services",
        eyebrow: "What’s included",
        heading: "Our SEO services for law firms",
        intro: "Law firms face unique challenges, so every engagement is built around your practice area and local market.",
        items: [
          { title: "Local SEO & Google Business Profile", text: "Optimize your profile — info, photos, posts and reviews — to boost local visibility and attract nearby clients." },
          { title: "Legal Keyword Research", text: "We identify the high-converting keywords your ideal clients are actually searching for." },
          { title: "On-Page SEO", text: "Each practice-area page is optimized to rank for the services you want more cases in — no fluff." },
          { title: "Content That Builds Authority", text: "Earn trust with clear, useful blog posts, FAQs and client-focused content that drives organic traffic." },
          { title: "Review & Reputation Management", text: "Amplify positive reviews to build credibility, improve local rankings and attract more cases." },
          { title: "Mobile & Technical SEO", text: "Your site will load fast, work on every device, and meet Google’s technical standards." },
          { title: "Authority-Boosting Backlinks", text: "Build foundational, high-quality backlinks to grow your firm’s online authority." },
          { title: "Conversion Optimization (CRO)", text: "Improve calls-to-action, contact forms and layout to turn more visitors into consultations." },
          { title: "Clear SEO Reporting", text: "Simple, transparent reports showing your growth in rankings, traffic and leads — no jargon." },
        ],
      },
      {
        kind: "tags",
        id: "specialties",
        eyebrow: "Practice areas",
        heading: "SEO built for your legal specialty",
        items: ["Immigration Lawyers", "Bankruptcy Lawyers", "Personal Injury Lawyers", "Criminal Defense Lawyers", "Sexual Harassment Lawyers"],
        closing: "Strategies are customized for your specialty and your local market.",
      },
      {
        kind: "faq",
        id: "faq",
        heading: "Frequently asked questions",
        items: [
          { q: "What is law firm SEO?", a: "Law firm SEO is the work of getting your firm found on Google, Google Maps and AI tools like ChatGPT when people search for a lawyer. It covers your Google Business Profile, practice-area pages, technical fixes, content and reviews." },
          { q: "Does SEO work for law firms?", a: "Yes, when it targets the cases you want and is measured by signed clients. For one US immigration firm, Google clicks rose 81% in about six months and organic website inquiries grew from 20 to 98 a month." },
          { q: "How much does law firm SEO cost?", a: "Our Authority Builder plan is $2,500 a month and covers SEO, AI search, Google Business Profile, content and reviews. Multi-office firms and big-city markets may need a custom plan." },
          { q: "How long does law firm SEO take?", a: "Map pack and long-tail gains often show within a few months; competitive city keywords take six to twelve months or more. In our case study, Google clicks rose 81% over about six months." },
        ],
      },
    ],
    relatedStories: [13, 12, 14],
  },
  {
    slug: "immigration-lawyer-seo",
    navLabel: "Immigration Lawyer SEO",
    metaTitle: "Immigration Lawyer SEO That Drives More Clients",
    metaDescription:
      "Immigration lawyer SEO from Law Pro Digital: local SEO, Google Business Profile, immigration keyword research, content and reputation management that help you get found by clients searching online.",
    eyebrow: "Immigration Lawyer SEO",
    headline: { lead: "Immigration lawyer SEO that", emphasis: "drives more clients", tail: "to your firm — fast" },
    intro:
      "Struggling to stand out as an immigration lawyer? Law Pro Digital specializes in SEO that helps you get found by clients actively searching online.",
    summary: "Get found by clients searching for visas, green cards, asylum and more.",
    sections: [
      {
        kind: "prose",
        id: "why",
        eyebrow: "Why it matters",
        heading: "Why SEO for immigration lawyers matters more than ever",
        paragraphs: [
          "Immigration law is complex, and clients are searching Google for answers. If your firm isn’t showing up locally, you’re missing out — but the right immigration-focused SEO strategy can change that.",
        ],
        bullets: [
          "Show up at the top when clients search for “immigration lawyer near me”",
          "Build trust with powerful content that answers your clients’ toughest questions",
          "Manage strong reviews that make prospects feel confident choosing you",
          "Outsmart your competition and grow your caseload",
        ],
      },
      {
        kind: "features",
        id: "services",
        eyebrow: "What’s included",
        heading: "Our SEO services for immigration lawyers",
        intro: "We know immigration law firms face unique challenges, so we offer services built around your specific needs:",
        items: [
          { title: "Local SEO & Google Profile", text: "Get found in local search and Google Maps with full Google Business Profile optimization — info, photos, posts, and review management." },
          { title: "Immigration Keyword Research", text: "We identify high-converting keywords your ideal immigration clients are actually searching for — visas, asylum, and more." },
          { title: "On-Page Immigration SEO", text: "Each page is optimized to rank for key services like green cards, work permits, and citizenship — no fluff." },
          { title: "Content That Educates & Converts", text: "We create blogs, FAQs, and guides that answer real client questions and drive organic traffic to your site." },
          { title: "Review & Reputation Management", text: "We help you collect real client reviews and respond professionally to build trust and improve your local rankings." },
          { title: "Mobile & Technical SEO", text: "Your site will load fast, work on every device, and meet Google’s technical standards for better search visibility." },
          { title: "Authority-Boosting Backlinks", text: "We build high-quality backlinks from trusted legal and immigration-related sites to grow your online authority." },
          { title: "Conversion Optimization (CRO)", text: "We improve your site’s calls-to-action, contact forms, and layout to turn more visitors into real consultations." },
          { title: "Clear SEO Reporting", text: "Get simple, transparent SEO reports showing your growth in rankings, traffic, and leads — no jargon, just results." },
        ],
      },
    ],
    relatedStories: [12, 14, 6],
  },
  {
    slug: "law-firm-ppc-agency",
    navLabel: "Law Firm PPC",
    metaTitle: "Law Firm PPC Agency: Google Ads for Lawyers",
    metaDescription:
      "Law firm PPC agency for Google Search, call and Local Services Ads, judged by signed clients. One immigration firm got 15,788 clicks at $0.22 from one ad.",
    eyebrow: "Law Firm PPC",
    headline: { lead: "Google Ads that bring", emphasis: "signed clients", tail: "to law firms" },
    intro:
      "Law Pro Digital is a law firm PPC agency. We run Google Search, call and Local Services Ads for immigration, injury and bankruptcy firms, and judge every campaign by cost per signed client. For one multi-office immigration firm, one search ad brought 15,788 clicks at $0.22 each.",
    summary: "Capture ready-to-hire clients with smart ad campaigns.",
    sections: [
      {
        kind: "prose",
        id: "why",
        eyebrow: "Qualified leads & growth",
        heading: "A law firm PPC agency that turns ad spend into cases",
        paragraphs: [
          "Stop wasting your ad budget and start generating high-value cases with a trusted law firm PPC agency. We specialize in transforming every advertising dollar into qualified leads, predictable case flow, and measurable ROI.",
          "Generic digital marketing won’t grow your law practice effectively. You need a specialized law firm PPC agency that truly understands the legal industry — including compliance requirements, tough competition, and what motivates legal clients to take action.",
          "At Law Pro Digital, we’re more than just a PPC company for law firms. We’re your strategic marketing partner, dedicated to maximizing every click, call, and case.",
        ],
      },
      {
        kind: "prose",
        id: "results",
        eyebrow: "What it produced",
        heading: "What our PPC did for one immigration firm",
        paragraphs: [
          "For a multi-office US immigration firm, one search ad brought 15,788 clicks at $0.22 each, the best call ad reached a 12.2% click-through rate, and search leads cost $17 to $164, depending on city and service.",
          "Google Local Services Ads added 24 leads for $699, about $29 each. Run together with Meta ads and fast intake, the firm grew from 79 to an average of 115 signed clients a month.",
        ],
      },
      {
        kind: "features",
        id: "services",
        eyebrow: "Our services",
        heading: "Our law firm PPC services",
        intro: "End-to-end law firm PPC services that cover every major platform and campaign type.",
        items: [
          { title: "Google Search Ads", text: "Capture high-intent clients the moment they’re searching for legal help." },
          { title: "Google Display Ads", text: "Build brand awareness and retarget potential clients across the web." },
          { title: "PPC Landing Pages", text: "Convert more visitors with pages designed for legal conversion rates." },
          { title: "Google Local Service Ads", text: "Win the top local results and get phone calls from nearby prospects." },
          { title: "Facebook Advertising", text: "Reach your ideal audience where they spend their time." },
          { title: "Instagram Campaigns", text: "Showcase your expertise with eye-catching visuals." },
          { title: "LinkedIn Advertising", text: "Target business clients and referral partners with precision." },
          { title: "YouTube Video Ads", text: "Build trust and authority through video content." },
        ],
      },
      {
        kind: "tags",
        id: "industries",
        eyebrow: "Law firms we help",
        heading: "Industries we help",
        items: ["Bankruptcy Lawyer", "Immigration Lawyer", "Personal Injury Lawyer", "Criminal Defense Lawyer", "Business Lawyer", "Family Lawyer", "Divorce Lawyer"],
      },
      {
        kind: "process",
        id: "process",
        eyebrow: "How we work",
        heading: "We keep it simple — and powerful",
        steps: [
          { title: "Discovery & Audit", text: "We analyze your current PPC campaigns (or build new ones from scratch) and identify untapped opportunities." },
          { title: "Strategy", text: "Every law firm gets its own plan based on their goals, competition, and location." },
          { title: "Execution", text: "Our experts handle ad creation, landing page design, keyword research, tracking, and compliance." },
          { title: "Ongoing Management", text: "We continually optimize bids, ads, and targeting to maximize your ROI — so you get better results every month." },
          { title: "Transparent Reporting", text: "Detailed analytics show exactly how many leads you’re getting and where your investment is going." },
        ],
      },
      {
        kind: "prose",
        id: "choose",
        eyebrow: "Choose us",
        heading: "Why choose our law firm PPC agency?",
        paragraphs: ["Choosing the right law firm PPC agency can make all the difference. Here’s why attorneys trust us:"],
        bullets: [
          "100% focus on law firm PPC marketing — no distractions, just results.",
          "Deep understanding of legal advertising rules for safe, compliant campaigns.",
          "Data-driven decisions powered by advanced analytics.",
          "Complete transparency: clear communication, no hidden fees.",
        ],
      },
      {
        kind: "faq",
        id: "faq",
        heading: "Frequently asked questions",
        items: [
          { q: "Do Google Ads work for law firms?", a: "Yes, for people ready to hire right now, if every call is tracked and the budget follows signed cases instead of clicks. Google Local Services Ads also work well: for one bankruptcy firm, $1,855 produced 14 qualified leads at $132 each." },
          { q: "What makes your law firm PPC agency different?", a: "We specialize solely in law firm PPC services with deep legal industry knowledge and tested strategies built for attorneys’ needs." },
          { q: "Do you manage all types of lawyer PPC advertising?", a: "Yes! From Google Search Ads to Facebook and YouTube campaigns, we handle all major platforms for lawyers." },
          { q: "How quickly can I see results?", a: "Ads can bring calls in the first week. Knowing which campaigns sign clients takes a month or two of tracked data, and that's when we start moving budget." },
          { q: "How much does PPC cost for a law firm?", a: "Our Client Generator plan is $1,500 a month plus ad spend. For one immigration firm, search leads cost $17 to $164 and Local Services Ads leads about $29." },
          { q: "Local Services Ads or Google Search Ads?", a: "For local practices, start with Local Services Ads: you pay per lead and show above the regular ads. Add search ads for more volume or specific case types." },
          { q: "Is my ad spend transparent?", a: "Yes. The ad accounts are in your firm's name, and the monthly scorecard shows spend, leads and signed clients by campaign." },
        ],
      },
    ],
    relatedStories: [2, 3, 5],
  },
  {
    slug: "facebook-instagram-ads-for-law-firms",
    navLabel: "Facebook & Instagram Ads",
    metaTitle: "Facebook & Instagram Ads for Law Firms | Meta Ads for Lawyers",
    metaDescription:
      "Meta Ads for law firms, judged on signed clients. 117 campaigns for a multi-office immigration firm produced 15,738 conversations and leads at $4.36 each.",
    eyebrow: "Facebook & Instagram Ads",
    headline: { lead: "Meta Ads that turn", emphasis: "conversations", tail: "into signed clients" },
    intro:
      "Messaging-first Facebook and Instagram campaigns, organized by office and by service, and measured every month against the clients your firm actually signs.",
    summary: "Messaging-first Meta campaigns, judged on signed clients.",
    sections: [
      {
        kind: "prose",
        id: "results",
        eyebrow: "What it produced",
        heading: "15,738 conversations and leads in nine months",
        paragraphs: [
          "For a multi-office US immigration law firm, 117 Meta campaigns produced 15,738 conversations and lead-form leads between February and October 2026, at $4.36 each. In the months with office-level data, the four US offices signed one client for roughly every 21 ad conversations.",
          "The ads didn’t work because they were clever. They worked because each campaign answered one specific question for one office, opened a conversation in Messenger or WhatsApp, and was judged on whether that conversation became a signed client.",
        ],
      },
      {
        kind: "features",
        id: "services",
        eyebrow: "What we run",
        heading: "What’s included",
        items: [
          { title: "Messaging-first campaigns", text: "Ads that open a Messenger or WhatsApp conversation, so prospects ask their question instead of filling in a form." },
          { title: "A campaign per office and service", text: "Separate campaigns for each office and each high-demand service, so budget follows what each one signs." },
          { title: "Attorney-led video creative", text: "Short, clear videos with your attorney on camera, built for how people scroll on Facebook and Instagram." },
          { title: "Rapid-response campaigns", text: "When a Visa Bulletin or policy update lands, campaigns answering the new question go live within days." },
          { title: "Lead forms and AI follow-up", text: "Instant forms connected to your intake, with an AI assistant that replies in seconds, day or night." },
          { title: "Budget by signed client", text: "We move spend to the offices and services with the lowest cost per signed client, not the cheapest lead." },
          { title: "Monthly scorecard", text: "From ad conversation to signed client, by office and service, with the next steps for the coming month." },
        ],
      },
      {
        kind: "prose",
        id: "cost",
        eyebrow: "Cost per lead vs cost per client",
        heading: "The cheapest leads aren’t the cheapest clients",
        paragraphs: [
          "In the same firm, the office with the most expensive ad conversations ($10.44 each) had the lowest Meta spend per signed client ($56). An office with cheaper conversations ($7.01) cost $264 per client.",
          "That’s why every campaign we run reports on signed clients. Budgeting by cost per lead would have moved money in exactly the wrong direction.",
        ],
      },
      {
        kind: "tags",
        id: "campaigns",
        eyebrow: "Campaign types",
        heading: "Campaigns we’ve run for immigration firms",
        items: ["EB-2 NIW", "Asylum", "Naturalization (N-400)", "K-1 fiancé visas", "I-485 green cards", "Religious-worker visas", "Denied-case reviews", "Visa Bulletin updates", "Free webinars"],
        closing: "We also support bankruptcy and personal injury firms.",
      },
      {
        kind: "process",
        id: "process",
        eyebrow: "How we work",
        heading: "From audit to scale",
        steps: [
          { title: "Free AI lead audit", text: "We review your current ads, pages and what happens when a prospect messages you after hours." },
          { title: "Tracking first", text: "Conversations, forms and calls are tagged by office and service before any budget goes up." },
          { title: "Launch and test", text: "Small budgets per service and market, with video-led creative." },
          { title: "Scale what signs", text: "Budget moves to the campaigns with the lowest cost per signed client." },
        ],
      },
      {
        kind: "faq",
        id: "faq",
        heading: "Frequently asked questions",
        items: [
          {
            q: "Do Facebook ads work for law firms?",
            a: "They can, when they’re built around conversations and judged on signed clients. For one multi-office immigration firm, 117 Meta campaigns produced 15,738 conversations and leads in nine months, and the US offices signed about one client for every 21 conversations.",
          },
          {
            q: "How much should a law firm spend on Meta Ads?",
            a: "It depends on your offices, services and how many new clients you can take on. We start with small tests per service, then move budget to whatever has the lowest cost per signed client. Our Client Generator plan is $1,500 a month plus ad spend.",
          },
          {
            q: "Are Facebook and Instagram ads allowed for lawyers?",
            a: "Yes, but your state bar’s advertising rules still apply. We write ads that stay factual and never promise case outcomes.",
          },
          {
            q: "What does an immigration lead cost on Meta?",
            a: "In one firm’s 2026 campaigns it ranged from $3.23 per contact for naturalization (N-400) to $9.74 for I-485 green cards. Niche services with a clear audience were consistently cheaper.",
          },
        ],
      },
    ],
    closing: {
      heading: "See what your Meta Ads could be doing",
      text: "Get a free AI lead audit: a short video review of your ads, pages and after-hours follow-up, with the first changes we’d make.",
    },
    relatedStories: [2, 3, 4],
  },
  {
    slug: "law-firm-advertising-agency",
    inChat: false,
    navLabel: "Paid Media",
    metaTitle: "Law Firm Advertising Agency: Paid Media for Lawyers",
    metaDescription:
      "Law firm advertising agency for Google, Local Services, Meta and YouTube ads. One media plan, with budget moved each month to what signs clients. Free audit.",
    eyebrow: "Paid media for law firms",
    headline: { lead: "Ad spend that turns into", emphasis: "signed cases", tail: "" },
    intro:
      "Law Pro Digital is a law firm advertising agency. We plan, buy and manage paid media for immigration, injury and bankruptcy firms: Google Search and Local Services Ads, Facebook and Instagram, YouTube and retargeting. Every month, budget moves to the channels with the lowest cost per signed client.",
    summary: "One media plan across Google, Meta and YouTube, judged on signed clients.",
    sections: [
      {
        kind: "prose",
        id: "results",
        eyebrow: "What it produced",
        heading: "From 79 to 115 signed clients a month",
        paragraphs: [
          "For a multi-office US immigration firm, we ran Meta ads, Google Search Ads and Google Local Services Ads as one plan. Signed clients grew from 79 to an average of 115 a month.",
          "Each channel did a different job. Meta ads opened conversations at $4.36 each. Search ads caught people looking today, with the lowest cost per lead at $17. Local Services Ads cost about $29 a lead and showed at the top of Google 99.47% of the time.",
        ],
      },
      {
        kind: "features",
        id: "channels",
        eyebrow: "Media we buy",
        heading: "Where your ads run",
        intro: "We pick channels by where your clients are and what each one costs per signed case.",
        items: [
          { title: "Google Search Ads", text: "Ads for people searching for a lawyer right now, one campaign per service." },
          { title: "Google Local Services Ads", text: "Pay-per-lead listings with the Google Screened badge, above the regular ads." },
          { title: "Facebook and Instagram (Meta)", text: "Messaging-first ads that open a Messenger or WhatsApp conversation." },
          { title: "YouTube video ads", text: "Attorney-led videos for people still deciding which firm to call." },
          { title: "Retargeting", text: "Ads that bring back visitors who read your page but didn't call." },
          { title: "Microsoft (Bing) Ads", text: "Cheaper search clicks from the same search campaigns, where volume allows." },
        ],
      },
      {
        kind: "prose",
        id: "media-plan",
        eyebrow: "Media buying",
        heading: "How we decide where the money goes",
        paragraphs: [
          "People who need a lawyer today search on Google, so Search and Local Services Ads come first. People who are still deciding scroll Facebook, Instagram and YouTube, so video and messaging ads keep your firm in front of them. Retargeting catches the ones who visited and left.",
          "The budget follows signed clients, not cheap leads. In one firm, the office with the most expensive ad conversations ($10.44 each) had the lowest ad spend per signed client ($56), while cheaper conversations elsewhere cost $264 per client.",
        ],
      },
      {
        kind: "process",
        id: "process",
        eyebrow: "How we work",
        heading: "From audit to a monthly media plan",
        steps: [
          { title: "Free ad audit", text: "We review your current ads, landing pages and what happens when a lead calls or messages after hours." },
          { title: "Tracking first", text: "Calls, forms and chats are tagged by channel, office and service before any budget goes up." },
          { title: "Media plan", text: "A budget split by channel and service, with small tests before anything scales." },
          { title: "Weekly management", text: "Bids, negative keywords, audiences and ad creative, checked every week." },
          { title: "Monthly scorecard", text: "Spend, leads and signed clients by channel, and where the budget moves next." },
        ],
      },
      {
        kind: "tags",
        id: "practices",
        eyebrow: "Law firms we help",
        heading: "Practice areas we advertise for",
        items: ["Immigration", "Personal injury", "Bankruptcy", "Family law", "Criminal defense"],
        closing: "Most of our ad work is for immigration, injury and bankruptcy firms.",
      },
      {
        kind: "faq",
        id: "faq",
        heading: "Frequently asked questions",
        items: [
          {
            q: "What does a law firm advertising agency do?",
            a: "It plans where your ad budget goes, builds and runs the campaigns, tracks every call and form, and reports what each channel produced. We report on signed clients, not clicks or impressions.",
          },
          {
            q: "Which ads work best for law firms?",
            a: "It depends on the practice area. People who need a lawyer today use Google, so Search and Local Services Ads usually come first. Meta and YouTube work for people who are still deciding. For one immigration firm, Meta conversations cost $4.36 and Local Services Ads leads cost about $29.",
          },
          {
            q: "Should a law firm run Google Ads or Facebook ads?",
            a: "Usually both, for different people. Google reaches people searching now; Facebook and Instagram reach people before they search. We start with small tests on each and move budget to the one with the lowest cost per signed client.",
          },
          {
            q: "How much should a law firm spend on advertising?",
            a: "Enough for each campaign to learn, and no more than your intake can answer. Our Client Generator plan is $1,500 a month plus ad spend, and we set the ad budget per channel after the audit.",
          },
          {
            q: "Do your ads follow bar advertising rules?",
            a: "We keep every ad factual, add the disclaimers your state requires and never promise case outcomes. Your firm approves each ad before it runs.",
          },
        ],
      },
    ],
    closing: {
      heading: "See where your ad budget is going",
      text: "Get a free AI lead audit: a short video review of your ads, landing pages and after-hours follow-up, with the first changes we'd make.",
    },
    relatedStories: [18, 2, 3],
  },
  {
    slug: "google-ads-for-immigration-lawyers",
    inChat: false,
    navLabel: "Immigration Google Ads",
    metaTitle: "Google Ads for Immigration Lawyers: Search and LSA",
    metaDescription:
      "Google Ads for immigration lawyers: a search campaign per service, call ads and Local Services Ads, judged by signed clients. One ad got clicks at $0.22.",
    eyebrow: "Google Ads for immigration lawyers",
    headline: { lead: "Immigration clients from", emphasis: "Google Ads", tail: "that sign" },
    intro:
      "We run Google Ads for immigration lawyers: a Search campaign for each service, call ads and Google Local Services Ads with the Google Screened badge. For one multi-office firm, one search ad brought 15,788 clicks at $0.22 each, and Local Services Ads leads cost about $29.",
    summary: "Search, call and Local Services Ads for immigration firms.",
    sections: [
      {
        kind: "prose",
        id: "results",
        eyebrow: "What it produced",
        heading: "What Google Ads did for one immigration firm",
        paragraphs: [
          "For a multi-office US immigration firm, one search ad brought 15,788 clicks at $0.22 each, the best call ad reached a 12.2% click-through rate, and the lowest cost per lead was $17, in Atlanta. Search leads ranged from $17 to $164, depending on city and service.",
          "Local Services Ads for green card, asylum and deportation cases produced 24 leads for $699, about $29 each, and showed at the top of Google 99.47% of the time.",
        ],
      },
      {
        kind: "features",
        id: "services",
        eyebrow: "What we run",
        heading: "What's included",
        items: [
          { title: "A campaign per service", text: "Green cards, asylum, naturalization and removal defense each get their own ads and budget." },
          { title: "A landing page per service", text: "One clear action per page, so the ad and the page answer the same question." },
          { title: "Local Services Ads", text: "Google Screened setup, job types, service areas and lead disputes." },
          { title: "Call ads and call tracking", text: "Every call is recorded by campaign, so you see which ads bring real cases." },
          { title: "Negative keywords", text: "A growing list that blocks job seekers, free-form searches and do-it-yourself filers." },
          { title: "Spanish and other languages", text: "Ads and landing pages in the language your clients search in." },
        ],
      },
      {
        kind: "prose",
        id: "honest",
        eyebrow: "When Google isn't the answer",
        heading: "Google Ads need a page and budget that can learn",
        paragraphs: [
          "In one firm's early tests, search clicks cost $3.45 and a Google lead campaign cost $21.40 per lead, while Meta conversations cost $4.36. We kept most of the budget on Meta and kept testing Google in small amounts.",
          "That's why we start with a strong landing page, call tracking and a small test per service, then scale the campaigns that sign clients.",
        ],
      },
      {
        kind: "tags",
        id: "campaigns",
        eyebrow: "Campaign types",
        heading: "Immigration services we advertise",
        items: ["Green cards (I-485)", "Asylum", "Naturalization (N-400)", "Deportation and removal defense", "Family petitions", "EB-2 NIW", "K-1 fiancé visas"],
      },
      {
        kind: "faq",
        id: "faq",
        heading: "Frequently asked questions",
        items: [
          {
            q: "Are Google Ads worth it for immigration lawyers?",
            a: "They can be, with a page per service and every call tracked. For one firm, search leads cost $17 to $164 and Local Services Ads leads about $29. Compare channels on cost per signed client, not cost per click.",
          },
          {
            q: "Should immigration lawyers use Local Services Ads?",
            a: "Yes, if you can pass Google Screened checks. You pay per lead, not per click, and your firm shows above the regular ads. One immigration firm paid about $29 per lead.",
          },
          {
            q: "Do you run Google Ads in Spanish?",
            a: "Yes. We build Spanish ads and landing pages, and route those leads to someone who speaks Spanish.",
          },
          {
            q: "How much does it cost?",
            a: "Our Client Generator plan is $1,500 a month plus ad spend. We set the ad budget per service after a free audit.",
          },
        ],
      },
    ],
    closing: {
      heading: "See what your Google Ads could be doing",
      text: "Get a free AI lead audit: a short video review of your Google Ads, landing pages and call handling, with the first changes we'd make.",
    },
    relatedStories: [18, 16, 10],
  },
  {
    slug: "ppc-for-personal-injury-lawyers",
    inChat: false,
    navLabel: "Injury Lawyer PPC",
    metaTitle: "PPC for Personal Injury Lawyers: Google and Meta Ads",
    metaDescription:
      "PPC for personal injury lawyers: Google Search, call and Local Services Ads, plus Meta retargeting, tracked from click to signed case. Get a free ad audit.",
    eyebrow: "PPC for personal injury lawyers",
    headline: { lead: "More injury cases from", emphasis: "every ad dollar", tail: "" },
    intro:
      "We run PPC for personal injury lawyers: Google Search and call ads for people who just had an accident, Local Services Ads for a verified spot at the top of Google, and Meta ads that bring back visitors who didn't call. Every campaign is tracked to signed cases, not clicks.",
    summary: "Google, Local Services and Meta ads for injury firms.",
    sections: [
      {
        kind: "prose",
        id: "why",
        eyebrow: "Why injury PPC is different",
        heading: "Expensive clicks need fast intake",
        paragraphs: [
          "Personal injury clicks are some of the most expensive in legal advertising, and injured people often call several firms in the same hour. A campaign can look fine on cost per click and still lose cases to the firm that answers first.",
          "So we build injury campaigns around the call: call ads, call tracking by campaign, and AI intake that replies in seconds, day or night.",
        ],
      },
      {
        kind: "features",
        id: "services",
        eyebrow: "What we run",
        heading: "What's included",
        items: [
          { title: "Search ads by case type", text: "Car, truck, motorcycle and slip-and-fall cases each get their own ads and budget." },
          { title: "Call ads", text: "Ads that ring your intake line from the search results." },
          { title: "Local Services Ads", text: "Google Screened setup and lead disputes for wrong-fit calls." },
          { title: "Meta retargeting", text: "Facebook and Instagram ads for people who visited but didn't call." },
          { title: "Negative keywords", text: "Blocks searches for jobs, free forms and cases you don't take." },
          { title: "Spanish campaigns", text: "Ads, landing pages and intake in Spanish." },
        ],
      },
      {
        kind: "prose",
        id: "budget",
        eyebrow: "Where to start",
        heading: "Start where intent is highest",
        paragraphs: [
          "We start with Local Services Ads and tightly matched search keywords for the case types you want most, in the areas you serve. Broader keywords and Meta come later, once calls are tracked and intake is fast.",
          "Every month you see spend, calls, qualified cases and signed cases by campaign, and where the budget moves next.",
        ],
      },
      {
        kind: "process",
        id: "process",
        eyebrow: "How we work",
        heading: "From audit to scale",
        steps: [
          { title: "Free ad audit", text: "We review your ads, landing pages and how fast your firm answers a new call." },
          { title: "Tracking first", text: "Calls and forms are tagged by campaign and case type before budget goes up." },
          { title: "Launch small", text: "Local Services Ads and exact search terms for your top case types." },
          { title: "Scale what signs", text: "Budget moves to the campaigns with the lowest cost per signed case." },
        ],
      },
      {
        kind: "faq",
        id: "faq",
        heading: "Frequently asked questions",
        items: [
          {
            q: "Does PPC work for personal injury lawyers?",
            a: "It can, if calls are answered fast and every campaign is judged by signed cases. Injury clicks are expensive, so we start with Local Services Ads and the case types you want most.",
          },
          {
            q: "Google Ads or Local Services Ads for injury firms?",
            a: "Most injury firms should run both. Local Services Ads charge per lead and sit at the top of Google; search and call ads let you choose case types and keywords.",
          },
          {
            q: "Do Facebook ads work for personal injury lawyers?",
            a: "Mostly for retargeting and brand videos. People rarely plan an injury case, so we use Meta to bring back visitors and keep your attorney familiar.",
          },
          {
            q: "How much does PPC cost for a personal injury firm?",
            a: "Our Client Generator plan is $1,500 a month plus ad spend. We set the ad budget by case type and city after a free audit.",
          },
        ],
      },
    ],
    closing: {
      heading: "See what your injury ads are missing",
      text: "Get a free AI lead audit: a short video review of your ads, landing pages and call handling, with the first changes we'd make.",
    },
    relatedStories: [18, 3, 16],
  },
  {
    slug: "local-services-ads-management",
    inChat: false,
    navLabel: "Local Services Ads",
    metaTitle: "Local Services Ads Management for Law Firms",
    metaDescription:
      "Google Local Services Ads management for law firms: Google Screened setup, budgets, lead disputes and call tracking. One immigration firm paid about $29 a lead.",
    eyebrow: "Local Services Ads management",
    headline: { lead: "Calls from the", emphasis: "top of Google", tail: "" },
    intro:
      "Law Pro Digital provides Local Services Ads management for law firms: Google Screened verification, service areas, job types, budgets, lead disputes and call tracking. A bankruptcy firm turned $1,855 into 14 leads at about $132 each, and an immigration firm paid about $29 a lead.",
    summary: "Google Screened setup, budgets and lead disputes.",
    sections: [
      {
        kind: "prose",
        id: "results",
        eyebrow: "What it produced",
        heading: "Leads from the first month",
        paragraphs: [
          "For a Maryland bankruptcy firm, Local Services Ads turned $1,855 into 14 charged leads in the first month, about $132 each, for Chapter 7 cases worth $1,750 to $4,500.",
          "For a multi-office immigration firm, Local Services Ads for green card, asylum and deportation cases brought 24 leads for $699, about $29 each, and showed at the top of Google 99.47% of the time.",
        ],
      },
      {
        kind: "features",
        id: "services",
        eyebrow: "What we manage",
        heading: "What's included",
        items: [
          { title: "Google Screened setup", text: "We prepare the profile, licenses and documents Google asks for." },
          { title: "Job types and service areas", text: "Only the cases and areas you want, so you don't pay for the wrong calls." },
          { title: "Budget and bidding", text: "Weekly budget checks so the ads run all month." },
          { title: "Lead disputes", text: "We flag wrong-fit leads and send them to Google for credit." },
          { title: "Reviews", text: "A simple process to ask happy clients for reviews, which helps your ranking." },
          { title: "Call tracking", text: "Every lead logged and matched to signed clients in your monthly scorecard." },
        ],
      },
      {
        kind: "prose",
        id: "vs-search",
        eyebrow: "Local Services Ads vs search ads",
        heading: "Pay per lead, not per click",
        paragraphs: [
          "Search ads charge for every click, even when no one calls. Local Services Ads charge only for leads, show above the regular ads and carry the Google Screened badge.",
          "For local practices, we usually start with Local Services Ads and add search ads where you need more volume or specific case types.",
        ],
      },
      {
        kind: "faq",
        id: "faq",
        heading: "Frequently asked questions",
        items: [
          {
            q: "How much do Local Services Ads cost for lawyers?",
            a: "You pay per lead, and the price depends on your city and practice area. In our accounts, leads cost about $29 for an immigration firm and about $132 for a bankruptcy firm.",
          },
          {
            q: "How long does Google Screened verification take?",
            a: "Usually a few weeks, depending on how fast licenses and background checks are cleared. We prepare everything Google asks for so it doesn't stall.",
          },
          {
            q: "Can you dispute bad leads?",
            a: "Yes. We review leads every week and dispute the ones that don't fit, such as spam or cases you don't take.",
          },
          {
            q: "What does management cost?",
            a: "Local Services Ads are part of our Client Generator plan, $1,500 a month plus ad spend.",
          },
        ],
      },
    ],
    closing: {
      heading: "Is your firm at the top of Google?",
      text: "Get a free AI lead audit: a short video showing how your firm appears in Local Services Ads and on Google Maps, with the first fixes we'd make.",
    },
    relatedStories: [17, 18],
  },
  {
    slug: "ai-search-optimization-for-lawyers",
    navLabel: "AI Search (AEO/GEO)",
    metaTitle: "AI Search Optimization for Lawyers | AEO & GEO for Law Firms",
    metaDescription:
      "Get your law firm recommended by ChatGPT, Google AI Overviews and Bing. Answer-first content that grew one immigration firm’s Google clicks 81% and doubled its ChatGPT visitors.",
    eyebrow: "AI Search (AEO/GEO)",
    headline: { lead: "Get your firm", emphasis: "recommended", tail: "by ChatGPT and Google" },
    intro:
      "More clients now ask ChatGPT, Google’s AI Overviews and Bing which lawyer to call. Answer engine optimization (AEO) and generative engine optimization (GEO) help make sure the answer includes your firm.",
    summary: "Show up when clients ask ChatGPT and Google’s AI.",
    sections: [
      {
        kind: "prose",
        id: "results",
        eyebrow: "What it produced",
        heading: "+81% Google clicks and twice the ChatGPT visitors",
        paragraphs: [
          "Between December 2025 and May 2026, a US immigration firm’s Google clicks rose 81% (3,770 to 6,810 a month), its average position improved from 13 to 8, and monthly visitors from ChatGPT more than doubled (170 to 366).",
          "A mid-2026 website migration caused a dip, which we’re actively recovering. We publish that part too, because it’s what happens in real SEO.",
        ],
      },
      {
        kind: "features",
        id: "services",
        eyebrow: "What we do",
        heading: "What’s included",
        items: [
          { title: "AI visibility check", text: "We ask ChatGPT, Google and Bing the questions your clients ask, and record whether your firm comes up." },
          { title: "Answer-first service pages", text: "Key pages rewritten so the first lines answer the question directly, the way AI tools quote them." },
          { title: "FAQ content from real questions", text: "Content built around the questions prospects actually ask your intake team." },
          { title: "Consistent firm details everywhere", text: "One entity description, matching profiles and structured data, so AI tools know exactly who you are." },
          { title: "Schema markup", text: "Organization, FAQ, article and breadcrumb data on every page." },
          { title: "Google Business Profile", text: "Optimized profiles for each office, which feed both Maps and AI answers." },
          { title: "Monthly AI referral tracking", text: "Visits from ChatGPT, Bing and other AI tools tracked next to Google, every month." },
        ],
      },
      {
        kind: "prose",
        id: "organic",
        eyebrow: "Inquiries you don’t pay for",
        heading: "From 20 to 98 free website inquiries a month",
        paragraphs: [
          "Answer-first content for Google and AI search also grew a multi-office immigration firm’s organic website inquiries from 20 in May 2026 to 98 in July, and they held above 80 a month after that.",
        ],
      },
      {
        kind: "process",
        id: "process",
        eyebrow: "How we work",
        heading: "How AI search optimization works",
        steps: [
          { title: "Check what AI says today", text: "Part of your free AI lead audit: how ChatGPT, Google and Maps describe your firm right now." },
          { title: "Fix the foundations", text: "Firm details, schema, Google profiles and the pages AI tools pull from." },
          { title: "Publish answer-first content", text: "Service pages and FAQs that answer real client questions in the first lines." },
          { title: "Track and report", text: "Google clicks, positions and AI referrals in your monthly scorecard." },
        ],
      },
      {
        kind: "faq",
        id: "faq",
        heading: "Frequently asked questions",
        items: [
          { q: "How do I get my law firm to show up in ChatGPT?", a: "Make your firm easy to verify and quote: answer-first service pages, the same name, address and services everywhere on the web, FAQ and Organization schema, and an active Google Business Profile. Then track ChatGPT referrals every month." },
          { q: "How do I rank my law firm in Google’s AI Overviews?", a: "AI Overviews quote pages that already rank and answer the question clearly in the first lines. Write H2s as the questions clients ask, answer each in 40 to 60 words with a specific fact, and add FAQ schema." },
          {
            q: "What is AEO and GEO for law firms?",
            a: "Answer engine optimization (AEO) and generative engine optimization (GEO) make your firm’s content easy for AI tools like ChatGPT and Google’s AI Overviews to find, trust and quote. It builds on SEO, with more focus on direct answers, consistent firm details and structured data.",
          },
          {
            q: "Can you guarantee ChatGPT will recommend my firm?",
            a: "No one can guarantee that. What we can do is make your firm’s information clear, consistent and easy to quote, and track AI referrals every month so you can see the trend.",
          },
          {
            q: "Is AI search optimization different from SEO?",
            a: "It overlaps a lot. Good SEO is the foundation; AI search adds answer-first formatting, consistent firm details across the web, and tracking of AI referrals. Our Authority Builder plan covers both.",
          },
          {
            q: "How long does it take?",
            a: "In our case study, Google clicks rose 81% over about six months. Timelines depend on your site, your competition and how much content you already have.",
          },
        ],
      },
    ],
    closing: {
      heading: "Does ChatGPT recommend your firm?",
      text: "Find out in your free AI lead audit: a short video showing how your firm appears on Google, Maps and ChatGPT, and what we’d fix first.",
    },
    relatedStories: [12, 14, 13],
  },
  {
    slug: "website-design",
    navLabel: "Website Design",
    metaTitle: "Law Firm Website Design That Converts Visitors Into Clients",
    metaDescription:
      "Law Pro Digital delivers expert website design for law firms, combining legal industry expertise with advanced SEO strategies to attract and convert clients effectively.",
    eyebrow: "Website Design",
    headline: { lead: "Crafting exceptional", emphasis: "websites", tail: "for law firms" },
    intro:
      "Law Pro Digital delivers expert website design for law firms, combining legal industry expertise with advanced SEO strategies to attract and convert clients effectively.",
    summary: "Turn visitors into paying clients.",
    sections: [
      {
        kind: "features",
        id: "why",
        eyebrow: "Why it matters",
        heading: "Why specialized website design for lawyers matters",
        intro:
          "Unlike generic website services, lawyer website design requires a nuanced understanding of both legal industry standards and client expectations. Our designs are crafted to deliver results.",
        items: [
          { title: "Highlight Legal Expertise", text: "Showcase your firm’s areas of expertise clearly and authoritatively." },
          { title: "Legal Compliance", text: "Ensure compliance with legal marketing ethics and guidelines." },
          { title: "Client-Focused Navigation", text: "Clear navigation built for potential clients seeking legal counsel." },
          { title: "Trust Signals", text: "Attorney bios, credentials, and third-party endorsements." },
          { title: "Local Search Optimization", text: "Capture relevant local client traffic effectively." },
        ],
      },
      {
        kind: "prose",
        id: "custom",
        eyebrow: "Custom design",
        heading: "Customized designs reflecting your firm’s unique identity",
        paragraphs: [
          "Our team collaborates closely with your firm to create a custom website that embodies your brand, legal philosophy, and service offerings. Every element — from typography and color palette to content structure — is designed to project authority and instill client confidence.",
          "Mobile-first approach for optimal viewing experience: we ensure your website looks perfect on any device, enhancing user experience and accessibility for clients.",
          "Legal marketing compliance & ethical design: we ensure your website adheres to legal marketing best practices, maintaining ethical standards.",
        ],
      },
      {
        kind: "prose",
        id: "cost",
        eyebrow: "Transparent pricing",
        heading: "Transparent website design cost for law firms",
        paragraphs: ["Every law firm has unique needs, so we give you a personalized quote based on your specific requirements and goals. Your investment reflects:"],
        bullets: [
          "The complexity of your site’s design and functionality",
          "Content development including attorney profiles and practice area descriptions",
          "SEO integration built for legal keywords",
          "Post-launch support and maintenance",
        ],
        closing:
          "We offer scalable packages from affordable basic sites to comprehensive digital platforms customized for larger firms or multi-practice offices. No obligation — free consultation included.",
      },
      {
        kind: "features",
        id: "approaches",
        eyebrow: "By practice area",
        heading: "Design approaches for every practice",
        items: [
          { title: "Personal Injury Law Firm", text: "Modern, client-focused design with integrated case evaluation forms and attorney spotlights." },
          { title: "Corporate Law Practice", text: "Professional, sophisticated design emphasizing expertise in business law and corporate transactions." },
          { title: "Family Law Attorneys", text: "Compassionate, approachable design with emphasis on trust and understanding for sensitive legal matters." },
        ],
      },
      {
        kind: "prose",
        id: "choose",
        eyebrow: "Choose us",
        heading: "Hire a trusted law firm website design expert",
        paragraphs: ["Choosing the right partner for your lawyer website design is critical. Law Pro Digital offers the expertise and dedication your firm deserves."],
        bullets: [
          "Experience working exclusively with legal professionals",
          "A comprehensive approach combining design, SEO, and content strategy",
          "Commitment to legal marketing compliance and ethical standards",
          "Responsive client service ensuring your vision becomes reality",
        ],
      },
      {
        kind: "faq",
        id: "faq",
        heading: "Frequently asked questions",
        items: [
          { q: "How much does a law firm website cost?", a: "It depends on the number of pages, practice areas and languages. A single-practice site costs far less than a multi-office, multilingual one. We give a fixed quote after a free call, and custom website design is included in our $5,000 Market Dominance plan." },
          { q: "What features should a high-quality lawyer website include?", a: "Clear attorney profiles, practice area pages, trust signals (awards, certifications), responsive design, fast load times, and SEO-friendly architecture." },
          { q: "How long does it take to develop a law firm website?", a: "Typically 6 to 8 weeks from initial consultation to launch, depending on complexity." },
          { q: "Can you redesign my existing website while maintaining SEO rankings?", a: "Yes. We follow best practices to ensure no loss of search engine equity during redesigns." },
          { q: "Are your websites compliant with legal advertising regulations?", a: "Absolutely. We ensure all content meets jurisdiction-specific ethical guidelines." },
        ],
      },
    ],
    relatedStories: [14, 12, 1],
  },
  {
    slug: "social-media-marketing",
    navLabel: "Social Media Marketing",
    metaTitle: "Social Media Marketing for Law Firms",
    metaDescription:
      "Law Pro Digital helps law firms grow through strategic, trust-building social media marketing tailored to legal professionals — Facebook, Instagram, LinkedIn, YouTube and more.",
    eyebrow: "Social Media Marketing",
    headline: { lead: "Building a powerful", emphasis: "social media", tail: "presence for law firms" },
    intro: "Law Pro Digital helps law firms grow through strategic, trust-building social media marketing built for legal professionals.",
    summary: "Build real connections with potential clients online.",
    sections: [
      {
        kind: "features",
        id: "why",
        eyebrow: "Why Law Pro Digital",
        heading: "Why choose Law Pro Digital for your law firm’s social media marketing",
        intro:
          "Navigating social media as a law firm requires expert precision and professionalism. Our custom strategies ensure your message reaches the right audience — compliant, credible, and impactful.",
        items: [
          { title: "Specialized Focus", text: "We cater specifically to lawyers and law firms, including bankruptcy, immigration, personal injury, criminal defense, family, and divorce lawyers." },
          { title: "Customized Strategy", text: "Every law firm is different. We create a personalized social media marketing strategy built around your practice areas and goals." },
          { title: "Comprehensive Management", text: "From content creation to ongoing social media marketing management, we handle every aspect so you can focus on your clients." },
          { title: "Data-Driven Campaigns", text: "Our targeted social media marketing campaigns use analytics and insights to maximize your ROI." },
          { title: "Trusted Consultant", text: "As your dedicated social media marketing consultant, we provide expert guidance to keep your firm ahead of trends and compliant with industry standards." },
        ],
      },
      {
        kind: "prose",
        id: "platforms",
        eyebrow: "Every major platform",
        heading: "Our social media marketing services for law firms",
        paragraphs: [
          "We help law firms grow on every major platform. Use Facebook for trust-building and updates, Instagram for storytelling and testimonials, and LinkedIn for professional networking. Share legal insights on Twitter, visual content on Pinterest, and build authority with educational videos on YouTube.",
        ],
      },
      {
        kind: "features",
        id: "specialties",
        eyebrow: "Legal specialties",
        heading: "Targeted solutions for key legal specialties",
        intro: "Our social media marketing services are uniquely designed to address the needs of various law practices.",
        items: [
          { title: "Bankruptcy Lawyers", text: "Educate clients on debt relief options and financial recovery through clear posts and videos." },
          { title: "Immigration Lawyers", text: "Share success stories and updates on immigration law changes to build trust." },
          { title: "Personal Injury Lawyers", text: "Promote client victories and injury prevention tips to attract potential claimants." },
          { title: "Criminal Defense Lawyers", text: "Highlight defense strategies and legal rights awareness campaigns." },
          { title: "Family & Divorce Lawyers", text: "Provide compassionate insights and guidance on sensitive family matters." },
        ],
      },
      {
        kind: "process",
        id: "process",
        eyebrow: "Our process",
        heading: "Our process, from strategy to success",
        steps: [
          { title: "Discovery & Consultation", text: "Understand your firm’s goals, target audience, and current social media presence." },
          { title: "Strategy Development", text: "Design a customized roadmap incorporating keyword-rich content aligned with your practice areas." },
          { title: "Content Creation", text: "Develop engaging posts, videos, infographics, and ads optimized for each platform." },
          { title: "Campaign Execution", text: "Launch targeted campaigns focusing on lead generation and brand awareness." },
          { title: "Ongoing Management & Reporting", text: "Continuously monitor performance, refine strategies, and provide transparent reports." },
        ],
      },
    ],
    closing: {
      heading: "Ready to grow your law firm with expert social media marketing?",
      text: "As a social media marketing agency specializing in law firms, Law Pro Digital is here to help you build authority, attract quality leads, and enhance client engagement across all major platforms.",
    },
    relatedStories: [7, 15, 2],
  },
  {
    slug: "video-marketing-for-law-firms",
    navLabel: "Video Marketing",
    metaTitle: "Video Marketing for Law Firms",
    metaDescription:
      "Law Pro Digital creates impactful video marketing for law firms — meet-the-lawyer, explainer, Q&A, attorney bio and brand videos — to build trust, boost visibility, and attract more clients.",
    eyebrow: "Video Marketing",
    headline: { lead: "", emphasis: "Video marketing", tail: "that builds trust for law firms" },
    intro: "Law Pro Digital creates impactful video marketing for law firms to build trust, boost visibility, and attract more clients.",
    summary: "Build trust and authority through video content.",
    sections: [
      {
        kind: "features",
        id: "types",
        eyebrow: "What we make",
        heading: "Types of law firm marketing videos",
        intro: "We create a diverse range of video content built for different marketing goals.",
        items: [
          { title: "Meet-the-Lawyer Videos", text: "Personalize your firm by introducing attorneys to potential clients." },
          { title: "Explainer Videos", text: "Simplify complex legal topics to educate and inform your audience." },
          { title: "Client Testimonials", text: "Build credibility with authentic stories from satisfied clients." },
          { title: "Short Videos", text: "Capture attention quickly on social media platforms with concise messages." },
          { title: "Question and Answer Videos", text: "Address common legal questions to position your firm as a helpful resource." },
          { title: "Attorney Biography Video", text: "Highlight qualifications, experience, and unique value propositions of each lawyer." },
          { title: "Brand Video", text: "Communicate your firm’s mission, values, and personality to create a strong brand identity." },
        ],
      },
      {
        kind: "prose",
        id: "platforms",
        eyebrow: "Distribution",
        heading: "Best platforms for video marketing",
        paragraphs: [
          "We help law firms maximize reach and engagement by using top-performing video platforms. From educational content on YouTube and creative short-form videos on TikTok, to targeted campaigns on Facebook, engaging visuals on Instagram, and authority-building content on LinkedIn — we craft custom video strategies for every audience.",
        ],
      },
      {
        kind: "tags",
        id: "industries",
        eyebrow: "Law firms we help",
        heading: "Industries we help",
        intro: "Our video marketing services cater to the specific needs of various law specialties:",
        items: ["Bankruptcy Lawyers", "Immigration Lawyers", "Personal Injury Lawyers", "Criminal Defense Lawyers", "Family Lawyers", "Divorce Lawyers"],
        closing: "We understand the nuances of marketing in each area and create videos that effectively address client concerns and highlight your expertise.",
      },
      {
        kind: "prose",
        id: "choose",
        eyebrow: "Choose us",
        heading: "Why choose Law Pro Digital for your video marketing?",
        paragraphs: [
          "We’re a dedicated video marketing company for law firms, offering custom strategies, pro-level production, legal industry expertise, and full-service management to boost your online presence with data-driven results.",
        ],
      },
      {
        kind: "process",
        id: "process",
        eyebrow: "Our process",
        heading: "Bringing your law firm’s story to life",
        steps: [
          { title: "Consultation & Strategy", text: "Understand your firm’s objectives and target audience." },
          { title: "Creative Development", text: "Scriptwriting, storyboarding, and concept design." },
          { title: "Content Creation", text: "Production." },
          { title: "Distribution & Promotion", text: "Sharing videos strategically on relevant platforms to maximize visibility." },
          { title: "Performance Analysis", text: "Tracking engagement metrics and refining campaigns for better results." },
        ],
      },
    ],
    closing: {
      heading: "Ready to grow your law firm’s marketing with video?",
      text: "Partner with Law Pro Digital, the video marketing agency for law firms. Let us help you create powerful videos that engage clients and grow your practice.",
    },
    relatedStories: [15, 7, 1],
  },
  {
    slug: "bankruptcy-law-firm-marketing",
    navLabel: "Bankruptcy Marketing",
    metaTitle: "Bankruptcy Law Firm Marketing: More Chapter 7 & 13 Cases",
    metaDescription:
    "Bankruptcy law firm marketing that signs cases: Google Local Services Ads, local SEO, AI search and fast intake. One Maryland firm got 14 LSA leads at $132 each.",
    eyebrow: "Bankruptcy Law Firm Marketing",
    headline: { lead: "More", emphasis: "bankruptcy cases", tail: "from Google" },
    intro:
    "People facing debt search quietly, often at night, and they hire the firm that explains things clearly and answers first. We build the website, Google presence and intake that make your bankruptcy firm that firm.",
    summary: "Google LSA, local SEO and intake for bankruptcy firms.",
    sections: [
      {
        kind: "prose",
        id: "answer",
        eyebrow: "The short answer",
        heading: "How do bankruptcy attorneys get more clients?",
        paragraphs: [
          "Bankruptcy attorneys get the most cases from Google: Local Services Ads at the top of the page, a strong Google Business Profile in the map pack, and clear pages that answer private questions about the house, the car and wage garnishment. Fast follow-up decides the rest.",
          "For Chambers Law Firm, a bankruptcy firm in Annapolis, Maryland, we rebuilt the website, social media and Google Local Services Ads over six months. In one month, $1,855 in LSA spend produced 14 qualified leads at $132 each.",
        ],
      },
      {
        kind: "features",
        id: "services",
        eyebrow: "What’s included",
        heading: "What we do for bankruptcy firms",
        items: [
          { title: "Google Local Services Ads", text: "Pay per lead, with the Google Screened badge above the regular ads. Our main channel for bankruptcy cases." },
          { title: "Local SEO and Google Business Profile", text: "Your firm in the map pack for searches like “bankruptcy lawyer near me”, with posts, photos, reviews and Q&A." },
          { title: "Answer-first practice pages", text: "Chapter 7, Chapter 13, wage garnishment, foreclosure and car repossession pages that answer the question in the first lines." },
          { title: "AI search (AEO/GEO)", text: "Debt clients ask ChatGPT first. Clear, consistent pages and schema help AI tools name your firm." },
          { title: "Website rebuild", text: "A fast, plain-English site with click-to-call and booking on every page." },
          { title: "AI intake", text: "Every inquiry gets a reply in seconds, day or night, with the consultation booked into your calendar." },
          { title: "Monthly scorecard", text: "Leads, booked consultations and signed cases, by channel, every month." },
        ],
      },
      {
        kind: "prose",
        id: "why",
        eyebrow: "Why it works",
        heading: "Why bankruptcy clients choose the clearest firm",
        paragraphs: [
          "Bankruptcy search results are crowded with directories and large firms. A local firm with plain answers, real reviews and a fast reply can win the case even with a smaller budget.",
          "Bankruptcy clients rarely want to talk first. They read, compare and ask AI tools at night. The firm whose page answers “Will I lose my house?” in the first two lines gets the call in the morning.",
        ],
        bullets: [
          "Chapter 7 vs Chapter 13 explained in plain English",
          "Costs and payment plans stated up front",
          "Private questions answered: house, car, wages, credit",
          "One-tap call, text and booking",
        ],
      },
      {
        kind: "process",
        id: "process",
        eyebrow: "How we work",
        heading: "From free audit to signed cases",
        steps: [
          { title: "Free AI lead audit", text: "A video review of your Google ranking, map listing, LSA profile, website and after-hours response." },
          { title: "Fix the foundations", text: "Website, Google Business Profile, LSA verification, tracking and intake." },
          { title: "Launch and test", text: "Local Services Ads and answer-first pages go live; we test which case types sign best." },
          { title: "Scale what signs", text: "Budget moves to the services and areas with the lowest cost per signed case." },
        ],
      },
      {
        kind: "faq",
        id: "faq",
        heading: "Frequently asked questions",
        items: [
          { q: "How do bankruptcy attorneys get clients?", a: "Mostly from Google: Local Services Ads, the map pack and clear practice pages, plus referrals. For one Maryland bankruptcy firm, Local Services Ads produced 14 qualified leads at $132 each in one month." },
          { q: "Do Google Local Services Ads work for bankruptcy lawyers?", a: "They can. You pay per lead instead of per click, and your firm appears above the regular ads with the Google Screened badge. In our case study, $1,855 in LSA spend produced 14 qualified leads." },
          { q: "How much does bankruptcy law firm marketing cost?", a: "Our plans start at $1,500 a month plus ad spend, and we build custom packages around your caseload and budget. We set the budget on the free call, based on how many new cases you can take on." },
          { q: "Can you market both Chapter 7 and Chapter 13?", a: "Yes. We build separate pages and campaigns for each, because the people searching for them have different questions and budgets." },
        ],
      },
    ],
    closing: {
      heading: "Want more bankruptcy cases next month?",
      text: "Get a free AI lead audit: a short video review of your Google presence, LSA setup and follow-up, with the first changes we’d make.",
    },
    relatedStories: [17, 13, 14],
  },
  {
    slug: "personal-injury-lawyer-seo",
    navLabel: "Injury Lawyer SEO",
    metaTitle: "Personal Injury Lawyer SEO: Rank on Google and Maps",
    metaDescription:
    "Personal injury lawyer SEO for car, truck and slip-and-fall cases: local SEO, Google Maps, answer-first pages and AI search, measured by signed cases.",
    eyebrow: "Personal Injury Lawyer SEO",
    headline: { lead: "Injury cases from Google,", emphasis: "not billboards", tail: "" },
    intro:
    "Big injury firms buy TV and billboards. Smaller firms win on Google: the map pack near the office, case-type pages that answer real questions, and AI answers that name the firm.",
    summary: "Rank for car, truck and injury searches near your office.",
    sections: [
      {
        kind: "prose",
        id: "answer",
        eyebrow: "The short answer",
        heading: "How does SEO help a personal injury firm?",
        paragraphs: [
          "Personal injury SEO puts your firm in front of people searching right after an accident: “car accident lawyer near me”, “truck accident attorney [city]”, “what to do after a crash”. It builds steady case flow that doesn’t stop when the ad budget runs out.",
          "The same answer-first method grew a US law firm’s Google clicks 81% in about six months (3,770 to 6,810 a month) and doubled its visitors from ChatGPT.",
        ],
      },
      {
        kind: "features",
        id: "services",
        eyebrow: "What’s included",
        heading: "What our personal injury SEO covers",
        items: [
          { title: "Google Maps and local SEO", text: "Your Google Business Profile ranked in the map pack for searches near your office, with reviews, posts and photos." },
          { title: "Case-type pages", text: "Car, truck, motorcycle, pedestrian, slip-and-fall and wrongful death pages, each answering what victims ask." },
          { title: "City and suburb pages", text: "Real local pages for the cities you serve, with local roads, hospitals and courts, never a template with the city swapped." },
          { title: "AI search (AEO/GEO)", text: "Answer-first content and schema so ChatGPT and Google’s AI Overviews can name your firm." },
          { title: "Technical SEO", text: "Fast, mobile-first pages that Google can crawl and index without problems." },
          { title: "Reviews and reputation", text: "A steady review system, because reviews drive both map rankings and the decision to call." },
          { title: "Reporting by signed case", text: "Rankings and traffic, plus the calls and cases they produced, every month." },
        ],
      },
      {
        kind: "prose",
        id: "local",
        eyebrow: "Where small firms win",
        heading: "Win the suburbs before the big city",
        paragraphs: [
          "Ranking for “personal injury lawyer Houston” takes years. Ranking in the suburbs around your office often takes months, because Google favors the closest relevant firm in the map pack.",
          "Start with the cities where you can win, build real local pages and reviews there, then expand.",
        ],
      },
      {
        kind: "faq",
        id: "faq",
        heading: "Frequently asked questions",
        items: [
          { q: "How long does SEO take for a personal injury firm?", a: "Expect early movement in the map pack within a few months and stronger organic rankings in six to twelve. In our case study, Google clicks rose 81% over about six months. Timelines depend on your competition and your site." },
          { q: "How much does personal injury SEO cost?", a: "Our Authority Builder plan is $2,500 a month and covers SEO, AI search, Google Business Profile, content and reviews. Larger markets may need a custom plan." },
          { q: "Is SEO better than Google Ads for injury lawyers?", a: "They do different jobs. Ads bring cases this month; SEO lowers your cost per case over time. Most firms we work with run both and move budget to whatever signs cheapest." },
          { q: "Can you get my injury firm recommended by ChatGPT?", a: "No one can guarantee it, but clear answer-first pages, consistent firm details and schema make your firm easier for AI tools to find and quote. We track AI referrals every month." },
        ],
      },
    ],
    closing: {
      heading: "Where does your firm rank today?",
      text: "Get a free AI lead audit: a short video of how your firm shows up on Google, Maps and ChatGPT, and what we’d fix first.",
    },
    relatedStories: [12, 13, 14],
  },
  {
    slug: "law-firm-lead-generation",
    navLabel: "Lead Generation",
    metaTitle: "Law Firm Lead Generation: Your Own Leads, Not Shared",
    metaDescription:
    "Law firm lead generation that sends leads only to your firm: Meta and Google Ads, Local Services Ads, SEO and AI intake, measured by cost per signed client.",
    eyebrow: "Law Firm Lead Generation",
    headline: { lead: "Leads that come only to", emphasis: "your firm", tail: "" },
    intro:
    "Bought leads are often sold to several firms at once. We build your own lead flow from ads, Google and AI search, so every inquiry is yours and every dollar is measured to a signed client.",
    summary: "Your own leads from ads, Google and AI search.",
    sections: [
      {
        kind: "prose",
        id: "answer",
        eyebrow: "The short answer",
        heading: "What is legal lead generation?",
        paragraphs: [
          "Legal lead generation is any system that brings people who need a lawyer to your firm: ads, search, referrals or a lead seller. The difference that matters is whether the lead is yours alone and whether it becomes a signed client.",
          "For a multi-office immigration firm, 117 Meta campaigns produced 15,738 conversations and leads at $4.36 each, and the US offices signed about one client for every 21 conversations.",
        ],
      },
      {
        kind: "features",
        id: "sources",
        eyebrow: "Where the leads come from",
        heading: "The lead sources we build for law firms",
        items: [
          { title: "Facebook and Instagram ads", text: "Messaging-first campaigns that open a conversation on Messenger or WhatsApp.", },
          { title: "Google Ads", text: "Search ads for people ready to hire, with call tracking on every number." },
          { title: "Google Local Services Ads", text: "Pay-per-lead ads at the very top of Google. 14 leads at $132 each for one bankruptcy firm." },
          { title: "Google Maps", text: "A ranked Google Business Profile. One firm’s profiles produced 1,053 calls in seven months." },
          { title: "SEO and AI search", text: "Free inquiries from Google and ChatGPT. One firm went from 20 to 98 organic website inquiries a month." },
          { title: "AI intake", text: "Replies in seconds, day or night, so fewer leads go to the next firm." },
        ],
      },
      {
        kind: "prose",
        id: "cost",
        eyebrow: "Cost per lead vs cost per client",
        heading: "The cheapest leads aren’t the cheapest clients",
        paragraphs: [
          "In one firm, the office with the most expensive ad conversations ($10.44 each) had the lowest ad spend per signed client ($56). An office with cheaper conversations ($7.01) cost $264 per client.",
          "That’s why we report on signed clients, not leads. Budgeting by cost per lead would have moved money the wrong way.",
        ],
      },
      {
        kind: "tags",
        id: "practices",
        eyebrow: "Practice areas",
        heading: "Lead generation by practice area",
        items: ["Immigration leads", "Personal injury leads", "Bankruptcy leads", "Asylum and deportation defense", "EB-2 NIW and work visas", "Naturalization (N-400)"],
        closing: "Each practice area gets its own campaigns, because each one signs at a different cost.",
      },
      {
        kind: "faq",
        id: "faq",
        heading: "Frequently asked questions",
        items: [
          { q: "How do lawyers get leads?", a: "From five main sources: Google search and Maps, Local Services Ads, Facebook and Instagram ads, referrals, and paid lead sellers. Leads from your own campaigns come only to your firm; bought leads are often shared." },
          { q: "Is buying leads legal for lawyers?", a: "In many states it is allowed with limits, but rules on paying for referrals differ by state bar. Check your state’s rules, or build your own lead flow so the question never comes up." },
          { q: "What does a law firm lead cost?", a: "It depends on the practice area and channel. In one immigration firm’s 2026 Meta campaigns it ranged from $3.23 per contact for naturalization to $9.74 for I-485 green cards." },
          { q: "How fast can you start sending leads?", a: "Paid campaigns can produce inquiries within days of launch. SEO and AI search take months but lower your cost per client over time." },
        ],
      },
    ],
    closing: {
      heading: "Want leads only your firm receives?",
      text: "Get a free AI lead audit: we review your current lead sources and show where your next signed clients can come from.",
    },
    relatedStories: [3, 2, 14],
  },
  {
    slug: "local-seo-for-law-firms",
    navLabel: "Local SEO",
    metaTitle: "Local SEO for Law Firms: Rank in the Google Map Pack",
    metaDescription:
    "Local SEO for law firms: Google Business Profile, map pack rankings, reviews and local pages. One firm’s profiles produced 1,053 calls in seven months.",
    eyebrow: "Local SEO for Law Firms",
    headline: { lead: "More calls from", emphasis: "Google Maps", tail: "" },
    intro:
    "When someone searches for a lawyer near them, Google shows three firms on a map before any website. Local SEO puts your firm in those three spots.",
    summary: "Rank in the map pack and get more calls.",
    sections: [
      {
        kind: "prose",
        id: "answer",
        eyebrow: "The short answer",
        heading: "How do law firms rank in the Google map pack?",
        paragraphs: [
          "Google ranks local results on three things: relevance (does your profile match the search), distance (how close you are to the searcher) and prominence (reviews, links and mentions). You can’t move your office, but you can win relevance and prominence.",
          "For a multi-office immigration firm, optimized Google Business Profiles produced 1,053 calls in seven months, with calls up 75%, direction requests up 71% and a top-5 map ranking.",
        ],
      },
      {
        kind: "features",
        id: "services",
        eyebrow: "What’s included",
        heading: "Our local SEO for law firms",
        items: [
          { title: "Google Business Profile setup", text: "The right primary category, every service listed, accurate hours and real photos of your office and team." },
          { title: "Weekly posts and Q&A", text: "Regular updates that keep the profile active and answer the questions people ask before calling." },
          { title: "Review system", text: "A simple, ethical way to ask every satisfied client for a review, and a reply to every review." },
          { title: "Name, address and phone everywhere", text: "The same business details on your site, profile and directories, so Google trusts the listing." },
          { title: "Local pages", text: "A real page for each city or suburb you serve, linked from your profile." },
          { title: "Call tracking", text: "Every call from Maps tracked, so you know which office and listing produce cases." },
        ],
      },
      {
        kind: "prose",
        id: "gbp",
        eyebrow: "Google Business Profile",
        heading: "Is a Google Business Profile worth it for a law firm?",
        paragraphs: [
          "Yes. It’s free, it appears before the website results, and for many firms it is the largest source of phone calls. In our case study, one office’s calls from its profile rose 3.8 times.",
        ],
      },
      {
        kind: "faq",
        id: "faq",
        heading: "Frequently asked questions",
        items: [
          { q: "How do I get my law firm on Google Maps?", a: "Create and verify a Google Business Profile at your office address, choose the right primary category (for example “Immigration attorney”), list every service, add photos and start collecting reviews." },
          { q: "How long does it take to rank in the map pack?", a: "Often a few months in suburbs and smaller cities, longer in big city centers. Steady reviews and an active profile matter more than a sudden push." },
          { q: "Can a law firm with no office rank on Google Maps?", a: "A Google Business Profile needs a real address where you meet clients or a service area. Virtual offices often get suspended, so we don’t recommend them." },
          { q: "How do I get more Google reviews for my law firm?", a: "Ask every satisfied client at the moment the case goes well, send a direct review link, and reply to every review. Never offer anything in return, and follow your state bar’s rules." },
        ],
      },
    ],
    closing: {
      heading: "Where does your firm show on the map?",
      text: "Get a free AI lead audit: a short video of your map ranking, profile and reviews, with the first fixes we’d make.",
    },
    relatedStories: [13, 12, 17],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export const serviceHref = (slug: string) => `/${slug}/`;

/** slug → menu label. Small enough to hand to client components (the WhatsApp links). */
export const serviceLabels: Record<string, string> = Object.fromEntries(services.map((s) => [s.slug, s.navLabel]));
