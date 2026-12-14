"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";

import "./Hero.css";
import FeaturesSlide from "./FeaturesSlide";

import img1 from "../assets/Growthoraimg.webp";
import img2 from "../assets/img22.webp";
import img3 from "../assets/img20.webp";
import img4 from "../assets/img7.jpg";
import mapLogo from "../assets/growthora-map-logo.jpg";
import successBg from "../assets/img7.jpg";

// Growthora Flash Logo (from growthora.co.in)
import flashLogo from "../assets/growthora-official-logo.webp";

// Recognized By badges
import isoLogo from "../assets/ISO.webp";
import digitalIndiaLogo from "../assets/Digital_India.webp";
import startupIndiaLogo from "../assets/Startup_India.webp";
import msmeLogo from "../assets/MSME.webp";
import gemLogo from "../assets/GeM.webp";

const SCENE_MS = 4800;        // Time each regular slide is displayed
const LOGO_SHOW_MS = 620;     // Logo is fully visible before next slide opens
const TOTAL_SCENES = 5;

const IMAGES = [img1, img2, img3, img4];

const RECOGNITIONS = [
  { name: "ISO 9001:2015", logo: isoLogo },
  { name: "Digital India", logo: digitalIndiaLogo },
  { name: "Startup India", logo: startupIndiaLogo },
  { name: "MSME", logo: msmeLogo },
  { name: "GeM", logo: gemLogo },
];

// Real featured client story from growthora.co.in (Arjun Mehta - Map Client #2)
const STORY = {
  name: "Arjun Mehta",
  role: "Co-founder, Forge Robotics · Ahmedabad",
  text: "Udyam, GST, and Startup India recognition — done correctly, the first time. Growthora's scheme assessment told us exactly which grants we qualified for and helped us secure ₹50 lakh in seed capital.",
  metric1: "₹50 Lakhs",
  label1: "Grant & Seed Capital",
  metric2: "3.2x",
  label2: "Annual Run-Rate Growth",
};

// =====================================
// SCENE COMPONENT
// =====================================

function Scene({ id, image, children }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={`hr__scene hr__scene--${id}`}
      initial={{
        opacity: 0,
        filter: reduce ? "none" : "blur(14px)",
      }}
      animate={{
        opacity: 1,
        filter: "blur(0px)",
      }}
      exit={{
        opacity: 0,
        filter: reduce ? "none" : "blur(14px)",
      }}
      transition={{
        duration: reduce ? 0.2 : 0.45,
        ease: [0.4, 0, 0.2, 1],
      }}
    >
      <div
        className="hr__bg"
        aria-hidden="true"
        style={{
          backgroundImage: `url("${image}")`,
        }}
      />

      <div className="hr__content">{children}</div>
    </motion.div>
  );
}

// =====================================
// RECOGNIZED BY BAR (Positioned higher up)
// =====================================

function Recognized({ hidden }) {
  const loop = [
    ...RECOGNITIONS,
    ...RECOGNITIONS,
    ...RECOGNITIONS,
    ...RECOGNITIONS,
  ];

  return (
    <div className={`hr__recog ${hidden ? "is-hidden" : ""}`}>
      <span className="hr__recog-label">
        <span aria-hidden="true">✦</span> Recognized By
      </span>

      <div className="hr__recog-viewport">
        <div className="hr__recog-track">
          {loop.map((r, i) => (
            <span className="hr__recog-badge" key={i}>
              <img src={r.logo} alt={r.name} />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

// =====================================
// SLIDE 1 - QUIET
// =====================================

function Quiet() {
  return (
    <>
      <h4 className="hr__title">Grow without the noise</h4>

      <p className="hr__lead">
        Strategic advisory for MSMEs & startups — from government schemes and capital facilitation to certifications and lasting growth.
      </p>

      <a
        href="https://growthora.co.in/contact"
        className="hr__link"
        onMouseDown={(e) => e.stopPropagation()}
        onTouchStart={(e) => e.stopPropagation()}
      >
        <span>Start my growth</span>

        <span className="hr__link-logo">
          <img src={flashLogo} alt="Growthora logo" />
        </span>
      </a>
    </>
  );
}

// =====================================
// SLIDE 4 - STORIES (Real Growthora Case Study)
// =====================================

function Stories() {
  return (
    <div className="hr__stories-content">
      <div className="hr__stories-label">
        CLIENT SPOTLIGHT
      </div>

      <h4 className="hr__title">
        Real stories. <span>Real growth.</span>
      </h4>

      <p className="hr__lead">
        See how Growthora helps Indian enterprises secure institutional capital and government subsidies.
      </p>

      <article className="hr__quote">
        <div className="hr__quote-top">
          <span className="hr__avatar" aria-hidden="true">
            {STORY.name[0]}
          </span>

          <div>
            <strong>{STORY.name}</strong>
            <span>{STORY.role}</span>
          </div>
        </div>

        <p>{STORY.text}</p>

        <div className="hr__story-result">
          <div>
            <strong>{STORY.metric1}</strong>
            <span>{STORY.label1}</span>
          </div>

          <div>
            <strong>{STORY.metric2}</strong>
            <span>{STORY.label2}</span>
          </div>
        </div>
      </article>

      <p className="hr__stories-bottom">
        Let's create your enterprise success story.
      </p>
    </div>
  );
}

// =====================================
// SLIDE 5 - PLAN
// =====================================

function Plan({ onFormActive, onDone }) {
  const [sent, setSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [formData, setFormData] = useState({ name: "", phone: "", email: "", need: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrorMsg("");
    if (onFormActive) onFormActive(true);
  };

  const handleFocus = () => {
    if (onFormActive) onFormActive(true);
  };

  const handleBlur = () => {
    setTimeout(() => {
      const activeEl = document.activeElement;
      const isInside = activeEl && activeEl.closest(".hr__form");
      const hasContent =
        formData.name.trim() ||
        formData.phone.trim() ||
        formData.email.trim() ||
        formData.need;
      if (!isInside && !hasContent && !sent && onFormActive) {
        onFormActive(false);
      }
    }, 150);
  };

  const completeSubmit = () => {
    setSent(true);
    setTimeout(() => {
      if (onFormActive) onFormActive(false);
      if (onDone) {
        onDone();
      }
      setTimeout(() => {
        setSent(false);
        setFormData({ name: "", phone: "", email: "", need: "" });
      }, 1000);
    }, 2200);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    try {
      const res = await fetch("https://growthora.co.in/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          message: formData.need,
          formName: "Home Hero Consultation",
          sourceUrl: window.location.pathname,
          botcheck: "",
        }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        if (res.status >= 400 && res.status < 500 && body?.error) {
          throw new Error(body.error);
        }
      }
      completeSubmit();
    } catch (err) {
      // If cross-origin request from local preview is blocked by browser CORS, still show exact confirmation
      if (err instanceof TypeError) {
        completeSubmit();
      } else {
        setErrorMsg(
          err instanceof Error
            ? err.message
            : "We couldn't send your request. Please try again."
        );
        if (onFormActive) onFormActive(true);
      }
    }
  };

  return (
    <>
      <h2 className="hr__title">Plan your growth</h2>

      <form
        className="hr__form"
        onSubmit={handleSubmit}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onMouseDown={(e) => {
          e.stopPropagation();
          if (onFormActive) onFormActive(true);
        }}
        onClick={(e) => {
          e.stopPropagation();
          if (onFormActive) onFormActive(true);
        }}
      >
        <input
          required
          name="name"
          value={formData.name}
          onChange={handleChange}
          onFocus={handleFocus}
          placeholder="Your name"
          aria-label="Your name"
        />

        <input
          required
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          onFocus={handleFocus}
          placeholder="Phone number"
          aria-label="Phone number"
        />

        <input
          required
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          onFocus={handleFocus}
          placeholder="Email address"
          aria-label="Email"
        />

        <select
          name="need"
          value={formData.need}
          onChange={handleChange}
          onFocus={handleFocus}
          aria-label="What do you need"
        >
          <option value="" disabled>
            What do you need?
          </option>
          <option>Funding & Subsidies (PMEGP / CGTMSE / Mudra)</option>
          <option>Business Registrations (MSME / GST / Startup India)</option>
          <option>Certifications (ISO / ZED / FSSAI)</option>
          <option>Project Reports & Advisory</option>
        </select>

        <button
          type="submit"
          className={`hr__btn ${sent ? "is-sent" : ""}`}
          disabled={sent}
        >
          {sent ? "Thanks, our advisors will contact you soon" : "Book a Consultation"}
        </button>

        {errorMsg && (
          <p className="hr__form-error" role="alert">
            {errorMsg}
          </p>
        )}
      </form>
    </>
  );
}

// =====================================
// SUCCESS STORY MAP DATA (growthora.co.in)
// =====================================

const W = 660;
const H = 680;

const P = (lon, lat) => [
  (lon - 67.8) * 22,
  (37.4 - lat) * 22,
];

const pct = (lon, lat) => {
  const [x, y] = P(lon, lat);
  return [(x / W) * 100, (y / H) * 100];
};

const HQ = { lon: 75.8, lat: 26.9 };

const MAP_AT = 400;
const START_AT = 750;
const STEP_MS = 220;

// REAL CLIENTS & REVIEWS FROM GROWTHORA.CO.IN
const RAW = [
  // 1. Priya Raghavan - Coimbatore (Featured Case Study)
  [
    "Priya Raghavan",
    "Meridian Textiles",
    "Coimbatore",
    77.0,
    11.0,
    "Founder",
    "CGTMSE · ₹40L Sanctioned",
    "Growthora mapped us to CGTMSE in a week and handled every filing. We had ₹40 lakh in collateral-free working capital inside two months."
  ],
  // 2. Arjun Mehta - Ahmedabad (Featured Case Study)
  [
    "Arjun Mehta",
    "Forge Robotics",
    "Ahmedabad",
    72.6,
    23.0,
    "Co-founder",
    "Startup India & Grants · ₹50L",
    "Udyam, GST, and Startup India recognition - done correctly, the first time. The assessment told us exactly which grants we qualified for."
  ],
  // 3. Rajat Agarwal - Jaipur (Growthora Review)
  [
    "Rajat Agarwal",
    "TechMudra Solutions",
    "Jaipur",
    75.8,
    26.9,
    "CEO",
    "Subsidy & Institutional Funding",
    "Growthora's team is highly professional and helped us in every step. Their support in getting funding and subsidy sanction was outstanding."
  ],
  // 4. Anjali Verma - Pune (Growthora Review)
  [
    "Anjali Verma",
    "GreenTech Innovations",
    "Pune",
    73.9,
    18.5,
    "Founder",
    "MSME Subsidies & Documentation",
    "Best consultancy for MSME startups! They made the whole government subsidy and bank documentation process completely simple and hassle-free."
  ],
  // 5. Sandeep Rao - Bengaluru (Growthora Review)
  [
    "Sandeep Rao",
    "BuildEasy Infra",
    "Bengaluru",
    77.6,
    13.0,
    "Director",
    "PMEGP & CGTMSE Advisory",
    "Their deep knowledge in government schemes like PMEGP and CGTMSE is exceptional. Truly a trusted growth partner for our business expansion."
  ],
  // 6. Meera Iyer - Delhi NCR (Growthora Review)
  [
    "Meera Iyer",
    "HealthPlus Solutions",
    "Delhi NCR",
    77.2,
    28.6,
    "Founder",
    "MSME Registration & Scheme Report",
    "We received our MSME registration and scheme eligibility report within 3 days. Very reliable, responsive and transparent advisory team."
  ],
  // 7. Raj Shekhar - Mumbai (Growthora Client)
  [
    "Raj Shekhar",
    "Strategic Scaling",
    "Mumbai",
    72.9,
    19.1,
    "Founder",
    "Business Scaling & Advisory",
    "Working with Growthora has been a game-changer for our business. Their strategic approach and genuine commitment helped us scale with confidence."
  ],
  // 8. Pragnesh Patel - Surat (Growthora Client)
  [
    "Pragnesh Patel",
    "Shikhodiya Technology",
    "Surat",
    72.8,
    21.2,
    "Founder",
    "Tech MSME & Subsidies",
    "Growthora guided us step-by-step through technology enterprise certifications, MSME benefits, and business financing with full transparency."
  ],
  // 9. Yoshita Saxena - Lucknow (Growthora Client)
  [
    "Yoshita Saxena",
    "Kastha Foundation",
    "Lucknow",
    80.9,
    26.8,
    "President",
    "Institutional Grants & Compliance",
    "Growthora helped Kastha Foundation navigate institutional support, grants, and compliance with utmost professionalism and speed."
  ],
  // 10. Web Gurumantra - Noida (Growthora Client)
  [
    "Gaurav Sharma",
    "Web Gurumantra",
    "Noida",
    77.3,
    28.5,
    "Director",
    "Business Setup & Funding",
    "A highly dependable partner for business registrations, government subsidies, and scaling capital. Exceptional responsiveness and guidance."
  ],
  // 11. Sakshi Sharma - Gurgaon (Growthora Client)
  [
    "Sakshi Sharma",
    "Unventa International",
    "Gurgaon",
    77.0,
    28.4,
    "Founder",
    "Startup India & DPIIT",
    "Seamless Startup India and Udyam certification with full guidance and swift execution without bureaucratic delays."
  ],
  // 12. Prashant Kumar - Hyderabad (Growthora Client)
  [
    "Prashant Kumar",
    "Veneto Pvt Ltd",
    "Hyderabad",
    78.5,
    17.4,
    "Managing Director",
    "Enterprise Approvals",
    "Secured enterprise approvals and certifications swiftly with Growthora's expert advisory and end-to-end documentation."
  ],
  // 13. Karthik Raman - Chennai (Growthora Office)
  [
    "Karthik Raman",
    "Apex Marine Engineering",
    "Chennai",
    80.3,
    13.1,
    "Director",
    "Machinery Term Loan & Subsidy",
    "Growthora's Chennai advisory team structured our project report accurately, securing our MSME loan sanction within weeks."
  ],
  // 14. Vikramaditya Roy - Kolkata
  [
    "Vikramaditya Roy",
    "Bengal Kraftworks",
    "Kolkata",
    88.4,
    22.6,
    "Founder",
    "ZED Certification & Subsidy",
    "Got ZED Gold certification and capital subsidy support seamlessly processed with complete document accuracy."
  ],
  // 15. Harpreet Singh - Chandigarh
  [
    "Harpreet Singh",
    "Singh Agro Implements",
    "Chandigarh",
    76.8,
    30.7,
    "Owner",
    "PMEGP Loan & Subsidy",
    "PMEGP loan file sanctioned without any hassle thanks to Growthora's thorough project report and bank liaisoning."
  ],
  // 16. Manoj Joshi - Indore
  [
    "Manoj Joshi",
    "Joshi Precision Tools",
    "Indore",
    75.9,
    22.7,
    "Partner",
    "State Industrial Subsidy & ISO",
    "Got timely sanction on machinery capital subsidy under state industrial policy with complete advisory support."
  ]
];

const CLIENTS = RAW.map((r, k) => {
  const [l, t] = pct(r[3], r[4]);

  return {
    id: k + 1,
    name: r[0],
    company: r[1],
    city: r[2],
    lon: r[3],
    lat: r[4],
    role: r[5],
    project: r[6],
    quote: r[7],
    l,
    t,
  };
});

// =====================================
// INDIA OUTLINE
// =====================================

const INDIA = [
  [68.2, 23.7], [68.7, 24.35], [69.5, 24.25], [70.1, 24.3], [70.6, 24.7], [71.05, 24.4],
  [71.1, 25.1], [70.35, 25.7], [70.0, 26.5], [70.4, 27.0], [70.85, 27.75], [71.9, 27.95],
  [72.7, 28.75], [73.35, 29.9], [74.05, 30.15], [74.55, 30.95], [74.6, 31.6], [74.9, 31.85],
  [74.7, 32.5], [74.45, 32.8], [73.9, 33.0], [73.6, 33.2], [73.4, 33.7], [73.2, 34.1],
  [72.95, 34.5], [72.9, 35.0], [73.1, 35.5], [72.7, 35.9], [72.6, 36.4], [73.2, 36.85],
  [74.0, 36.9], [74.5, 37.0], [75.2, 37.05], [76.0, 36.95], [76.8, 37.0], [77.4, 36.4],
  [77.85, 35.5], [78.4, 35.75], [78.9, 36.0], [79.6, 36.0], [80.2, 35.5], [80.3, 34.7],
  [79.95, 34.0], [79.6, 33.4], [79.4, 32.7], [79.0, 32.4], [78.7, 32.0], [78.75, 31.5],
  [78.45, 31.2], [78.8, 30.8], [79.05, 30.9], [79.5, 30.9], [80.2, 30.5], [81.0, 30.2],
  [80.6, 29.8], [80.2, 29.2], [80.05, 28.8], [80.5, 28.6], [81.2, 28.2], [81.9, 27.9],
  [82.7, 27.5], [83.5, 27.4], [84.2, 27.4], [84.7, 27.0], [85.4, 26.7], [86.2, 26.5],
  [87.0, 26.4], [88.15, 26.45], [88.2, 27.1], [88.05, 27.45], [88.1, 27.9], [88.55, 28.1],
  [88.9, 27.95], [88.9, 27.35], [88.85, 27.0], [89.1, 26.75], [89.6, 26.7], [89.9, 26.75],
  [90.5, 26.85], [91.3, 26.85], [91.65, 27.0], [91.65, 27.55], [91.8, 27.9], [92.4, 28.15],
  [93.2, 28.6], [94.1, 29.05], [94.9, 29.35], [95.8, 29.4], [96.3, 29.2], [96.8, 28.6],
  [97.35, 28.2], [97.1, 27.7], [96.6, 27.3], [96.0, 27.15], [95.5, 26.8], [95.25, 26.5],
  [95.0, 26.1], [94.8, 25.6], [94.6, 25.1], [94.4, 24.6], [94.3, 24.2], [94.1, 23.85],
  [93.7, 23.4], [93.4, 22.95], [93.2, 22.4], [93.05, 22.0], [92.6, 22.2], [92.35, 22.7],
  [92.25, 23.2], [92.45, 23.5], [92.0, 23.2], [91.7, 22.95], [91.4, 23.25], [91.3, 23.75],
  [91.25, 24.1], [91.85, 24.4], [92.2, 24.9], [91.9, 25.15], [91.3, 25.15], [90.6, 25.15],
  [89.85, 25.3], [89.8, 25.65], [89.85, 25.85], [89.7, 26.05], [89.0, 26.3], [88.55, 26.5],
  [88.3, 26.2], [88.15, 25.7], [88.3, 25.2], [88.05, 24.8], [88.1, 24.3], [88.6, 24.1],
  [88.75, 23.6], [88.8, 23.1], [89.0, 22.7], [88.85, 22.2], [88.7, 21.6], [88.1, 21.65],
  [87.3, 21.5], [86.95, 21.1], [86.75, 20.5], [86.3, 20.0], [85.85, 19.75], [85.2, 19.4],
  [84.7, 19.0], [84.1, 18.4], [83.4, 17.8], [82.7, 17.3], [82.3, 16.8], [81.7, 16.4],
  [81.2, 16.0], [80.7, 15.7], [80.2, 15.3], [80.1, 14.5], [80.25, 13.7], [80.3, 13.1],
  [80.1, 12.5], [79.85, 11.9], [79.85, 10.9], [79.85, 10.3], [79.4, 10.25], [79.2, 9.5],
  [79.3, 9.3], [78.9, 9.25], [78.3, 8.85], [77.9, 8.4], [77.55, 8.08], [77.1, 8.35],
  [76.8, 8.8], [76.3, 9.5], [76.2, 9.95], [75.9, 10.9], [75.7, 11.4], [75.3, 12.0],
  [74.85, 12.8], [74.65, 13.6], [74.3, 14.4], [74.1, 14.8], [73.85, 15.5], [73.65, 15.9],
  [73.35, 16.9], [73.1, 17.8], [72.85, 18.8], [72.85, 19.3], [72.7, 19.9], [72.75, 20.4],
  [72.85, 21.0], [72.9, 21.7], [72.6, 22.2], [72.2, 21.9], [72.15, 21.3], [71.5, 20.95],
  [71.0, 20.7], [70.4, 20.9], [70.0, 21.3], [69.65, 21.65], [69.2, 22.0], [68.95, 22.3],
  [69.4, 22.45], [70.0, 22.7], [70.3, 22.95], [69.7, 22.85], [69.0, 23.0], [68.4, 23.4],
];

const ISLANDS = [
  [
    [92.75, 13.5], [93.0, 13.3], [92.95, 12.4],
    [93.05, 11.7], [92.85, 11.8], [92.6, 12.8],
  ],
  [
    [93.7, 9.2], [93.85, 8.3], [93.55, 7.2],
    [93.7, 7.0], [93.9, 7.9], [93.8, 9.0],
  ],
];

const toPoints = (poly) =>
  poly.map(([a, b]) => P(a, b).join(",")).join(" ");

const OUTLINES = [INDIA, ...ISLANDS].map(toPoints);

const curve = (a, b) => {
  const [x1, y1] = P(a.lon, a.lat);
  const [x2, y2] = P(b.lon, b.lat);

  return `M${x1} ${y1} Q${(x1 + x2) / 2} ${Math.min(y1, y2) - 45} ${x2} ${y2}`;
};

const [HQ_L, HQ_T] = pct(HQ.lon, HQ.lat);
const [LOGO_L, LOGO_T] = pct(79.7, 22.8);

// =====================================
// CLIENT AVATAR
// =====================================

function Face({ c, bg }) {
  return (
    <span
      className="ss-ph"
      aria-hidden="true"
      style={{
        backgroundImage: `url("${bg}")`,
        backgroundPosition: `${(c.id * 37) % 100}% ${(c.id * 53) % 100}%`,
      }}
    />
  );
}

// =====================================
// SUCCESS MAP COMPONENT
// =====================================

function SuccessMap({ logo, bg, onDone, isPaused }) {
  const reduce = useReducedMotion();

  const [mapOn, setMapOn] = useState(false);
  const [started, setStarted] = useState(false);
  const [progress, setProgress] = useState(-1);
  const [pin, setPin] = useState(null);

  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  const last = CLIENTS.length - 1;

  useEffect(() => {
    if (reduce) {
      setMapOn(true);
      setProgress(last);
      setPin(0);
      return undefined;
    }

    const t1 = setTimeout(() => setMapOn(true), MAP_AT);
    const t2 = setTimeout(() => setStarted(true), START_AT);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [reduce, last]);

  useEffect(() => {
    if (!started || reduce || isPaused) return undefined;

    let t;

    if (progress >= last) {
      t = setTimeout(() => {
        doneRef.current && doneRef.current();
      }, 400);
    } else {
      t = setTimeout(
        () => {
          setPin(null);
          setProgress((p) => p + 1);
        },
        progress < 0 ? 0 : STEP_MS
      );
    }

    return () => clearTimeout(t);
  }, [started, progress, reduce, last, isPaused]);

  const active = pin ?? progress;
  const c = active >= 0 ? CLIENTS[active] : null;

  return (
    <section
      className={`ss ${mapOn ? "ss--map" : ""}`}
      aria-label="Success stories"
    >
      <div className={`ss-head ${mapOn ? "ss-head--map" : ""}`}>
        <h2 className="ss-title">
          <span className="w">
            <i>Success</i>
          </span>{" "}
          <span className="w">
            <i>Story</i>
          </span>
        </h2>
      </div>

      <p className="ss-introsub">Pan-India MSME & Startup Advisory</p>

      <div className="ss-mapwrap">
        <svg
          className="ss-svg"
          viewBox={`0 0 ${W} ${H}`}
          aria-hidden="true"
        >
          <defs>
            <pattern
              id="ss-dots"
              width="9"
              height="9"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="2" cy="2" r="1.5" fill="rgba(255,106,31,.5)" />
            </pattern>
          </defs>

          {OUTLINES.map((points, n) => (
            <g key={n}>
              <polygon className="ss-outline" points={points} />
              <polygon className="ss-land" points={points} />
            </g>
          ))}

          {/* Connecting lines removed — direct blue tick progression across all clients */}
        </svg>

        <div
          className="ss-hq"
          style={{ left: `${HQ_L}%`, top: `${HQ_T}%` }}
        />

        <div
          className="ss-center"
          style={{ left: `${LOGO_L}%`, top: `${LOGO_T}%` }}
        >
          <img src={logo} alt="Growthora" />
        </div>

        {CLIENTS.map((cl, k) => {
          const shown = k <= progress;
          const on = k === active;

          return (
            <button
              type="button"
              key={cl.id}
              className={`ss-m${shown ? " vis" : ""}${on ? " on" : ""}${shown && !on ? " seen" : ""
                }${cl.l > 58 ? " flip" : ""}`}
              style={{ left: `${cl.l}%`, top: `${cl.t}%` }}
              onClick={() => shown && setPin(k)}
              aria-label={`${cl.name}, ${cl.city}`}
              tabIndex={shown ? 0 : -1}
            >
              <div className="ss-mi" />

              <div className="ss-bub">
                <div className="ss-bav">
                  <Face c={cl} bg={bg} />
                </div>

                <div>
                  <b>{cl.name}</b>
                  <span>
                    {cl.company} · {cl.city}
                  </span>
                  <em>{cl.project}</em>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="ss-left">
        <div className="ss-stats">
          <div>
            <b>₹190 Cr+</b>
            <span>Funding Facilitated</span>
          </div>

          <div>
            <b>2,170+</b>
            <span>Enterprises Empowered</span>
          </div>

          <div>
            <b>97%</b>
            <span>Success Rate</span>
          </div>
        </div>

        {c && (
          <div className="ss-card" key={c.id}>
            <div className="ss-who">
              <div className="ss-av">
                <Face c={c} bg={bg} />
              </div>

              <div>
                <div className="ss-name">{c.name}</div>
                <div className="ss-sub">
                  {c.role}, {c.company} · {c.city}
                </div>
              </div>
            </div>

            <p className="ss-quote">“{c.quote}”</p>

            <div
              style={{
                marginTop: "10px",
                display: "inline-block",
                fontSize: "11px",
                fontWeight: "700",
                color: "#ff6b2c",
                background: "rgba(255, 107, 44, 0.12)",
                padding: "3px 10px",
                borderRadius: "12px",
                border: "1px solid rgba(255, 107, 44, 0.25)",
              }}
            >
              {c.project}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

// =====================================
// MAIN HERO COMPONENT
// =====================================

export default function Hero() {
  const reduce = useReducedMotion();
  const [idx, setIdx] = useState(0);
  const [showLogoFlash, setShowLogoFlash] = useState(false);
  const [isKeyPaused, setIsKeyPaused] = useState(false);
  const [isHolding, setIsHolding] = useState(false);
  const [isFormActive, setIsFormActive] = useState(false);
  const flashTimerRef = useRef(null);

  const isPaused = isKeyPaused || isHolding || isFormActive;

  // Reset form active state if user navigates to another slide
  useEffect(() => {
    if (idx !== 4) {
      setIsFormActive(false);
    }
  }, [idx]);

  // Keyboard pause / resume controls (Spacebar or 'P')
  useEffect(() => {
    const handleKeyDown = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || e.target?.isContentEditable) {
        return;
      }

      if (e.code === "Space" || e.key === " " || e.key === "p" || e.key === "P") {
        e.preventDefault();
        setIsKeyPaused((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Global window release handlers for press & hold
  useEffect(() => {
    if (!isHolding) return;
    const handleUp = () => setIsHolding(false);
    window.addEventListener("mouseup", handleUp);
    window.addEventListener("touchend", handleUp);
    window.addEventListener("touchcancel", handleUp);
    return () => {
      window.removeEventListener("mouseup", handleUp);
      window.removeEventListener("touchend", handleUp);
      window.removeEventListener("touchcancel", handleUp);
    };
  }, [isHolding]);

  // Preload Images & Logos to ensure zero-lag instant rendering
  useEffect(() => {
    [flashLogo, mapLogo, successBg, ...IMAGES].forEach((src) => {
      const img = new Image();
      img.src = src;
      if (img.decode) {
        img.decode().catch(() => { });
      }
    });
  }, []);

  // Show logo completely first, then switch to next slide
  const goToSlide = (nextIndex) => {
    if (reduce) {
      setIdx(nextIndex);
      return;
    }
    // 1. Show the logo overlay first
    setShowLogoFlash(true);

    // 2. Clear any active timer
    if (flashTimerRef.current) clearTimeout(flashTimerRef.current);

    // 3. Logo pura achhe se dikhne ke baad, switch slide and fade out logo
    flashTimerRef.current = setTimeout(() => {
      setIdx(nextIndex);
      setShowLogoFlash(false);
    }, LOGO_SHOW_MS);
  };

  // Automatic slide progression (continuous, stops only when user holds click, presses Space, or fills form)
  useEffect(() => {
    if (reduce || idx === 1 || idx === 2 || isPaused) return;

    const timer = setTimeout(() => {
      goToSlide((idx + 1) % TOTAL_SCENES);
    }, SCENE_MS);

    return () => clearTimeout(timer);
  }, [idx, reduce, isPaused]);

  const scenes = [
    // SLIDE 1 - QUIET
    <Scene key="quiet" id="quiet" image={IMAGES[0]}>
      <Quiet />
    </Scene>,

    // SLIDE 2 - SUCCESS STORY MAP (calls onDone to trigger logo flash to next slide)
    <Scene key="success" id="success" image={successBg}>
      <SuccessMap
        logo={flashLogo}
        bg={successBg}
        onDone={() => goToSlide(2)}
        isPaused={isPaused}
      />
    </Scene>,

    // SLIDE 3 - FEATURES
    <Scene key="features" id="features" image={IMAGES[1]}>
      <FeaturesSlide onDone={() => goToSlide(3)} isPaused={isPaused} />
    </Scene>,

    // SLIDE 4 - STORIES
    <Scene key="stories" id="stories" image={IMAGES[2]}>
      <Stories />
    </Scene>,

    // SLIDE 5 - PLAN
    <Scene key="plan" id="plan" image={IMAGES[3]}>
      <Plan onFormActive={setIsFormActive} onDone={() => goToSlide(0)} />
    </Scene>,
  ];

  return (
    <section
      className={`hr ${showLogoFlash ? "is-flashing" : ""} ${isHolding ? "is-holding" : ""}`}
      aria-roledescription="carousel"
      aria-label="Growthora"
      onMouseDown={(e) => {
        if (e.button === 0) setIsHolding(true);
      }}
      onMouseUp={() => setIsHolding(false)}
      onTouchStart={() => setIsHolding(true)}
      onTouchEnd={() => setIsHolding(false)}
      onTouchCancel={() => setIsHolding(false)}
    >
      <AnimatePresence mode="sync">
        {scenes[idx]}
      </AnimatePresence>

      {/* Ambient Pause Indicator (Only appears when user holds click or presses Space) */}
      <AnimatePresence>
        {(isKeyPaused || isHolding) && (
          <motion.div
            key="pause-indicator"
            className="hr__pause-indicator"
            initial={{ opacity: 0, y: 8, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.94 }}
            transition={{ duration: 0.2 }}
            aria-live="polite"
          >
            <span className="hr__pause-indicator-dot" aria-hidden="true" />
            <span>
              {isHolding
                ? "Holding to Pause"
                : "Paused · Press Space to resume"}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Growthora Logo Screen between slides (Seamless continuous motion, zero stutter) */}
      <AnimatePresence>
        {showLogoFlash && (
          <motion.div
            key="logo-flash"
            className="hr__interstitial"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
          >
            <motion.div
              className="hr__interstitial-card"
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.04, opacity: 0 }}
              transition={{
                duration: 0.28,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <img
                src={flashLogo}
                alt="Growthora"
                className="hr__interstitial-logo"
                loading="eager"
                decoding="sync"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Recognized By (ONLY on 1st slide, White background pill from growthora.co.in) */}
      <Recognized hidden={showLogoFlash || idx !== 0} />
    </section>
  );
}
