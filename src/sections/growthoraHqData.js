const STOP = new Set(
  "i we my our the a an and or to for of in on with is are need want looking help get have has be can please it that this about from as at by do how what me us your you also some any".split(
    " "
  )
);

const stem = (w) => (w.length > 4 ? w.replace(/(ations?|ings?|ed|es|s)$/, "") : w);

const tok = (s) =>
  (String(s).toLowerCase().match(/[a-z0-9]+/g) || [])
    .filter((w) => !STOP.has(w))
    .map(stem);

export const DEPTS = {
  reg: {
    n: "Registration",
    fl: "Ground floor · left wing",
    tag: "Company, LLP, GST, MSME and startup registration — done right, done fast, from day one.",
    about:
      "Set up your business the right way with complete registration support — Pvt Ltd, LLP, OPC, GST, Udyam, and GeM portal onboarding.",
    svc: [
      "Private Limited Company",
      "LLP & OPC Setup",
      "GST Registration",
      "Udyam (MSME) Registration",
      "GeM Portal Onboarding",
      "Other Entity Structures",
    ],
    kw: "register incorporate company pvt private limited llp opc partnership gst udyam msme gem portal entity proprietorship new business",
    docs: [
      "Identity and address proof of proposed directors / partners / proprietor",
      "Proof of registered office address",
      "Basic details of the business activity",
    ],
  },
  fin: {
    n: "Finance & Funding",
    fl: "First floor · left wing",
    tag: "Business loans, subsidies, and investor-ready funding support to scale your next milestone.",
    about:
      "Business loans, government grants, debt and equity funding, CMA and DPR preparation, and investor pitch decks to take your next milestone.",
    svc: [
      "Business Loans",
      "Government Grants",
      "Debt Funding",
      "Equity Funding",
      "CMA Preparation",
      "DPR Preparation",
      "Investor Pitch Deck",
    ],
    kw: "loan fund funding grant debt equity investor pitch deck cma dpr capital finance raise working",
    docs: [
      "Business and promoter profile",
      "Recent financial statements, if available",
      "Details of existing loans, if any",
      "Short note on the funding requirement",
    ],
  },
  cert: {
    n: "Certifications",
    fl: "Second floor · left wing",
    tag: "ISO, FSSAI, BIS and industry-specific certifications that build customer trust and open new markets.",
    about:
      "ISO, FSSAI, BIS and industry-specific certifications that build customer trust and open new markets — including DPIIT / Startup India recognition, ZED and DUNS.",
    svc: [
      "DPIIT Recognition",
      "Startup India",
      "ISO Certification",
      "ZED Certification",
      "FSSAI",
      "BIS",
      "DUNS",
    ],
    kw: "certification certificate iso zed fssai bis duns dpiit recognition licence quality standard",
    docs: [
      "Proof of business registration",
      "Product / activity details",
      "Existing licences or certificates, if any",
    ],
  },
  brand: {
    n: "Branding & Digital",
    fl: "Ground floor · right wing",
    tag: "Identity, positioning and digital presence that make your business truly unforgettable.",
    about:
      "Identity, positioning and digital presence — website development, logo design, SEO, social media, digital marketing and performance advertising.",
    svc: [
      "Website Development",
      "Logo Design",
      "SEO",
      "Social Media",
      "Digital Marketing",
      "Performance Advertising",
    ],
    kw: "website logo seo social media digital marketing advertising ads brand branding identity online",
    docs: [],
  },
  legal: {
    n: "Legal & CA",
    fl: "First floor · right wing",
    tag: "Compliance, taxation, internal audits and legal documentation handled by experts.",
    about:
      "Compliance, taxation, internal audits and legal documentation — taxation, ITR, TDS, ROC compliance, legal documents and audits.",
    svc: ["Taxation", "ITR Filing", "TDS", "ROC Compliance", "Legal Documentation", "Audits"],
    kw: "tax taxation itr tds roc compliance legal agreement audit statutory notice filing",
    docs: [
      "Previous filings or returns, if any",
      "Books of accounts / financial statements",
      "Entity registration details",
    ],
  },
  ops: {
    n: "Operations",
    fl: "Second floor · right wing",
    tag: "Optimize day-to-day processes, inventory controls and operational pipelines for scale.",
    about:
      "Business strategy and operational efficiency, with inventory and supply chain support to streamline day-to-day processes for scale.",
    svc: [
      "Business Strategy",
      "Operational Efficiency",
      "Inventory Management",
      "Supply Chain Support",
    ],
    kw: "operations process efficiency inventory supply chain strategy pipeline logistics workflow",
    docs: [],
  },
  msme: {
    n: "MSME Benefits",
    fl: "First floor · mezzanine",
    tag: "Unlock priority sector lending, capital subsidies, and exclusive MSME scheme advantages.",
    about:
      "Government schemes, subsidies and MSME benefits — priority sector lending, capital subsidy and scheme advantages. Eligibility is assessed by the relevant authority.",
    svc: ["Government Schemes", "Subsidies", "MSME Benefits"],
    kw: "scheme subsidy subsidies government msme benefit priority sector lending capital pmegp mudra cgtmse",
    docs: [
      "Udyam registration details, if available",
      "Business activity and investment summary",
    ],
  },
  ipo: {
    n: "IPO Advisory",
    fl: "Second floor · centre",
    tag: "End-to-end IPO advisory roadmap — from pre-IPO audit readiness to SEBI filing and listing.",
    about:
      "End-to-end IPO advisory — pre-IPO preparation, SME IPO and exchange listing assistance, from audit readiness to SEBI compliance and listing.",
    svc: ["Pre-IPO Preparation", "SME IPO", "Listing Assistance"],
    kw: "ipo listing sebi exchange public pre-ipo sme ipo audit readiness",
    docs: [
      "Audited financials for recent years",
      "Statutory registers and company records",
    ],
  },
  val: {
    n: "Valuation",
    fl: "Second floor · centre",
    tag: "Accurate enterprise valuation for funding rounds, M&A deals, regulatory filings and exits.",
    about:
      "Accurate enterprise valuation for funding rounds, M&A deals, regulatory filings and exits — DCF modelling, fair value and M&A advisory.",
    svc: ["Enterprise Valuation", "Fundraising Valuation", "M&A Advisory"],
    kw: "valuation value worth dcf fair merger acquisition exit enterprise",
    docs: ["Recent financial statements", "Business plan or projections"],
  },
  hr: {
    n: "HR Cabin",
    fl: "Ground floor · left wing",
    tag: "People, hiring and team wellbeing.",
    about: "People, hiring and team wellbeing.",
    svc: ["Hiring and people queries"],
    kw: "",
    docs: [],
  },
  sales: {
    n: "Sales Team",
    fl: "Ground floor · right wing",
    tag: "Your first contact for new enquiries.",
    about: "Your first contact for new enquiries.",
    svc: ["New enquiries", "Business registration", "Branding and digital"],
    kw: "",
    docs: [],
  },
  design: {
    n: "Operations Team",
    fl: "Second floor · right wing",
    tag: "Planning, coordination and delivery.",
    about: "Planning, coordination and delivery of client work.",
    svc: ["Process planning", "Project coordination"],
    kw: "",
    docs: [],
  },
  conf: {
    n: "Conference Room",
    fl: "First floor · centre",
    tag: "Company achievements, growth, strategy, milestones and important decisions.",
    about: "Company achievements, growth, strategy, milestones and important decisions.",
    svc: ["Business reviews and strategy meetings"],
    kw: "",
    docs: [],
  },
  dm: {
    n: "Digital Marketing",
    fl: "First floor · right wing",
    tag: "Campaigns, content, SEO and social media.",
    about: "Campaigns, content, SEO and social media.",
    svc: ["Digital marketing", "SEO", "Social media"],
    kw: "",
    docs: [],
  },
  bm: {
    n: "Branch Manager",
    fl: "Top floor · left wing",
    tag: "Runs the branch and its daily priorities.",
    about: "Runs the branch and its daily priorities.",
    svc: ["Branch queries and escalations"],
    kw: "",
    docs: [],
  },
  founder: {
    n: "Founder Cabin",
    fl: "Top floor · front centre",
    tag: "Leadership, business analysis, company growth and overall office monitoring.",
    about: "Leadership, business analysis, company growth and overall office monitoring.",
    svc: ["Leadership and growth discussions"],
    kw: "",
    docs: [],
  },
  docs: {
    n: "Documentation & Verification",
    fl: "First floor · mezzanine",
    tag: "Shared desk for secure, consent-based document collection.",
    about:
      "Shared desk for all departments. Documents are received with your consent and pre-checked with OCR/AI; authorised Growthora staff do the final verification.",
    svc: [],
    kw: "",
    docs: [],
  },
};

export const RANKED = ["reg", "fin", "cert", "brand", "legal", "ops", "msme", "ipo", "val"];

export const TO_SALES = [
  "reg",
  "brand",
  "fin",
  "legal",
  "msme",
  "docs",
  "cert",
  "ops",
  "ipo",
  "val",
];

const PH = [
  [/pitch ?deck|investor|\bloans?\b|\bfund(ing|s|ed)?\b|\bgrants?\b|\bcma\b|\bdpr\b|working capital|equity|\bdebt\b/, "fin"],
  [/dpiit|startup india|\biso\b|\bzed\b|fssai|\bbis\b|duns|certificat|licen[cs]e/, "cert"],
  [/website|\blogo|\bseo\b|social media|marketing|branding|\bbrand\b|\bads?\b|advertis|app development|mobile app/, "brand"],
  [/\bitr\b|\btds\b|\btax|\broc\b|audit|legal|compliance|agreement/, "legal"],
  [/inventory|supply chain|operation|process|strategy|efficien|logistic/, "ops"],
  [/subsid|scheme|priority sector|pmegp|mudra|cgtmse|msme benefit/, "msme"],
  [/\bipo\b|listing|\bsebi\b|go public|sme exchange|pre-ipo/, "ipo"],
  [/valuation|valuat|\bdcf\b|m&a|merger|acquisition|fair value|worth of|business worth/, "val"],
  [/regist|incorporat|\bllp\b|\bopc\b|\bpvt\b|private limited|\bgst\b|udyam|\bgem\b|new company|start a company/, "reg"],
];

const VEC = {};
const IDF = {};
(() => {
  const df = {};
  RANKED.forEach((id) => {
    const d = DEPTS[id];
    const c = {};
    const add = (x, w) => tok(x).forEach((t) => (c[t] = (c[t] || 0) + w));
    add(d.n, 3);
    add(d.kw, 3);
    add(d.svc.join(" "), 2);
    add(d.about, 1);
    VEC[id] = c;
    Object.keys(c).forEach((t) => (df[t] = (df[t] || 0) + 1));
  });
  Object.keys(df).forEach((t) => (IDF[t] = Math.log(1 + RANKED.length / df[t])));
  RANKED.forEach((id) => {
    let n = 0;
    for (const t in VEC[id]) {
      VEC[id][t] *= IDF[t];
      n += VEC[id][t] ** 2;
    }
    VEC[id].__n = Math.sqrt(n) || 1;
  });
})();

function rankDepts(text) {
  const low = String(text).toLowerCase();
  const q = {};
  tok(text).forEach((t) => (q[t] = (q[t] || 0) + 1));
  let qn = 0;
  for (const t in q) {
    q[t] *= IDF[t] || 0;
    qn += q[t] ** 2;
  }
  qn = Math.sqrt(qn) || 1;
  return RANKED.map((id) => {
    let dot = 0;
    for (const t in q) if (VEC[id][t]) dot += q[t] * VEC[id][t];
    const ph = PH.filter((p) => p[1] === id).reduce(
      (a, [r]) => a + (low.match(new RegExp(r.source, "g")) || []).length,
      0
    );
    const words = (low.match(/[a-z0-9]+/g) || []).filter(
      (w) => VEC[id][stem(w)] && !STOP.has(w)
    );
    return {
      id,
      s: dot / (qn * VEC[id].__n) + 0.3 * Math.min(2, ph),
      words: [...new Set(words)],
    };
  }).sort((a, b) => b.s - a.s);
}

const THR = 0.3;
export const FOLLOW = [
  ["Starting a new business or need a registration", "reg"],
  ["I need money or funding", "fin"],
  ["I need a certificate or licence", "cert"],
  ["Website, logo or marketing", "brand"],
  ["Taxes, returns, audit or legal papers", "legal"],
  ["Improve processes, stock or supply chain", "ops"],
  ["Government schemes or subsidies", "msme"],
  ["Going public / listing", "ipo"],
  ["Know what my business is worth", "val"],
];

export function recommendDept(f) {
  const rk = rankDepts([f.svc, f.desc].join(" "));
  const also = (ids) => rk.filter((r) => r.s >= THR && !ids.includes(r.id)).slice(0, 2).map((r) => r.id);
  if (f.cat && DEPTS[f.cat] && f.cat !== "docs") {
    return {
      primary: f.cat,
      method: "selection",
      reason: `You selected ${DEPTS[f.cat].n}${
        f.svc && f.svc !== "Other / not listed" ? ` — ${f.svc}` : ""
      }.`,
      also: also([f.cat]),
      uncertain: false,
    };
  }
  const top = rk[0];
  if (top.s >= THR) {
    const o = rk
      .slice(1)
      .filter((r) => r.s >= THR && r.s >= 0.6 * top.s)
      .map((r) => r.id);
    return {
      primary: top.id,
      method: "nlp",
      reason: `Your description mentions "${top.words.slice(0, 4).join(", ")}", which our ${DEPTS[top.id].n} team handles.`,
      also: o,
      uncertain: false,
      confidence: Number(top.s.toFixed(2)),
    };
  }
  return {
    primary: null,
    method: "followup",
    reason: "I could not tell from the details alone.",
    also: [],
    uncertain: true,
    follow: FOLLOW,
  };
}

const SENS = [
  [/\b\d{4}\s?\d{4}\s?\d{4}\b/, "an Aadhaar-like number"],
  [/\b[A-Za-z]{5}\d{4}[A-Za-z]\b/, "a PAN-like number"],
  [/\b\d{9,18}\b/, "what looks like a bank account number"],
];

export function validateLeadForm(f) {
  const e = {};
  if (!f.name) e.name = "Please enter your name.";
  if (!f.company) e.company = "Please enter your company name.";
  if (!f.industry) e.industry = "Please choose an industry.";
  if (!f.stage) e.stage = "Please choose your business stage.";
  if (!f.cat) e.cat = 'Please choose a service category (or "Not sure").';
  if ((f.cat === "unsure" || f.svc === "Other / not listed") && !f.desc) {
    e.desc = "Please describe what you need so we can route you.";
  }
  if (f.email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email)) {
    e.email = "Email looks invalid.";
  }
  if (
    f.mobile &&
    !/^(\+91[\s-]?)?[6-9]\d{9}$/.test(f.mobile.replace(/[\s-]/g, "").replace(/^\+91/, "+91"))
  ) {
    e.mobile = "Enter a valid 10-digit Indian mobile number.";
  }
  for (const [r, w] of SENS) {
    if (r.test([f.desc, f.company, f.name].join(" "))) {
      e.desc = `Please remove ${w}. We never collect Aadhaar, PAN or bank details here.`;
    }
  }
  return e;
}

export const needsDocs = (id) => Boolean(DEPTS[id] && DEPTS[id].docs.length);

export const NODES = {
  x0: [7.5, -0.8, 11.6],
  x1: [7.5, -0.8, 10.2],
  x2: [7.5, 0, 6.3],
  x3: [7.5, 0, 3.8],
  out0: [0, -0.8, 15],
  out1: [0, -0.8, 10.6],
  out2: [0, 0, 6],
  door: [0, 0, 4],
  rcp: [-0.7, 0, 3.9],
  hubL: [-3.4, 0, 3.8],
  wL0: [-4.6, 0, 3.6],
  wL1: [-4.6, 0, 0.4],
  hr: [-5.1, 0, 0.4],
  hubR: [3.6, 0, 3.8],
  terR: [5.2, 0, 3.8],
  dR: [5.2, 0, 2.2],
  dR1: [5.2, 0, -0.2],
  sales: [7, 0, -0.2],
  s1b: [2.9, 0, 3],
  s1t: [2.9, 3.2, -1],
  mz1: [2.9, 3.2, -1.6],
  conf: [0, 3.2, -1.75],
  mzM: [0, 3.2, -1.6],
  mzL: [-2.9, 3.2, -1.6],
  s2b: [-2.9, 3.2, -1],
  mzWL: [-3.3, 3.2, -3],
  wL1a: [-4.6, 3.2, -3],
  wL1b: [-4.6, 3.2, 0.4],
  mzWR: [3.3, 3.2, -3],
  wR1a: [4.6, 3.2, -3],
  wR1b: [4.6, 3.2, -0.2],
  dm: [7, 3.2, -0.2],
  s2t: [-2.9, 6.4, 3],
  f2a: [-1.85, 6.4, 3.4],
  ipoA: [-0.3, 6.4, 3.4],
  valA: [0.9, 6.4, 3.4],
  founder: [0.9, 6.4, 2.7],
  f2b: [-1.85, 6.4, -0.55],
  f2c: [-1.85, 6.4, -3],
  f2WL: [-3.3, 6.4, -3],
  wL2a: [-4.6, 6.4, -3],
  wL2b: [-4.6, 6.4, 0.4],
  bm: [-6.5, 6.4, 0.9],
  f2e: [3, 6.4, -3],
  f2WR: [3.3, 6.4, -3],
  wR2a: [4.6, 6.4, -3],
  wR2b: [4.6, 6.4, -0.2],
  design: [5.35, 6.4, -0.2],
};

const EDGES =
  "terR-x3 x3-x2 x2-x1 x1-x0 out0-out1 out1-out2 out2-door door-rcp rcp-hubL door-hubR hubL-wL0 wL0-wL1 wL1-hr hubR-terR terR-dR dR-dR1 dR1-sales hubR-s1b s1b-s1t s1t-mz1 mz1-mzM mzM-conf mzM-mzL mzL-s2b s2b-s2t mzL-mzWL mzWL-wL1a wL1a-wL1b mz1-mzWR mzWR-wR1a wR1a-wR1b wR1b-dm s2t-f2a f2a-ipoA ipoA-valA valA-founder f2a-f2b f2b-f2c f2c-f2WL f2WL-wL2a wL2a-wL2b wL2b-bm f2c-f2e f2e-f2WR f2WR-wR2a wR2a-wR2b wR2b-design"
    .split(" ")
    .map((e) => e.split("-"));

const ADJ = {};
EDGES.forEach(([a, b]) => {
  (ADJ[a] = ADJ[a] || []).push(b);
  (ADJ[b] = ADJ[b] || []).push(a);
});

export function bfs(a, b) {
  const prev = { [a]: null };
  const q = [a];
  while (q.length) {
    const n = q.shift();
    if (n === b) break;
    (ADJ[n] || []).forEach((m) => {
      if (!(m in prev)) {
        prev[m] = n;
        q.push(m);
      }
    });
  }
  if (!(b in prev)) return null;
  const p = [];
  for (let n = b; n !== null; n = prev[n]) p.unshift(n);
  return p;
}

export const FLOOR_PLAN = {
  hr: { y: 0, s: "L", cx: -6.5, e: "wL1" },
  bm: { y: 6.4, s: "L", cx: -6.5, e: "wL2b" },
  sales: { y: 0, s: "R", cx: 6.5, e: "dR1" },
  dm: { y: 3.2, s: "R", cx: 6.5, e: "wR1b" },
  design: { y: 6.4, s: "R", cx: 7.05, e: "wR2b" },
  conf: { y: 3.2, s: "M", dx: 0, e: "mzM" },
  founder: { y: 6.4, s: "F", dx: 0.9, e: "valA" },
};

export function deptGeo(id) {
  const p = FLOOR_PLAN[id];
  if (p.s === "L")
    return { desk: [p.cx, 2], ex: [p.cx, 2.85], erot: id === "hr" ? Math.PI / 2 : Math.PI, vrot: 0, wide: [-8.5, 2.4, -4, -6.5, 1, 0.6] };
  if (p.s === "R")
    return {
      desk: [7, 1.2],
      ex: [7, 1.95],
      erot: Math.PI,
      vrot: 0,
      wide: id === "design" ? [5.0, 2.35, 2.1, 7.2, 0.95, -2.2] : [8.5, 2.4, -4, 6.5, 1, 0.2],
    };
  if (p.s === "M")
    return { desk: [p.dx, -3.1], ex: [p.dx, -3.9], erot: 0, vrot: Math.PI, wide: [3.4, 2.2, -1.4, -0.6, 1, -3.3] };
  return { desk: [p.dx, 1.4], ex: [p.dx, 0.4], erot: 0, vrot: Math.PI, wide: [3.5, 2.4, 3.8, 1, 1.1, 0.8] };
}

export const TOUR_STOPS = [
  [
    "TOUR_HR",
    "HR",
    [
      [-1.2, 0, 2.12],
      [0.65, 0, 2.15],
      [0.68, 0, 3.25],
      [0.32, 0, 3.62],
      [0.05, 0, 4.28],
      [-1.25, 0, 4.22],
      [-2.8, 0, 3.95],
      [-4.7, 0, 3.6],
      [-4.7, 0, 0.4],
      [-5.3, 0, 0.4],
      [-5.3, 0, -0.6],
    ],
    "This is our HR team. They take care of our people, culture and employee experience.",
    "hr",
  ],
  [
    "TOUR_SALES",
    "Sales",
    [
      [-4.7, 0, 3.5],
      [-3.2, 0, 3.6],
      [3.6, 0, 3.8],
      [5.2, 0, 3.8],
      [5.2, 0, 2.2],
      [5.2, 0, -0.2],
      [5.2, 0, -0.3],
      [5.2, 0, -1.3],
    ],
    "This is our Sales Team, where our team connects with clients and drives new business opportunities.",
    "sales",
  ],
  [
    "TOUR_CONFERENCE",
    "Conference",
    [
      [5.2, 0, 2.2],
      [5.2, 0, 3.8],
      [2.9, 0, 3.6],
      [2.9, 0, 3],
      [2.9, 3.2, -1],
      [2.9, 3.2, -1.6],
      [-2.9, 3.2, -1.6],
      [-3.3, 3.2, -3],
      [-4.6, 3.2, -3],
      [-4.6, 3.2, 0.5],
      [-5.2, 3.2, 0.5],
      [-5.2, 3.2, 1.5],
    ],
    "This is our conference room, where we discuss company achievements, growth, strategy and important business decisions.",
    "conf",
  ],
  [
    "TOUR_DIGITAL_MARKETING",
    "Digital Marketing",
    [
      [-4.6, 3.2, -3],
      [-3.3, 3.2, -3],
      [-2.9, 3.2, -1.6],
      [2.9, 3.2, -1.6],
      [3.3, 3.2, -3],
      [4.6, 3.2, -3],
      [4.6, 3.2, -0.2],
      [5.45, 3.2, -0.2],
      [5.45, 3.2, -2.55],
    ],
    "This is our Digital Marketing Team, where we work on digital growth, campaigns, content and online performance.",
    "dm",
  ],
  [
    "TOUR_BRANCH_MANAGER",
    "Branch Manager",
    [
      [4.6, 3.2, -0.2],
      [4.6, 3.2, -3],
      [3.3, 3.2, -3],
      [2.9, 3.2, -1.6],
      [-2.9, 3.2, -1.6],
      [-2.9, 3.2, -1],
      [-2.9, 6.4, 3],
      [-1.95, 6.4, 3.4],
      [-1.95, 6.4, -3],
      [-4.6, 6.4, -3],
      [-4.6, 6.4, 0.5],
      [-5.3, 6.4, 0.7],
      [-5.3, 6.4, 1.7],
    ],
    "This is our Branch Manager’s cabin, where branch operations and business performance are managed.",
    "bm",
  ],
  [
    "TOUR_OPERATIONS",
    "Operations",
    [
      [-4.6, 6.4, 0.5],
      [-4.6, 6.4, -3],
      [-1.85, 6.4, -3],
      [3.3, 6.4, -3],
      [4.6, 6.4, -3],
      [4.6, 6.4, -0.2],
      [5.35, 6.4, -0.2],
    ],
    "Here is our Operations Team, where projects are planned, coordinated and delivered smoothly behind the scenes.",
    "design",
  ],
  [
    "TOUR_FOUNDER",
    "Founder",
    [
      [4.6, 6.4, -0.2],
      [4.6, 6.4, -3],
      [3.3, 6.4, -3],
      [-1.85, 6.4, -3],
      [-1.85, 6.4, 3.4],
      [0.9, 6.4, 3.95],
      [0.9, 6.4, 2.7],
    ],
    "And this is our Founder’s cabin, where the overall business, growth and performance of the company are analysed.",
    "founder",
  ],
  [
    "TOUR_RECEPTION_FAREWELL",
    "Farewell",
    [
      [0.9, 6.4, 2.9],
      [0.9, 6.4, 3.95],
      [-1.95, 6.4, 3.95],
      [-2.9, 6.4, 3],
      [-2.9, 3.2, -1],
      [-2.9, 3.2, -1.6],
      [2.9, 3.2, -1.6],
      [2.9, 3.2, -1],
      [2.9, 0, 3],
      [2.9, 0, 3.6],
      [0.4, 0, 3.8],
      [-0.6, 0, 3.9],
    ],
    "Thank you for visiting Growthora Advisory. We hope you enjoyed the tour. We look forward to welcoming you again.",
    "rcp",
  ],
];

export const TOUR_NAMES = ["Reception", ...TOUR_STOPS.slice(0, 7).map((s) => s[1]), "Exit"];
export const TOUR_HOLDS = [6, 6, 9, 7, 10, 7, 7, 9, 6];
export const TOUR_LOOK_TARGETS = [
  [-1.2, 2.2],
  [-6.8, 2],
  [7.5, -1.5],
  [-6.6, -4.4],
  [7, -2],
  [-6.5, 4.2],
  [7.2, -2.2],
  [0.9, -0.9],
  [-0.6, 3.9],
];
export const TOUR_VPS = [
  [0.4, 0, 3.9],
  [-5.1, 0, 0.4],
  [5, 0, -0.5],
  [-5, 3.2, -0.5],
  [4.8, 3.2, -0.4],
  [-5, 6.4, -0.3],
  [4.9, 6.4, -0.2],
  [1.1, 6.4, 2.9],
  [0.4, 0, 3.9],
];

export const TOUR_GROUPS = [
  ["Ground floor", ["hr", "sales"]],
  ["First floor", ["conf", "dm"]],
  ["Top floor", ["bm", "design", "founder"]],
];

export const FREE_EXPLORE_GROUPS = [
  ["Ground floor", ["rcp", "hr", "sales", "exit"]],
  ["First floor", ["conf", "dm"]],
  ["Top floor", ["bm", "design", "founder"]],
];

export const FLOOR_MAP_ITEMS = [
  ["Top floor", ["Branch Manager", "Operations", "Founder"]],
  ["1st floor", ["Conference", "Digital Marketing"]],
  ["Ground floor", ["Reception", "HR", "Sales"]],
];

export const INDUSTRIES = [
  "Manufacturing",
  "Retail / Trading",
  "Services",
  "Food & Agri",
  "Technology / IT",
  "Healthcare",
  "Education",
  "Construction / Real estate",
  "Other",
];

export const STAGES = [
  "Idea stage",
  "Just starting up",
  "Operating",
  "Growing",
  "Scaling / expanding",
];

export const STATES = [
  "Andhra Pradesh",
  "Bihar",
  "Delhi",
  "Gujarat",
  "Haryana",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Tamil Nadu",
  "Telangana",
  "Uttar Pradesh",
  "West Bengal",
  "Other",
];
