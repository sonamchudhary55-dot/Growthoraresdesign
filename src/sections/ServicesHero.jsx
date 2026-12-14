import { useEffect, useState } from "react";
import "./ServicesHero.css";
import {
  ServicesExplorerModal,
  ServicesConsultationModal,
} from "./ServicesModals";

import imgg1 from "../assets/imgg1.webp";
import imgg2 from "../assets/imgg2.webp";
import imgg3 from "../assets/imgg3.webp";
import imgg4 from "../assets/imgg4.webp";
import imgg5 from "../assets/imgg5.webp";
import imgg6 from "../assets/imgg6.webp";
import imgg7 from "../assets/imgg7.webp";
import imgg8 from "../assets/imgg8.webp";
import imgg9 from "../assets/imgg9.webp";
import imgg10 from "../assets/imgg10.webp";
import defaultLogo from "../assets/growthora-arrow-logo .webp";

// Helper icons for tag pills
const renderTagIcon = (type) => {
  switch (type) {
    case "fingerprint":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4" />
          <path d="M14 13.12c0 2.38 0 6.38-1 8.88" />
          <path d="M2 16h.01" />
          <path d="M21.8 16c.2-2 .131-5.354 0-6" />
          <path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2" />
          <path d="M8.65 22c.21-.66.45-1.32.57-2" />
          <path d="M9 6.8a6 6 0 0 1 9 5.2v2" />
        </svg>
      );
    case "globe":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      );
    case "users":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case "building":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
          <path d="M9 22v-4h6v4" />
          <path d="M8 6h.01M16 6h.01M8 10h.01M16 10h.01M8 14h.01M16 14h.01" />
        </svg>
      );
    case "shield":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      );
    case "file":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
        </svg>
      );
    case "award":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="6" />
          <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
        </svg>
      );
    case "bank":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="3" y1="21" x2="21" y2="21" />
          <line x1="3" y1="10" x2="21" y2="10" />
          <polyline points="5 10 5 21" />
          <polyline points="19 10 19 21" />
          <polyline points="10 10 10 21" />
          <polyline points="14 10 14 21" />
          <polygon points="12 2 20 7 4 7" />
        </svg>
      );
    case "chart":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      );
    case "check":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      );
    case "zap":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
  }
};

const SERVICES = [
  {
    n: "Registration",
    titleMain: "Regist",
    titleAccent: "ration",
    badgePrefix: "Start Fast &",
    badgeHighlight: "Compliant",
    badgeIcon: "🚀",
    d: "Company, LLP, GST, MSME and startup registration — done right, done fast, from day one.",
    t: [
      { name: "Pvt Ltd", icon: "building" },
      { name: "LLP", icon: "shield" },
      { name: "GST", icon: "file" },
      { name: "MSME", icon: "award" },
    ],
    img: imgg2,
  },
  {
    n: "Finance & Funding",
    titleMain: "Finance & ",
    titleAccent: "Funding",
    badgePrefix: "Fuel Your",
    badgeHighlight: "Growth Stage",
    badgeIcon: "📈",
    d: "Business loans, subsidies, and investor-ready funding support to scale your next milestone.",
    t: [
      { name: "Business Loans", icon: "bank" },
      { name: "Govt Subsidy", icon: "award" },
      { name: "Investor Pitch", icon: "chart" },
    ],
    img: imgg3,
  },
  {
    n: "Certifications",
    titleMain: "Certifi",
    titleAccent: "cations",
    badgePrefix: "Build Global",
    badgeHighlight: "Trust & Quality",
    badgeIcon: "🛡️",
    d: "ISO, FSSAI, BIS and industry-specific certifications that build customer trust and open new markets.",
    t: [
      { name: "ISO Certs", icon: "award" },
      { name: "FSSAI License", icon: "shield" },
      { name: "BIS Standards", icon: "check" },
    ],
    img: imgg4,
  },
  {
    n: "Branding",
    titleMain: "Brand",
    titleAccent: "ing",
    badgePrefix: "Build a",
    badgeHighlight: "Stronger Brand",
    badgeIcon: "📈",
    d: "Identity, positioning and digital presence that make your business truly unforgettable.",
    t: [
      { name: "Identity", icon: "fingerprint" },
      { name: "Website", icon: "globe" },
      { name: "Social", icon: "users" },
    ],
    img: imgg5,
  },
  {
    n: "Legal & CA",
    titleMain: "Legal & ",
    titleAccent: "CA",
    badgePrefix: "100% Seamless",
    badgeHighlight: "Compliance",
    badgeIcon: "⚖️",
    d: "Compliance, taxation, internal audits and legal documentation handled flawlessly by top experts.",
    t: [
      { name: "Direct Tax", icon: "file" },
      { name: "Statutory Audit", icon: "shield" },
      { name: "Corporate Legal", icon: "building" },
    ],
    img: imgg6,
  },
  {
    n: "Operations",
    titleMain: "Oper",
    titleAccent: "ations",
    badgePrefix: "Streamline for",
    badgeHighlight: "Peak Efficiency",
    badgeIcon: "⚙️",
    d: "Optimize day-to-day processes, inventory controls and operational pipelines for scale.",
    t: [
      { name: "Process Ops", icon: "zap" },
      { name: "Efficiency", icon: "chart" },
      { name: "Supply Chain", icon: "building" },
    ],
    img: imgg7,
  },
  {
    n: "MSME Benefits",
    titleMain: "MSME ",
    titleAccent: "Benefits",
    badgePrefix: "Unlock Govt",
    badgeHighlight: "Subsidies & Perks",
    badgeIcon: "🏛️",
    d: "Unlock priority sector lending, capital subsidies, and exclusive MSME scheme advantages.",
    t: [
      { name: "Priority Lending", icon: "bank" },
      { name: "Capital Subsidy", icon: "award" },
      { name: "Schemes", icon: "file" },
    ],
    img: imgg8,
    bgClass: "bg-imgg8",
  },
  {
    n: "IPO",
    titleMain: "I",
    titleAccent: "PO",
    badgePrefix: "Go Public &",
    badgeHighlight: "Scale Nationally",
    badgeIcon: "🔔",
    d: "End-to-end IPO advisory roadmap — from pre-IPO audit readiness to SEBI filing and listing.",
    t: [
      { name: "SME IPO", icon: "chart" },
      { name: "SEBI Compliance", icon: "shield" },
      { name: "Exchange Listing", icon: "building" },
    ],
    img: imgg9,
    bgClass: "bg-imgg9",
  },
  {
    n: "Valuation",
    titleMain: "Valu",
    titleAccent: "ation",
    badgePrefix: "Discover Your",
    badgeHighlight: "Real Valuation",
    badgeIcon: "💎",
    d: "Accurate enterprise valuation for funding rounds, M&A deals, regulatory filings and exits.",
    t: [
      { name: "DCF Modeling", icon: "chart" },
      { name: "M&A Advisory", icon: "building" },
      { name: "Fair Value", icon: "award" },
    ],
    img: imgg10,
  },
];

const INTRO_TEXT =
  "Glad you stopped in. From registration to expansion, we cover every stage. What do you need?";

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export default function ServicesHero({
  logo = defaultLogo,
  slideMs = 2800,
  onBookConsultation,
}) {
  const [grow, setGrow] = useState(false);     // logo circle middle me bada
  const [open, setOpen] = useState(false);     // wapas chhota + rings + services
  const [shown, setShown] = useState(0);       // kitni services pop ho chuki
  const [active, setActive] = useState(-1);    // highlighted service
  const [slide, setSlide] = useState(-1);      // -1 = intro, 0..8 = service slide
  const [prev, setPrev] = useState(null);      // exit animation ke liye
  const [typed, setTyped] = useState("");
  const [explorerOpen, setExplorerOpen] = useState(false);
  const [consultOpen, setConsultOpen] = useState(false);
  const [consultService, setConsultService] = useState("");

  const handleBookClick = (serviceName = "") => {
    if (typeof onBookConsultation === "function") {
      onBookConsultation(serviceName);
      return;
    }
    setConsultService(serviceName);
    setExplorerOpen(false);
    setConsultOpen(true);
  };

  const go = (next) => {
    setSlide((cur) => {
      setPrev(cur);
      return next;
    });
  };

  useEffect(() => {
    let dead = false;
    const sleep = async (ms) => {
      await wait(ms);
      return !dead;
    };

    (async () => {
      while (!dead) {
        // reset -> chhota circle
        setOpen(false);
        setGrow(false);
        setShown(0);
        setActive(-1);
        setTyped("");
        go(-1);

        // typing animation
        (async () => {
          for (let i = 1; i <= INTRO_TEXT.length; i++) {
            if (dead) return;
            setTyped(INTRO_TEXT.slice(0, i));
            await wait(18);
          }
        })();

        if (!(await sleep(500))) return;
        setGrow(true);                       // middle me bada
        if (!(await sleep(1500))) return;
        setGrow(false);
        setOpen(true);                       // wapas chhota, services khulti hain

        for (let i = 1; i <= SERVICES.length; i++) {
          setShown(i);
          if (!(await sleep(220))) return;
        }
        if (!(await sleep(700))) return;

        for (let i = 0; i < SERVICES.length; i++) {
          setActive(i);
          go(i);
          if (!(await sleep(slideMs))) return;
        }
      }
    })();

    return () => {
      dead = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slideMs]);

  const cls = (i) =>
    `sh-slide${slide === i ? " on" : ""}${prev === i && slide !== i ? " out" : ""}`;

  const currentBg = slide === -1 ? imgg1 : (SERVICES[slide]?.img || imgg1);
  const currentBgClass = slide >= 0 && SERVICES[slide]?.bgClass ? SERVICES[slide].bgClass : "";
  const currentRot = active >= 0 ? -active * 40 : 0;

  return (
    <section className="sh-hero">
      {/* Background Image Layer - Crystal clear with minimal transparent gradient */}
      <div
        className={`sh-bg-layer ${currentBgClass}`.trim()}
        key={slide}
        style={{
          backgroundImage: `linear-gradient(to right, rgba(11, 7, 16, 0.72) 0%, rgba(11, 7, 16, 0.40) 45%, rgba(11, 7, 16, 0.05) 85%, transparent 100%), url(${currentBg})`,
        }}
      />

      <div className="sh-left">
        {/* Intro Slide */}
        <div className={cls(-1)}>
          <span className="sh-pill"><i />Our Services</span>
          <div className="sh-title-wrap">
            <h1 className="sh-title">SERV<b>ICES</b></h1>
          </div>
          <h2 className="sh-sub">Your Complete Business <b>Advisory</b> Ecosystem</h2>
          <p className="sh-cur">{typed}</p>
          <div className="sh-chips">
            {SERVICES.map((s, i) => (
              <div
                key={s.n}
                className={`sh-chip${i < shown ? " act" : ""}`}
                role="button"
                tabIndex={0}
                onClick={() => {
                  setActive(i);
                  go(i);
                }}
              >
                {s.n}
              </div>
            ))}
          </div>
          {/* CTA Buttons */}
          <div className="sh-cta-wrap">
            <button
              type="button"
              className="sh-cta-primary"
              onClick={() => handleBookClick("")}
            >
              Book a Free Consultation <span>→</span>
            </button>
            <button
              type="button"
              className="sh-cta-secondary"
              onClick={() => setExplorerOpen(true)}
            >
              Explore Services <span>→</span>
            </button>
          </div>
        </div>

        {/* Service Slides — stylish badge, two-tone italic headline, brush swoop & icon tags */}
        {SERVICES.map((s, i) => (
          <div key={s.n} className={cls(i)}>
            {/* Tagline Badge */}
            <div className="sh-tagline-badge">
              <span>{s.badgePrefix} <b>{s.badgeHighlight}</b></span>
              <span className="sh-tagline-icon">{s.badgeIcon}</span>
            </div>

            {/* Custom Styled Two-Tone Heading with Brush Swoop */}
            <div className="sh-heading-box">
              <h3 className="sh-h3-styled">
                <span className="sh-h3-white">{s.titleMain}</span>
                <span className="sh-h3-orange">{s.titleAccent}</span>
              </h3>
              {/* Orange curved swoop underline matching screenshot */}
              <svg className="sh-swoop" viewBox="0 0 240 16" fill="none" preserveAspectRatio="none">
                <path d="M4 12C65 2 150 3 236 10C165 4 80 4 4 12Z" fill="url(#sh-swoop-grad)" />
                <defs>
                  <linearGradient id="sh-swoop-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#ff6a1a" />
                    <stop offset="100%" stopColor="#ff9a3c" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            <p className="sh-desc">{s.d}</p>

            {/* Icon tags matching screenshot */}
            <div className="sh-tags">
              {s.t.map((tag) => (
                <span key={tag.name} className="sh-tag-item">
                  <span className="sh-tag-icon">{renderTagIcon(tag.icon)}</span>
                  <span className="sh-tag-label">{tag.name}</span>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="sh-right">
        <div className={`sh-stage${grow ? " grow" : ""}${open ? " open" : ""}`}>
          <div className="sh-ring" />
          <div className="sh-disc"><img src={logo} alt="Growthora logo" /></div>

          {SERVICES.map((s, i) => (
            <div
              key={s.n}
              className={`sh-node${i < shown ? " show" : ""}${active === i ? " act" : ""}`}
              style={{
                "--a": `${-90 + i * 40}deg`,
                "--rot": `${currentRot}deg`,
              }}
              role="button"
              tabIndex={0}
              onClick={() => {
                setActive(i);
                go(i);
              }}
            >
              <span>{s.n}</span>
            </div>
          ))}
        </div>
      </div>

      {explorerOpen && (
        <ServicesExplorerModal
          logo={logo}
          initialPracticeId={slide >= 0 ? slide + 1 : 1}
          onClose={() => setExplorerOpen(false)}
          onBookPractice={(practice) => handleBookClick(practice?.name || "")}
        />
      )}

      {consultOpen && (
        <ServicesConsultationModal
          key={consultService || "general"}
          initialServiceName={consultService}
          onClose={() => setConsultOpen(false)}
        />
      )}
    </section>
  );
}
