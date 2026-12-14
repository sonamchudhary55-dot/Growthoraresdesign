import { useId, useRef, useState, useEffect } from "react";
import "./DigitalMarketingHero.css";

/* ------------------------------------------------------------------
   Growthora - Digital Marketing hero
   Left: copy + CTAs. Right: 3D phone scene (glass cards orbit the phone)
   and, after ~6s, a "Discuss your project" form that pops out of the phone.
   ------------------------------------------------------------------ */

const WHATSAPP_NUMBER = "919005427979";

/* Orbiting cards. a = angle on the ring, y = height, w = card width (em) */
const INNER_CARDS = [
  { a: 0, y: -9, w: 11.5, type: "feat", tile: "\u2197", tone: "m", title: "SEO Services", badge: "Long-term traffic", checks: ["Keyword research", "Technical fixes", "Authority building"], sel: true },
  { a: 45, y: 2, w: 10.5, type: "cta", title: "Free consultation", sub: "30-minute expert session", btn: "Book now \u2192" },
  { a: 90, y: -4, w: 11.5, type: "feat", tile: "\u25CE", tone: "o", title: "Meta Ads", badge: "Lead forms", checks: ["Smart targeting", "Fresh creatives", "Budget control"] },
  { a: 135, y: 8, w: 10, type: "bars", title: "Leads this month", sub: "Tracked in GA4" },
  { a: 180, y: -10, w: 10, type: "stars", title: "Google reviews", sub: "4.9/5 \u00b7 180+ verified reviews" },
  { a: 225, y: 3, w: 10.5, type: "photo", kind: "sun", title: "Social media", sub: "Reels, posts, captions" },
  { a: 270, y: -6, w: 11.5, type: "feat", tile: "G", tone: "l", title: "Google Ads", badge: "Search + YouTube", checks: ["Search campaigns", "Display and PMax", "Weekly optimisation"] },
  { a: 315, y: 9, w: 10.5, type: "photo", kind: "sea", title: "Content marketing", sub: "Blogs and landing pages" },
];

const OUTER_CARDS = [
  { a: 20, y: -13, w: 12.5, type: "feat", tile: "W", tone: "m", title: "Website design", badge: "Fast and mobile", checks: ["Landing pages", "SEO set up", "Lead forms"], sel: true },
  { a: 80, y: 11, w: 11, type: "cta", title: "AEO and GEO", sub: "Be found by AI tools", btn: "Learn more" },
  { a: 140, y: -12, w: 11.5, type: "thumbs", title: "Our 5-step process" },
  { a: 200, y: 12, w: 11.5, type: "bars", title: "Reporting", sub: "Monthly review call" },
  { a: 260, y: -11, w: 12, type: "photo", kind: "mtn", title: "Local SEO", sub: "Google Business Profile" },
  { a: 320, y: 10, w: 12, type: "feat", tile: "\u2706", tone: "o", title: "WhatsApp leads", badge: "Chat to enquiry", checks: ["Click to chat", "Instant replies", "Tracked leads"] },
];

/* [left %, top %, size em, delay s] */
const SPARKLES = [
  [12, 18, 0.5, 0], [24, 70, 1.2, 1], [86, 22, 0.6, 2], [78, 76, 1.4, 0.5], [50, 10, 0.4, 3],
  [92, 55, 0.5, 1.5], [8, 48, 0.7, 2.5], [60, 88, 0.6, 3.5], [35, 32, 1, 0.8], [68, 40, 0.5, 2.2],
];
const STREAKS = [
  { left: "55%", top: "30%", width: "14em", delay: "0s" },
  { left: "5%", top: "64%", width: "11em", delay: "1.2s" },
  { left: "60%", top: "80%", width: "12em", delay: "2.4s" },
];

const BAR_HEIGHTS = [35, 55, 45, 75, 62, 92];
const COUNTRY_CODES = [
  ["+91", "India +91"], ["+971", "UAE +971"], ["+1", "USA +1"], ["+44", "UK +44"], ["+65", "Singapore +65"],
];
const SERVICES = ["Full digital marketing", "SEO", "AEO / GEO", "Meta Ads", "Google Ads", "Social media", "Website"];
const BUDGETS = ["Under \u20B925,000", "\u20B925,000 to \u20B950,000", "\u20B950,000 to \u20B91 lakh", "Above \u20B91 lakh", "Not sure yet"];

/* ---------- one orbiting card ---------- */
function CardBody({ c }) {
  switch (c.type) {
    case "feat":
      return (
        <>
          {c.sel && <span className="dmh-tick" aria-hidden="true">{"\u2713"}</span>}
          <span className={`dmh-tile dmh-${c.tone}`}>{c.tile}</span>
          <h4 className="dmh-ft">{c.title}</h4>
          <span className="dmh-bdg">{c.badge}</span>
          <ul className="dmh-cks">
            {c.checks.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </>
      );
    case "cta":
      return (
        <>
          <div className="dmh-h2"><i /><b>{c.title}</b></div>
          <div className="dmh-ln"><u /><u /></div>
          <small>{c.sub}</small>
          <span className="dmh-pill">{c.btn}</span>
        </>
      );
    case "bars":
      return (
        <>
          <div className="dmh-h2"><i /><b>{c.title}</b></div>
          <div className="dmh-br">
            {BAR_HEIGHTS.map((h, i) => <u key={i} style={{ height: `${h}%` }} />)}
          </div>
          <small>{c.sub}</small>
        </>
      );
    case "stars":
      return (
        <>
          <div className="dmh-h2"><i /><b>{c.title}</b></div>
          <div className="dmh-st">{"\u2605\u2605\u2605\u2605\u2605"}</div>
          <small>{c.sub}</small>
        </>
      );
    case "photo":
      return (
        <>
          <div className="dmh-h2"><i /><b>{c.title}</b></div>
          <div className={`dmh-ph dmh-${c.kind}`} />
          <small>{c.sub}</small>
        </>
      );
    case "thumbs":
      return (
        <>
          <div className="dmh-h2"><i /><b>{c.title}</b></div>
          <div className="dmh-th"><u /><u /><u /><u /><u /><u /></div>
        </>
      );
    default:
      return null;
  }
}

function Ring({ cards, radius, startDelay, step, className }) {
  return (
    <div className={`dmh-ring ${className}`}>
      <div className="dmh-spin">
        {cards.map((c, i) => {
          const delay = startDelay + Math.floor(i / 2) * step + (i % 2) * 0.18;
          return (
            <div
              key={c.title}
              className="dmh-k"
              style={{ "--dmh-a": `${c.a}deg`, "--dmh-y": `${c.y}em`, "--dmh-r": `${radius}em`, "--dmh-d": `${delay.toFixed(2)}s` }}
            >
              <div
                className={`dmh-f${c.sel ? " dmh-sel" : ""}`}
                style={{ "--dmh-a": `${c.a}deg`, "--dmh-w": `${c.w}em` }}
              >
                <CardBody c={c} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- the pop-out form ---------- */
const EMPTY = { name: "", email: "", cc: "+91", phone: "", site: "", need: SERVICES[0], budget: "" };

function ProjectForm({ whatsappNumber, onSubmitLead }) {
  const uid = useId();
  const id = (k) => `${uid}-${k}`;
  const [v, setV] = useState(EMPTY);
  const [err, setErr] = useState({});
  const [sent, setSent] = useState(false);
  const refs = { name: useRef(null), email: useRef(null), phone: useRef(null), budget: useRef(null) };
  const doneRef = useRef(null);

  useEffect(() => { if (sent) doneRef.current?.focus(); }, [sent]);

  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    const phone = v.phone.replace(/[\s-]/g, "").replace(/^(\+91|91|0)(?=\d{10}$)/, "");
    const phoneOk = v.cc === "+91" ? /^[6-9]\d{9}$/.test(phone) : /^\d{6,14}$/.test(phone);
    const er = {};
    if (!v.name.trim()) er.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) er.email = "Enter a valid email.";
    if (!phoneOk) er.phone = v.cc === "+91" ? "Enter a valid 10-digit number." : "Enter a valid phone number.";
    if (!v.budget) er.budget = "Select a budget.";
    setErr(er);
    const first = ["name", "email", "phone", "budget"].find((k) => er[k]);
    if (first) { refs[first].current?.focus(); return; }

    const lead = { name: v.name.trim(), email: v.email.trim(), phone: `${v.cc}${phone}`, website: v.site.trim(), service: v.need, budget: v.budget };
    try { if (onSubmitLead) await onSubmitLead(lead); } catch (_) { /* keep UX smooth, WhatsApp still opens */ }

    const msg =
      `Hi Growthora, I would like to discuss my project.\nName: ${lead.name}\nEmail: ${lead.email}\nPhone: ${v.cc} ${phone}` +
      (lead.website ? `\nWebsite: ${lead.website}` : "") +
      `\nService needed: ${lead.service}\nMonthly budget: ${lead.budget}`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    setSent(true);
    setV(EMPTY);
  };

  const invalid = (k) => (err[k] ? "true" : "false");

  return (
    <div className="dmh-hfw">
      <form className="dmh-hf" noValidate aria-labelledby={id("title")} onSubmit={submit}>
        <h2 id={id("title")}>Discuss your <em>project</em></h2>
        <p className="dmh-hs">Tell us your goals, services and budget.</p>

        <label htmlFor={id("name")}>Your name</label>
        <input id={id("name")} ref={refs.name} type="text" autoComplete="name" required
          value={v.name} onChange={set("name")} aria-invalid={invalid("name")} aria-describedby={id("name-e")} />
        <span className="dmh-he" id={id("name-e")} aria-live="polite">{err.name}</span>

        <label htmlFor={id("email")}>Work email</label>
        <input id={id("email")} ref={refs.email} type="email" autoComplete="email" placeholder="you@company.com" required
          value={v.email} onChange={set("email")} aria-invalid={invalid("email")} aria-describedby={id("email-e")} />
        <span className="dmh-he" id={id("email-e")} aria-live="polite">{err.email}</span>

        <label htmlFor={id("phone")}>Phone / WhatsApp</label>
        <div className="dmh-pr2">
          <select aria-label="Country code" value={v.cc} onChange={set("cc")}>
            {COUNTRY_CODES.map(([val, label]) => <option key={val} value={val}>{label}</option>)}
          </select>
          <input id={id("phone")} ref={refs.phone} type="tel" inputMode="numeric" autoComplete="tel-national" maxLength={14} required
            value={v.phone} onChange={set("phone")} aria-invalid={invalid("phone")} aria-describedby={id("phone-e")} />
        </div>
        <span className="dmh-he" id={id("phone-e")} aria-live="polite">{err.phone}</span>

        <label htmlFor={id("site")}>Website (optional)</label>
        <input id={id("site")} type="text" inputMode="url" autoComplete="url" placeholder="https://" value={v.site} onChange={set("site")} />

        <label htmlFor={id("need")}>What do you need?</label>
        <select id={id("need")} value={v.need} onChange={set("need")}>
          {SERVICES.map((s) => <option key={s}>{s}</option>)}
        </select>

        <label htmlFor={id("budget")}>Monthly budget</label>
        <select id={id("budget")} ref={refs.budget} required value={v.budget} onChange={set("budget")}
          aria-invalid={invalid("budget")} aria-describedby={id("budget-e")}>
          <option value="">Select your budget</option>
          {BUDGETS.map((b) => <option key={b}>{b}</option>)}
        </select>
        <span className="dmh-he" id={id("budget-e")} aria-live="polite">{err.budget}</span>

        <button className="dmh-sb" type="submit" data-track="form_submit_hero">Send Project Enquiry</button>
        <p className="dmh-tr">{"\uD83D\uDD12"} 100% Secure {"\u00b7"} Fast &amp; Hassle-Free</p>
        <p className="dmh-hty" ref={doneRef} role="status" tabIndex={-1} hidden={!sent}>
          Thank you. We will contact you shortly. WhatsApp should open with your details filled in.
        </p>
      </form>
    </div>
  );
}

/* ---------- the hero ---------- */
export default function DigitalMarketingHero({
  auditHref = "#audit",
  whatsappNumber = WHATSAPP_NUMBER,
  onSubmitLead, /* optional: async (lead) => void, send to your CRM / API */
}) {
  return (
    <section className="dmh" id="hero">
      <div className="dmh-wrap">
        <div>
          <p className="dmh-eb">DIGITAL MARKETING AGENCY IN INDIA</p>
          <h1>Digital Marketing Services in India for Startups and Growing Businesses</h1>
          <p className="dmh-lead">
            More visibility, better leads and marketing that makes sense for your budget. Growthora plans and runs your
            SEO, ads, social media and website so you can focus on running the business.
          </p>
          <div className="dmh-bt">
            <a className="dmh-btn dmh-pr" href={auditHref} data-track="cta_hero_audit">Get a Free Digital Marketing Audit</a>
            <a className="dmh-btn dmh-ol" href={`https://wa.me/${whatsappNumber}`} data-track="cta_hero_whatsapp">Chat on WhatsApp</a>
          </div>
          <ul className="dmh-chips">
            <li>Startups and MSMEs across India</li>
            <li>Transparent monthly reports</li>
            <li>No long lock-in contracts</li>
          </ul>
        </div>

        <div className="dmh-scene">
          <div className="dmh-glow" />
          <div className="dmh-floor" />
          <div className="dmh-fx" aria-hidden="true">
            {STREAKS.map((s, i) => (
              <span key={i} className="dmh-stk" style={{ left: s.left, top: s.top, width: s.width, animationDelay: s.delay }} />
            ))}
            {SPARKLES.map(([l, t, z, d], i) => (
              <span
                key={i}
                className={`dmh-sp${i % 3 === 0 ? " dmh-b" : ""}`}
                style={{ left: `${l}%`, top: `${t}%`, width: `${z}em`, height: `${z}em`, animationDelay: `${d}s` }}
              />
            ))}
          </div>
          <div
            className="dmh-stage"
            role="img"
            aria-label="Phone with glass cards for SEO, ads, social media, content and reviews flying out and orbiting around it, for digital marketing services in India"
          >
            <div className="dmh-phone">
              <div className="dmh-pb">
                <div className="dmh-ps"><i /><i /><i /><i /></div>
              </div>
            </div>
            <Ring cards={INNER_CARDS} radius={11.5} startDelay={1.6} step={0.55} className="dmh-o1" />
            <Ring cards={OUTER_CARDS} radius={17.5} startDelay={3.6} step={0.6} className="dmh-o2" />
          </div>
          <ProjectForm whatsappNumber={whatsappNumber} onSubmitLead={onSubmitLead} />
        </div>
      </div>
    </section>
  );
}
