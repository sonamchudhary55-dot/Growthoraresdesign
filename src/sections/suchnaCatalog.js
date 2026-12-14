export const LIVE_SUGGESTIONS = [
  { name: "PMEGP Scheme", category: "Subsidy up to ₹50 Lakh", slug: "pmegp" },
  { name: "CGTMSE Scheme", category: "Collateral-Free Loan up to ₹10 Crore", slug: "cgtmse" },
  { name: "Mudra Loan (PMMY)", category: "Micro Loan up to ₹20 Lakh", slug: "mudra" },
  { name: "Stand Up India", category: "₹10L to ₹1Cr for Women & SC/ST", slug: "standup" },
  { name: "Udyam MSME Registration", category: "Free Govt Registration & Benefits", slug: "registration-compliance" },
  { name: "ZED Certification Scheme", category: "Up to 80% Govt Subsidy on Quality", slug: "msme-benefits" },
  { name: "Karnataka Capital Subsidy", category: "25% Industrial Machinery Subsidy", slug: "karnataka-capital-subsidy" },
  { name: "Maharashtra PSI Scheme", category: "Package Scheme of Incentives", slug: "maharashtra-psi" },
  { name: "SIDBI 4E Energy Loan", category: "Concessional 6.5% Green Loan", slug: "sidbi-4e" },
  { name: "Startup India Seed Fund", category: "Up to ₹50 Lakh Incubator Grant", slug: "startup-india-seed-fund" },
  { name: "GST Council Late Fee Relief", category: "Turnover Under ₹5 Cr Compliance Relief", slug: "gst-relief" },
  { name: "RBI Priority Sector Lending", category: "Working Capital & NPA Restructuring", slug: "rbi-psl" },
];

export const SCHEME_CATEGORIES = {
  Manufacturing: {
    categoryName: "Manufacturing",
    icon: "🏭",
    tagline: "Heavy Machinery, Production Units, Fabrication & Processing",
    schemes: [
      {
        title: "PMEGP (Prime Minister's Employment Generation Programme)",
        badge: "Govt Capital Subsidy",
        badgeTone: "amber",
        subsidy: "15% to 35% Govt Subsidy (Upto ₹50 Lakh)",
        description:
          "Margin money capital subsidy on setting up new manufacturing projects up to ₹50 Lakhs with bank loan linkage.",
        keyBenefits: [
          "15% to 35% non-refundable capital subsidy",
          "Low collateral requirements",
          "Includes working capital & machinery",
        ],
        officialMinistry: "Ministry of MSME, Govt of India",
        keywords: "pmegp margin money kvic manufacturing subsidy loan msme",
      },
      {
        title: "CGTMSE Collateral-Free Credit Facility",
        badge: "Credit Guarantee",
        badgeTone: "emerald",
        subsidy: "Upto ₹10 Crore (No Third-Party Collateral)",
        description:
          "100% institutional credit guarantee coverage for manufacturing micro and small enterprises without asking for third-party land or mortgage collateral.",
        keyBenefits: [
          "Zero third-party collateral needed",
          "Both term loan and working capital covered",
          "Concessional interest rate",
        ],
        officialMinistry: "Ministry of MSME & SIDBI",
        keywords: "cgtmse collateral free loan guarantee 10 crore bank",
      },
      {
        title: "MSME ZED (Zero Defect Zero Effect) Certification Subsidy",
        badge: "Quality & Technology",
        badgeTone: "blue",
        subsidy: "Upto 80% Subsidy on Certification & Testing",
        description:
          "Financial support for manufacturing units to achieve international quality standards, energy efficiency, and clean manufacturing.",
        keyBenefits: [
          "80% subsidy for Micro, 60% for Small, 50% for Medium",
          "Additional ₹5 Lakh financial assistance for handholding",
          "Free testing at NABL accredited labs",
        ],
        officialMinistry: "Ministry of MSME, Govt of India",
        keywords: "zed certification quality manufacturing udyam",
      },
      {
        title: "State Capital Investment & Power Tariff Subsidy",
        badge: "State MSME Policy",
        badgeTone: "purple",
        subsidy: "15% - 25% Capital Subsidy + ₹1 - ₹2/unit Power Subsidy",
        description:
          "State-specific industrial incentives including electricity duty exemptions, stamp duty reimbursements, and SGST reimbursements (Karnataka Zone-2/3, Maharashtra PSI & more).",
        keyBenefits: [
          "100% stamp duty exemption on land purchase",
          "SGST net reimbursement for 7 to 10 years",
          "Power tariff concession",
        ],
        officialMinistry: "Respective State Industries & Commerce Dept",
        keywords: "karnataka maharashtra psi state capital subsidy machinery power",
      },
      {
        title: "SIDBI 4E (End-to-End Energy Efficiency) Loan",
        badge: "Green Loan",
        badgeTone: "emerald",
        subsidy: "Concessional 6.5% Interest (Upto ₹5 Crore)",
        description:
          "Concessional loans up to ₹5 Crore for solar rooftop, energy-saving machinery upgrades, and LED retrofitting in MSMEs.",
        keyBenefits: [
          "Low concessional interest rate from 6.5%",
          "Covers solar rooftop & energy-efficient motors",
          "Fast-track green sanction quotas",
        ],
        officialMinistry: "SIDBI, Govt of India",
        keywords: "sidbi 4e energy efficiency solar green loan 6.5%",
      },
    ],
  },
  "IT & Technology": {
    categoryName: "IT & Technology",
    icon: "💻",
    tagline: "Software, SaaS, AI, Hardware, DeepTech & Digital Services",
    schemes: [
      {
        title: "MeitY TIDE 2.0 (Technology Incubation & Development)",
        badge: "Govt Tech Grant",
        badgeTone: "blue",
        subsidy: "Upto ₹7 Lakh Grant + ₹30 Lakh Seed Fund",
        description:
          "Support for emerging tech startups leveraging ICT, AI, IoT, Blockchain, and Robotics through premier incubation centers across India.",
        keyBenefits: [
          "Grant-in-Aid for proof-of-concept (POC)",
          "Equity-free prototyping capital",
          "Mentorship from IITs & IIMs",
        ],
        officialMinistry: "Ministry of Electronics & Information Technology (MeitY)",
        keywords: "meity tide tech startup ai iot grant",
      },
      {
        title: "Startup India Seed Fund Scheme (SISFS)",
        badge: "Seed Capital",
        badgeTone: "emerald",
        subsidy: "Upto ₹20 Lakh Grant & ₹50 Lakh Debentures",
        description:
          "Financial assistance to tech startups for proof of concept, prototype development, product trials, and commercialization across 180+ incubators.",
        keyBenefits: [
          "Up to ₹20 Lakhs grant for prototyping",
          "Up to ₹50 Lakhs for market-entry & scaling",
          "Fast-track online disbursement",
        ],
        officialMinistry: "DPIIT, Ministry of Commerce & Industry",
        keywords: "dpiit startup india seed fund sisfs grant 50 lakh",
      },
      {
        title: "STPI NGIS (Next Generation Incubation Scheme)",
        badge: "Incubation Grant",
        badgeTone: "purple",
        subsidy: "₹25 Lakh Seed Funding + ₹16,000/mo Stipend",
        description:
          "Comprehensive support for software product startups located in Tier-2/3 cities with infrastructure, cloud credits, and seed capital.",
        keyBenefits: [
          "₹25 Lakh seed funding per startup",
          "Monthly founder sustenance stipend",
          "Free cloud credits & lab access",
        ],
        officialMinistry: "Software Technology Parks of India (STPI)",
        keywords: "stpi ngis software product startup seed cloud",
      },
    ],
  },
  "Food Processing": {
    categoryName: "Food Processing",
    icon: "🥫",
    tagline: "Agro-Processing, Beverages, Packaged Foods, Spices & Cold Chain",
    schemes: [
      {
        title: "PMFME (PM Formalisation of Micro Food Processing)",
        badge: "35% Capital Subsidy",
        badgeTone: "emerald",
        subsidy: "35% Credit-Linked Subsidy (Upto ₹10 Lakh)",
        description:
          "Flagship central scheme for micro food processing units, self-help groups, and FPOs to upgrade equipment, packaging, and branding.",
        keyBenefits: [
          "35% capital subsidy on plant & machinery",
          "Support for FSSAI compliance & branding",
          "Seed capital for common infrastructure",
        ],
        officialMinistry: "Ministry of Food Processing Industries (MoFPI)",
        keywords: "pmfme food processing fssai 35% subsidy",
      },
      {
        title: "MoFPI Cold Chain & Value Addition Infrastructure",
        badge: "Infrastructure Grant",
        badgeTone: "blue",
        subsidy: "35% to 50% Capital Grant (Upto ₹10 Crore)",
        description:
          "Financial assistance for integrated cold chain, refrigerated transport, pack houses, and modern preservation infrastructure.",
        keyBenefits: [
          "Up to 50% grant on eligible machinery",
          "Includes blast freezing & cold storage",
          "Zero-loss supply-chain creation",
        ],
        officialMinistry: "Ministry of Food Processing Industries (MoFPI)",
        keywords: "cold chain storage food processing grant mofpi",
      },
    ],
  },
  "Textile & Garments": {
    categoryName: "Textile & Garments",
    icon: "🧵",
    tagline: "Apparel, Weaving, Spinning, Technical Textiles & Garments",
    schemes: [
      {
        title: "ATUFS (Amended Technology Upgradation Fund Scheme)",
        badge: "Capital Investment Subsidy",
        badgeTone: "purple",
        subsidy: "10% to 15% Capital Subsidy (Upto ₹5 Crore)",
        description:
          "Capital investment subsidy on benchmarked modern weaving, garmenting, knitting, and technical textile machinery.",
        keyBenefits: [
          "15% capital subsidy for garmenting & technical textiles",
          "10% subsidy for weaving & processing",
          "Direct bank loan account reimbursement",
        ],
        officialMinistry: "Ministry of Textiles, Govt of India",
        keywords: "atufs textile garment weaving machinery subsidy",
      },
    ],
  },
  "Agriculture & Allied": {
    categoryName: "Agriculture & Allied",
    icon: "🌾",
    tagline: "Agri-Tech, Horticulture, Dairy, Poultry & Solar Farming",
    schemes: [
      {
        title: "PM-KUSUM Solar Agricultural Scheme",
        badge: "Solar Energy Subsidy",
        badgeTone: "blue",
        subsidy: "Upto 60% Govt Subsidy on Solar Pumps & Plants",
        description:
          "Subsidy to install solar water pumps and solar power plants on agricultural land with option to sell excess power back to grid.",
        keyBenefits: [
          "30% Central + 30% State Subsidy",
          "Only 10% promoter investment needed",
          "Recurring income from excess solar power",
        ],
        officialMinistry: "Ministry of New & Renewable Energy (MNRE)",
        keywords: "pm kusum solar agriculture subsidy",
      },
      {
        title: "AHIDF (Animal Husbandry Infrastructure Fund)",
        badge: "Dairy & Feed Subsidy",
        badgeTone: "amber",
        subsidy: "3% Interest Subvention + 25% Credit Guarantee",
        description:
          "Financing and interest subsidy for modern dairy processing, animal feed plants, and allied agricultural units.",
        keyBenefits: [
          "3% interest subvention for 8 years",
          "Credit guarantee up to 25% of loan",
          "Only 10% promoter contribution",
        ],
        officialMinistry: "Dept of Animal Husbandry & Dairying",
        keywords: "ahidf dairy agriculture livestock loan",
      },
    ],
  },
  Healthcare: {
    categoryName: "Healthcare",
    icon: "🏥",
    tagline: "Clinics, Diagnostics, Medical Devices, Pharma & Ayush",
    schemes: [
      {
        title: "Credit Guarantee Scheme for Healthcare Expansion",
        badge: "Concessional Loan",
        badgeTone: "amber",
        subsidy: "Upto ₹100 Crore (Capped 7.95% Interest)",
        description:
          "Specialized credit guarantee scheme for hospitals, clinics, diagnostic centers, and pathology labs to procure advanced medical equipment.",
        keyBenefits: [
          "Interest rate capped at 7.95%",
          "75% institutional guarantee cover",
          "Covers CT scan, MRI & ICU equipment",
        ],
        officialMinistry: "NCGTC, Ministry of Finance",
        keywords: "healthcare hospital clinic medical diagnostic loan",
      },
      {
        title: "BIRAC BIG (Biotechnology Ignition Grant)",
        badge: "HealthTech Grant",
        badgeTone: "emerald",
        subsidy: "Upto ₹50 Lakh Grant-in-Aid (Non-Dilutive)",
        description:
          "Equity-free grant for startups and healthcare innovators building diagnostic kits, bio-devices, and digital health tools.",
        keyBenefits: [
          "₹50 Lakh non-dilutive bank grant",
          "National bio-incubator network access",
          "Clinical trials expert mentorship",
        ],
        officialMinistry: "BIRAC, Dept of Biotechnology",
        keywords: "birac healthtech biotech grant 50 lakh",
      },
    ],
  },
  "Logistics & Transport": {
    categoryName: "Logistics & Transport",
    icon: "🚚",
    tagline: "Warehousing, Freight, Cold Chain Transport & Fleet",
    schemes: [
      {
        title: "CGTMSE Transport & Commercial Fleet Term Loan",
        badge: "Collateral-Free Loan",
        badgeTone: "emerald",
        subsidy: "Upto ₹5 Crore Collateral-Free Coverage",
        description:
          "Guarantee-backed term loans for commercial fleet expansion, logistics warehouses, EV cargo vans, and 3PL infrastructure.",
        keyBenefits: [
          "Zero property mortgage required",
          "Covers fleet, GPS & warehouse automation",
          "Eligible with valid Udyam registration",
        ],
        officialMinistry: "Ministry of MSME & SIDBI",
        keywords: "logistics transport fleet warehouse ev loan",
      },
    ],
  },
  "Retail & Trading": {
    categoryName: "Retail & Trading",
    icon: "🏪",
    tagline: "Wholesale, Retail Stores, E-Commerce & Micro Traders",
    schemes: [
      {
        title: "Pradhan Mantri Mudra Yojana (PMMY – Shishu, Kishore, Tarun)",
        badge: "Micro Enterprise Loan",
        badgeTone: "amber",
        subsidy: "Collateral-Free Loans up to ₹20 Lakh",
        description:
          "Institutional business financing for retail shops, wholesalers, small traders, and micro service units with zero collateral.",
        keyBenefits: [
          "Zero collateral or third-party guarantor",
          "Shishu (₹50K), Kishore (₹5L), Tarun Plus (₹20L)",
          "Low processing fees & flexible tenure",
        ],
        officialMinistry: "Ministry of Finance & MUDRA Ltd",
        keywords: "mudra pmmy shishu kishore tarun retail trading loan",
      },
      {
        title: "GST Council Late Fee Cap & Compliance Relief",
        badge: "Compliance Update",
        badgeTone: "blue",
        subsidy: "Capped Late Fees for Turnover Under ₹5 Crore",
        description:
          "CBIC notification capping cumulative GSTR-3B late fees for small traders and MSME taxpayers with annual turnover under ₹5 Crore.",
        keyBenefits: [
          "Reduced late fee burden for small traders",
          "Applies to turnover below ₹5 Crore",
          "Smooth compliance regularization",
        ],
        officialMinistry: "GST Council & CBIC",
        keywords: "gst council cbic gstr 3b late fee waiver turnover 5 cr compliance",
      },
    ],
  },
  Services: {
    categoryName: "Services",
    icon: "💼",
    tagline: "Consultancy, Salons, Agencies, Hospitals, Repair & B2B Services",
    schemes: [
      {
        title: "Udyam MSME Registration & Govt Tender Preferences",
        badge: "Official Registration",
        badgeTone: "emerald",
        subsidy: "100% Free Govt Portal + 25% GeM Tender Quota",
        description:
          "Mandatory paperless MSME Aadhaar-based registration unlocking collateral-free loans, delayed payment protection, and GeM PSU procurement quota.",
        keyBenefits: [
          "25% mandatory PSU procurement via GeM",
          "Protection against delayed buyer payments (45 days)",
          "50% subsidy on Patent & Trademark fees",
        ],
        officialMinistry: "Ministry of MSME, Govt of India",
        keywords: "udyam msme registration certificate gem tender protection patent trademark",
      },
      {
        title: "Stand Up India (SC/ST & Women Entrepreneurs)",
        badge: "Greenfield Enterprise Loan",
        badgeTone: "purple",
        subsidy: "₹10 Lakh to ₹1 Crore Composite Bank Loan",
        description:
          "Facilitates composite bank loans between ₹10 Lakh and ₹1 Crore for setting up greenfield enterprises in services, manufacturing, or trading.",
        keyBenefits: [
          "Dedicated quota per bank branch",
          "Up to 85% project cost financed",
          "7-year repayment with 18-month moratorium",
        ],
        officialMinistry: "Department of Financial Services, Govt of India",
        keywords: "stand up india women sc st greenfield 1 crore services loan",
      },
      {
        title: "RBI MSME Priority Sector Lending & Working Capital",
        badge: "RBI Circular",
        badgeTone: "amber",
        subsidy: "Priority Sector Rate + NPA Restructuring Window",
        description:
          "RBI operational circular extending working capital enhancement and restructuring relief for micro and small service/tech enterprises.",
        keyBenefits: [
          "Priority Sector Lending interest concessions",
          "Temporary stress & NPA relief window",
          "Higher working capital credit limits",
        ],
        officialMinistry: "Reserve Bank of India (RBI)",
        keywords: "rbi priority sector psl working capital loan bank restructuring",
      },
    ],
  },
};

export function resolveInitialCategory(query) {
  const q = (query || "").trim().toLowerCase();
  if (!q) return "Manufacturing";
  for (const key of Object.keys(SCHEME_CATEGORIES)) {
    if (key.toLowerCase().includes(q) || q.includes(key.toLowerCase())) return key;
  }
  if (q.includes("it") || q.includes("tech") || q.includes("startup") || q.includes("seed") || q.includes("sisfs")) {
    return "IT & Technology";
  }
  if (q.includes("food") || q.includes("pmfme") || q.includes("cold")) return "Food Processing";
  if (q.includes("textile") || q.includes("garment") || q.includes("atufs")) return "Textile & Garments";
  if (q.includes("agri") || q.includes("dairy") || q.includes("kusum")) return "Agriculture & Allied";
  if (q.includes("health") || q.includes("clinic") || q.includes("birac")) return "Healthcare";
  if (q.includes("logistic") || q.includes("transport") || q.includes("fleet")) return "Logistics & Transport";
  if (q.includes("mudra") || q.includes("pmmy") || q.includes("gst") || q.includes("retail") || q.includes("trad")) {
    return "Retail & Trading";
  }
  if (
    q.includes("udyam") ||
    q.includes("msme registration") ||
    q.includes("registration") ||
    q.includes("stand up") ||
    q.includes("standup") ||
    q.includes("rbi") ||
    q.includes("gem") ||
    q.includes("service")
  ) {
    return "Services";
  }
  return "Manufacturing";
}

export function getSchemesForModal(activeCategory, searchQuery) {
  const cat = SCHEME_CATEGORIES[activeCategory] || SCHEME_CATEGORIES.Manufacturing;
  const q = (searchQuery || "").trim().toLowerCase();
  if (!q) return cat.schemes;

  const words = q.split(/\s+/).filter(Boolean);
  const scoreScheme = (s) => {
    const hay = `${s.title} ${s.badge} ${s.description} ${s.keywords || ""}`.toLowerCase();
    let sc = 0;
    if (s.title.toLowerCase().includes(q)) sc += 100;
    if ((s.keywords || "").includes(q)) sc += 80;
    words.forEach((w) => {
      if (hay.includes(w)) sc += 25;
    });
    return sc;
  };

  return [...cat.schemes].sort((a, b) => scoreScheme(b) - scoreScheme(a));
}
