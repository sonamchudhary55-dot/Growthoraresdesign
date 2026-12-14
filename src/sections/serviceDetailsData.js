const makeEntry = (tagline, highlights, scope, faqs) => ({
  tagline,
  highlights,
  scope,
  faqs,
});

const DEFAULT_FAQS = (name) => [
  [
    `How soon can we get started with ${name}?`,
    `After a quick discovery call and audit, we share a clear plan and timeline within 48 hours so execution can begin right away.`,
  ],
  [
    "Will I retain full ownership of all accounts and assets?",
    "Yes. All websites, ad accounts, domains, analytics, and creative files stay in your name with full admin access.",
  ],
  [
    "Are there any long-term lock-in contracts?",
    "No. Our engagements run month-to-month with transparent deliverables and plain-language reporting.",
  ],
];

export const SERVICE_DETAILS = {
  "Website Development": makeEntry(
    "Fast, mobile-friendly websites and landing pages engineered to turn visitors into qualified enquiries.",
    ["Mobile-First UI", "Speed Optimised", "GA4 & Pixel Ready"],
    [
      "Conversion-focused layout & responsive design",
      "Fast page speeds and Core Web Vitals tuning",
      "WhatsApp, call & enquiry form integration",
      "On-page SEO structure and schema setup",
      "GA4 & Meta Pixel conversion tracking",
      "Post-launch support and handover",
    ],
    DEFAULT_FAQS("Website Development")
  ),
  "SEO & Organic Growth": makeEntry(
    "Search-focused pages, technical fixes, and authority building so high-intent buyers find you on Google.",
    ["Technical SEO", "Buyer-Intent Keywords", "Monthly Reporting"],
    [
      "Full technical SEO audit and crawl fixes",
      "Keyword mapping around buyer intent",
      "On-page optimisation and internal linking",
      "Google Business Profile & local citations",
      "Authority backlinks and brand mentions",
      "Monthly ranking and enquiry reporting",
    ],
    DEFAULT_FAQS("SEO & Organic Growth")
  ),
  "Digital Marketing": makeEntry(
    "SEO, paid ads, social media, and content planned together around your budget and growth stage.",
    ["Full-Funnel Strategy", "Tracked Enquiries", "Single Monthly Report"],
    [
      "Channel mix tailored to budget and goals",
      "Search & Meta lead-generation campaigns",
      "SEO and content compounding in parallel",
      "Landing page & enquiry flow optimisation",
      "GA4, Meta Pixel & call attribution",
      "Monthly review call with clear next steps",
    ],
    DEFAULT_FAQS("Digital Marketing")
  ),
  "Mobile App Development": makeEntry(
    "Android and iOS apps planned around real customer workflows, speed, and reliable launch support.",
    ["iOS & Android", "Clean UX Flows", "Launch & Support"],
    [
      "Feature scoping and user flow planning",
      "UI/UX wireframes and interactive screens",
      "Native or cross-platform mobile builds",
      "API, payment & notification integration",
      "QA testing across screen sizes",
      "Play Store & App Store launch support",
    ],
    DEFAULT_FAQS("Mobile App Development")
  ),
  "Branding & Graphic Design": makeEntry(
    "Consistent logos, brand guidelines, and marketing creatives across web, social, and print.",
    ["Brand Identity", "Ad Creatives", "Print & Digital Kits"],
    [
      "Logo design and visual identity system",
      "Typography, colour palette & usage guide",
      "Social media & performance ad creatives",
      "Brochures, decks & visiting cards",
      "Packaging & event collateral support",
      "Editable source files handed over",
    ],
    DEFAULT_FAQS("Branding & Graphic Design")
  ),
  "UI/UX Design": makeEntry(
    "Clear interfaces, wireframes, and user journeys that make websites and apps effortless to use.",
    ["User Flows", "Interactive Prototypes", "Conversion Focused"],
    [
      "User research & information architecture",
      "Low- and high-fidelity wireframes",
      "Design systems and reusable components",
      "Mobile & desktop responsive screens",
      "Interactive Figma prototypes",
      "Developer-ready handoff specs",
    ],
    DEFAULT_FAQS("UI/UX Design")
  ),
  "E-Commerce Solutions": makeEntry(
    "Online stores built for smooth product discovery, secure checkout, and easy order management.",
    ["Storefront Setup", "Payment & Shipping", "Conversion Tracking"],
    [
      "Catalogue & product page architecture",
      "Cart, checkout & payment gateway setup",
      "Shipping partner & tax rule integration",
      "Mobile speed & conversion optimisation",
      "Order & inventory management workflows",
      "Analytics & remarketing pixel setup",
    ],
    DEFAULT_FAQS("E-Commerce Solutions")
  ),
  "AI & Business Automation": makeEntry(
    "Practical automation for lead follow-ups, WhatsApp routing, and scheduled reporting.",
    ["Instant Follow-Ups", "CRM Routing", "Scheduled Reports"],
    [
      "Lead capture & CRM auto-sync workflows",
      "WhatsApp & email automated sequences",
      "AI-assisted enquiry triage & FAQs",
      "Scheduled performance summary reports",
      "Internal task & notification automation",
      "Team training and documentation",
    ],
    DEFAULT_FAQS("AI & Business Automation")
  ),
  "Custom Software": makeEntry(
    "Tailored dashboards, CRMs, and business tools built around how your team actually operates.",
    ["Custom Workflows", "Dashboards & Portals", "Ongoing Support"],
    [
      "Requirement discovery & system architecture",
      "Custom web apps, CRMs & client portals",
      "Role-based access and data security",
      "Third-party API & billing integrations",
      "Automated testing and staging rollout",
      "Post-launch maintenance & iterations",
    ],
    DEFAULT_FAQS("Custom Software")
  ),
  "Social Media Management": makeEntry(
    "Monthly content calendars, posts, reels, and active page management across your core channels.",
    ["Content Calendar", "Reels & Posts", "Multi-Platform"],
    [
      "Monthly content strategy & calendar",
      "Custom post, carousel & reel design",
      "Captions, hooks & hashtag planning",
      "Instagram, Facebook & LinkedIn management",
      "Comment & DM response guidelines",
      "Monthly reach & engagement review",
    ],
    DEFAULT_FAQS("Social Media Management")
  ),
  "Event Management": makeEntry(
    "End-to-end promotion and coordination support for business launches, summits, and brand events.",
    ["Launch Promotion", "Lead Capture", "Coordination"],
    [
      "Event branding & digital invite assets",
      "Landing page & registration tracking",
      "Paid & organic pre-event promotion",
      "Speaker & schedule collateral design",
      "On-ground coordination support",
      "Post-event follow-up campaigns",
    ],
    DEFAULT_FAQS("Event Management")
  ),
  "Educational Solutions": makeEntry(
    "Digital growth systems for schools, coaching institutes, and training brands focused on admissions.",
    ["Admission Leads", "Course Pages", "Institute Branding"],
    [
      "Admission campaign strategy (Meta & Google)",
      "Course & batch enquiry landing pages",
      "Local SEO for campus & city searches",
      "Student testimonial & reel creatives",
      "WhatsApp & CRM lead routing",
      "Seasonal intake reporting",
    ],
    DEFAULT_FAQS("Educational Solutions")
  ),
  "Content Creation": makeEntry(
    "Blogs, landing page copy, scripts, and brand creatives written for buyers first and search second.",
    ["SEO Copywriting", "Video Scripts", "Brand Voice"],
    [
      "Website & landing page conversion copy",
      "Search-structured blog articles",
      "Reels, YouTube & ad video scripts",
      "Case studies & customer stories",
      "Email newsletters & nurture sequences",
      "Editorial calendar & keyword alignment",
    ],
    DEFAULT_FAQS("Content Creation")
  ),
  "Digital Consulting": makeEntry(
    "Practical, plain-language guidance on which channels, budgets, and priorities fit your business stage.",
    ["Channel Audit", "Budget Roadmap", "Actionable Plan"],
    [
      "Audit of website, SEO & ad accounts",
      "Competitor & market positioning review",
      "90-day channel and budget roadmap",
      "Tracking & attribution gap analysis",
      "In-house team & vendor alignment",
      "Follow-up strategy check-ins",
    ],
    DEFAULT_FAQS("Digital Consulting")
  ),
  "SEO Services": makeEntry(
    "Keyword research, technical fixes, search-focused pages, and authority building for real buyer traffic.",
    ["Technical SEO", "On-Page & Content", "Authority Building"],
    [
      "Technical crawl & speed fixes",
      "Buyer-intent keyword research",
      "Service page & blog optimisation",
      "Internal linking architecture",
      "Off-page authority & local citations",
      "Monthly traffic & enquiry reporting",
    ],
    DEFAULT_FAQS("SEO Services")
  ),
  "AEO and GEO": makeEntry(
    "Structured content, FAQs, and schema so Google, ChatGPT, Gemini, and Perplexity cite your brand.",
    ["AI Answer Ready", "Schema Markup", "Entity Authority"],
    [
      "Question-led content architecture",
      "Structured FAQ & organisation schema",
      "Clear entity & service positioning",
      "Citation and brand mention building",
      "AI search visibility audits",
      "Ongoing content updates",
    ],
    DEFAULT_FAQS("AEO and GEO")
  ),
  "Meta Ads": makeEntry(
    "Facebook and Instagram lead forms, WhatsApp, and sales campaigns with tight creative testing.",
    ["Lead Forms & WhatsApp", "Creative Testing", "ROAS & CPL Focus"],
    [
      "Audience & offer strategy",
      "Static, carousel & reel ad creatives",
      "Instant lead forms & WhatsApp routing",
      "Pixel & Conversions API tracking",
      "Weekly creative & bid optimisation",
      "Transparent CPL & lead quality reports",
    ],
    DEFAULT_FAQS("Meta Ads")
  ),
  "Google Ads Management": makeEntry(
    "Search, Display, YouTube, and Performance Max campaigns built to capture active buyer demand.",
    ["High-Intent Search", "Negative Keywords", "Conversion Tracking"],
    [
      "Account & keyword intent restructuring",
      "Ad copy & extension optimisation",
      "Negative keyword & placement hygiene",
      "Landing page conversion alignment",
      "GA4 & offline conversion tracking",
      "Weekly budget & bid tuning",
    ],
    DEFAULT_FAQS("Google Ads Management")
  ),
  "Social Media Marketing": makeEntry(
    "Monthly calendars, post and reel creatives, captions, and consistent page growth across social channels.",
    ["Monthly Calendar", "Reels & Carousels", "Consistent Voice"],
    [
      "Platform strategy & content pillars",
      "Post, carousel & short-video production",
      "Copywriting & hashtag research",
      "Scheduling & page management",
      "Campaign & launch support",
      "Monthly performance insights",
    ],
    DEFAULT_FAQS("Social Media Marketing")
  ),
  "Content Marketing": makeEntry(
    "Customer-first blogs, landing page copy, newsletters, and scripts that build trust and organic demand.",
    ["Buyer-First Copy", "SEO Aligned", "Multi-Format"],
    [
      "Content strategy & topic clusters",
      "Long-form blogs & service guides",
      "High-converting landing page copy",
      "Video & ad scriptwriting",
      "Email newsletters & lead magnets",
      "Content performance tracking",
    ],
    DEFAULT_FAQS("Content Marketing")
  ),
  "Website Design and Development": makeEntry(
    "Fast, mobile-friendly websites and landing pages built to convert visitors into tracked enquiries.",
    ["Mobile-First", "Fast Load Times", "SEO & Tracking Ready"],
    [
      "Custom UI/UX & responsive build",
      "High-speed frontend & asset optimisation",
      "Clear CTAs, forms & WhatsApp flow",
      "Technical SEO & schema foundation",
      "GA4 & Meta Pixel integration",
      "Testing & launch support",
    ],
    DEFAULT_FAQS("Website Design and Development")
  ),
  "Lead Generation and Tracking": makeEntry(
    "Connected forms, WhatsApp, call tracking, GA4, and Meta Pixel so every enquiry is attributed accurately.",
    ["Full Attribution", "GA4 & Pixel", "WhatsApp & CRM"],
    [
      "GA4 & Google Tag Manager setup",
      "Meta Pixel & Conversions API events",
      "Form, call & WhatsApp lead tracking",
      "UTM conventions & campaign tagging",
      "CRM & sheet lead routing",
      "Live KPI & enquiry reporting",
    ],
    DEFAULT_FAQS("Lead Generation and Tracking")
  ),
};
