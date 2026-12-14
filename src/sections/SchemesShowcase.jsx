"use client";
import { useEffect, useId, useRef, useState } from "react";
import {
  ArrowRight, ArrowUpRight, Award, Building2, Factory,
  IndianRupee, Rocket, ShieldCheck, Sparkles, Sun, TrendingUp,
} from "lucide-react";
import LOGO from "../assets/growthora-arrow-logo .webp";
import bgSchemeImg from "../assets/imgg11.png";
import { SchemeConsultationModal, SchemeFinderModal } from "./SchemesModals";
import "./SchemesShowcase.css";

const TITLE = ["Find", "the", "Right", "Scheme", "for", "Your", "Business", "Growth"];

const FACTS = [
  { Icon: Building2, v: "100+", l: "Schemes" },
  { Icon: TrendingUp, v: "5,000+", l: "Businesses" },
  { Icon: ShieldCheck, v: "Verified", l: "Criteria" },
  { Icon: Award, v: "End-to-End", l: "DPR Support" },
];

// [name, amount, benefit]
const PILLS = [
  ["PMEGP", "Up to ₹50 Lakhs", "15%–35% Subsidy"],
  ["Mudra Loan", "Up to ₹10 Lakhs", "Subsidized Interest"],
  ["Startup India", "Up to ₹50 Lakhs", "100% Grant / Debt"],
  ["CGTMSE", "Up to ₹5 Crore", "75%–85% Guarantee"],

  ["PM KUSUM", "Up to 60% Subsidy", "60% Capital Subsidy"],
  ["SPARK Grant", "Up to ₹1.5 Crore", "100% Non-Dilutive"],
  ["80-IAC", "100% Tax Exemption", "3-Year Tax Holiday"],
  ["Stand-Up India", "₹10L–₹1 Crore", "15% Margin Money"],
  ["MSME ZED", "Up to ₹5 Lakhs", "Up to 80% Subsidy"],
  ["NIDHI PRAYAS", "Up to ₹10 Lakhs", "100% Grant"],
  ["NIDHI SSP", "Up to ₹1 Crore", "Soft Loan / Equity"],
  ["PM SVANidhi", "Up to ₹50,000", "7% Interest Subsidy"],
];
const ROW1 = PILLS;
const ROW2 = [...PILLS.slice(6), ...PILLS.slice(0, 6)];

// Floating tags beside the rocket (synced with 18s rocket rise)
const CHIPS = [
  { n: "PMEGP", b: "35% Subsidy", style: { left: "2%" }, d: "0s" },
  { n: "CGTMSE", b: "up to ₹5 Cr", style: { right: "0" }, d: "4.5s" },
  { n: "Mudra", b: "₹10 L Loan", style: { left: "7%" }, d: "9s" },
  { n: "Startup India", b: "₹50 L Grant", style: { right: "3%" }, d: "13.5s" },
];

const BOXES = [
  { Icon: Factory, t: "PMEGP", s: "Employment Generation Programme", p: "Credit-linked subsidy for setting up new micro-enterprises in manufacturing and service sectors.", a: "Up to ₹50 Lakhs", g: "15%–35% Subsidy" },
  { Icon: IndianRupee, t: "Mudra Loan (PMMY)", s: "Pradhan Mantri Mudra Yojana", p: "Collateral-free loans up to ₹10 Lakhs across Shishu, Kishore and Tarun categories for non-farm micro enterprises.", a: "Up to ₹10 Lakhs", g: "Subsidized Interest" },
  { Icon: Rocket, t: "Startup India Seed Fund", s: "Seed Fund Scheme (SISFS)", p: "Financial assistance for DPIIT-recognized startups for proof of concept, prototypes, product trials and market entry.", a: "Up to ₹50 Lakhs", g: "100% Grant / Debt" },
  { Icon: ShieldCheck, t: "CGTMSE", s: "Credit Guarantee Fund Trust", p: "Collateral-free credit up to ₹5 Crore for micro and small enterprises through scheduled commercial banks.", a: "Up to ₹5 Crore", g: "75%–85% Guarantee" },
  { Icon: Sun, t: "PM KUSUM Yojana", s: "Solar Power for Agriculture", p: "Capital subsidy on standalone solar agriculture pumps and solar power plants up to 2 MW with 25-year DISCOM PPAs.", a: "Up to 60% Subsidy", g: "60% Capital Subsidy" },
  { Icon: Award, t: "MSME ZED", s: "Zero Defect Zero Effect", p: "Assistance for MSMEs to adopt zero-defect manufacturing and earn Bronze, Silver or Gold certification.", a: "Up to ₹5 Lakhs", g: "Up to 80% Subsidy" },
];
const HIGHLIGHT = 2; // index of the orange box

const SPEED = 60; // brisk steady auto-scroll px/second

/* ---------- Rocket ---------- */
function RocketArt({ uid }) {
  return (
    <div className="sch-rk" aria-hidden="true">
      {CHIPS.map((c) => (
        <span key={c.n} className="sch-chip" style={{ ...c.style, "--d": c.d }}>
          <i />
          {c.n} <b>{c.b}</b>
        </span>
      ))}
      <div className="sch-rkt">
        <svg viewBox="0 0 240 400">
          <defs>
            <linearGradient id={`og-${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ff6a00" />
              <stop offset="1" stopColor="#ff9a00" />
            </linearGradient>
            <linearGradient id={`fg-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff2b0" />
              <stop offset=".5" stopColor="#ffa21f" />
              <stop offset="1" stopColor="#ff5a00" stopOpacity="0" />
            </linearGradient>
            <clipPath id={`wc-${uid}`}>
              <circle cx="120" cy="150" r="36" />
            </clipPath>
          </defs>
          <g className="sch-fl">
            <path d="M100 296 Q120 392 140 296 Z" fill={`url(#fg-${uid})`} />
            <path d="M110 296 Q120 350 130 296 Z" fill="#fff6d0" />
          </g>
          <path d="M84 232 L50 296 L84 280 Z" fill="#c2410c" />
          <path d="M156 232 L190 296 L156 280 Z" fill="#c2410c" />
          <path d="M120 36 C152 78 158 150 158 214 L158 286 L82 286 L82 214 C82 150 88 78 120 36 Z" fill="#fff" stroke="#e8c9a8" strokeWidth="2" />
          <path d="M120 36 C136 56 146 80 150 106 L90 106 C94 80 104 56 120 36 Z" fill={`url(#og-${uid})`} />
          <image href={LOGO} x="64" y="94" width="112" height="112" clipPath={`url(#wc-${uid})`} />
          <rect x="82" y="212" width="76" height="36" fill={`url(#og-${uid})`} />
          <text x="120" y="226" textAnchor="middle" fontFamily="Inter,sans-serif" fontWeight="800" fontSize="12" fill="#fff">100+</text>
          <text x="120" y="241" textAnchor="middle" fontFamily="Inter,sans-serif" fontWeight="700" fontSize="9" fill="#fff" letterSpacing="1">SCHEMES</text>
          <rect x="98" y="286" width="44" height="12" rx="3" fill="#4a1342" />
        </svg>
      </div>
    </div>
  );
}

/* ---------- Slide 1: hero + stats + 12 scrolling schemes ---------- */
function HeroSlide({ uid, innerRef, clone, onFindScheme, onBook }) {
  return (
    <section className={"sch-slide" + (clone ? " sch-clone" : "")} ref={innerRef} aria-hidden={clone || undefined}>
      <div className="sch-hero">
        <div>
          <span className="sch-badge">
            <i />
            <Sparkles size={16} aria-hidden="true" />
            Government Funding &amp; Support 2026
          </span>

          {clone ? (
            <div className="sch-title" aria-hidden="true">
              {TITLE.map((w, k) => (
                <span key={k}>
                  <span className={"sch-w" + (w === "Right" || w === "Scheme" ? " sch-hl" : "")} style={{ "--i": k }}>{w}</span>
                  {w === "Scheme" ? <> <br /></> : " "}
                </span>
              ))}
            </div>
          ) : (
            <h1 className="sch-title" aria-label={TITLE.join(" ")}>
              {TITLE.map((w, k) => (
                <span key={k} aria-hidden="true">
                  <span className={"sch-w" + (w === "Right" || w === "Scheme" ? " sch-hl" : "")} style={{ "--i": k }}>{w}</span>
                  {w === "Scheme" ? <> <br /></> : " "}
                </span>
              ))}
            </h1>
          )}

          <p className="sch-sub sch-late">
            Explore 100+ verified government schemes, capital subsidies, and collateral-free credit support programs designed for Indian MSMEs, startups, and growing enterprises.
          </p>

          <div className="sch-acts sch-late">
            <button
              type="button"
              className="sch-cta pri"
              onClick={onFindScheme}
              tabIndex={clone ? -1 : undefined}
            >
              Find My Scheme <ArrowRight size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="sch-cta sec"
              onClick={() => onBook("")}
              tabIndex={clone ? -1 : undefined}
            >
              Talk to an Expert <ArrowUpRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        <RocketArt uid={uid} />
      </div>

      <div className="sch-facts sch-late">
        {FACTS.map(({ Icon, v, l }) => (
          <div className="sch-fact" key={v}>
            <div className="sch-fi"><Icon size={19} aria-hidden="true" /></div>
            <div><strong>{v}</strong><span>{l}</span></div>
          </div>
        ))}
      </div>

      <div className="sch-ticker sch-late">
        {[ROW1, ROW2].map((row, r) => (
          <div className="sch-row" key={r}>
            <div className={"sch-track" + (r ? " rev" : "")}>
              {[...row, ...row].map(([n, a, b], k) => (
                <span className="sch-pill" key={k}>
                  <span className="sch-pd">{n[0]}</span>
                  <b>{n}</b>
                  <span className="sch-pa">{a}</span>
                  <span className="sch-pc">{b}</span>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Main ---------- */
export default function SchemesShowcase() {
  const uid = useId().replace(/:/g, "");
  const trackRef = useRef(null);
  const firstRef = useRef(null);
  const cloneRef = useRef(null);
  const posRef = useRef(0);
  const startTimeRef = useRef(null);

  const [isFinderOpen, setIsFinderOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedScheme, setSelectedScheme] = useState("");
  const isModalOpen = isFinderOpen || isBookingOpen;

  // Smooth endless GPU vertical conveyor (Slide 1 pauses briefly before gently moving up)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (isModalOpen) return;

    let raf = 0;
    let last = 0;
    if (startTimeRef.current === null) {
      startTimeRef.current = performance.now() + 2800; // hold Slide 1 cleanly in view before gliding up
    }

    const tick = (t) => {
      const dt = last ? Math.min((t - last) / 1000, 0.1) : 0;
      last = t;

      if (t >= startTimeRef.current) {
        posRef.current += SPEED * dt;
        const c = cloneRef.current;
        const f = firstRef.current;
        if (c && f) {
          const wrapDist = c.offsetTop - f.offsetTop;
          if (wrapDist > 0 && posRef.current >= wrapDist) {
            posRef.current = 0;
            startTimeRef.current = t + 2600; // pause cleanly on Slide 1 after each cycle
          }
        }
        if (trackRef.current) {
          trackRef.current.style.transform = `translate3d(0, ${-posRef.current.toFixed(1)}px, 0)`;
        }
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isModalOpen]);

  const openFinder = () => {
    setIsFinderOpen(true);
  };

  const openConsultation = (schemeName = "") => {
    setSelectedScheme(schemeName);
    setIsBookingOpen(true); // immediately stops conveyor so user can book
  };

  const closeConsultation = () => {
    setIsBookingOpen(false);
    setSelectedScheme("");
  };

  return (
    <div className={`sch-root${isModalOpen ? " is-paused" : ""}`}>
      <div className="sch-bg-media" aria-hidden="true">
        <img
          className="sch-bg-img"
          src={bgSchemeImg}
          alt=""
          width={1980}
          height={900}
          fetchPriority="high"
        />
        <div className="sch-bg-scrim" />
      </div>
      <div className="sch-conveyor" ref={trackRef}>
        <HeroSlide
          uid={`${uid}-a`}
          innerRef={firstRef}
          onFindScheme={openFinder}
          onBook={openConsultation}
        />

        {/* Slide 2: 6 scheme boxes */}
        <section className="sch-slide sch-slide-sol">
          <div className="sch-sol">
            <h2>Schemes for Accelerated <span className="sch-hl">Business</span> Growth</h2>
            <p className="sch-lead">
              Government-backed funding, subsidies and credit support, matched to your business stage and verified by our experts.
            </p>
            <div className="sch-grid">
              {BOXES.map(({ Icon, t, s, p, a, g }, i) => (
                <article className={"sch-box" + (i === HIGHLIGHT ? " on" : "")} key={t}>
                  <div className="sch-dot"><Icon size={21} strokeWidth={1.9} aria-hidden="true" /></div>
                  <h3>{t}</h3>
                  <small>{s}</small>
                  <p>{p}</p>
                  <div className="sch-meta"><b>{a}</b><span>{g}</span></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Slide 3: static logo + CTA (no box) */}
        <section className="sch-end">
          <div className="sch-panel">
            <div className="sch-globe">
              <img src={LOGO} alt="Growthora logo" />
            </div>
            <h2 className="sch-ph">Not sure which scheme is right for your business?</h2>
            <p className="sch-pp">
              Talk to our dedicated scheme experts and get personalized recommendations and DPR guidance.
            </p>
            <button
              type="button"
              className="sch-btn"
              onClick={() => openConsultation("")}
            >
              Book Free Consultation <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </section>

        {/* Copy of slide 1 so the continuous vertical loop restarts seamlessly */}
        <HeroSlide
          uid={`${uid}-b`}
          innerRef={cloneRef}
          clone
          onFindScheme={openFinder}
          onBook={openConsultation}
        />
      </div>

      {isFinderOpen && (
        <SchemeFinderModal
          onClose={() => setIsFinderOpen(false)}
          onBookScheme={(schemeName) => {
            setIsFinderOpen(false);
            openConsultation(schemeName);
          }}
        />
      )}

      {isBookingOpen && (
        <SchemeConsultationModal
          key={selectedScheme}
          defaultScheme={selectedScheme}
          onClose={closeConsultation}
        />
      )}
    </div>
  );
}
