export const LOOKING_FOR_OPTIONS = [
  "Funding",
  "Subsidy",
  "Grant",
  "Credit Guarantee",
  "Startup Support",
  "Certification",
];

export const BUSINESS_TYPE_OPTIONS = [
  "Manufacturing",
  "Services",
  "Trading",
  "Startup",
  "Agriculture",
  "Food Processing",
];

export const FUNDING_AMOUNT_OPTIONS = [
  "Below ₹10L",
  "₹10L – ₹50L",
  "₹50L – ₹1Cr",
  "₹1Cr – ₹5Cr",
  "Above ₹5Cr",
  "Not Sure",
];

export const SCHEMES_CATALOG = [
  {
    id: "pmegp",
    name: "PMEGP",
    fullName: "Prime Minister's Employment Generation Programme (PMEGP)",
    logoText: "PMEGP",
    badge: "Popular",
    chips: ["Funding", "Subsidy", "MSME"],
    description:
      "Credit-linked subsidy scheme offering financial assistance for setting up new micro-enterprises in manufacturing and service sectors.",
    fundingAmount: "Up to ₹50 Lakhs",
    subsidyRate: "15% – 35% Subsidy",
    eligibility:
      "Any individual above 18 years, 8th pass for projects above ₹10L in manufacturing or ₹5L in service.",
    documentsNeeded: [
      "Aadhaar Card & PAN Card",
      "Detailed Project Report (DPR)",
      "Educational Qualification Certificate",
      "Caste / Rural Certificate (if applicable)",
    ],
    supportTypes: ["Funding", "Subsidy"],
    businessTypes: ["Manufacturing", "Services", "Food Processing", "Agriculture"],
    fundingTiers: ["Below ₹10L", "₹10L – ₹50L", "Not Sure"],
  },
  {
    id: "mudra-loan",
    name: "Mudra Loan (PMMY)",
    fullName: "Pradhan Mantri Mudra Yojana (PMMY)",
    logoText: "MUDRA",
    badge: "Collateral Free",
    chips: ["Micro Credit", "No Collateral", "Working Capital"],
    description:
      "Collateral-free institutional loans up to ₹10 Lakhs across Shishu, Kishore, and Tarun categories for non-farm micro enterprises.",
    fundingAmount: "Up to ₹10 Lakhs",
    subsidyRate: "Subsidized Interest",
    eligibility:
      "Non-farm small/micro enterprises in manufacturing, trading, services, and allied agriculture.",
    documentsNeeded: [
      "Aadhaar & PAN Card",
      "Business Address Proof",
      "Machinery / Inventory Quotation",
      "Bank Statements (6 months)",
    ],
    supportTypes: ["Funding", "Credit Guarantee"],
    businessTypes: ["Manufacturing", "Services", "Trading", "Agriculture"],
    fundingTiers: ["Below ₹10L", "₹10L – ₹50L", "Not Sure"],
  },
  {
    id: "startup-india-seed-fund",
    name: "Startup India",
    fullName: "Startup India Seed Fund Scheme (SISFS)",
    logoText: "#startupindia",
    badge: "For Startups",
    chips: ["Grant", "Startup", "Innovation"],
    description:
      "Financial assistance to early-stage DPIIT-recognized startups for proof of concept, prototype development, product trials, and market entry.",
    fundingAmount: "Up to ₹50 Lakhs",
    subsidyRate: "100% Grant / Debt",
    eligibility:
      "DPIIT-recognized startup incorporated not more than 2 years ago with a market-fit product/service idea.",
    documentsNeeded: [
      "DPIIT Certificate of Recognition",
      "Company Registration Certificate & MOA",
      "Pitch Deck & Proof of Concept (PoC)",
      "Bank Account Details",
    ],
    supportTypes: ["Grant", "Startup Support", "Funding"],
    businessTypes: ["Startup", "Services", "Food Processing", "Manufacturing"],
    fundingTiers: ["Below ₹10L", "₹10L – ₹50L", "Not Sure"],
  },
  {
    id: "cgtmse",
    name: "CGTMSE",
    fullName: "Credit Guarantee Fund Trust for Micro and Small Enterprises",
    logoText: "CGTMSE",
    badge: "High Growth",
    chips: ["Credit Guarantee", "Loan", "MSME"],
    description:
      "Collateral-free credit facility up to ₹5 Crore (expanded to ₹10 Cr for select categories) for micro and small enterprises via scheduled banks.",
    fundingAmount: "Up to ₹5 Crore",
    subsidyRate: "75% – 85% Guarantee",
    eligibility:
      "New and existing Micro and Small Enterprises engaged in manufacturing or service activities.",
    documentsNeeded: [
      "Udyam Registration Certificate",
      "Audited Financial Statements (2–3 years)",
      "Business Plan & Projected Cash Flows",
      "KYC Documents & GST Returns",
    ],
    supportTypes: ["Credit Guarantee", "Funding"],
    businessTypes: ["Manufacturing", "Services", "Trading", "Startup", "Food Processing"],
    fundingTiers: ["₹50L – ₹1Cr", "₹1Cr – ₹5Cr", "Above ₹5Cr", "Not Sure"],
  },
  {
    id: "pm-kusum-yojana",
    name: "PM KUSUM Yojana",
    fullName: "Pradhan Mantri Kisan Urja Suraksha evam Utthaan Mahabhiyan",
    logoText: "PM-KUSUM",
    badge: "Up to 60% Solar Subsidy",
    chips: ["60% Subsidy", "Solar Agriculture", "Grid-Tied Plants"],
    description:
      "Central scheme providing up to 60% capital subsidy on standalone solar agriculture pumps and decentralized solar power plants up to 2 MW.",
    fundingAmount: "Up to 60% Subsidy + 30% Loan",
    subsidyRate: "60% Capital Subsidy",
    eligibility:
      "Farmers, Farmer Producer Organizations (FPOs), Panchayats, Cooperatives & Agri-entrepreneurs.",
    documentsNeeded: [
      "Land Ownership Records (7/12 / Khasra)",
      "Aadhaar Card & PAN Card",
      "Electricity Connection / Discom NOC",
      "Bank Account Details",
    ],
    supportTypes: ["Subsidy", "Funding"],
    businessTypes: ["Agriculture", "Food Processing"],
    fundingTiers: ["₹10L – ₹50L", "₹50L – ₹1Cr", "Above ₹5Cr", "Not Sure"],
  },
  {
    id: "spark-grant",
    name: "SPARK Grant",
    fullName: "Support for Prototype and Research Kickstart (SPARK) Grant",
    logoText: "SPARK",
    badge: "Up to ₹1.5 Cr Grant",
    chips: ["100% Non-Dilutive Grant", "Defence & Deeptech", "R&D"],
    description:
      "Central innovation grant providing up to ₹1.5 Crore to startups and MSMEs developing breakthrough technologies and prototypes.",
    fundingAmount: "Up to ₹1.5 Crore Grant",
    subsidyRate: "100% Non-Dilutive Grant",
    eligibility:
      "DPIIT-recognized Startups, MSMEs, and innovators developing breakthrough technology prototypes.",
    documentsNeeded: [
      "DPIIT Certificate / MSME Udyam",
      "Technical Proposal & PoC",
      "Milestone & R&D Budget Plan",
      "Audited Financials / Bank Statement",
    ],
    supportTypes: ["Grant", "Startup Support"],
    businessTypes: ["Startup", "Manufacturing", "Services"],
    fundingTiers: ["₹50L – ₹1Cr", "₹1Cr – ₹5Cr", "Above ₹5Cr", "Not Sure"],
  },
  {
    id: "80-iac-tax-exemption",
    name: "80-IAC Tax Exemption",
    fullName: "Section 80-IAC Income Tax Exemption for Startups",
    logoText: "80-IAC",
    badge: "100% Tax Holiday",
    chips: ["100% Tax Deduction", "3-Year Tax Holiday", "DPIIT Startups"],
    description:
      "100% tax deduction on business profits for 3 consecutive financial years within the first 10 years for DPIIT-recognized startups.",
    fundingAmount: "100% Tax Exemption",
    subsidyRate: "Zero Corporate Tax (3 Yrs)",
    eligibility:
      "DPIIT-recognized Pvt Ltd Companies & LLPs incorporated after April 1, 2016 with turnover up to ₹100 Cr.",
    documentsNeeded: [
      "DPIIT Recognition Certificate",
      "MOA / AOA / LLP Agreement",
      "Audited Financial Statements & ITRs",
      "Innovation Pitch Deck",
    ],
    supportTypes: ["Startup Support", "Certification"],
    businessTypes: ["Startup", "Services", "Manufacturing"],
    fundingTiers: ["₹1Cr – ₹5Cr", "Above ₹5Cr", "Not Sure"],
  },
  {
    id: "standup-india",
    name: "Stand-Up India",
    fullName: "Stand-Up India Scheme for Women & SC/ST",
    logoText: "Stand-Up",
    badge: "Women & SC/ST",
    chips: ["Women Entrepreneurs", "SC/ST", "Greenfield Loan"],
    description:
      "Composite bank loans between ₹10 Lakhs and ₹1 Crore for women and SC/ST entrepreneurs setting up greenfield enterprises.",
    fundingAmount: "₹10L – ₹1 Crore",
    subsidyRate: "Low Margin Money (15%)",
    eligibility:
      "SC/ST and/or women entrepreneurs above 18 years setting up a first-time greenfield enterprise.",
    documentsNeeded: [
      "Aadhaar & PAN Card",
      "Caste Certificate (if SC/ST)",
      "Bankable Project Report",
      "Premises Rent Agreement / Deed",
    ],
    supportTypes: ["Funding", "Credit Guarantee"],
    businessTypes: ["Manufacturing", "Services", "Trading", "Agriculture", "Food Processing"],
    fundingTiers: ["₹10L – ₹50L", "₹50L – ₹1Cr", "Not Sure"],
  },
  {
    id: "zed-scheme",
    name: "MSME ZED",
    fullName: "Zero Defect Zero Effect (ZED) Certification Scheme",
    logoText: "ZED",
    badge: "Quality Grant",
    chips: ["Certification", "Quality", "Subsidy"],
    description:
      "Financial assistance up to ₹5 Lakhs (up to 80% subsidy) for MSMEs to adopt sustainable manufacturing and Bronze/Silver/Gold certification.",
    fundingAmount: "Up to ₹5 Lakhs",
    subsidyRate: "Up to 80% Subsidy",
    eligibility: "All manufacturing MSMEs registered with the Udyam Registration Portal.",
    documentsNeeded: [
      "Udyam Certificate",
      "Pollution Control Clearance",
      "Factory License & Quality SOPs",
    ],
    supportTypes: ["Certification", "Subsidy", "Grant"],
    businessTypes: ["Manufacturing", "Food Processing"],
    fundingTiers: ["Below ₹10L", "Not Sure"],
  },
  {
    id: "nidhi-prayas",
    name: "NIDHI PRAYAS 2.0",
    fullName: "NIDHI – Promoting & Accelerating Young Innovators (PRAYAS 2.0)",
    logoText: "PRAYAS",
    badge: "Up to ₹10L Grant",
    chips: ["100% Prototyping Grant", "Idea to Prototype", "DST Govt"],
    description:
      "DST grant offering up to ₹10 Lakhs non-dilutive financial assistance to innovators and early-stage tech startups to build prototypes.",
    fundingAmount: "Up to ₹10 Lakhs Grant",
    subsidyRate: "100% Non-Dilutive Grant",
    eligibility:
      "Individual innovators, researchers, and DPIIT startups with a tech idea ready for prototype development.",
    documentsNeeded: [
      "Aadhaar & PAN of Innovator/Founder",
      "Prototyping Plan & Milestone Roadmap",
      "Bill of Materials (BOM)",
      "Incubator Endorsement",
    ],
    supportTypes: ["Grant", "Startup Support"],
    businessTypes: ["Startup", "Manufacturing"],
    fundingTiers: ["Below ₹10L", "₹10L – ₹50L", "Not Sure"],
  },
  {
    id: "nidhi-ssp",
    name: "NIDHI SSP",
    fullName: "NIDHI – Seed Support Program (SSP)",
    logoText: "NIDHI-SSP",
    badge: "Up to ₹1 Cr Seed Support",
    chips: ["Seed Capital", "Up to ₹1 Crore", "Soft Loan / Equity"],
    description:
      "DST seed funding program providing up to ₹1 Crore in early-stage risk capital to incubated tech startups for commercialization.",
    fundingAmount: "Up to ₹1 Crore",
    subsidyRate: "Soft Loan / Equity",
    eligibility:
      "Tech startups incubated at a DST-recognized Technology Business Incubator with a working prototype.",
    documentsNeeded: [
      "TBI Incubation Recommendation Letter",
      "Incorporation & DPIIT Certificate",
      "3-Year Business & Financial Plan",
      "Audited Balance Sheet / Bank Statements",
    ],
    supportTypes: ["Funding", "Startup Support"],
    businessTypes: ["Startup", "Services"],
    fundingTiers: ["₹10L – ₹50L", "₹50L – ₹1Cr", "Above ₹5Cr", "Not Sure"],
  },
  {
    id: "pm-svanidhi",
    name: "PM SVANidhi",
    fullName: "Pradhan Mantri Street Vendor's AtmaNirbhar Nidhi",
    logoText: "SVANidhi",
    badge: "Micro Working Loan",
    chips: ["Up to ₹50,000 Loan", "7% Interest Subsidy", "Digital Cashback"],
    description:
      "Collateral-free working capital micro-loans up to ₹50,000 with 7% interest subsidy and digital cashback rewards for small vendors & traders.",
    fundingAmount: "Up to ₹50,000",
    subsidyRate: "7% Interest Subsidy",
    eligibility:
      "Micro-retailers and street vendors holding Vending Certificate / Municipal LoR.",
    documentsNeeded: [
      "Aadhaar Linked Mobile Number",
      "Vending Certificate / LoR",
      "Bank Passbook Copy",
      "Active UPI / QR Code Setup",
    ],
    supportTypes: ["Funding", "Subsidy", "Credit Guarantee"],
    businessTypes: ["Trading", "Services"],
    fundingTiers: ["Below ₹10L", "Not Sure"],
  },
];

export function matchSchemesFinder(lookingFor, businessType, fundingAmount) {
  const scored = SCHEMES_CATALOG.map((item) => {
    let score = 0;
    if (item.supportTypes.includes(lookingFor)) score += 40;
    if (item.businessTypes.includes(businessType)) score += 35;
    if (fundingAmount === "Not Sure" || item.fundingTiers.includes(fundingAmount)) score += 25;
    return { ...item, matchScore: score };
  })
    .filter((item) => item.matchScore > 25)
    .sort((a, b) => b.matchScore - a.matchScore);

  return scored.length > 0 ? scored : SCHEMES_CATALOG;
}
