"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import "./FeaturesSlide.css";

const INTRO = { eyebrow: "THE GROWTHORA METHOD", a: "The Growthora way to", b: "get funded." };
const DWELL_MS = 2200;
const INTRO_MS = 2200;
const GAP = 22;

const METHODS = [
  {
    n: "01", symbol: "↗", label: "GOVERNMENT SCHEMES", title: "Subsidy & Grants",
    text: "We identify and navigate high-value central & state schemes including PMEGP, CGTMSE, and Startup India seed funds.",
    a: "Unlock every scheme", b: "made for your business.",
  },
  {
    n: "02", symbol: "✳", label: "REGISTRATION & COMPLIANCE", title: "Audit-Ready Setup",
    text: "End-to-end Udyam, GST, ISO, and corporate structuring done with speed, precision, and compliance.",
    a: "Build a foundation", b: "that is audit-ready.",
  },
  {
    n: "03", symbol: "◎", label: "GROWTH CAPITAL", title: "Collateral-Free Funding",
    text: "Strategic project reports and bank liaisoning to secure institutional capital and scale your enterprise.",
    a: "Raise real capital", b: "without risking collateral.",
  },
  {
    n: "04", symbol: "✦", label: "CERTIFICATIONS", title: "Trust & Quality Marks",
    text: "ISO, ZED, and FSSAI certifications handled end-to-end to make your enterprise tender-ready and credible.",
    a: "Earn the marks", b: "that win trust and tenders.",
  },
  {
    n: "05", symbol: "◆", label: "PROJECT REPORTS", title: "Bankable Project Reports",
    text: "Detailed, bank-ready project reports and expert advisory that move loan and scheme files forward faster.",
    a: "Take files to the bank", b: "and get them sanctioned.",
  },
];

function Letters({ text, accent, delay = 0 }) {
  return (
    <span className={`fx-line fx-line--intro ${accent ? "hr__feature-title-accent" : ""}`}>
      {text.split(" ").map((w, wi) => (
        <span key={wi} className="fx-wordgroup">
          {[...w].map((ch, i) => (
            <motion.span
              key={i}
              className="fx-letter"
              initial={{ y: "45%", scale: 1.6, opacity: 0, filter: "blur(14px)" }}
              animate={{ y: "0%", scale: 1, opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.9, delay: delay + (wi * 4 + i) * 0.045, ease: [0.2, 0.8, 0.2, 1] }}
            >
              {ch}
            </motion.span>
          ))}
          &nbsp;
        </span>
      ))}
    </span>
  );
}

function Words({ text, accent, delay = 0 }) {
  return (
    <span className={`fx-line ${accent ? "hr__feature-title-accent" : ""}`}>
      {text.split(" ").map((w, i) => (
        <motion.span
          key={i}
          className="fx-word"
          initial={{ y: "70%", opacity: 0, filter: "blur(8px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-70%", opacity: 0, filter: "blur(8px)" }}
          transition={{ duration: 0.45, delay: delay + i * 0.06 }}
        >
          {w}&nbsp;
        </motion.span>
      ))}
    </span>
  );
}

export default function FeaturesSlide({ onDone, isPaused }) {
  const reduce = useReducedMotion();
  const [main, setMain] = useState(!!reduce);
  const [active, setActive] = useState(0);
  const [box, setBox] = useState({ w: 1200, h: 800 });
  const ref = useRef(null);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  const { w, h } = box;
  const last = METHODS.length - 1;
  const cardW = Math.min(280, w * 0.72);

  // Duplicate cards so right side never looks empty
  const loopCards = [...METHODS, ...METHODS, ...METHODS];

  useEffect(() => {
    const measure = () => {
      if (ref.current) {
        setBox({ w: ref.current.offsetWidth, h: ref.current.offsetHeight });
      }
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // 1) bada heading -> upar
  useEffect(() => {
    if (reduce) return undefined;
    const t = setTimeout(() => setMain(true), INTRO_MS);
    return () => clearTimeout(t);
  }, [reduce]);

  // 2) boxes slide + slide ke end me next scene
  useEffect(() => {
    if (!main || isPaused) return undefined;
    const t = setTimeout(
      () => (active >= last ? doneRef.current && doneRef.current() : setActive((a) => a + 1)),
      DWELL_MS
    );
    return () => clearTimeout(t);
  }, [main, active, isPaused, last]);

  const cur = main ? METHODS[active] : INTRO;
  const x = 20 - active * (cardW + GAP);
  const isCompact = w <= 760;
  const isTabletOrShort = !isCompact && (w <= 1366 || h <= 768);

  const headTop = !main ? "50%" : isCompact ? "17%" : isTabletOrShort ? "20%" : "12%";
  const headFont = !main
    ? Math.max(30, Math.min(76, w * 0.085, h * 0.13))
    : isCompact
      ? Math.max(22, Math.min(31, w * 0.062))
      : isTabletOrShort
        ? Math.max(24, Math.min(36, w * 0.04, h * 0.068))
        : Math.max(26, Math.min(44, w * 0.052));

  return (
    <div className="fx" ref={ref}>
      <motion.div
        className="fx-head"
        initial={false}
        animate={{
          top: headTop,
          y: main ? "0%" : "-50%",
          fontSize: headFont,
        }}
        transition={{ duration: reduce ? 0 : 1.1, ease: [0.76, 0, 0.24, 1] }}
      >
        <AnimatePresence mode="wait">
          <motion.span key={main ? `m${active}` : "intro"} className="fx-eyebrow-wrap">
            <motion.span
              className="fx-eyebrow"
              initial={main ? { opacity: 0 } : { opacity: 0, letterSpacing: "0.9em" }}
              animate={{ opacity: 1, letterSpacing: "0.22em" }}
              exit={{ opacity: 0 }}
            >
              {main ? METHODS[active].label : INTRO.eyebrow}
            </motion.span>
            <h2 className="fx-title">
              {main ? (
                <>
                  <Words text={cur.a} />
                  <Words text={cur.b} accent delay={0.15} />
                </>
              ) : (
                <>
                  <Letters text={cur.a} delay={0.1} />
                  <Letters text={cur.b} accent delay={0.7} />
                </>
              )}
            </h2>
            {!main && (
              <motion.span
                className="fx-hair"
                initial={{ width: 0 }}
                animate={{ width: "min(60%, 380px)" }}
                transition={{ duration: 1.2, delay: 0.8 }}
              />
            )}
          </motion.span>
        </AnimatePresence>
      </motion.div>

      <motion.div
        className="fx-area"
        initial={{ opacity: 0, y: 90 }}
        animate={main ? { opacity: 1, y: 0 } : { opacity: 0, y: 90 }}
        transition={{ duration: 0.9, delay: main ? 0.6 : 0, ease: "easeOut" }}
      >
        <motion.div
          className="fx-track"
          animate={{ x }}
          transition={{ type: "spring", stiffness: 70, damping: 18 }}
          style={{ gap: GAP }}
        >
          {loopCards.map((m, i) => {
            const realIdx = i % METHODS.length;
            return (
            <article
              key={`${m.n}-${i}`}
              className={`fx-card ${realIdx === active ? "is-active" : ""}`}
              style={{ width: cardW }}
              onClick={() => setActive(realIdx)}
            >
              <span className="fx-top">
                <span className="fx-symbol" aria-hidden="true">{m.symbol}</span>
              </span>
              <span className="fx-label">{m.label}</span>
              <strong className="fx-ch">{m.title}</strong>
              <span className="fx-text">{m.text}</span>
            </article>
            );
          })}
        </motion.div>
      </motion.div>
    </div>
  );
}
