import clientImg21 from "../assets/21.png";
import clientImg22 from "../assets/22.png";
import clientImg23 from "../assets/23.png";
import clientImg24 from "../assets/24.png";
import clientImg25 from "../assets/25.png";
import clientImg26 from "../assets/26.png";
import clientImg27 from "../assets/27.png";
import clientImg28 from "../assets/28.png";
import clientImg29 from "../assets/29.png";
import clientImg30 from "../assets/30.png";
import clientImg31 from "../assets/31.png";

export const GROWTHORA_BASE = "https://growthoraadvisory.com";

export const CLIENT_CUTOUTS = {
  21: { photo: clientImg21, cutoutClass: "cutout-top", storyId: 11 },
  22: { photo: clientImg22, cutoutClass: "cutout-pragnesh", storyId: 3 },
  23: { photo: clientImg23, cutoutClass: "cutout-top", storyId: 2 },
  24: { photo: clientImg24, cutoutClass: "cutout-poster", storyId: 10 },
  25: { photo: clientImg25, cutoutClass: "cutout-poster", storyId: 13 },
  26: { photo: clientImg26, cutoutClass: "cutout-top", storyId: 5 },
  27: { photo: clientImg27, cutoutClass: "cutout-top", storyId: 1 },
  28: { photo: clientImg28, cutoutClass: "cutout-top", storyId: 6 },
  29: { photo: clientImg29, cutoutClass: "cutout-tall", storyId: 4 },
  30: { photo: clientImg30, cutoutClass: "cutout-tall", storyId: 8 },
  31: { photo: clientImg31, cutoutClass: "cutout-tall", storyId: 7 },
};

export const CLIENT_CUTOUT_LIST = [
  CLIENT_CUTOUTS[21],
  CLIENT_CUTOUTS[22],
  CLIENT_CUTOUTS[23],
  CLIENT_CUTOUTS[26],
  CLIENT_CUTOUTS[28],
  CLIENT_CUTOUTS[29],
  CLIENT_CUTOUTS[30],
  CLIENT_CUTOUTS[31],
  CLIENT_CUTOUTS[24],
  CLIENT_CUTOUTS[25],
  CLIENT_CUTOUTS[27],
];

export const HERO_TRUST_AVATARS = [
  `${GROWTHORA_BASE}/images/hero/avatar1.jpg`,
  `${GROWTHORA_BASE}/images/hero/avatar2.jpg`,
  `${GROWTHORA_BASE}/images/hero/avatar3.jpg`,
];

export const HERO_TUNNEL_CARDS = [
  {
    id: "pragnesh",
    name: "Pragnesh",
    company: "Shikhodiya Technology",
    role: "Founder, Shikhodiya Technology",
    tag: "Tech MSME & Subsidies",
    iconKey: "file-check",
    dur: "2:03",
    photo: `${GROWTHORA_BASE}/images/stories/pragnesh_clean.jpg`,
    videoSrc: `${GROWTHORA_BASE}/videos/hero/testimonial_3.mp4`,
    quote:
      "Growthora guided us step-by-step through technology enterprise certifications, MSME benefits, and business financing with full transparency.",
  },
  {
    id: "yoshita-saxena",
    name: "Yoshita Saxena",
    company: "Kastha Foundation",
    role: "President, Kastha Foundation",
    tag: "Institutional Grants",
    iconKey: "award",
    dur: "1:48",
    photo: `${GROWTHORA_BASE}/images/stories/yoshita_saxena_clean.jpg`,
    videoSrc: `${GROWTHORA_BASE}/videos/hero/testimonial_2.mp4`,
    quote:
      "Growthora helped Kastha Foundation navigate institutional support, grants, and compliance with utmost professionalism and speed.",
  },
  {
    id: "raj-shekhar",
    name: "Raj Shekhar",
    company: "Strategic Scaling",
    role: "Founder, Strategic Scaling",
    tag: "Growth & Scale",
    iconKey: "trending-up",
    dur: "2:16",
    photo: `${GROWTHORA_BASE}/images/stories/raj_shekhar_clean.jpg`,
    videoSrc: `${GROWTHORA_BASE}/videos/hero/testimonial_1.mp4`,
    quote:
      "Working with Growthora has been a game-changer for our business. Their strategic insights and commitment helped us scale with confidence.",
  },
  {
    id: "neeraj-gupta",
    name: "Neeraj Gupta",
    company: "NG Foods",
    role: "Founder, NG Foods",
    tag: "Business Expansion",
    iconKey: "sparkles",
    dur: "1:58",
    photo: `${GROWTHORA_BASE}/images/stories/tunnel_neeraj_gupta.jpg`,
    videoSrc: `${GROWTHORA_BASE}/testimonial/5.mp4`,
    quote:
      "Secured our official recognition certificates and scaling capital through Growthora's structured documentation support and banking liaison.",
  },
  {
    id: "sakshi-sharma",
    name: "Sakshi Sharma",
    company: "Unventa International",
    role: "Founder, Unventa International",
    tag: "Startup India & Udyam",
    iconKey: "file-check",
    dur: "2:15",
    photo: `${GROWTHORA_BASE}/images/stories/sakshi_sharma.webp`,
    videoSrc: `${GROWTHORA_BASE}/testimonial/10.mp4`,
    quote:
      "Got our Startup India recognition and Udyam registration certificates completed with full clarity and zero delays.",
  },
  {
    id: "web-gurumantra",
    name: "Web Gurumantra",
    company: "Web Gurumantra Co.",
    role: "Leadership, Web Gurumantra Co.",
    tag: "Business Setup & Funding",
    iconKey: "building",
    dur: "2:20",
    photo: `${GROWTHORA_BASE}/images/stories/web_gurumantra.webp`,
    videoSrc: `${GROWTHORA_BASE}/testimonial/4.mp4`,
    quote:
      "A highly dependable partner for business registrations, government subsidies, and scaling capital. Exceptional responsiveness and guidance.",
  },
  {
    id: "client-testimonial-18",
    name: "Client Testimonial",
    company: "Growthora Client",
    role: "Founder, Growthora Client",
    tag: "Client Testimonial",
    iconKey: "award",
    dur: "1:00",
    photo: `${GROWTHORA_BASE}/testimonial/18.webp`,
    videoSrc: `${GROWTHORA_BASE}/testimonial/18.mp4`,
    quote:
      "Growthora helped us navigate business registration, compliance, and growth support smoothly with end-to-end guidance.",
  },
];

export const CLOSING_IMPACT_CARDS = [
  {
    id: "closing-raj",
    sector: "Manufacturing",
    dur: "01:02",
    quote:
      "Working with Growthora has been a game-changer for our business. Their strategic insights, professional approach and genuine commitment towards our growth have helped us scale with confidence.",
    name: "Raj Shekhar",
    role: "Founder, Strategic Scaling",
    tag: "Growth & Scale",
    photo: `${GROWTHORA_BASE}/images/stories/raj_shekhar_clean.jpg`,
    videoSrc: `${GROWTHORA_BASE}/testimonial/1.mp4`,
  },
  {
    id: "closing-yoshita",
    sector: "Foundation / NGO",
    dur: "01:00",
    quote:
      "Growthora helped Kastha Foundation navigate institutional support, grants, and compliance with utmost professionalism and speed.",
    name: "Yoshita Saxena",
    role: "President, Kastha Foundation",
    tag: "Institutional Grants",
    photo: `${GROWTHORA_BASE}/images/stories/yoshita_saxena_clean.jpg`,
    videoSrc: `${GROWTHORA_BASE}/testimonial/2.mp4`,
  },
  {
    id: "closing-pragnesh",
    sector: "Technology",
    dur: "00:53",
    quote:
      "Growthora guided us step-by-step through technology enterprise certifications, MSME benefits, and business financing with full transparency.",
    name: "Pragnesh",
    role: "Founder, Shikhodiya Technology",
    tag: "Tech MSME & Subsidies",
    photo: `${GROWTHORA_BASE}/images/stories/pragnesh_clean.jpg`,
    videoSrc: `${GROWTHORA_BASE}/testimonial/3.mp4`,
  },
];

export const TESTIMONIALS = [
  {
    id: "pragnesh",
    name: "Pragnesh",
    company: "Shikhodiya Technology",
    role: "Founder, Shikhodiya Technology",
    tag: "Tech MSME & Subsidies",
    dur: "2:03",
    letter: "P",
    photo: "https://growthora.co.in/images/stories/pragnesh_clean.jpg",
    videoSrc: "https://growthora.co.in/videos/hero/testimonial_3.mp4",
    quote:
      "Growthora guided us step-by-step through technology enterprise certifications, MSME benefits, and business financing with full transparency.",
    gradient: "linear-gradient(160deg,#4B0B63,#241A15)",
  },
  {
    id: "yoshita-saxena",
    name: "Yoshita Saxena",
    company: "Kastha Foundation",
    role: "President, Kastha Foundation",
    tag: "Institutional Grants",
    dur: "1:48",
    letter: "Y",
    photo: "https://growthora.co.in/images/stories/yoshita_saxena_clean.jpg",
    videoSrc: "https://growthora.co.in/videos/hero/testimonial_2.mp4",
    quote:
      "Growthora helped Kastha Foundation navigate institutional support, grants, and compliance with utmost professionalism and speed.",
    gradient: "linear-gradient(160deg,#680062,#2A1434)",
  },
  {
    id: "raj-shekhar",
    name: "Raj Shekhar",
    company: "Strategic Scaling",
    role: "Founder, Strategic Scaling",
    tag: "Growth & Scale",
    dur: "2:16",
    letter: "R",
    photo: "https://growthora.co.in/images/stories/raj_shekhar_clean.jpg",
    videoSrc: "https://growthora.co.in/videos/hero/testimonial_1.mp4",
    quote:
      "Working with Growthora has been a game-changer for our business. Their strategic insights and commitment helped us scale with confidence.",
    gradient: "linear-gradient(160deg,#350D46,#1F1A3A)",
  },
  {
    id: "neeraj-gupta",
    name: "Neeraj Gupta",
    company: "NG Foods",
    role: "Founder, NG Foods",
    tag: "Business Expansion",
    dur: "1:58",
    letter: "N",
    photo: "https://growthora.co.in/images/stories/tunnel_neeraj_gupta.jpg",
    videoSrc: "https://growthora.co.in/testimonial/5.mp4",
    quote:
      "Secured our official recognition certificates and scaling capital through Growthora's structured documentation support and banking liaison.",
    gradient: "linear-gradient(160deg,#8C3812,#30251F)",
  },
  {
    id: "sakshi-sharma",
    name: "Sakshi Sharma",
    company: "Unventa International",
    role: "Founder, Unventa International",
    tag: "Startup India & Udyam",
    dur: "2:15",
    letter: "S",
    photo: "https://growthora.co.in/images/stories/sakshi_sharma.webp",
    videoSrc: "https://growthora.co.in/testimonial/10.mp4",
    quote:
      "Got our Startup India recognition and Udyam registration certificates completed with full clarity and zero delays.",
    gradient: "linear-gradient(160deg,#5C1457,#241A15)",
  },
  {
    id: "web-gurumantra",
    name: "Web Gurumantra",
    company: "Web Gurumantra Co.",
    role: "Leadership, Web Gurumantra Co.",
    tag: "Business Setup & Funding",
    dur: "2:20",
    letter: "W",
    photo: "https://growthora.co.in/images/stories/web_gurumantra.webp",
    videoSrc: "https://growthora.co.in/testimonial/4.mp4",
    quote:
      "A highly dependable partner for business registrations, government subsidies, and scaling capital. Exceptional responsiveness and guidance.",
    gradient: "linear-gradient(160deg,#4B0B63,#30251F)",
  },
];

export const PORTRAITS = [
  {
    name: "Pragnesh",
    x: 8.7,
    y: 8.5,
    w: 9.5,
    h: 11.5,
    photo: "https://growthora.co.in/images/stories/pragnesh_clean.jpg",
    gradient: "linear-gradient(160deg,#c9a58a,#6b4a3a)",
  },
  {
    name: "Yoshita Saxena",
    x: 8.7,
    y: 21.5,
    w: 9.5,
    h: 11.5,
    photo: "https://growthora.co.in/images/stories/yoshita_saxena_clean.jpg",
    gradient: "linear-gradient(160deg,#d8b9a6,#8a5b49)",
  },
  {
    name: "Raj Shekhar",
    x: 19.5,
    y: 3.5,
    w: 9.5,
    h: 11.8,
    photo: "https://growthora.co.in/images/stories/raj_shekhar_clean.jpg",
    gradient: "linear-gradient(160deg,#8fa3b5,#2f4257)",
  },
  {
    name: "Neeraj Gupta",
    x: 19.5,
    y: 16.6,
    w: 9.5,
    h: 11.4,
    photo: "https://growthora.co.in/images/stories/tunnel_neeraj_gupta.jpg",
    gradient: "linear-gradient(160deg,#b9b3a8,#5c564b)",
  },
  {
    name: "Sakshi Sharma",
    x: 29,
    y: 9.3,
    w: 9.5,
    h: 11.6,
    photo: "https://growthora.co.in/images/stories/sakshi_sharma.webp",
    gradient: "linear-gradient(160deg,#9fb7c9,#3e5a73)",
  },
  {
    name: "Web Gurumantra",
    x: 39.5,
    y: 4.5,
    w: 9.5,
    h: 11.8,
    photo: "https://growthora.co.in/images/stories/web_gurumantra.webp",
    gradient: "linear-gradient(160deg,#d9a98b,#7a4630)",
  },
  {
    name: "Priya Raghavan",
    x: 49.8,
    y: 7.1,
    w: 9.5,
    h: 12,
    photo: "https://growthora.co.in/images/stories/case_records/priya_raghavan.webp",
    gradient: "linear-gradient(160deg,#c8ccd1,#555c66)",
  },
  {
    name: "Arjun Mehta",
    x: 60,
    y: 4,
    w: 9.5,
    h: 11.8,
    photo: "https://growthora.co.in/images/stories/case_records/arjun_mehta.webp",
    gradient: "linear-gradient(160deg,#d6b9a0,#7d5640)",
  },
  {
    name: "Rajat Agarwal",
    x: 70,
    y: 9.6,
    w: 9.5,
    h: 11.8,
    photo: "https://growthora.co.in/images/stories/case_records/rajat_agarwal.webp",
    gradient: "linear-gradient(160deg,#b3c4b0,#4a6247)",
  },
  {
    name: "Meera Iyer",
    x: 80.5,
    y: 3.2,
    w: 9.5,
    h: 11.8,
    photo: "https://growthora.co.in/images/stories/case_records/meera_iyer.webp",
    gradient: "linear-gradient(160deg,#c9b09a,#6e4d3a)",
  },
  {
    name: "Anjali Verma",
    x: 80.5,
    y: 17,
    w: 10.4,
    h: 13.6,
    photo: "https://growthora.co.in/images/stories/case_records/anjali_verma.webp",
    gradient: "linear-gradient(160deg,#9eb4d0,#2d4a72)",
    big: true,
  },
  {
    name: "Sandeep Rao",
    x: 91,
    y: 8.7,
    w: 9.5,
    h: 11.8,
    photo: "https://growthora.co.in/images/stories/case_records/sandeep_rao.webp",
    gradient: "linear-gradient(160deg,#d0a98a,#74462c)",
  },
  {
    name: "Nikhil Verma",
    x: 91,
    y: 21,
    w: 9.5,
    h: 11.8,
    photo: "https://growthora.co.in/images/stories/nikhil_verma.webp",
    gradient: "linear-gradient(160deg,#a9c2bf,#365c58)",
  },
];

export const SCHEMES = [
  { label: "CGTMSE", angle: 0 },
  { label: "PMEGP", angle: 60 },
  { label: "Mudra", angle: 120 },
  { label: "Startup India", angle: 180 },
  { label: "Udyam", angle: 240 },
  { label: "Stand-Up India", angle: 300 },
];

export const KPI_STATS = [
  { value: "2,137+", label: "Businesses Supported" },
  { value: "₹190 Cr+", label: "Funding Facilitated", highlight: true },
  { value: "12+", label: "Industries Served" },
  { value: "4.9/5", label: "Google Rating" },
  { value: "97%", label: "Success Rate" },
];

export const RECENT_OUTCOMES = [
  "Meridian Textiles, Coimbatore received ₹40 lakh collateral-free working capital under CGTMSE",
  "Forge Robotics, Ahmedabad received ₹50 lakh in funding & Startup India recognition",
  "HealthPlus Solutions, Delhi NCR got MSME registration and an eligibility report in 3 days",
  "Unventa International secured Startup India and Udyam certificates",
  "TechMudra Solutions, Jaipur secured funding and subsidy sanction",
  "Kastha Foundation received support on institutional grants and compliance",
  "Shikhodiya Technology completed certifications, MSME benefits and financing",
  "Web Gurumantra Company secured registrations, government subsidies and scaling capital",
];

export const RECENT_OUTCOME_ROWS = [
  { company: "Meridian Textiles, Coimbatore", outcome: "received ₹40 lakh collateral-free working capital under CGTMSE" },
  { company: "Forge Robotics, Ahmedabad", outcome: "received ₹50 lakh in funding & Startup India recognition" },
  { company: "HealthPlus Solutions, Delhi NCR", outcome: "got MSME registration and an eligibility report in 3 days" },
  { company: "Unventa International", outcome: "secured Startup India and Udyam certificates" },
  { company: "TechMudra Solutions, Jaipur", outcome: "secured funding and subsidy sanction" },
  { company: "Kastha Foundation", outcome: "received support on institutional grants and compliance" },
  { company: "Shikhodiya Technology", outcome: "completed certifications, MSME benefits and financing" },
  { company: "Web Gurumantra Company", outcome: "secured registrations, government subsidies and scaling capital" },
];

export const BEFORE_GROWTHORA_POINTS = [
  {
    title: "Funding Uncertainty",
    desc: "Traditional banks demanding 100%+ tangible collateral, slow multi-month evaluation cycles, and frequent rejections without clear guidance.",
  },
  {
    title: "Documentation Challenges",
    desc: "Complex DPR (Detailed Project Report) hurdles, missing regulatory clearances, and unverified financial projections causing bank bottlenecks.",
  },
  {
    title: "Limited Scheme Awareness",
    desc: "Unaware of high-value central & state subsidies (CGTMSE, PMEGP, Startup India Seed Fund) leaving lakhs of eligible benefits unclaimed.",
  },
  {
    title: "Business Expansion Difficulties",
    desc: "Founders stuck spending months chasing financing and bureaucratic paperwork rather than focusing on customer acquisition, hiring, and scaling.",
  },
];

export const AFTER_GROWTHORA_POINTS = [
  {
    title: "Expert Funding Guidance",
    desc: "Structured access to collateral-free credit up to ₹5 Cr through CGTMSE and direct liaison with leading nationalized and private bank partners.",
  },
  {
    title: "Documentation Assistance",
    desc: "Bank-ready Detailed Project Reports (DPRs), CA-certified projections, and airtight compliance clearance delivered within days.",
  },
  {
    title: "Government Scheme Support",
    desc: "Precision mapping to 20+ government subsidy schemes, interest subventions, and capital grants maximizing financial benefits.",
  },
  {
    title: "Structured Business Growth Planning",
    desc: "Immediate working capital infusion leading to plant expansion, technology adoption, and confident long-term enterprise growth.",
  },
];

export const VIDEO_STORIES = [
  {
    id: 22,
    name: "Client Testimonial",
    role: "Growthora Client",
    company: "Growthora Client",
    tag: "Latest Client Story",
    dur: "01:15",
    quote:
      "Our experience with Growthora Advisory was smooth and professionally managed, with clear guidance at every step.",
    videoSrc: `${GROWTHORA_BASE}/testimonial/22.mov`,
    photo: `${GROWTHORA_BASE}/testimonial/22.png`,
  },
  {
    id: 21,
    name: "Client Testimonial",
    role: "Growthora Client",
    company: "Growthora Client",
    tag: "Latest Client Story",
    dur: "01:10",
    quote:
      "Growthora provided responsive support and practical guidance that helped us move forward confidently.",
    videoSrc: `${GROWTHORA_BASE}/testimonial/21.mov`,
    photo: `${GROWTHORA_BASE}/testimonial/21.png`,
  },
  {
    id: 20,
    name: "Client Testimonial",
    role: "Growthora Client",
    company: "Growthora Client",
    tag: "Latest Client Story",
    dur: "01:08",
    quote:
      "The Growthora team made the process easier with transparent communication and dependable end-to-end support.",
    videoSrc: `${GROWTHORA_BASE}/testimonial/20.mov`,
    photo: `${GROWTHORA_BASE}/testimonial/20.png`,
  },
  {
    id: 1,
    name: "Raj Shekhar",
    role: "Founder & Entrepreneur",
    company: "Strategic Scaling",
    tag: "Growth & Scale",
    dur: "02:36",
    quote:
      "Working with Growthora has been a game-changer for our business. Their strategic insights, professional approach and genuine commitment towards our growth have helped us scale with confidence.",
    videoSrc: `${GROWTHORA_BASE}/testimonial/1.mp4`,
    photo: `${GROWTHORA_BASE}/testimonial/1.jpg`,
  },
  {
    id: 2,
    name: "Yoshita Saxena",
    role: "President",
    company: "Kastha Foundation",
    tag: "Institutional Grants",
    dur: "01:54",
    quote:
      "Growthora helped Kastha Foundation navigate institutional support, grants, and compliance with utmost professionalism and speed.",
    videoSrc: `${GROWTHORA_BASE}/testimonial/2.mp4`,
    photo: `${GROWTHORA_BASE}/testimonial/2.jpg`,
  },
  {
    id: 3,
    name: "Pragnesh",
    role: "Founder",
    company: "Shikhodiya Technology",
    tag: "Tech MSME & Subsidies",
    dur: "02:18",
    quote:
      "Growthora guided us step-by-step through technology enterprise certifications, MSME benefits, and business financing with full transparency.",
    videoSrc: `${GROWTHORA_BASE}/testimonial/3.mp4`,
    photo: `${GROWTHORA_BASE}/testimonial/3.jpg`,
  },
  {
    id: 4,
    name: "Web Gurumantra",
    role: "Leadership & Founder",
    company: "Web Gurumantra Company",
    tag: "Business Setup & Funding",
    dur: "01:50",
    quote:
      "A highly dependable partner for business registrations, government subsidies, and scaling capital. Exceptional responsiveness and guidance.",
    videoSrc: `${GROWTHORA_BASE}/testimonial/4.mp4`,
    photo: `${GROWTHORA_BASE}/testimonial/4.jpg`,
  },
  {
    id: 5,
    name: "Nikhil Sharma",
    role: "Founder & CEO",
    company: "DSE Enterprises",
    tag: "DSE & DPIIT Recognition",
    dur: "02:05",
    quote:
      "Secured our official recognition certificates through Growthora's structured documentation support and government liaison.",
    videoSrc: `${GROWTHORA_BASE}/testimonial/5.mp4`,
    photo: `${GROWTHORA_BASE}/testimonial/5.webp`,
  },
  {
    id: 6,
    name: "Gayatri",
    role: "Enterprise Founder",
    company: "Gayatri Agro Enterprises",
    tag: "Startup India & Udyam Certificates",
    dur: "01:40",
    quote:
      "The team guided us through every compliance step with dedication, transparent updates, and prompt support.",
    videoSrc: `${GROWTHORA_BASE}/testimonial/6.mp4`,
    photo: `${GROWTHORA_BASE}/testimonial/6.webp`,
  },
  {
    id: 7,
    name: "Industrial Manufacturer",
    role: "Operations Head",
    company: "Precision Engineering Works",
    tag: "DPI Certificate & Compliance",
    dur: "02:22",
    quote:
      "Smooth verification process for our industrial certifications, tax incentives, and statutory compliance documentation.",
    videoSrc: `${GROWTHORA_BASE}/testimonial/7.mp4`,
    photo: `${GROWTHORA_BASE}/testimonial/7.webp`,
  },
  {
    id: 8,
    name: "Tech Startup Founder",
    role: "Co-Founder",
    company: "Nexus Tech Innovations",
    tag: "Startup India & DPI Certificates",
    dur: "02:08",
    quote:
      "Professional advisory team that delivered on every commitment with complete transparency and end-to-end follow up.",
    videoSrc: `${GROWTHORA_BASE}/testimonial/8.mp4`,
    photo: `${GROWTHORA_BASE}/testimonial/8.webp`,
  },
  {
    id: 9,
    name: "Innovation Enterprise",
    role: "Director",
    company: "Aura Labs Pvt Ltd",
    tag: "Startup India Certificate",
    dur: "02:10",
    quote:
      "Exceptional assistance in navigating government startup schemes, tax exemptions, and recognition filings.",
    videoSrc: `${GROWTHORA_BASE}/testimonial/9.mp4`,
    photo: `${GROWTHORA_BASE}/testimonial/9.png`,
  },
  {
    id: 10,
    name: "Sakshi Sharma",
    role: "Founder",
    company: "Unventa International Pvt Ltd",
    tag: "Startup India & Udyam Certificate",
    dur: "01:45",
    quote:
      "Got our Startup India recognition and Udyam registration certificates completed with full clarity and zero delays.",
    videoSrc: `${GROWTHORA_BASE}/testimonial/10.mov`,
    photo: `${GROWTHORA_BASE}/testimonial/10.webp`,
  },
  {
    id: 11,
    name: "Avanta International",
    role: "Executive Director",
    company: "Avanta International Pvt Ltd",
    tag: "ISO & Compliance Certificate",
    dur: "02:15",
    quote:
      "Comprehensive corporate advisory, ISO certifications, and regulatory support handled end-to-end.",
    videoSrc: `${GROWTHORA_BASE}/testimonial/11.mov`,
    photo: `${GROWTHORA_BASE}/testimonial/11.webp`,
  },
  {
    id: 12,
    name: "Corporate Client",
    role: "Founder & CEO",
    company: "Zenith Global Corp",
    tag: "Statutory Certification",
    dur: "01:55",
    quote:
      "Reliable corporate registration and statutory approval process with exceptional speed and advisory clarity.",
    videoSrc: `${GROWTHORA_BASE}/testimonial/12.mov`,
    photo: `${GROWTHORA_BASE}/testimonial/12.png`,
  },
  {
    id: 13,
    name: "Divya",
    role: "Founder",
    company: "Divya Organic Foods",
    tag: "Startup India Certificate",
    dur: "01:42",
    quote:
      "Secured our Startup India recognition smoothly. Growthora made the complex paperwork feel effortless.",
    videoSrc: `${GROWTHORA_BASE}/testimonial/13.mov`,
    photo: `${GROWTHORA_BASE}/testimonial/13.png`,
  },
  {
    id: 14,
    name: "Prashant Kumar",
    role: "Managing Director",
    company: "Veneto Pvt Ltd",
    tag: "Enterprise Compliance",
    dur: "01:50",
    quote:
      "Veneto achieved key enterprise certifications in record time with Growthora's methodical advisory framework.",
    videoSrc: `${GROWTHORA_BASE}/testimonial/14.mov`,
    photo: `${GROWTHORA_BASE}/testimonial/14.png`,
  },
  {
    id: 15,
    name: "Emerging Enterprise",
    role: "Promoter",
    company: "Apex Dynamics LLP",
    tag: "Startup India Seed & Certificate",
    dur: "02:02",
    quote:
      "From application documentation to liaisoning, Growthora supported our expansion journey at every step.",
    videoSrc: `${GROWTHORA_BASE}/testimonial/15.mov`,
    photo: `${GROWTHORA_BASE}/testimonial/15.png`,
  },
  {
    id: 16,
    name: "Sunil Patil",
    role: "Partner",
    company: "Ricora Projects LLP",
    tag: "Startup India & MSME Benefits",
    dur: "01:48",
    quote:
      "Ricora Projects unlocked MSME benefits and government scheme mapping seamlessly thanks to Growthora's expert advisors.",
    videoSrc: `${GROWTHORA_BASE}/testimonial/16.mov`,
    photo: `${GROWTHORA_BASE}/testimonial/16.png`,
  },
  {
    id: 17,
    name: "Sahil Arun",
    role: "Founder",
    company: "Saras Smart Commerce",
    tag: "Startup India & Udyam Certificate",
    dur: "01:56",
    quote:
      "Growthora helped Saras Smart Commerce secure Startup India and Udyam certification smoothly with complete end-to-end guidance.",
    videoSrc: `${GROWTHORA_BASE}/testimonial/17.mov`,
    photo: `${GROWTHORA_BASE}/testimonial/17.png`,
  },
  {
    id: 18,
    name: "Client Testimonial",
    role: "Founder",
    company: "Growthora Client",
    tag: "Client Testimonial",
    dur: "01:00",
    quote:
      "Growthora helped us navigate business registration, compliance, and growth support smoothly with end-to-end guidance.",
    videoSrc: `${GROWTHORA_BASE}/testimonial/18.mp4`,
    photo: `${GROWTHORA_BASE}/testimonial/18.webp`,
  },
];

export const JOURNEY_STAGES = [
  {
    id: 0,
    number: "01",
    title: "Business Challenge",
    badge: "STAGE 01 • ASSESSMENT",
    timeframe: "Day 1 — Onboarding",
    headingTitle: "Business Challenge:",
    headingSubtitle: "Identifying Bottlenecks & Growth Gaps",
    tagline:
      "High collateral demands, working capital shortages, and complex bureaucratic procedures hold back promising enterprises.",
    points: [
      "Working capital bottlenecks impacting daily operations and order fulfillment",
      "Traditional commercial banks demanding 100%+ tangible real estate collateral",
      "Lack of awareness about central and state subsidy schemes available for the sector",
      "Rejection of loan applications due to unverified project documentation",
    ],
    deliverable: "Free Initial Diagnostic & Scheme Eligibility Report",
    image: `${GROWTHORA_BASE}/images/journey/stage_01_challenge.webp`,
    alt: "Business Challenge — Business gap assessment blocks, checklist, and strategic planning",
  },
  {
    id: 1,
    number: "02",
    title: "Expert Consultation",
    badge: "STAGE 02 • STRATEGY",
    timeframe: "Days 2–7 — Structuring",
    headingTitle: "Expert Consultation:",
    headingSubtitle: "Scheme Mapping & Financial Modeling",
    tagline:
      "Senior advisors analyze your balance sheet, evaluate 20+ government schemes, and prepare bank-ready Detailed Project Reports.",
    points: [
      "One-on-one session with dedicated government funding and banking advisors",
      "Precision scheme identification (CGTMSE, PMEGP, Startup India, Stand-Up India)",
      "Comprehensive DPR preparation with CA-certified 5-year financial projections",
      "Regulatory gap closure (Udyam, GST, DPIIT recognition, statutory filings)",
    ],
    deliverable: "Bank-Ready DPR & Government Scheme Dossier",
    image: `${GROWTHORA_BASE}/images/journey/stage_02_strategy.webp`,
    alt: "Expert Consultation — Financial modeling projections, government scheme blocks, and DPR documentation",
  },
  {
    id: 2,
    number: "03",
    title: "Funding Support",
    badge: "STAGE 03 • EXECUTION",
    timeframe: "Weeks 2–6 — Banking Liaison",
    headingTitle: "Funding Support:",
    headingSubtitle: "Liaison, Sanction & Documentation",
    tagline:
      "Direct liaison with nationalized banks, state nodal agencies, and credit guarantee trusts to fast-track sanction letters.",
    points: [
      "Application submission across verified public and private sector partner banks",
      "Direct coordination with credit managers, minimizing branch friction and delays",
      "End-to-end follow-up for CGTMSE guarantee cover approvals up to ₹5 Crore",
      "Queries and compliance verification handled proactively by our finance desk",
    ],
    deliverable: "Official Loan Sanction & Government Subsidy In-Principle Approval",
    image: `${GROWTHORA_BASE}/images/journey/stage-03-funding-support.png`,
    alt: "Funding Support — Bank consultation, CGTMSE guarantee cover, compliance documentation, and loan sanction",
  },
  {
    id: 3,
    number: "04",
    title: "Business Growth",
    badge: "STAGE 04 • EXPANSION",
    timeframe: "Post-Disbursement — Scale",
    headingTitle: "Business Growth:",
    headingSubtitle: "Disbursement, Scaling & Subsidies",
    tagline:
      "Collateral-free capital is disbursed into your bank account, enabling modern plant machinery, hiring, and sustained market expansion.",
    points: [
      "Immediate liquidity infusion supporting bulk raw material procurement",
      "Capacity expansion and technological modernization of production facilities",
      "Capital subsidies disbursed directly to loan account, reducing effective borrowing cost",
      "Continuous advisory support for post-funding compliance and next growth rounds",
    ],
    deliverable: "Multiplied Capacity, Reduced Interest Burden & Sustainable Scale",
    image: `${GROWTHORA_BASE}/images/journey/stage_04_expansion.webp`,
    alt: "Business Growth — Modern manufacturing expansion, capacity scaling, and loan disbursement",
  },
];

export const IN_DEPTH_CASES = [
  {
    id: "meridian",
    shortTitle: "Meridian Textiles",
    shortTag: "₹40 Lakh",
    company: "Meridian Textiles",
    location: "Coimbatore, Tamil Nadu",
    industry: "Textiles & Garment Manufacturing",
    amount: "₹40 Lakh",
    amountLabel: "Working Capital",
    scheme: "CGTMSE (Credit Guarantee Fund Trust)",
    sealText: "CGTMSE SANCTIONED",
    chips: ["Textiles", "CGTMSE Loan", "Coimbatore"],
    summary:
      "Collateral-free working capital for Meridian Textiles, inside two months with no personal property pledged.",
    challenge:
      "Sudden export order surge required ₹40 lakh in working capital for high-grade yarn procurement. Traditional commercial banks demanded physical collateral property, which was already tied up in existing production units.",
    strategy:
      "Growthora financial consultants evaluated the balance sheet, formulated a Detailed Project Report (DPR), mapped the unit under the CGTMSE guarantee scheme in 7 days, and managed end-to-end bank documentation.",
    outcome:
      "₹40 Lakh working capital sanctioned and disbursed in under 60 days, enabling timely export fulfillment and doubling seasonal revenue.",
    shortChallenge: "Working capital shortage for a growing textile business.",
    shortStrategy:
      "CGTMSE scheme mapping, DPR preparation, and banking coordination.",
    shortOutcome: "₹40 Lakh working capital sanctioned and disbursed.",
    quote:
      "Growthora mapped us to CGTMSE in a week and handled every filing. We had ₹40 lakh in collateral-free working capital inside two months.",
    founder: "Priya Raghavan",
    founderRole: "Founder, Meridian Textiles",
    metrics: [
      { label: "Funding Received", val: "₹40 Lakh" },
      { label: "Business Growth", val: "2.8x" },
      { label: "Ongoing Support", val: "2 Years" },
    ],
    image: `${GROWTHORA_BASE}/images/case-studies/meridian_textiles.webp`,
  },
  {
    id: "forge-robotics",
    shortTitle: "Forge Robotics",
    shortTag: "₹50 Lakh",
    company: "Forge Robotics",
    location: "Ahmedabad, Gujarat",
    industry: "DeepTech & Industrial Robotics",
    amount: "₹50 Lakh",
    amountLabel: "Institutional Grants",
    scheme: "Startup India & DPIIT Seed Funding",
    sealText: "DPIIT RECOGNIZED",
    chips: ["DeepTech", "Startup India", "Ahmedabad"],
    summary:
      "Funding for Forge Robotics after structured Startup India DPIIT recognition and government grant assessment.",
    challenge:
      "High upfront prototyping and sensor development costs. The startup lacked formal regulatory certification required to access state innovation funds and central government incubation grants.",
    strategy:
      "Structured legal incorporation, accelerated Udyam registration, and prepared a bulletproof DPIIT Startup India application that received approval on first submission, unlocking eligibility for non-dilutive grants.",
    outcome:
      "₹50 Lakh in institutional funding and innovation grants secured without diluting founder equity, accelerating automated assembly line testing.",
    shortChallenge:
      "High prototyping costs and unverified statutory startup registrations.",
    shortStrategy:
      "Structured Udyam, incorporation, and DPIIT Seed Fund application.",
    shortOutcome: "₹50 Lakh non-dilutive government grants secured successfully.",
    quote:
      "Udyam, GST, and Startup India recognition, done correctly, the first time. The assessment told us exactly which grants we qualified for.",
    founder: "Arjun Mehta",
    founderRole: "Co-founder, Forge Robotics",
    metrics: [
      { label: "Funding Received", val: "₹50 Lakh" },
      { label: "Valuation Growth", val: "3.5x" },
      { label: "Ongoing Support", val: "1.5 Years" },
    ],
    image: `${GROWTHORA_BASE}/images/case-studies/forge_robotics.webp`,
  },
  {
    id: "techmudra",
    shortTitle: "TechMudra Solutions",
    shortTag: "Sanctioned",
    company: "TechMudra Solutions",
    location: "Jaipur, Rajasthan",
    industry: "Enterprise Software & IT Services",
    amount: "Sanctioned",
    amountLabel: "Subsidy & Scaling",
    scheme: "State IT Industrial Policy & Capital Subsidy",
    sealText: "SUBSIDY APPROVED",
    chips: ["IT & SaaS", "Capital Subsidy", "Jaipur"],
    summary:
      "Government subsidy sanction and institutional financing for IT facility expansion and cloud infrastructure.",
    challenge:
      "Rapid workforce expansion required modernized cloud servers and data infrastructure. High interest rates on private loans threatened cash flow stability.",
    strategy:
      "Leveraged government MSME capital subsidy provisions for digital technology enterprises, filed complete project documentation, and represented the case at the state promotion board.",
    outcome:
      "Subsidized loan clearance and interest subvention benefits approved, reducing effective capital borrowing costs by over 45%.",
    shortChallenge:
      "High capital expenditure for modern IT infrastructure and cloud servers.",
    shortStrategy:
      "MSME capital subsidy filing and interest subvention mapping.",
    shortOutcome: "45% borrowing cost reduction and sanctioned scaling subsidy.",
    quote:
      "Growthora's team is highly professional and helped us in every step. Their support in getting funding and subsidy sanction was outstanding.",
    founder: "Rajat Agarwal",
    founderRole: "CEO, TechMudra Solutions",
    metrics: [
      { label: "Subsidy Benefit", val: "45% Off" },
      { label: "Team Expansion", val: "3x Growth" },
      { label: "Compliance Status", val: "100% Cleared" },
    ],
    image: `${GROWTHORA_BASE}/images/case-studies/techmudra_solutions.webp`,
  },
  {
    id: "healthplus",
    shortTitle: "HealthPlus Solutions",
    shortTag: "3 Days",
    company: "HealthPlus Solutions",
    location: "Delhi NCR",
    industry: "Healthcare & Diagnostic Services",
    amount: "3 Days",
    amountLabel: "Turnaround Delivery",
    scheme: "MSME Registration & Scheme Eligibility",
    sealText: "MSME RECOGNIZED",
    chips: ["Healthcare", "MSME Clearance", "Delhi NCR"],
    summary:
      "Turnaround MSME registration, GST verification, and comprehensive government scheme eligibility dossier.",
    challenge:
      "Urgent compliance clearance needed within 96 hours to meet government tender eligibility criteria for hospital supplies.",
    strategy:
      "Mobilized chartered accountants and legal specialists to audit documentation, file expedited registrations, and produce certified eligibility reports.",
    outcome:
      "Full MSME certificate issued, scheme dossier submitted, and tender bid cleared within 3 business days.",
    shortChallenge:
      "Urgent 96-hour compliance clearance needed for hospital supplies tender.",
    shortStrategy:
      "Chartered accountants document audit, expedited filing, and dossier clearance.",
    shortOutcome:
      "100% tender qualification and statutory clearance in under 3 days.",
    quote:
      "We received our MSME registration and scheme eligibility report within 3 days. Very reliable, responsive and transparent advisory team.",
    founder: "Meera Iyer",
    founderRole: "Founder, HealthPlus Solutions",
    metrics: [
      { label: "Turnaround Time", val: "3 Days" },
      { label: "Tender Eligibility", val: "100% Qualified" },
      { label: "Compliance Score", val: "Flawless" },
    ],
    image: `${GROWTHORA_BASE}/images/case-studies/healthplus_solutions.webp`,
  },
];

export const SPOTLIGHT_CLIENTS = [
  {
    id: "client-raj-shekhar",
    name: "Raj Shekhar",
    company: "ScaleMatrix Tech",
    role: "Founder & CEO",
    industry: "Technology",
    industryKey: "technology",
    city: "Bengaluru",
    state: "Karnataka",
    hubId: "bangalore",
    photo: `${GROWTHORA_BASE}/images/stories/raj_shekhar_clean.jpg`,
    avatar: `${GROWTHORA_BASE}/images/stories/avatars/raj_shekhar.webp`,
    hasVideo: true,
    videoSrc: `${GROWTHORA_BASE}/testimonial/1.mp4`,
    duration: "02:36",
    quote:
      "Working with Growthora has been a game-changer for our business. Their strategic insights, professional approach and genuine commitment helped us scale with confidence.",
    challenge:
      "High-growth software enterprise requiring non-dilutive working capital and structured banking liaison without pledging personal real estate assets.",
    support:
      "Strategic financial modeling, DPIIT Startup India alignment, and syndication with premier nationalized banking partners.",
    outcome:
      "Structured growth capital secured with tax exemptions cleared under the Startup India framework.",
    badge: "Growth Capital & DPIIT",
  },
  {
    id: "client-yoshita-saxena",
    name: "Yoshita Saxena",
    company: "Kastha Foundation",
    role: "President",
    industry: "Startups",
    industryKey: "startups",
    city: "Jaipur",
    state: "Rajasthan",
    hubId: "jaipur",
    photo: `${GROWTHORA_BASE}/images/stories/yoshita_saxena_clean.jpg`,
    avatar: `${GROWTHORA_BASE}/images/stories/avatars/yoshita_saxena.webp`,
    hasVideo: true,
    videoSrc: `${GROWTHORA_BASE}/testimonial/2.mp4`,
    duration: "01:54",
    quote:
      "Growthora helped Kastha Foundation navigate institutional support, grants, and compliance with utmost professionalism and remarkable turnaround speed.",
    challenge:
      "Complex institutional compliance, CSR eligibility filings, and multi-tier government grant documentation for grassroots initiatives.",
    support:
      "End-to-end statutory alignment, DPR compilation, and institutional liaison for institutional grant clearances.",
    outcome:
      "Institutional grants cleared and statutory compliances successfully established.",
    badge: "Institutional Grants & Compliance",
  },
  {
    id: "client-pragnesh-thakkar",
    name: "Pragnesh Thakkar",
    company: "Shikhodiya Technology",
    role: "Founder",
    industry: "Technology",
    industryKey: "technology",
    city: "Ahmedabad",
    state: "Gujarat",
    hubId: "ahmedabad",
    photo: `${GROWTHORA_BASE}/images/stories/pragnesh_clean.jpg`,
    avatar: `${GROWTHORA_BASE}/images/stories/avatars/pragnesh.webp`,
    hasVideo: true,
    videoSrc: `${GROWTHORA_BASE}/testimonial/3.mp4`,
    duration: "02:18",
    quote:
      "Growthora guided us step-by-step through technology enterprise certifications, MSME benefits, and business financing with total transparency.",
    challenge:
      "Navigating technology certifications, MSME priority lending benefits, and structured loan syndication for IT infrastructure.",
    support:
      "Precision mapping to tech enterprise schemes, Detailed Project Report (DPR) preparation, and bank underwriting assistance.",
    outcome:
      "Technology enterprise certifications cleared and business financing secured.",
    badge: "MSME Financing & Tech Certification",
  },
  {
    id: "client-priya-raghavan",
    name: "Priya Raghavan",
    company: "Meridian Textiles",
    role: "Founder",
    industry: "Manufacturing",
    industryKey: "manufacturing",
    city: "Coimbatore",
    state: "Tamil Nadu",
    hubId: null,
    photo: `${GROWTHORA_BASE}/images/stories/case_records/priya_raghavan.webp`,
    avatar: `${GROWTHORA_BASE}/images/stories/avatars/priya_raghavan.webp`,
    hasVideo: false,
    quote:
      "Growthora mapped us to CGTMSE in a week and handled every filing. We had ₹40 lakh in collateral-free working capital inside two months.",
    challenge:
      "Heavy raw material procurement cycle requiring immediate working capital while traditional lenders demanded 100%+ tangible real estate collateral.",
    support:
      "Comprehensive financial modeling, CGTMSE scheme structuring, and structured loan syndication through a nationalized bank.",
    outcome:
      "₹40 Lakh collateral-free working capital disbursed within two months.",
    badge: "₹40 Lakh CGTMSE Sanction",
  },
  {
    id: "client-arjun-mehta",
    name: "Arjun Mehta",
    company: "Forge Robotics",
    role: "Co-founder",
    industry: "Technology",
    industryKey: "technology",
    city: "Ahmedabad",
    state: "Gujarat",
    hubId: "ahmedabad",
    photo: `${GROWTHORA_BASE}/images/stories/case_records/arjun_mehta.webp`,
    avatar: `${GROWTHORA_BASE}/images/stories/avatars/arjun_mehta.webp`,
    hasVideo: false,
    quote:
      "Udyam, GST, and Startup India recognition, done correctly, the first time. The assessment told us exactly which grants we qualified for.",
    challenge:
      "High R&D prototype costs and navigating the multi-stage government grant evaluation process without losing equity to early investors.",
    support:
      "Government grant mapping, technical pitch documentation, and end-to-end guidance through Startup India Seed Fund Scheme.",
    outcome:
      "₹50 Lakh non-dilutive seed funding received without equity dilution.",
    badge: "₹50 Lakh Seed Grant",
  },
  {
    id: "client-rajat-agarwal",
    name: "Rajat Agarwal",
    company: "TechMudra Solutions",
    role: "CEO",
    industry: "Technology",
    industryKey: "technology",
    city: "Jaipur",
    state: "Rajasthan",
    hubId: "jaipur",
    photo: `${GROWTHORA_BASE}/images/stories/case_records/rajat_agarwal.webp`,
    avatar: `${GROWTHORA_BASE}/images/stories/avatars/rajat_agarwal.webp`,
    hasVideo: false,
    quote:
      "Growthora's team is highly professional and helped us in every step. Their support in getting funding and subsidy sanction was outstanding.",
    challenge:
      "Scaling engineering team and cloud infrastructure to meet international export contracts while managing domestic cash flow constraints.",
    support:
      "Export promotion documentation, IT industry subsidy advisory, and collateral-free credit syndication.",
    outcome:
      "Business funding and subsidy sanction cleared to support multi-country expansion.",
    badge: "Subsidy & Funding Sanction",
  },
  {
    id: "client-meera-iyer",
    name: "Meera Iyer",
    company: "HealthPlus Solutions",
    role: "Founder",
    industry: "Healthcare",
    industryKey: "healthcare",
    city: "Delhi NCR",
    state: "Delhi",
    hubId: null,
    photo: `${GROWTHORA_BASE}/images/stories/case_records/meera_iyer.webp`,
    avatar: `${GROWTHORA_BASE}/images/stories/avatars/meera_iyer.webp`,
    hasVideo: false,
    quote:
      "We received our MSME registration and scheme eligibility report within 3 days. Very reliable, responsive and transparent advisory team.",
    challenge:
      "Securing medical diagnostics equipment financing under stringent healthcare sector regulatory guidelines.",
    support:
      "Rapid MSME registration, precision scheme mapping, and bank-ready DPR formulation for medical equipment.",
    outcome: "MSME registration and scheme eligibility approved within 3 days.",
    badge: "3-Day Turnaround Approval",
  },
  {
    id: "client-sakshi-sharma",
    name: "Sakshi Sharma",
    company: "Unventa International",
    role: "Founder",
    industry: "Startups",
    industryKey: "startups",
    city: "Punjab",
    state: "Punjab",
    hubId: null,
    photo: `${GROWTHORA_BASE}/images/stories/sakshi_sharma.webp`,
    avatar: `${GROWTHORA_BASE}/images/stories/avatars/sakshi_sharma.webp`,
    hasVideo: true,
    videoSrc: `${GROWTHORA_BASE}/testimonial/10.mov`,
    duration: "01:45",
    quote:
      "Got our Startup India recognition and Udyam certification without any back and forth. Growthora made the compliance process effortless.",
    challenge:
      "Navigating export certification requirements and DPIIT recognition for emerging cross-border commerce venture.",
    support:
      "Complete documentation filing for Startup India recognition, Udyam registration, and statutory export compliance.",
    outcome:
      "Both official Startup India and Udyam certificates successfully issued.",
    badge: "Startup India & Udyam Issued",
  },
  {
    id: "client-nikhil-verma",
    name: "Nikhil Verma",
    company: "Kisan Agri Logistics",
    role: "Managing Partner",
    industry: "Agriculture",
    industryKey: "agriculture",
    city: "Jaipur",
    state: "Rajasthan",
    hubId: "jaipur",
    photo: `${GROWTHORA_BASE}/images/stories/nikhil_verma.webp`,
    avatar: `${GROWTHORA_BASE}/images/stories/avatars/nikhil_verma.webp`,
    hasVideo: true,
    videoSrc: `${GROWTHORA_BASE}/testimonial/5.mp4`,
    duration: "02:05",
    quote:
      "Secured ₹1.20 Cr funding sanction under Agri Infrastructure Fund and CGSS. Exceptional financial advisory and bank coordination.",
    challenge:
      "High capital requirement for cold chain storage equipment and rural supply chain expansion.",
    support:
      "Detailed Project Report (DPR) under Agriculture Infrastructure Fund (AIF) and Credit Guarantee Scheme for Micro and Small Enterprises.",
    outcome:
      "₹1.20 Cr funding sanction cleared with 3% interest subvention under AIF.",
    badge: "₹1.20 Cr AIF Sanction",
  },
  {
    id: "client-anjali-verma",
    name: "Anjali Verma",
    company: "GreenTech Innovations",
    role: "Founder",
    industry: "Startups",
    industryKey: "startups",
    city: "Pune",
    state: "Maharashtra",
    hubId: "pune",
    photo: `${GROWTHORA_BASE}/images/stories/case_records/anjali_verma.webp`,
    avatar: `${GROWTHORA_BASE}/images/stories/avatars/anjali_verma.webp`,
    hasVideo: false,
    quote:
      "Best consultancy for MSME startups! They made the whole government subsidy and bank documentation process completely simple and hassle-free.",
    challenge:
      "Early-stage green technology startup seeking government capital subsidy without collateral constraints.",
    support:
      "PMEGP application structuring, project viability study, and direct liaison with nodal state agency.",
    outcome:
      "Capital subsidy sanction and bank documentation cleared without hassle.",
    badge: "GreenTech Subsidy Sanction",
  },
  {
    id: "client-vikram-joshi",
    name: "Vikram Joshi",
    company: "Deccan Precision Auto",
    role: "Director",
    industry: "Manufacturing",
    industryKey: "manufacturing",
    city: "Pune",
    state: "Maharashtra",
    hubId: "pune",
    photo: `${GROWTHORA_BASE}/images/stories/case_records/vikram_joshi.webp`,
    avatar: `${GROWTHORA_BASE}/images/stories/avatars/vikram_joshi.webp`,
    hasVideo: false,
    quote:
      "Approved for ₹85 Lakh CGTMSE machinery term loan without any collateral requirement. Excellent technical documentation and banking liaison.",
    challenge:
      "Procuring CNC precision machinery for automotive components manufacturing under tight delivery contracts.",
    support:
      "Technical project appraisal, collateral-free CGTMSE machinery loan preparation, and banking syndicate presentation.",
    outcome:
      "₹85 Lakh CGTMSE collateral-free machinery term loan approved.",
    badge: "₹85 Lakh Machinery Loan",
  },
  {
    id: "client-sandeep-rao",
    name: "Sandeep Rao",
    company: "BuildEasy Infra",
    role: "Director",
    industry: "Manufacturing",
    industryKey: "manufacturing",
    city: "Bengaluru",
    state: "Karnataka",
    hubId: "bangalore",
    photo: `${GROWTHORA_BASE}/images/stories/case_records/sandeep_rao.webp`,
    avatar: `${GROWTHORA_BASE}/images/stories/avatars/sandeep_rao.webp`,
    hasVideo: false,
    quote:
      "Their deep knowledge in government schemes like PMEGP and CGTMSE is exceptional. Truly a trusted growth partner for our business expansion.",
    challenge:
      "Mobilizing working capital for heavy civil engineering contracts and machinery purchase.",
    support:
      "PMEGP and CGTMSE dual-track facility preparation and bank liaison across public sector bank branches.",
    outcome:
      "Collateral-free credit facility cleared for business expansion.",
    badge: "PMEGP & CGTMSE Structured",
  },
  {
    id: "client-rajesh-patel",
    name: "Rajesh Patel",
    company: "Shree Balaji Food Processing",
    role: "Managing Director",
    industry: "Agriculture",
    industryKey: "agriculture",
    city: "Rajkot",
    state: "Gujarat",
    hubId: null,
    photo: `${GROWTHORA_BASE}/images/stories/case_records/rajesh_patel.webp`,
    avatar: `${GROWTHORA_BASE}/images/stories/avatars/rajesh_patel.webp`,
    hasVideo: false,
    quote:
      "Growthora prepared our detailed project report and secured ₹15 Lakh PMEGP subsidy sanction with 35% capital subsidy seamlessly.",
    challenge:
      "Modernizing agro-processing facility to meet export food hygiene guidelines with capital constraints.",
    support:
      "Complete DPR formulation under Prime Minister Employment Generation Programme (PMEGP) and state agro-subsidy portal filing.",
    outcome:
      "₹15 Lakh PMEGP sanction with 35% government capital subsidy received.",
    badge: "₹15 Lakh PMEGP Subsidy",
  },
  {
    id: "client-dr-aarti-sharma",
    name: "Dr. Aarti Sharma",
    company: "Apex BioMed Labs",
    role: "Director",
    industry: "Healthcare",
    industryKey: "healthcare",
    city: "Hyderabad",
    state: "Telangana",
    hubId: null,
    photo: `${GROWTHORA_BASE}/images/stories/dr_aarti_sharma.webp`,
    avatar: `${GROWTHORA_BASE}/images/stories/avatars/dr_aarti_sharma.webp`,
    hasVideo: true,
    videoSrc: `${GROWTHORA_BASE}/testimonial/9.mp4`,
    duration: "02:10",
    quote:
      "Secured ₹50 Lakh under Startup India Seed Fund Scheme. Growthora's pitch deck preparation and presentation coaching was invaluable.",
    challenge:
      "High upfront cost for specialized diagnostic bio-reagents and clinical validation studies.",
    support:
      "Pitch deck coaching, financial projections for seed incubators, and Seed Fund grant submission.",
    outcome: "₹50 Lakh grant sanctioned under Startup India Seed Fund Scheme.",
    badge: "₹50 Lakh Seed Fund Grant",
  },
  {
    id: "client-pooja-nair",
    name: "Pooja Nair",
    company: "Coastal Spices & Organics",
    role: "Founder",
    industry: "Agriculture",
    industryKey: "agriculture",
    city: "Kochi",
    state: "Kerala",
    hubId: null,
    photo: `${GROWTHORA_BASE}/images/stories/case_records/pooja_nair.webp`,
    avatar: `${GROWTHORA_BASE}/images/stories/avatars/pooja_nair.webp`,
    hasVideo: false,
    quote:
      "Supported under Stand-Up India scheme for women entrepreneurs. Growthora's liaison with nationalized bank branches was first class throughout.",
    challenge:
      "Establishing an organic spice processing facility as a woman entrepreneur with limited banking history.",
    support:
      "Stand-Up India application structuring, collateral-free credit packaging, and bank branch coordination.",
    outcome:
      "Sanctioned under Stand-Up India scheme with subsidized credit terms.",
    badge: "Stand-Up India Supported",
  },
  {
    id: "client-web-gurumantra",
    name: "Web Gurumantra",
    company: "Web Gurumantra Company",
    role: "Leadership",
    industry: "Technology",
    industryKey: "technology",
    city: "Ahmedabad",
    state: "Gujarat",
    hubId: "ahmedabad",
    photo: `${GROWTHORA_BASE}/images/stories/web_gurumantra.webp`,
    avatar: `${GROWTHORA_BASE}/images/stories/avatars/web_gurumantra.webp`,
    hasVideo: true,
    videoSrc: `${GROWTHORA_BASE}/testimonial/4.mp4`,
    duration: "01:50",
    quote:
      "Growthora handled our digital enterprise registrations, subsidy applications and institutional financing with utmost efficiency.",
    challenge:
      "Scaling digital services infrastructure and accessing institutional enterprise benefits.",
    support:
      "Statutory registration alignment, MSME subsidy filing, and institutional capital advisory.",
    outcome:
      "Digital registrations and government subsidy benefits completed.",
    badge: "MSME & Digital Subsidies",
  },
  {
    id: "client-gayatri",
    name: "Gayatri",
    company: "Gayatri Enterprises",
    role: "Enterprise Founder",
    industry: "Manufacturing",
    industryKey: "manufacturing",
    city: "Pune",
    state: "Maharashtra",
    hubId: "pune",
    photo: `${GROWTHORA_BASE}/images/stories/gayatri.webp`,
    avatar: `${GROWTHORA_BASE}/images/stories/avatars/gayatri.webp`,
    hasVideo: true,
    videoSrc: `${GROWTHORA_BASE}/testimonial/6.mp4`,
    duration: "01:40",
    quote:
      "Received our official Startup India and Udyam certifications seamlessly. The Growthora team answered every question with clarity.",
    challenge:
      "Regulatory clearances and establishing formal MSME enterprise status for newly incorporated firm.",
    support:
      "Direct portal processing, document verification, and certification delivery.",
    outcome:
      "Both official Startup India and Udyam certificates successfully issued.",
    badge: "Startup India & Udyam Issued",
  },
  {
    id: "client-avanta-international",
    name: "Avanta International",
    company: "Avanta International Private Limited",
    role: "Corporate Director",
    industry: "Startups",
    industryKey: "startups",
    city: "Jaipur",
    state: "Rajasthan",
    hubId: "jaipur",
    photo: `${GROWTHORA_BASE}/images/stories/avanta_international.webp`,
    avatar: `${GROWTHORA_BASE}/images/stories/avatars/avanta_international.webp`,
    hasVideo: true,
    videoSrc: `${GROWTHORA_BASE}/testimonial/11.mov`,
    duration: "02:15",
    quote:
      "Corporate compliances, trade certifications, and government scheme advisories handled with exceptional professionalism.",
    challenge:
      "Structuring private limited corporate compliances and obtaining central government trade registrations.",
    support:
      "Statutory documentation review, compliance audit, and corporate certificate processing.",
    outcome:
      "Corporate certifications and regulatory compliances cleared successfully.",
    badge: "Corporate Compliances Cleared",
  },
  {
    id: "client-industrial-manufacturer",
    name: "Industrial Manufacturer",
    company: "Precision Engineering Works",
    role: "Managing Director",
    industry: "Manufacturing",
    industryKey: "manufacturing",
    city: "Pune",
    state: "Maharashtra",
    hubId: "pune",
    photo: `${GROWTHORA_BASE}/images/stories/industrial_manufacturer.webp`,
    avatar: `${GROWTHORA_BASE}/images/stories/avatars/industrial_manufacturer.webp`,
    hasVideo: true,
    videoSrc: `${GROWTHORA_BASE}/testimonial/7.mp4`,
    duration: "02:22",
    quote:
      "Secured collateral-free manufacturing expansion loan and capital subsidy with Growthora managing the complete DPR and bank interface.",
    challenge:
      "Expanding plant manufacturing line requiring ₹1+ Cr term loan without collateral property hypothecation.",
    support:
      "CGTMSE credit guarantee packaging, technical machinery appraisal, and banking syndicate submission.",
    outcome: "Collateral-free plant expansion credit facility sanctioned.",
    badge: "Plant Expansion Sanction",
  },
  {
    id: "client-tech-startup-founder",
    name: "Tech Startup Founder",
    company: "NexTech Innovations",
    role: "Founder",
    industry: "Technology",
    industryKey: "technology",
    city: "Bengaluru",
    state: "Karnataka",
    hubId: "bangalore",
    photo: `${GROWTHORA_BASE}/images/stories/tech_startup_founder.webp`,
    avatar: `${GROWTHORA_BASE}/images/stories/avatars/tech_startup_founder.webp`,
    hasVideo: true,
    videoSrc: `${GROWTHORA_BASE}/testimonial/8.mp4`,
    duration: "02:08",
    quote:
      "Growthora guided us through Startup India seed grants and patent filing subsidies with complete clarity from day one.",
    challenge:
      "Securing non-dilutive government grants for proprietary software and intellectual property protection.",
    support:
      "Intellectual property scheme mapping, incubator pitch alignment, and grant application defense.",
    outcome: "Startup India seed grant approved and IP filing subsidies cleared.",
    badge: "Seed Grant & IP Subsidies",
  },
];

export const VERIFIED_REGISTER = [
  {
    id: "rec-1",
    mono: "MT",
    name: "Meridian Textiles",
    location: "Coimbatore, Tamil Nadu",
    type: "funding",
    service: "CGTMSE collateral-free loan",
    outcome: "₹40 lakh",
    outcomeDetail: "working capital inside two months",
    steps: ["Consultation", "Scheme mapping", "Bank filing", "Sanctioned"],
  },
  {
    id: "rec-2",
    mono: "FR",
    name: "Forge Robotics",
    location: "Ahmedabad, Gujarat",
    type: "funding",
    service: "Startup India recognition and grants",
    outcome: "₹50 lakh",
    outcomeDetail: "funding received without equity loss",
    steps: ["Consultation", "Udyam and GST", "Startup India", "Funded"],
  },
  {
    id: "rec-3",
    mono: "HP",
    name: "HealthPlus Solutions",
    location: "Delhi NCR",
    type: "registration",
    service: "MSME registration and scheme eligibility",
    outcome: "3 days",
    outcomeDetail: "registration and eligibility report",
    steps: ["Consultation", "Documents", "Registered", "Eligibility report"],
  },
  {
    id: "rec-4",
    mono: "UI",
    name: "Unventa International",
    location: "Sakshi, Founder",
    type: "certificates",
    service: "Startup India and Udyam certificates",
    outcome: "Issued",
    outcomeDetail: "both certificates successfully issued",
    steps: ["Consultation", "Documents", "Application", "Issued"],
  },
  {
    id: "rec-5",
    mono: "TS",
    name: "TechMudra Solutions",
    location: "Jaipur, Rajasthan",
    type: "funding",
    service: "Business funding and government subsidy",
    outcome: "Sanctioned",
    outcomeDetail: "funding and subsidy sanction cleared",
    steps: ["Consultation", "Documentation", "Application", "Sanctioned"],
  },
  {
    id: "rec-6",
    mono: "NK",
    name: "Nikhil",
    location: "Founder and CEO",
    type: "certificates",
    service: "DSE and DPIIT recognition",
    outcome: "Issued",
    outcomeDetail: "recognition certificates completed",
    steps: ["Consultation", "Documents", "Application", "Issued"],
  },
  {
    id: "rec-7",
    mono: "KF",
    name: "Kastha Foundation",
    location: "Yoshita Saxena, President",
    type: "registration",
    service: "Institutional grants and compliance",
    outcome: "Supported",
    outcomeDetail: "grants and compliance handled",
    steps: ["Consultation", "Grant review", "Compliance", "Supported"],
  },
  {
    id: "rec-8",
    mono: "ST",
    name: "Shikhodiya Technology",
    location: "Pragnesh, Founder",
    type: "funding",
    service: "Tech certifications, MSME benefits and financing",
    outcome: "Completed",
    outcomeDetail: "certified and financing secured",
    steps: ["Consultation", "Certifications", "MSME benefits", "Financing"],
  },
  {
    id: "rec-9",
    mono: "GA",
    name: "Gayatri",
    location: "Enterprise Founder",
    type: "certificates",
    service: "Startup India and Udyam certificates",
    outcome: "Issued",
    outcomeDetail: "both official certificates issued",
    steps: ["Consultation", "Documents", "Application", "Issued"],
  },
  {
    id: "rec-10",
    mono: "WG",
    name: "Web Gurumantra Company",
    location: "Digital and IT services",
    type: "registration",
    service: "Business registrations and subsidies",
    outcome: "Completed",
    outcomeDetail: "registrations, subsidies and capital",
    steps: ["Consultation", "Registrations", "Subsidies", "Scaling capital"],
  },
  {
    id: "rec-11",
    mono: "AI",
    name: "Avanta International",
    location: "Private limited company",
    type: "certificates",
    service: "Business certification & compliances",
    outcome: "Issued",
    outcomeDetail: "corporate certificate received",
    steps: ["Consultation", "Documents", "Application", "Issued"],
  },
];

export const REGISTER_SCHEMES = [
  {
    name: "CGTMSE",
    desc: "Collateral-free loans up to ₹10 crore",
    href: "https://growthoraadvisory.com/schemes/cgtmse",
  },
  {
    name: "CGSS",
    desc: "Funding eligibility up to ₹20 crore",
    href: "https://growthoraadvisory.com/schemes/cgss",
  },
  {
    name: "PMEGP",
    desc: "Subsidy-linked loans for new units",
    href: "https://growthoraadvisory.com/schemes/pmegp",
  },
  {
    name: "Startup India Seed Fund",
    desc: "Early-stage funding for recognised startups",
    href: "https://growthoraadvisory.com/schemes/startup-india-seed-fund",
  },
  {
    name: "Mudra Loan",
    desc: "Loans for micro and small businesses",
    href: "https://growthoraadvisory.com/schemes/mudra-loan",
  },
  {
    name: "Stand-Up India",
    desc: "Loans for SC, ST and women entrepreneurs",
    href: "https://growthoraadvisory.com/schemes/standup-india",
  },
  {
    name: "View all schemes",
    desc: "CLCSS, ZED, NIDHI and more",
    href: "https://growthoraadvisory.com/schemes",
  },
];

export const CITY_HUBS = [
  {
    id: "pune",
    name: "Pune",
    fullName: "Pune, Maharashtra",
    headingLine1: "Pune,",
    headingLine2: "Maharashtra",
    cx: 129.6,
    cy: 419.4,
    pillW: 64,
    badge: "Auto & CleanTech Corridor",
    storiesCount: "8+",
    industriesCount: "3+",
    supportingText: "Helping businesses grow through smarter financial solutions.",
    keyIndustries: ["Manufacturing", "Healthcare", "Technology"],
    description:
      "Facilitating CGTMSE collateral-free loans for precision engineering, green technology, and auto component manufacturing.",
    photo: `${GROWTHORA_BASE}/images/cities/pune.webp`,
    spotlightId: "client-vikram-joshi",
  },
  {
    id: "jaipur",
    name: "Jaipur",
    fullName: "Jaipur, Rajasthan",
    headingLine1: "Jaipur,",
    headingLine2: "Rajasthan",
    cx: 166.5,
    cy: 239,
    pillW: 68,
    badge: "North-West Regional Hub",
    storiesCount: "6+",
    industriesCount: "3+",
    supportingText: "Helping businesses grow through smarter financial solutions.",
    keyIndustries: ["Agriculture", "Technology", "Startups"],
    description:
      "Supporting non-profit foundations, agri-logistics, IT services, and corporate enterprises with capital grants and subsidies.",
    photo: `${GROWTHORA_BASE}/images/cities/jaipur.webp`,
    spotlightId: "client-rajat-agarwal",
  },
  {
    id: "ahmedabad",
    name: "Ahmedabad",
    fullName: "Ahmedabad, Gujarat",
    headingLine1: "Ahmedabad,",
    headingLine2: "Gujarat",
    cx: 105.1,
    cy: 322.6,
    pillW: 96,
    badge: "West Industrial & Robotics Hub",
    storiesCount: "5+",
    industriesCount: "3+",
    supportingText: "Helping businesses grow through smarter financial solutions.",
    keyIndustries: ["Manufacturing", "Technology", "Startups"],
    description:
      "Empowering deep-tech robotics, digital agencies, and MSME innovators through equity-free grants and certifications.",
    photo: `${GROWTHORA_BASE}/images/cities/ahmedabad.webp`,
    spotlightId: "client-arjun-mehta",
  },
  {
    id: "bangalore",
    name: "Bengaluru",
    fullName: "Bengaluru, Karnataka",
    headingLine1: "Bengaluru,",
    headingLine2: "Karnataka",
    cx: 201.1,
    cy: 538.6,
    pillW: 86,
    badge: "South Tech & Infrastructure Hub",
    storiesCount: "7+",
    industriesCount: "3+",
    supportingText: "Helping businesses grow through smarter financial solutions.",
    keyIndustries: ["Technology", "Manufacturing", "Startups"],
    description:
      "Guiding high-growth technology enterprises and infrastructure leaders through DPIIT scaling and debt syndication.",
    photo: `${GROWTHORA_BASE}/images/cities/bangalore.webp`,
    spotlightId: "client-raj-shekhar",
  },
];

export const INDIA_ISLANDS_PATHS = [
  "M 505.1 511.5 L 503.7 512.2 L 500.8 516.5 L 500.8 524.4 L 493.7 535.1 L 494.4 546.5 L 493.0 553.6 L 492.3 563.6 L 494.4 572.9 L 493.7 580.7 L 498.7 582.1 L 503.7 575.7 L 503.7 563.6 L 507.9 558.6 L 510.1 548.6 L 508.7 536.5 L 510.8 527.2 L 507.9 520.8 L 506.5 512.9 Z",
  "M 524.4 632.1 L 522.9 635.6 L 524.4 641.4 L 520.8 644.9 L 521.5 650.6 L 526.5 657.0 L 530.8 655.6 L 533.6 649.9 L 532.2 646.3 L 530.8 639.9 L 526.5 632.8 Z",
  "M 144.8 592.1 L 145.6 596.4 L 149.1 596.4 L 150.5 592.1 L 154.1 594.3 L 159.1 596.4 L 159.1 592.1 L 154.8 591.4 L 146.3 590.7 Z",
  "M 519.4 617.1 L 518.6 620.7 L 516.5 624.9 L 517.9 628.5 L 520.8 631.4 L 522.2 629.9 L 521.5 625.7 L 520.1 622.8 L 522.2 620.7 L 520.1 617.1 Z",
];

export const INDIA_MAP_MAIN_PATH =
  "M 150.5 20.0 L 139.8 25.0 L 132.0 23.6 L 132.7 27.8 L 122.0 27.8 L 108.5 42.1 L 106.3 50.0 L 107.0 57.1 L 125.6 67.8 L 127.7 72.1 L 126.3 79.9 L 121.3 86.3 L 123.4 114.2 L 127.0 122.0 L 142.0 130.6 L 147.0 137.7 L 141.3 144.8 L 140.6 161.2 L 132.7 173.4 L 124.9 177.7 L 115.6 196.2 L 104.9 203.3 L 94.9 219.0 L 76.4 222.6 L 73.5 216.9 L 67.8 216.2 L 52.1 236.9 L 49.2 236.9 L 45.0 247.6 L 47.1 254.0 L 55.7 261.8 L 57.8 271.8 L 67.1 281.8 L 70.6 290.4 L 59.2 296.1 L 35.7 292.5 L 34.3 299.6 L 27.1 299.6 L 24.3 302.5 L 20.0 316.1 L 27.1 328.9 L 35.7 336.0 L 33.6 342.4 L 35.0 351.7 L 57.8 376.7 L 64.9 381.0 L 78.5 382.4 L 100.6 371.7 L 103.5 374.5 L 104.9 381.7 L 101.3 389.5 L 101.3 405.2 L 114.2 475.1 L 134.1 515.1 L 143.4 550.8 L 160.5 580.7 L 160.5 596.4 L 162.0 587.8 L 164.8 592.8 L 163.4 596.4 L 167.7 597.1 L 167.0 605.7 L 175.5 627.8 L 184.8 638.5 L 199.8 644.2 L 211.2 640.6 L 222.6 623.5 L 236.9 617.8 L 239.0 603.5 L 251.8 592.8 L 254.7 582.1 L 252.6 563.6 L 256.8 558.6 L 261.1 544.3 L 257.6 503.0 L 259.0 492.3 L 263.3 488.0 L 273.2 485.1 L 280.4 477.3 L 291.1 475.1 L 299.6 466.6 L 301.8 459.4 L 337.5 430.2 L 356.0 408.8 L 379.5 396.7 L 388.1 383.8 L 388.8 372.4 L 392.4 367.4 L 420.9 365.3 L 428.1 361.0 L 429.5 346.7 L 426.6 327.5 L 419.5 316.8 L 420.2 303.2 L 412.4 294.6 L 422.3 286.8 L 424.5 275.4 L 428.1 275.4 L 430.9 282.5 L 438.8 289.7 L 451.6 292.5 L 470.9 290.4 L 475.8 295.4 L 462.3 303.9 L 458.0 320.3 L 465.9 332.5 L 472.3 334.6 L 477.3 331.7 L 480.8 333.9 L 485.8 348.2 L 490.1 352.4 L 498.7 353.9 L 506.5 348.2 L 507.2 333.9 L 512.2 318.9 L 525.1 309.6 L 530.8 298.9 L 543.6 253.3 L 556.5 242.6 L 568.6 241.9 L 575.0 237.6 L 579.3 215.5 L 575.7 206.2 L 562.9 201.9 L 564.3 200.5 L 557.9 189.1 L 547.9 181.2 L 537.2 189.8 L 527.2 188.4 L 522.2 184.8 L 515.1 189.8 L 510.1 198.3 L 498.0 201.9 L 495.8 206.9 L 487.3 211.9 L 488.0 214.8 L 484.4 218.3 L 473.7 221.2 L 467.3 219.7 L 467.3 225.5 L 463.0 230.4 L 466.6 239.7 L 463.7 241.9 L 423.8 242.6 L 419.5 224.0 L 413.8 215.5 L 402.4 219.7 L 403.1 224.7 L 395.9 234.0 L 395.2 251.1 L 388.8 252.6 L 383.8 248.3 L 377.4 251.8 L 369.6 247.6 L 360.3 248.3 L 357.4 243.3 L 348.9 245.4 L 338.2 239.0 L 337.5 233.3 L 327.5 229.0 L 312.5 230.4 L 311.8 232.6 L 302.5 229.7 L 300.4 225.5 L 289.7 224.7 L 281.8 214.8 L 274.7 208.3 L 265.4 202.6 L 260.4 191.2 L 247.6 184.1 L 243.3 175.5 L 245.4 167.0 L 236.9 152.7 L 236.9 144.8 L 228.3 139.8 L 222.6 142.0 L 217.6 127.0 L 201.9 114.9 L 203.3 108.5 L 194.1 102.0 L 188.4 90.6 L 190.5 79.9 L 199.1 75.6 L 207.6 74.9 L 216.2 70.6 L 215.5 64.9 L 220.5 55.0 L 209.8 49.2 L 196.2 47.8 L 194.8 43.5 L 184.8 42.1 L 179.8 31.4 L 166.2 26.4 L 154.8 26.4 L 150.5 20.0 Z";

export const REVIEW_SLIDES = [
  {
    id: "slide-1",
    featured: {
      id: "rev-pr",
      initials: "PR",
      name: "Priya Raghavan",
      role: "Founder, Meridian Textiles, Coimbatore",
      rating: 5,
      review:
        "Growthora mapped us to CGTMSE in a week and handled every filing. We had ₹40 lakh in collateral-free working capital inside two months.",
    },
    reviews: [
      {
        id: "rev-am",
        initials: "AM",
        avatarBg: "orange",
        name: "Arjun Mehta",
        role: "Co-founder, Forge Robotics, Ahmedabad",
        rating: 5,
        review:
          "Udyam, GST, and Startup India recognition, done correctly, the first time. The assessment told us exactly which grants we qualified for.",
      },
      {
        id: "rev-ra",
        initials: "RA",
        avatarBg: "purple",
        name: "Rajat Agarwal",
        role: "CEO, TechMudra Solutions, Jaipur",
        rating: 5,
        review:
          "Growthora's team is highly professional and helped us in every step. Their support in getting funding and subsidy sanction was outstanding.",
      },
      {
        id: "rev-av",
        initials: "AV",
        avatarBg: "orange",
        name: "Anjali Verma",
        role: "Founder, GreenTech Innovations, Pune",
        rating: 5,
        review:
          "Best consultancy for MSME startups! They made the whole government subsidy and bank documentation process completely simple and hassle-free.",
      },
      {
        id: "rev-sr",
        initials: "SR",
        avatarBg: "purple",
        name: "Sandeep Rao",
        role: "Director, BuildEasy Infra, Bengaluru",
        rating: 5,
        review:
          "Their deep knowledge in government schemes like PMEGP and CGTMSE is exceptional. Truly a trusted growth partner for our business expansion.",
      },
    ],
  },
  {
    id: "slide-2",
    featured: {
      id: "rev-mi",
      initials: "MI",
      name: "Meera Iyer",
      role: "Founder, HealthPlus Solutions, Delhi NCR",
      rating: 5,
      review:
        "We received our MSME registration and scheme eligibility report within 3 days. Very reliable, responsive and transparent advisory team.",
    },
    reviews: [
      {
        id: "rev-ss",
        initials: "SS",
        avatarBg: "orange",
        name: "Sakshi Sharma",
        role: "Founder, Unventa International, Punjab",
        rating: 5,
        review:
          "Got our Startup India recognition and Udyam certification without any back and forth. Growthora made the compliance process effortless.",
      },
      {
        id: "rev-rp",
        initials: "RP",
        avatarBg: "purple",
        name: "Rajesh Patel",
        role: "MD, Shree Balaji Food Processing, Rajkot",
        rating: 5,
        review:
          "Growthora prepared our detailed project report and secured ₹15 Lakh PMEGP subsidy sanction with 35% capital subsidy seamlessly.",
      },
      {
        id: "rev-nv",
        initials: "NV",
        avatarBg: "orange",
        name: "Nikhil Verma",
        role: "Managing Partner, Kisan Agri Logistics, Jaipur",
        rating: 5,
        review:
          "Secured ₹1.20 Cr funding sanction under Agri Infrastructure Fund and CGSS. Exceptional financial advisory and bank coordination.",
      },
      {
        id: "rev-as",
        initials: "AS",
        avatarBg: "purple",
        name: "Dr. Aarti Sharma",
        role: "Director, Apex BioMed Labs, Hyderabad",
        rating: 5,
        review:
          "Secured ₹50 Lakh under Startup India Seed Fund Scheme. Growthora's pitch deck preparation and presentation coaching was invaluable.",
      },
    ],
  },
  {
    id: "slide-3",
    featured: {
      id: "rev-rs",
      initials: "RS",
      name: "Raj Shekhar",
      role: "Founder & CEO, ScaleMatrix Tech, Bengaluru",
      rating: 5,
      review:
        "Working with Growthora has been a game-changer for our business. Their strategic insights, professional approach and genuine commitment helped us scale with confidence.",
    },
    reviews: [
      {
        id: "rev-ys",
        initials: "YS",
        avatarBg: "orange",
        name: "Yoshita Saxena",
        role: "President, Kastha Foundation, New Delhi",
        rating: 5,
        review:
          "Growthora helped Kastha Foundation navigate institutional support, grants, and compliance with utmost professionalism and remarkable turnaround speed.",
      },
      {
        id: "rev-pt",
        initials: "PT",
        avatarBg: "purple",
        name: "Pragnesh Thakkar",
        role: "Founder, Shikhodiya Technology, Gujarat",
        rating: 5,
        review:
          "Growthora guided us step-by-step through technology enterprise certifications, MSME benefits, and business financing with total transparency.",
      },
      {
        id: "rev-vj",
        initials: "VJ",
        avatarBg: "orange",
        name: "Vikram Joshi",
        role: "Director, Deccan Precision Auto, Pune",
        rating: 5,
        review:
          "Approved for ₹85 Lakh CGTMSE machinery term loan without any collateral requirement. Excellent technical documentation and banking liaison.",
      },
      {
        id: "rev-pn",
        initials: "PN",
        avatarBg: "purple",
        name: "Pooja Nair",
        role: "Founder, Coastal Spices & Organics, Kochi",
        rating: 5,
        review:
          "Supported under Stand-Up India scheme for women entrepreneurs. Growthora's liaison with nationalized bank branches was first class throughout.",
      },
    ],
  },
];

export const INDUSTRY_SECTORS = [
  {
    id: "mfg",
    name: "Manufacturing",
    count: "30+ Success Stories",
    image: `${GROWTHORA_BASE}/images/industries/manufacturing.webp`,
    desc: "Heavy machinery, fabrication, textiles, auto-components & precision tools.",
    iconId: "factory",
    href: `${GROWTHORA_BASE}/industries#mfg`,
    accent: "purple",
  },
  {
    id: "serv",
    name: "Services",
    count: "48+ Success Stories",
    image: `${GROWTHORA_BASE}/images/industries/services.webp`,
    desc: "IT, digital marketing, corporate consulting, logistics & healthcare.",
    iconId: "laptop",
    href: `${GROWTHORA_BASE}/industries#serv`,
    accent: "orange",
  },
  {
    id: "const",
    name: "Construction",
    count: "25+ Success Stories",
    image: `${GROWTHORA_BASE}/images/industries/construction.webp`,
    desc: "Infrastructure development, real estate, materials supply & building tech.",
    iconId: "hardhat",
    href: `${GROWTHORA_BASE}/industries#const`,
    accent: "purple",
  },
  {
    id: "trade",
    name: "Trading",
    count: "30+ Success Stories",
    image: `${GROWTHORA_BASE}/images/industries/trading.webp`,
    desc: "Wholesale, retail distribution, import–export & B2B merchant operations.",
    iconId: "package",
    href: `${GROWTHORA_BASE}/industries#trade`,
    accent: "orange",
  },
  {
    id: "agri",
    name: "Agriculture",
    count: "28+ Success Stories",
    image: `${GROWTHORA_BASE}/images/industries/agriculture.webp`,
    desc: "Agro-processing, cold storage, organic farming & farm-to-table supply chains.",
    iconId: "sprout",
    href: `${GROWTHORA_BASE}/industries#agri`,
    accent: "purple",
  },
  {
    id: "tech",
    name: "Technology",
    count: "35+ Success Stories",
    image: `${GROWTHORA_BASE}/images/industries/technology.webp`,
    desc: "SaaS, robotics, AI automation, IoT hardware & fintech platforms.",
    iconId: "code",
    href: `${GROWTHORA_BASE}/industries#tech`,
    accent: "orange",
  },
];

export const ADVISORY_STEPS = [
  {
    numeral: "I",
    title: "Free 30-Minute Consultation",
    desc: "We learn about your business model, current scale, capital requirements, and existing documentation.",
  },
  {
    numeral: "II",
    title: "Eligibility Mapping",
    desc: "Our specialists match your enterprise to exact central & state government schemes, subsidies, and funding channels you qualify for.",
  },
  {
    numeral: "III",
    title: "Documentation & Filing",
    desc: "Experienced CAs, CSs, and legal advisors prepare Detailed Project Reports (DPRs), audit financials, and submit verified filings.",
  },
  {
    numeral: "IV",
    title: "Approval & Ongoing Advisory",
    desc: "We follow through with bank and department liaison until sanction, staying on for ROC, GST, and compliances as you scale.",
  },
];

export const SUCCESS_FAQS = [
  {
    q: "What results have Growthora clients achieved?",
    a: "Growthora Advisory has supported 2,137+ businesses and facilitated ₹190 Cr+ in funding across 12+ industries, with a 97% success rate and a 4.9/5 Google rating. For example, Meridian Textiles received ₹40 lakh in collateral-free working capital through CGTMSE, and Forge Robotics received ₹50 lakh in seed funding.",
  },
  {
    q: "Which government schemes do these success stories cover?",
    a: "Our client stories cover CGTMSE collateral-free loans, PMEGP, Startup India and DPIIT recognition, Udyam (MSME) registration, institutional grants, and state capital subsidies. We also advise on CGSS, Mudra Loans, Stand-Up India, CLCSS/ZED, and NIDHI schemes.",
  },
  {
    q: "Can I get a business loan without collateral?",
    a: "Yes, if your business meets the scheme guidelines. Under the CGTMSE scheme, eligible MSMEs can access collateral-free credit facilities of up to ₹10 crore. Meridian Textiles in Coimbatore was mapped to CGTMSE within 7 days and received ₹40 lakh in working capital inside two months.",
  },
  {
    q: "How long does MSME registration take?",
    a: "It depends on your documentation readiness. With Growthora's dedicated compliance team, HealthPlus Solutions in Delhi NCR received their MSME registration and scheme eligibility dossier within 3 business days.",
  },
  {
    q: "Which industries does Growthora work with?",
    a: "Growthora has worked with businesses across 12+ industries, including manufacturing, services, technology, trading, construction, agriculture, food processing, as well as non-profit foundations and academic institutions.",
  },
  {
    q: "How do I get started with Growthora?",
    a: "You can book a free 30-minute consultation online or call our toll-free helpline at 1800 410 2598 (direct: +91 90054 27979). We review your business profile, check eligible schemes at zero upfront cost, and only provide a transparent quotation once we establish the exact scope of work.",
  },
];

export const ENTITY_TYPES = [
  "Private Limited",
  "LLP",
  "Partnership",
  "Proprietorship",
  "Early-Stage Startup",
];

export const SECTOR_OPTIONS = [
  "Manufacturing & Engineering",
  "IT, Tech & SaaS",
  "Agri & Food Processing",
  "Healthcare & Pharma",
  "Trading & Retail",
  "Other Services",
];

export const TURNOVER_OPTIONS = [
  "Pre-Revenue (Startup)",
  "Under ₹1 Crore",
  "₹1 Crore - ₹5 Crore",
  "₹5 Crore - ₹25 Crore",
  "₹25 Crore+",
];

export function computeEligibilityMatch({ entityType, sector, turnover }) {
  const matches = [];

  if (
    entityType === "Early-Stage Startup" ||
    entityType === "Private Limited" ||
    entityType === "LLP" ||
    turnover === "Pre-Revenue (Startup)"
  ) {
    matches.push({
      name: "Startup India & DPIIT Seed Fund",
      cap: "Up to ₹50L Grants & Tax Holiday",
      fit: "High Fit",
    });
  }

  if (turnover !== "Pre-Revenue (Startup)") {
    matches.push({
      name: "CGTMSE Collateral-Free Loan",
      cap: "Up to ₹10 Cr Guarantee Cover",
      fit: "Core Match",
    });
  }

  if (
    sector === "Manufacturing & Engineering" ||
    sector === "Agri & Food Processing" ||
    turnover === "Pre-Revenue (Startup)" ||
    turnover === "Under ₹1 Crore"
  ) {
    matches.push({
      name: "PMEGP Capital Subsidy",
      cap: "15%–35% Govt Subsidy on Project Cost",
      fit: "Subsidy Match",
    });
  }

  if (sector === "Agri & Food Processing") {
    matches.push({
      name: "Agri Infrastructure Fund (AIF)",
      cap: "3% Interest Subvention up to ₹2 Cr",
      fit: "Sector Match",
    });
  }

  if (turnover === "Under ₹1 Crore" || turnover === "Pre-Revenue (Startup)") {
    matches.push({
      name: "Udyam MSME + Mudra Loan",
      cap: "Up to ₹20L + Priority Tender Benefits",
      fit: "Fast-Track",
    });
  }

  if (matches.length < 3) {
    matches.push({
      name: "CGSS / State Industrial Policy Subsidy",
      cap: "Capital & Interest Subvention",
      fit: "Recommended",
    });
  }

  return matches.slice(0, 4);
}

export const GROWTHORA_OFFICES = [
  {
    city: "Ahmedabad",
    address:
      "A-204, Empire Business Hub, Nr Shukan Mall, Science City Road, Sola, Ahmedabad, Gujarat",
  },
  {
    city: "Jaipur",
    address:
      "Plot No. 350 Ramkripa Tower, 3rd Floor, Himmat Nagar, Bajaj Nagar, Tonk Road, Jaipur, Rajasthan",
  },
  {
    city: "Bengaluru",
    address:
      "MFAR Silver Line Tech Park, Hub.iTrosys, Plot No. 180, EPIP Zone, Whitefield, Bengaluru, Karnataka",
  },
  {
    city: "Pune",
    address:
      "Office No. 902, Maruti Millennium Tower, Pune-Mumbai Highway, Baner, Pune, Maharashtra",
  },
  {
    city: "Chennai",
    address:
      "Workzen Business Centre, 73C, Secretariat Colony, Venkatapuram, Ambattur, Chennai, Tamil Nadu - 600053",
  },
];

export const FEATURED_CLIENT = {
  name: "Raj Shekhar",
  company: "Strategic Scaling",
  initial: "R",
  photo: "https://growthora.co.in/images/stories/raj_shekhar_clean.jpg",
  quote:
    "Working with Growthora has been a game-changer for scaling our business. ★★★★★",
};

export const FEATURED_CASES = [
  {
    id: "meridian",
    name: "Priya Raghavan",
    role: "Founder · Meridian Textiles",
    city: "Coimbatore, Tamil Nadu",
    badge: "₹40 Lakh CGTMSE Sanction",
    quote:
      "Growthora mapped us to CGTMSE in a week and handled every filing. We had ₹40 lakh in collateral-free working capital inside two months.",
    outcome: "₹40 Lakh collateral-free working capital disbursed within two months.",
  },
  {
    id: "forge",
    name: "Arjun Mehta",
    role: "Co-founder · Forge Robotics",
    city: "Ahmedabad, Gujarat",
    badge: "Startup India & ₹50L Grants",
    quote:
      "Udyam, GST, and Startup India recognition — done correctly, the first time. The assessment told us exactly which grants we qualified for.",
    outcome: "₹50 Lakh grant & DPIIT tax exemption eligibility unlocked.",
  },
  {
    id: "techmudra",
    name: "Rajat Agarwal",
    role: "Director · TechMudra Solutions",
    city: "Jaipur, Rajasthan",
    badge: "₹60 Lakh MSME Funding",
    quote:
      "Support in funding and subsidy sanction was outstanding. Every DPR and compliance milestone moved forward without delays.",
    outcome: "End-to-end subsidy and MSME funding sanction completed.",
  },
  {
    id: "healthplus",
    name: "Meera Iyer",
    role: "Founder · HealthPlus Solutions",
    city: "Delhi NCR",
    badge: "₹25 Lakh MSME Fast-Track",
    quote:
      "Within 3 days we received MSME registration and a complete scheme eligibility roadmap tailored to our healthcare growth plan.",
    outcome: "MSME registration & eligibility report delivered in 3 days.",
  },
];
