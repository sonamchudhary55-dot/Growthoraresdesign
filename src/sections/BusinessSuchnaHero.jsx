"use client";
import { useEffect, useRef, useState } from "react";
import LOGO from "../assets/growthora-arrow-logo .webp";
import bgSuchnaImg from "../assets/imgg16-growthora.jpg";
import BusinessSuchnaSearchModal from "./BusinessSuchnaSearchModal";
import { LIVE_SUGGESTIONS } from "./suchnaCatalog";
import "./BusinessSuchnaHero.css";

const IC = {
  rupee: '<path d="M6 4h12M6 9h12M8 4c5 0 7 2 7 5s-2 5-7 5H7l8 7"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  bank: '<path d="M3 10l9-6 9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18"/>',
  gst: '<path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2zM9 8h.01M15 13h.01M15 8l-6 5"/>',
  factory: '<path d="M3 21V11l6 4v-4l6 4V5h4v16zM3 21h18"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  rocket: '<path d="M5 15c-1 1-2 4-2 6 2 0 5-1 6-2M12 15l-3-3c1-5 5-9 11-9 0 6-4 10-9 11zM9 12H4l3-3h4M12 15v5l3-3v-4"/>',
  bag: '<path d="M6 7h12l1 14H5zM9 7a3 3 0 0 1 6 0"/>',
  coins: '<circle cx="9" cy="9" r="6"/><path d="M15.5 10.5a6 6 0 1 1-5 5"/>',
  person: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.5-7 8-7s8 3 8 7"/>',
  pin: '<path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  chart: '<path d="M3 20h18M6 16v-5M11 16V8M16 16v-8"/>',
  people: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c2.5 0 4 2 4 5"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
  doc: '<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5"/>',
  bell: '<path d="M6 17v-6a6 6 0 0 1 12 0v6l2 2H4zM10 21h4"/>',
};

const COL = {
  rupee: "#ff6a00",
  shield: "#e5551f",
  bank: "#ff8528",
  gst: "#d9480f",
  factory: "#ff9a00",
  bolt: "#ff7a3d",
  rocket: "#ff5a1f",
  bag: "#e67316",
  coins: "#ff8c1a",
  person: "#e5551f",
  pin: "#ff7a3d",
  chart: "#ff6a00",
  people: "#ff9a00",
  search: "#e5551f",
  doc: "#ff8528",
  bell: "#ff9a3c",
};

const DATA = [
  ["MSME Ministry · 15m ago", "PMEGP 2026 Revised Margin Money & Subsidy Disbursement Norms Released", "Capex subsidy up to ₹50 Lakh for manufacturing and ₹20 Lakh for service units via KVIC.", "rupee"],
  ["CGTMSE · 42m ago", "Collateral-Free Loan Guarantee Coverage Expanded to ₹10 Crore", "Operationalized for green energy, tech & export MSMEs under CGTMSE Guarantee Cover.", "shield"],
  ["RBI · 1h ago", "MSME Priority Sector Lending Restructuring Window Extended", "NPA classification relief & working capital enhancement for tech-upgrading MSMEs.", "bank"],
  ["GST Council · Yesterday", "Late Fee Cap Relief for Turnover Under ₹5 Crore Notified", "CBIC limits cumulative GSTR-3B late fees for small traders & manufacturers.", "gst"],
  ["Karnataka Govt · Yesterday", "25% Industrial Machinery Capital Subsidy Window Open for MSMEs", "Online window open for Zone-2 & Zone-3 units on CNC & solar equipment.", "factory"],
  ["SIDBI · 2d ago", "6.5% Concessional Interest 4E Energy Efficiency Loans Live", "Low-interest loans up to ₹5 Crore for solar rooftop & LED retrofitting.", "bolt"],
  ["DPIIT · 3d ago", "Startup India Seed Fund Scheme (SISFS) FY27 Incubator Calls Live", "Up to ₹50 Lakh seed funding grant across 180+ approved incubators.", "rocket"],
  ["GeM Portal · 4d ago", "GeM Mandate: 25% Government Procurement from MSMEs Enforced", "Automated invoice validation ensuring 25% PSU quota for Udyam MSMEs.", "bag"],
];

const STEPS = [
  ["Step 1", "Business type", "Pick what your business mainly does — schemes differ for factories, services and traders.", ["MSME Ministry", "PMEGP: subsidy up to ₹50 Lakh for manufacturing, ₹20 Lakh for service units."], "factory"],
  ["Step 2", "State", "Choose the state where your unit is (or will be). Many subsidies are state-specific.", ["Karnataka Govt", "25% capital subsidy on industrial machinery is open for MSMEs."], "pin"],
  ["Step 3", "Annual turnover", "A rough yearly sales range is enough. It decides which loans and relief you can use.", ["GST Council", "Late-fee cap relief for turnover under ₹5 Crore."], "chart"],
  ["Step 4", "Employee count", "People working in your business, including you. Some schemes are linked to jobs created.", ["PMEGP", "An employment-generation programme — jobs created count."], "people"],
  ["Step 5", "Check schemes", "Tap the button after all 4 steps. It is free; an expert confirms final eligibility.", ["CGTMSE", "Collateral-free guarantee cover now goes up to ₹10 Crore."], "search"],
  ["Tip", "Keep Udyam ready", "Udyam Registration is free and online — keep your Udyam number handy for loans and schemes.", ["Udyam", "Free, online registration for MSME recognition."], "doc"],
  ["Tip", "Know the latest suchna", "New circulars arrive daily from RBI, CGTMSE, GST Council and state departments.", ["RBI", "Priority-sector lending window extended."], "bank"],
  ["Tip", "Get WhatsApp alerts", "Turn on alerts so new schemes and deadlines reach you first.", ["Business Suchna", "18 updates today — all verified."], "bell"],
];

const BUSINESS_TYPES = [
  "Manufacturing", "IT & Technology", "Food Processing", "Textile & Garments",
  "Agriculture & Allied", "Healthcare", "Logistics & Transport", "Retail & Trading", "Services",
];

const STATES = [
  "Karnataka", "Maharashtra", "Tamil Nadu", "Gujarat", "Uttar Pradesh",
  "Rajasthan", "Delhi NCR", "Telangana", "West Bengal", "Punjab", "Madhya Pradesh",
];

const TURNOVER_BANDS = ["Below ₹25 Lakh", "₹25 Lakh - ₹1 Crore", "₹1 Crore - ₹5 Crore", "₹5 Crore - ₹25 Crore", "Above ₹25 Crore"];
const EMPLOYEE_BANDS = ["1-5 Employees", "6-20 Employees", "21-50 Employees", "50-100 Employees", "100+ Employees"];

const OPT = (arr) => arr.map((x) => `<option>${x}</option>`).join("");
const OPT_IDX = (arr) => arr.map((x, i) => `<option value="${i}">${x}</option>`).join("");

function matchSchemes(v) {
  const r = [];
  const ty = v.type;
  const tu = v.turn;
  const emp = v.emp;
  r.push([
    "CGTMSE",
    "shield",
    `Collateral-free credit guarantee up to ₹10 Crore for ${ty || "MSME"} units in ${v.state || "India"}.`,
  ]);
  if (tu <= 2) {
    r.push([
      "PMEGP Subsidy",
      "rupee",
      `Margin-money subsidy up to ${ty === "Services" ? "₹20 Lakh" : "₹50 Lakh"} with employment-linked priority (${EMPLOYEE_BANDS[emp] || "MSME"}).`,
    ]);
  }
  if (tu <= 1) {
    r.push([
      "Mudra Loan (PMMY)",
      "coins",
      "Collateral-free Shishu, Kishore & Tarun micro-enterprise loans up to ₹10 Lakh.",
    ]);
  }
  if (ty === "Food Processing") {
    r.push([
      "PMFME Scheme",
      "factory",
      `35% credit-linked capital subsidy (up to ₹10 Lakh) for food processing units in ${v.state || "your state"}.`,
    ]);
  }
  if (v.state === "Karnataka" && ty === "Manufacturing") {
    r.push([
      "Karnataka Capital Subsidy",
      "factory",
      "25% industrial machinery capital subsidy for Zone-2 & Zone-3 manufacturing units.",
    ]);
  }
  if (["Manufacturing", "Food Processing", "Textile & Garments", "Agriculture & Allied"].includes(ty)) {
    r.push([
      "SIDBI 4E Green Loan",
      "bolt",
      "6.5% concessional energy-efficiency financing up to ₹5 Crore for machinery & solar.",
    ]);
  }
  if (["IT & Technology", "Healthcare"].includes(ty)) {
    r.push([
      "Startup India Seed Fund",
      "rocket",
      "Up to ₹50 Lakh non-dilutive seed grant & debt via DPIIT-approved incubators.",
    ]);
  }
  if (tu <= 2) {
    r.push([
      "GST Late-Fee Relief",
      "gst",
      "Cumulative GSTR-3B late-fee cap benefit for turnover under ₹5 Crore.",
    ]);
  }
  r.push([
    "GeM Procurement",
    "bag",
    "Mandatory 25% government tender quota reserved for Udyam-registered MSMEs.",
  ]);
  if (tu <= 2) {
    r.push([
      "Stand-Up India",
      "person",
      `Bank loans from ₹10 Lakh to ₹1 Crore for greenfield ${ty || "MSME"} enterprises.`,
    ]);
  }
  return r.slice(0, 5);
}

export default function BusinessSuchnaHero() {
  const stageRef = useRef(null);
  const centerRef = useRef(null);
  const openRef = useRef(null);
  const logoRef = useRef(null);
  const inputRef = useRef(null);
  const searchApiRef = useRef(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [showSuggest, setShowSuggest] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalQuery, setModalQuery] = useState("");
  const [modalCriteria, setModalCriteria] = useState(null);
  const formModalHandlerRef = useRef(null);

  const qLower = searchQuery.trim().toLowerCase();
  const suggestions =
    qLower.length >= 1
      ? LIVE_SUGGESTIONS.filter(
          (item) =>
            item.name.toLowerCase().includes(qLower) ||
            item.category.toLowerCase().includes(qLower) ||
            item.slug.toLowerCase().includes(qLower)
        )
      : [];

  useEffect(() => {
    const stage = stageRef.current;
    const center = centerRef.current;
    const open = openRef.current;
    const logo = logoRef.current;
    if (!stage || !center || !open || !logo) return;

    let timers = [];
    let iv = null;
    let anims = [];
    let raf = 0;
    let resizeTimer = 0;
    let restartTimer = 0;
    let cancelled = false;

    const at = (ms, fn) => {
      const id = setTimeout(fn, ms);
      timers.push(id);
    };

    const geom = () => {
      const W = stage.clientWidth;
      const H = stage.clientHeight;
      const mob = W < 860;
      const D = mob ? 130 : Math.min(320, H * 0.42, W * 0.27);
      const cx = mob ? W / 2 : Math.max(D / 2 + 30, W * 0.19);
      const cy = mob ? 24 + D / 2 : H * 0.5;
      return { W, H, mob, D, cx, cy };
    };

    const setLogo = (x, y, d, tr) => {
      logo.style.transition = tr ? "" : "none";
      logo.style.left = `${x}px`;
      logo.style.top = `${y}px`;
      logo.style.width = `${d}px`;
      logo.style.height = `${d}px`;
    };

    const reset = () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      timers = [];
      clearInterval(iv);
      iv = null;
      clearTimeout(restartTimer);
      restartTimer = 0;
      anims.forEach((a) => a.cancel());
      anims = [];
      stage.querySelectorAll(".bsn-clone").forEach((c) => c.remove());
      [...stage.querySelectorAll(".bsn-w"), ...open.children].forEach((e) => {
        e.style.visibility = "";
      });
      stage.querySelectorAll(".bsn-pill, .bsn-form, .bsn-panel").forEach((c) => c.remove());
      stage.querySelectorAll(".bsn-w").forEach((w) => w.classList.remove("in"));
      open.classList.remove("on");
      open.style.overflow = "visible";
      logo.classList.remove("pulse");
      center.style.visibility = "visible";
      setShowSuggest(false);
      const g = geom();
      const startD = g.mob ? Math.min(210, g.H * 0.3, g.W * 0.48) : Math.min(350, g.H * 0.39, g.W * 0.28);
      setLogo(g.W / 2, g.H + startD, startD, false);
      logo.style.opacity = 0;
      void center.offsetWidth;
    };

    const fill = (p, d) => {
      p.querySelector(".bsn-txt").innerHTML = `<small>${d[0]}</small><b>${d[1]}</b><p>${d[2]}</p>`;
      p.querySelector(".bsn-badge svg").innerHTML = IC[d[3]];
      p.style.setProperty("--c", COL[d[3]]);
    };

    const showForm = ({ W, H, mob }) => {
      const P = document.createElement("div");
      P.className = "bsn-panel";
      P.innerHTML = `
        <div class="bsn-guide">
          <div class="bsn-gh"></div>
          <div class="bsn-cf"></div>
        </div>
        <div class="bsn-form">
          <div class="bsn-fbar"><i></i></div>
          <div class="bsn-fh" style="--i:0">
            <h3>Find Schemes for <em>Your MSME</em></h3>
            <p class="bsn-fsub">Get personalised scheme recommendations in seconds with AI.</p>
          </div>
          <div class="bsn-fgrid" style="--i:1">
            <label><span>Business Type</span><select><option value="">Select Business Type</option>${OPT(BUSINESS_TYPES)}</select></label>
            <label><span>State</span><select><option value="">Select State</option>${OPT(STATES)}</select></label>
            <label><span>Annual Turnover</span><select><option value="">Select Range</option>${OPT_IDX(TURNOVER_BANDS)}</select></label>
            <label><span>Employee Count</span><select><option value="">Select Range</option>${OPT_IDX(EMPLOYEE_BANDS)}</select></label>
          </div>
          <button type="button" class="bsn-go" style="--i:2"><span>Check Eligible Schemes →</span></button>
          <p class="bsn-fmsg" role="status" aria-live="polite" style="--i:3"></p>
          <p class="bsn-fnote" style="--i:3">100% Free • AI-Powered Recommendations</p>
        </div>`;

      const formW = mob ? Math.min(420, W - 24) : W <= 1080 ? 326 : 356;
      const gap = mob ? 28 : Math.max(24, Math.min(56, Math.round(W * 0.038)));
      const pw = mob ? Math.min(560, W - 24) : Math.min(1020, W - 48);
      const gw = mob ? pw : Math.min(560, pw - formW - gap);
      const k = mob ? Math.max(0.54, Math.min(0.82, (gw - 16) / 560)) : Math.max(0.62, Math.min(0.96, (gw - 12) / 540));
      const sx = W < 440 ? 0.78 : 1;
      P.style.width = `${pw}px`;
      stage.appendChild(P);

      const F = P.querySelector(".bsn-form");
      const gh = P.querySelector(".bsn-gh");
      const cf = P.querySelector(".bsn-cf");
      const selects = [...F.querySelectorAll("select")];
      const go = F.querySelector(".bsn-go");
      const msg = F.querySelector(".bsn-fmsg");

      let mode = "guide";
      let items = STEPS;
      let act = 0;
      let lastUser = 0;
      const SLOT = [[0, 1, 0, 1, 1, 5], [150, 0.84, 16, 0.95, 0.85, 4], [250, 0.7, 26, 0.8, 0.7, 3]];

      const scheduleRestart = (ms) => {
        clearTimeout(restartTimer);
        restartTimer = setTimeout(() => {
          if (!cancelled) run();
        }, ms);
      };

      const pauseAutoRestart = () => {
        clearTimeout(restartTimer);
      };

      const vals = () => ({
        type: selects[0].value,
        state: selects[1].value,
        turn: selects[2].value === "" ? -1 : Number(selects[2].value),
        emp: selects[3].value === "" ? -1 : Number(selects[3].value),
      });
      const flags = () => {
        const v = vals();
        return [!!v.type, !!v.state, v.turn >= 0, v.emp >= 0];
      };

      const layout = () => {
        const n = items.length;
        cf.querySelectorAll(".bsn-cc").forEach((c, i) => {
          let rel = (((i - act) % n) + n) % n;
          if (rel > n / 2) rel -= n;
          const d = Math.abs(rel);
          const sg = rel < 0 ? -1 : 1;
          const s = SLOT[d] || [330, 0.5, 0, 0, 0.7, 0];
          c.style.transform = `translateX(${sx * sg * s[0] * k}px) rotateY(${-sg * s[2]}deg) scale(${s[1] * k})`;
          c.style.opacity = s[3];
          c.style.filter = `brightness(${s[4]})`;
          c.style.zIndex = s[5];
          c.style.pointerEvents = d > 2 ? "none" : "auto";
          c.classList.toggle("on", d === 0);
        });
      };

      const goTo = (i) => {
        act = i;
        layout();
      };

      const renderCards = () => {
        cf.style.height = `${300 * k + 24}px`;
        cf.innerHTML = items
          .map(
            (it, i) =>
              `<div class="bsn-cc" data-i="${i}" style="--c:${COL[it[4]]}"><svg class="bsn-ic" viewBox="0 0 24 24">${IC[it[4]]}</svg><h4>${it[1]}</h4><p>${it[2]}</p>${it[3] ? `<span class="bsn-sx"><b>${it[3][0]}</b>${it[3][1]}</span>` : ""}</div>`
          )
          .join("");
        cf.querySelectorAll(".bsn-cc").forEach((c) => {
          c.onclick = () => {
            const i = +c.dataset.i;
            lastUser = Date.now();
            if (mode === "guide") pauseAutoRestart();
            else scheduleRestart(14000);
            goTo(i);
            if (mode === "guide" && i < 4) selects[i].focus();
          };
        });
        layout();
      };

      const refresh = () => {
        const fl = flags();
        if (mode === "guide") {
          cf.querySelectorAll(".bsn-cc").forEach((c, i) => {
            if (i < 4) {
              c.classList.toggle("done", fl[i]);
            }
          });
        }
        F.querySelector(".bsn-fbar i").style.width = `${fl.filter(Boolean).length * 25}%`;
      };

      const nextStep = () => {
        const n = flags().indexOf(false);
        goTo(n < 0 ? 4 : n);
      };

      const renderGuide = () => {
        mode = "guide";
        items = STEPS;
        gh.innerHTML = "";
        gh.style.display = "none";
        renderCards();
        refresh();
        nextStep();
      };

      const renderResults = (v) => {
        mode = "res";
        gh.style.display = "flex";
        gh.innerHTML = '<span>Eligible Schemes</span><button type="button">← Edit answers</button>';
        gh.querySelector("button").onclick = () => {
          pauseAutoRestart();
          renderGuide();
        };
        items = matchSchemes(v).map((m, i) => [`Match ${i + 1}`, m[0], m[2], null, m[1]]);
        act = 0;
        renderCards();
        scheduleRestart(14000);
      };

      F.addEventListener("pointerdown", () => {
        if (mode === "guide") pauseAutoRestart();
      });

      selects.forEach((s, i) => {
        s.onfocus = () => {
          lastUser = Date.now();
          if (mode === "guide") {
            pauseAutoRestart();
            goTo(i);
          }
        };
        s.onchange = () => {
          msg.textContent = "";
          lastUser = Date.now();
          if (mode === "guide") pauseAutoRestart();
          refresh();
          if (mode === "guide") nextStep();
        };
      });

      go.onclick = () => {
        const fl = flags();
        const m = fl.indexOf(false);
        if (m >= 0) {
          msg.textContent = "Please select all 4 fields first.";
          if (mode === "res") renderGuide();
          pauseAutoRestart();
          lastUser = Date.now();
          goTo(m);
          return;
        }
        msg.textContent = "";
        lastUser = 0;
        pauseAutoRestart();
        go.firstChild.textContent = "Update Eligible Schemes →";
        const v = vals();
        renderResults(v);
        pauseAutoRestart();
        formModalHandlerRef.current?.({
          businessType: v.type,
          state: v.state,
          turnover: TURNOVER_BANDS[v.turn] || "",
          employeeCount: EMPLOYEE_BANDS[v.emp] || "",
        });
      };

      renderGuide();
      act = 0;
      layout();
      scheduleRestart(12000);

      const guide = P.querySelector(".bsn-guide");
      const topPad = mob ? 92 : 16;
      const ph = Math.min(P.offsetHeight, H - topPad - 16);
      P.style.maxHeight = `${H - topPad - 16}px`;
      const left = (W - pw) / 2;
      const extraDown = mob ? 10 : Math.min(54, H * 0.06);
      const top = Math.min(H - ph - 16, Math.max(topPad, (H - ph) / 2 + extraDown));
      P.style.transform = `translate(${left}px,${top}px)`;
      P.style.opacity = "1";

      // Start BOTH left coverflow boxes and right form collapsed inside the center logo
      const logoCy = H * 0.5;
      const sr = stage.getBoundingClientRect();
      const gr = guide.getBoundingClientRect();
      const fr = F.getBoundingClientRect();
      const gDx = sr.left + W / 2 - (gr.left + gr.width / 2);
      const gDy = sr.top + logoCy - (gr.top + gr.height / 2);
      const fDx = sr.left + W / 2 - (fr.left + fr.width / 2);
      const fDy = sr.top + logoCy - (fr.top + fr.height / 2);

      guide.style.transition = "none";
      F.style.transition = "none";
      guide.style.transform = `translate3d(${gDx}px,${gDy}px,0) scale(0.12)`;
      F.style.transform = `translate3d(${fDx}px,${fDy}px,0) scale(0.12)`;
      guide.style.opacity = "0";
      F.style.opacity = "0";
      void P.offsetWidth;

      // Emerge symmetrically to left and right at the exact same moment
      guide.style.transition = "";
      F.style.transition = "";
      guide.style.transform = "translate3d(0,0,0) scale(1)";
      F.style.transform = "translate3d(0,0,0) scale(1)";
      guide.style.opacity = "1";
      F.style.opacity = "1";
      P.classList.add("on");
      F.classList.add("on");

      iv = setInterval(() => {
        const waitMs = mode === "res" ? 0 : 7000;
        if (Date.now() - lastUser > waitMs) goTo((act + 1) % items.length);
      }, 2600);
    };

    const grow = () => {
      stage.querySelectorAll(".bsn-pill").forEach((p) => p.remove());
      const W = stage.clientWidth;
      const H = stage.clientHeight;
      const mob = W < 860;
      const cy = H * 0.5;
      const D = mob ? Math.min(250, H * 0.35, W * 0.56) : Math.min(510, H * 0.57, W * 0.6);
      logo.classList.add("pulse");
      setLogo(W / 2, cy, D, true);
      at(2000, () => {
        logo.classList.remove("pulse");
        showForm({ W, H, mob });
        logo.style.transition = "opacity 1.1s ease .25s";
        logo.style.opacity = 0;
      });
    };

    const build = () => {
      const W = stage.clientWidth;
      const H = stage.clientHeight;
      const phone = W < 640;
      const tablet = W >= 640 && W < 1024;
      logo.classList.remove("pulse");
      const cx = W / 2;
      const cy = H * 0.5;
      const N = phone ? 5 : tablet ? 6 : 8;
      const logoD = phone
        ? Math.min(165, Math.round(W * 0.41), Math.round(H * 0.24))
        : tablet
          ? Math.min(320, W * 0.4, H * 0.42)
          : Math.min(445, H * 0.49, W * 0.45);
      const logoR = logoD / 2;
      const pw = phone
        ? Math.min(130, Math.round(W * 0.32))
        : tablet
          ? Math.min(205, Math.max(168, Math.round(W * 0.22)))
          : Math.min(236, Math.max(195, W * 0.165));
      const ph = phone ? 44 : tablet ? 56 : 64;
      const phoneA = Math.max(80, (W - pw) / 2 - 14);
      const phoneB = Math.min(cy - ph / 2 - 24, Math.max(phoneA + 18, logoR + ph * 0.9));
      const midA = Math.min((W - pw) / 2 - 22, Math.max(logoR + pw * 0.72, W * 0.34));
      const midB = Math.min(cy - ph / 2 - 20, Math.max(logoR + ph * 0.95, H * 0.35));
      const deskA = Math.min((W - pw) / 2 - 28, Math.max(logoR + pw * 0.85, W * 0.33));
      const deskB = Math.min(cy - ph / 2 - 18, Math.max(logoR + ph * 0.92, H * 0.37));
      const a = phone ? phoneA : tablet ? midA : deskA;
      const b = phone ? phoneB : tablet ? midB : deskB;

      const cards = [];
      for (let i = 0; i < N; i++) {
        const p = document.createElement("div");
        p.className = "bsn-pill" + (pw < 215 ? " sm" : "");
        p.style.cssText = `width:${pw}px;height:${ph}px;--h:${ph}px;`;
        p.innerHTML =
          '<div class="bsn-pill-bg"></div><div class="bsn-badge"><i><svg viewBox="0 0 24 24"></svg></i></div><div class="bsn-txt"></div>';
        fill(p, DATA[i]);
        stage.appendChild(p);
        cards.push(p);
      }

      const t0 = performance.now();
      const A0 = -Math.PI / 2 + Math.PI / N;
      const om = 0.21;
      let tc = null;
      const clamp = (x) => Math.max(0, Math.min(1, x));
      const ease = (x) => 1 - Math.pow(1 - x, 3);

      const frame = (now) => {
        const rot = (om * (now - t0)) / 1000;
        let done = true;
        cards.forEach((p, i) => {
          let f;
          if (tc === null) {
            f = ease(clamp((now - t0 - 300 - i * 150) / 1300));
          } else {
            const q = (now - tc - i * 110) / 1100;
            f = 1 - ease(clamp(q));
            if (q < 1) done = false;
          }
          const ang = A0 + (i * 2 * Math.PI) / N + rot;
          const x = cx + Math.cos(ang) * a * f;
          const y = cy + Math.sin(ang) * b * f;
          p.style.opacity = Math.min(1, f * 2.2);
          p.style.transform = `translate(${x - pw / 2}px,${y - ph / 2}px) scale(${0.15 + 0.85 * f})`;
        });
        if (tc !== null && done) {
          grow();
          return;
        }
        raf = requestAnimationFrame(frame);
      };
      raf = requestAnimationFrame(frame);
      at(11000, () => {
        tc = performance.now();
      });
    };

    const absorb = () => {
      const W = stage.clientWidth;
      const H = stage.clientHeight;
      const mob = W < 860;
      const phone = W < 640;
      const tablet = W >= 640 && W < 1024;
      const sr = stage.getBoundingClientRect();
      const absD = mob ? Math.min(210, H * 0.3, W * 0.48) : Math.min(350, H * 0.39, W * 0.28);
      const ly = H * 0.5;
      open.style.overflow = "visible";
      logo.style.transition = "";
      void logo.offsetWidth;
      logo.style.opacity = 1;
      setLogo(W / 2, ly, absD, true);

      const tx = sr.left + W / 2;
      const ty = sr.top + ly;
      const els = [...stage.querySelectorAll(".bsn-w"), ...open.children];
      els.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        const cs = getComputedStyle(el);
        [
          [0.25, "inset(0 50% 0 0)", 0],
          [0.75, "inset(0 0 0 50%)", 110],
        ].forEach(([fx, clip, sideDelay]) => {
          const opt = {
            fill: "forwards",
            duration: 1550,
            delay: 1050 + i * 210 + sideDelay,
            easing: "cubic-bezier(.45,0,.25,1)",
          };
          const c = el.cloneNode(true);
          c.classList.add("bsn-clone");
          Object.assign(c.style, {
            position: "absolute",
            left: `${el.offsetLeft}px`,
            top: `${el.offsetTop}px`,
            width: `${el.offsetWidth}px`,
            margin: "0",
            boxSizing: "border-box",
            maxWidth: "none",
            color: cs.color,
            clipPath: clip,
            transformOrigin: `${fx * 100}% 50%`,
            visibility: "visible",
          });
          const dx = tx - (r.left + r.width * fx);
          const dy = ty - (r.top + r.height / 2);
          el.parentNode.appendChild(c);
          anims.push(
            c.animate(
              [
                { transform: "translate(0,0) scale(1)", opacity: 1, offset: 0 },
                { transform: `translate(${dx}px,${dy}px) scale(.03)`, opacity: 1, offset: 0.9 },
                { transform: `translate(${dx}px,${dy}px) scale(.03)`, opacity: 0, offset: 1 },
              ],
              opt
            )
          );
        });
        el.style.visibility = "hidden";
      });

      at(4250, () => {
        logo.classList.add("pulse");
        const orbitLogoD = phone
          ? Math.min(165, Math.round(W * 0.41), Math.round(H * 0.24))
          : tablet
            ? Math.min(320, W * 0.4, H * 0.42)
            : Math.min(445, H * 0.49, W * 0.45);
        setLogo(W / 2, ly, orbitLogoD, true);
      });
    };

    const run = () => {
      if (cancelled) return;
      reset();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        stage.querySelectorAll(".bsn-w").forEach((w) => w.classList.add("in"));
        open.classList.add("on");
        return;
      }
      stage.querySelectorAll(".bsn-w").forEach((w, i) => at(600 + i * 850, () => w.classList.add("in")));
      at(3600, () => open.classList.add("on"));
      at(8200, absorb);
      at(13900, build);
    };

    searchApiRef.current = {
      pauseAuto: () => {
        timers.forEach(clearTimeout);
        timers = [];
      },
      resumeIfIdle: () => {
        if (center.style.visibility !== "visible" || open.style.visibility === "hidden") return;
        if (timers.length === 0) {
          at(3500, absorb);
          at(9200, build);
        }
      },
    };

    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(run, 400);
    };
    window.addEventListener("resize", onResize);

    const ready = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    ready.then(() => {
      if (!cancelled) run();
    });

    return () => {
      cancelled = true;
      searchApiRef.current = null;
      window.removeEventListener("resize", onResize);
      clearTimeout(resizeTimer);
      reset();
    };
  }, []);

  useEffect(() => {
    formModalHandlerRef.current = (criteria) => {
      setShowSuggest(false);
      setModalCriteria(criteria);
      setModalQuery("");
      setModalOpen(true);
    };
  }, []);

  const openSearchResults = (query) => {
    const clean = query.trim();
    if (!clean) {
      inputRef.current?.focus();
      setShowSuggest(true);
      searchApiRef.current?.pauseAuto();
      return;
    }
    setShowSuggest(false);
    searchApiRef.current?.pauseAuto();
    setModalCriteria(null);
    setModalQuery(clean);
    setModalOpen(true);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    openSearchResults(searchQuery);
  };

  const handleSelectItem = (item) => {
    setSearchQuery(item.name);
    openSearchResults(item.name);
  };

  const handleChipClick = (label) => {
    setSearchQuery(label);
    openSearchResults(label);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setModalCriteria(null);
    if (!searchQuery.trim()) {
      searchApiRef.current?.resumeIfIdle();
    }
  };

  return (
    <div className="bsn-stage" ref={stageRef}>
      <div className="bsn-bg-media" aria-hidden="true">
        <img
          className="bsn-bg-img"
          src={bgSuchnaImg}
          alt=""
          width={1980}
          height={900}
          fetchPriority="high"
        />
      </div>

      <div className="bsn-center" ref={centerRef}>
        <h1 className="bsn-title">
          <span className="bsn-w">Business</span>
          <span className="bsn-w">Suchna</span>
        </h1>
        <div className="bsn-open" ref={openRef}>
          <p className="bsn-hi" style={{ "--i": 0 }}>
            We Grow Your Business
          </p>
          <p className="bsn-eyebrow" style={{ "--i": 1 }}>
            India’s MSME Information Portal
          </p>
          <h2 style={{ "--i": 2 }}>
            All MSME Schemes, Funding &amp; Business Updates in <em>One Place</em>
          </h2>
          <p className="bsn-sub" style={{ "--i": 3 }}>
            Find the right government schemes, loans, subsidies, registrations, compliance updates and growth opportunities for your MSME — with expert guidance.
          </p>
          <div className="bsn-search-wrap" style={{ "--i": 4 }}>
            <form className="bsn-search" onSubmit={handleSearchSubmit}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="M21 21l-4.3-4.3" />
              </svg>
              <input
                ref={inputRef}
                type="search"
                value={searchQuery}
                placeholder="Search schemes, PMEGP, CGTMSE, Mudra, Subsidy…"
                aria-label="Search MSME schemes and Business Suchna updates"
                onFocus={() => {
                  setShowSuggest(true);
                  searchApiRef.current?.pauseAuto();
                }}
                onBlur={() => {
                  setShowSuggest(false);
                  if (!modalOpen && !searchQuery.trim()) {
                    searchApiRef.current?.resumeIfIdle();
                  }
                }}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSuggest(true);
                  searchApiRef.current?.pauseAuto();
                }}
              />
              <button type="submit" className="bsn-search-btn">
                Search →
              </button>
            </form>

            {showSuggest && suggestions.length > 0 && (
              <div className="bsn-suggest-list" role="listbox" aria-label="Live Suggestions">
                <div className="bsn-suggest-head">
                  <span>Live Suggestions</span>
                  <em>Verified Govt Schemes</em>
                </div>
                <div className="bsn-suggest-scroll">
                  {suggestions.map((item) => (
                    <button
                      key={item.slug}
                      type="button"
                      className="bsn-suggest-item"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        handleSelectItem(item);
                      }}
                    >
                      <div className="bsn-suggest-main">
                        <strong>{item.name}</strong>
                        <span>{item.category}</span>
                      </div>
                      <em className="bsn-suggest-view">View →</em>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="bsn-chips" style={{ "--i": 5 }}>
            <span>Popular Searches:</span>
            {["MSME Registration", "PMEGP", "CGTMSE", "Mudra Loan", "Udyam Registration"].map((chip) => (
              <button key={chip} type="button" onClick={() => handleChipClick(chip)}>
                {chip}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="bsn-logo" ref={logoRef}>
        <img alt="Growthora" src={LOGO} />
      </div>

      {modalOpen && (
        <BusinessSuchnaSearchModal
          key={`${modalQuery}-${modalCriteria?.businessType || ""}-${modalCriteria?.state || ""}`}
          initialQuery={modalQuery}
          formCriteria={modalCriteria}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}
