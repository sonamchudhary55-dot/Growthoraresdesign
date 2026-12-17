import { useEffect, useRef, useState } from "react";
import GrowthoraFooter from "../components/GrowthoraFooter";
import GrowthoraHQHero from "./GrowthoraHQHero";
import InsideGrowthora3D from "./InsideGrowthora3D";
import "./InsideGrowthoraPage.css";

const GROWTHORA_WHATSAPP = "919005427979";

const STORIES = [
  {
    q: "“Who is actually working on this?”",
    a: "Specialists in research, numbers, documents, design, technology and support, each owning a part of your file.",
  },
  {
    q: "“Why do you need so many details?”",
    a: "Because a projection is only as sound as what it stands on. Your costs, capacity and documents give each page a reason to be there.",
  },
  {
    q: "“What happens after I pay?”",
    a: "The work starts moving through rooms. You should know which one your file is in and what it needs from you.",
  },
  {
    q: "“Why not one person for everything?”",
    a: "A second pair of eyes asks what the first one assumed. Better to hear that question from us than across a lender’s desk.",
  },
];

const DEPARTMENTS = [
  {
    id: "ig-dep0",
    variant: "v0",
    name: "Research",
    headline: "Find the right direction before taking the next step.",
    lead: "A scheme that sounds right may not fit you. We read the rules first.",
    body: "We screen schemes against your business profile and read the official guidelines, so the next step rests on stated criteria.",
    whatWeDo: ["Scheme screening", "Eligibility checklist", "Official guideline review"],
    howItFlows: [
      "Understand your business",
      "Screen relevant schemes",
      "Check eligibility criteria",
      "Shortlist options",
    ],
    output: "Opportunity Shortlist",
    cta: "Explore research",
    sampleBullets: [
      "Side-by-side comparison of central and state subsidies",
      "Maximum eligible quantum, margin money, and sector caps",
      "Clear Yes / Conditional / No eligibility matrix before filing",
    ],
  },
  {
    id: "ig-dep1",
    variant: "v1",
    name: "Finance",
    headline: "Where business ideas meet financial clarity.",
    lead: "“Why this figure?” Every projection should have a reply.",
    body: "We build the Detailed Project Report (DPR), prepare CMA data and connect projections to assumptions you can question.",
    whatWeDo: [
      "Detailed Project Report",
      "CMA preparation",
      "Financial projections",
      "Assumptions review",
    ],
    howItFlows: [
      "Capture project cost",
      "Set assumptions",
      "Build projections",
      "Review together",
    ],
    output: "Redacted Financial Model",
    cta: "Enter Finance Studio",
    sampleBullets: [
      "Means of finance & project cost breakdown sheet",
      "5–7 year P&L, balance sheet, DSCR & IRR stress checks",
      "Assumption log linking capacity utilisation to revenue",
    ],
  },
  {
    id: "ig-dep2",
    variant: "v2",
    name: "Documentation",
    headline: "Turning complex paperwork into a clear process.",
    lead: "One missing paper can stall a whole application.",
    body: "We list what is needed, check what has arrived and organise it for application preparation.",
    whatWeDo: ["Document checklist", "Completeness review", "Application preparation"],
    howItFlows: [
      "Share the checklist",
      "Collect documents",
      "Flag gaps",
      "Prepare the application set",
    ],
    output: "Sample Documentation Checklist",
    cta: "View the checklist",
    sampleBullets: [
      "KYC, incorporation, Udyam, GST & bank statement tracker",
      "Pre-submission mismatch and expiry-date verification",
      "Indexed lender-ready digital & physical folder structure",
    ],
  },
  {
    id: "ig-dep3",
    variant: "v3",
    name: "Creative",
    headline: "Transforming information into powerful communication.",
    lead: "Your reader is busy. The story has to land early.",
    body: "We shape the pitch narrative, support it with market research and design slides that are easy to follow.",
    whatWeDo: [
      "Pitch narrative",
      "Market research",
      "Presentation and slide design",
    ],
    howItFlows: [
      "Hear your story",
      "Research the market",
      "Outline the deck",
      "Design and refine",
    ],
    output: "Sample Pitch Deck Preview",
    cta: "Preview a deck",
    sampleBullets: [
      "12-slide investor & committee pitch structure",
      "Problem-solution framing backed by market sizing charts",
      "Clean executive summary cards for quick committee review",
    ],
  },
  {
    id: "ig-dep4",
    variant: "v4",
    name: "Technology",
    headline: "Building the digital foundation for what’s next.",
    lead: "Customers often check you online before they call.",
    body: "We plan the structure, build the pages, test them and set up the basics of search visibility.",
    whatWeDo: ["Website planning", "Website development", "Testing", "SEO"],
    howItFlows: [
      "Plan pages and goals",
      "Build",
      "Test across devices",
      "Set up SEO basics",
    ],
    output: "Demo Website",
    cta: "See the demo",
    sampleBullets: [
      "Mobile-responsive product & service page architecture",
      "Core Web Vitals checks & cross-device QA sign-off",
      "On-page metadata, sitemap & enquiry form integration",
    ],
  },
  {
    id: "ig-dep5",
    variant: "v5",
    name: "Client support",
    headline: "Every project deserves a clear connection.",
    lead: "Silence creates worry. Updates replace it.",
    body: "We communicate milestones, take your questions and keep project updates in one clear timeline.",
    whatWeDo: ["Milestone communication", "Query handling", "Project updates"],
    howItFlows: [
      "Confirm milestones",
      "Share updates",
      "Log queries",
      "Respond and follow up",
    ],
    output: "Anonymised Project Status Timeline",
    cta: "Track the journey",
    sampleBullets: [
      "Clear stage markers from kickoff to final handover",
      "Recorded client queries and turnaround timestamps",
      "Proactive reminders for pending inputs or lender queries",
    ],
  },
];

const DELIVERY_TIMELINE = [
  { title: "Research", desc: "Identifies suitable options." },
  { title: "Finance", desc: "Tests the numbers." },
  { title: "Documentation", desc: "Organises the evidence." },
  { title: "Creative", desc: "Shapes the presentation." },
  { title: "Technology", desc: "Builds the digital side." },
  { title: "Client support", desc: "Keeps you updated." },
];

const WORKBENCH_ITEMS = [
  { label: "DPR report", title: "DPR report" },
  { label: "CMA report", title: "CMA report" },
  { label: "Pitch deck", title: "Pitch deck" },
  { label: "Document checklist", title: "Document checklist" },
  { label: "Website demo", title: "Website demo" },
  { label: "Status timeline", title: "Project status timeline" },
];

const QUALITY_CHECKS = [
  "Requirement and scope confirmed",
  "Documents checked for completeness",
  "Figures and assumptions cross-checked",
  "Language and presentation proofread",
  "Second-person review before handover",
];

const BENEFITS = [
  {
    title: "Trust building",
    desc: "Visitors see the people, steps and sample work behind a service before they decide.",
  },
  {
    title: "Better lead understanding",
    desc: "Choosing a department and describing a need gives the first conversation useful context.",
  },
  {
    title: "Sales enablement",
    desc: "Your team can share one link that explains the work and answers common questions.",
  },
  {
    title: "Brand differentiation",
    desc: "An open, process-led story presents Growthora as more than a list of services.",
  },
];

const FINDER_TRAINING = [
  [
    "Research",
    "government scheme subsidy eligibility guideline opportunity research yojana grant eligible which scheme msme",
  ],
  [
    "Finance",
    "loan bank dpr project report cma projection cash flow repayment finance cost revenue funding paisa",
  ],
  [
    "Documentation",
    "documents checklist application form verify file registration paperwork submit certificate kagaz apply",
  ],
  [
    "Creative",
    "pitch deck presentation investor design slides story branding market ppt",
  ],
  [
    "Technology",
    "website web app seo online development testing domain google site",
  ],
  [
    "Client support",
    "status update query complaint help call milestone follow payment support progress",
  ],
];

const tokenize = (s) => s.toLowerCase().match(/[a-z]{3,}/g) || [];
const FINDER_VOCAB = new Set();
const FINDER_MODEL = FINDER_TRAINING.map(([name, text]) => {
  const counts = {};
  const words = tokenize(text);
  words.forEach((w) => {
    counts[w] = (counts[w] || 0) + 1;
    FINDER_VOCAB.add(w);
  });
  return { name, counts, len: words.length };
});

const WORKBENCH_MAP = [[], [0, 1], [3], [2], [4], []];

function trackEvent(name, detail) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", name, detail);
  }
}

export default function InsideGrowthoraPage() {
  const [selectedRoom, setSelectedRoom] = useState(-1);
  const [tailoredDep, setTailoredDep] = useState(null);
  const [query, setQuery] = useState("");
  const [finderStatus, setFinderStatus] = useState("");
  const [checkedSteps, setCheckedSteps] = useState(() => QUALITY_CHECKS.map(() => false));
  const [activeSample, setActiveSample] = useState(null);

  const [leadName, setLeadName] = useState("");
  const [leadDept, setLeadDept] = useState("Not sure yet");
  const [leadMsg, setLeadMsg] = useState("");
  const [touched, setTouched] = useState({ name: false, msg: false });
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [formNotice, setFormNotice] = useState("");

  const dialogRef = useRef(null);

  // Scroll reveal animation
  useEffect(() => {
    const nodes = document.querySelectorAll(".ig-rv");
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.1 }
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  // Open native modal dialog with fallback light-dismiss for Safari/older browsers
  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;

    if (activeSample && !dlg.open) {
      dlg.showModal();
    }

    if ("closedBy" in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e) => {
      const r = dlg.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    const onDown = (e) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e) => {
      if (pressedOutside && isOutside(e)) dlg.close();
    };
    dlg.addEventListener("pointerdown", onDown);
    dlg.addEventListener("pointerup", onUp);
    return () => {
      dlg.removeEventListener("pointerdown", onDown);
      dlg.removeEventListener("pointerup", onUp);
    };
  }, [activeSample]);

  const scrollToDepartment = (idx) => {
    trackEvent("department_open", { room: idx });
    document.getElementById(`ig-dep${idx}`)?.scrollIntoView({ behavior: "smooth" });
  };

  const openSampleModal = (title, bullets) => {
    setActiveSample({
      title,
      bullets: bullets || [
        "Redacted structure and headings showing exactly what is prepared",
        "Sample figures / verification checkpoints used by our review team",
        "Ask us during your consultation for a live walkthrough",
      ],
    });
  };

  const handleSuggestTeam = () => {
    const words = tokenize(query)
      .map((w) => (FINDER_VOCAB.has(w) ? w : w.replace(/s$/, "")))
      .filter((w) => FINDER_VOCAB.has(w));

    if (!words.length) {
      setFinderStatus("I’m not sure yet. Try words like loan, website or pitch deck.");
      setTailoredDep(null);
      return;
    }

    const scores = FINDER_MODEL.map((m) =>
      words.reduce((acc, w) => acc + Math.log(((m.counts[w] || 0) + 1) / (m.len + FINDER_VOCAB.size)), 0)
    );
    const bestIdx = scores.indexOf(Math.max(...scores));
    const bestName = FINDER_MODEL[bestIdx].name;

    setFinderStatus(`Suggested team: ${bestName}. The page is now tailored to it.`);
    setTailoredDep({ idx: bestIdx, name: bestName });
    setSelectedRoom(bestIdx);
    setLeadDept(bestName);
  };

  const toggleQualityStep = (idx) => {
    setCheckedSteps((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const nameValid = leadName.trim().length >= 2;
  const msgValid = leadMsg.trim().length >= 4;

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    setSubmitAttempted(true);
    setTouched({ name: true, msg: true });

    if (!nameValid || !msgValid) {
      setFormNotice("Please enter your name and requirement before booking.");
      return;
    }

    trackEvent("enquiry_click", { department: leadDept });
    const text = `Hi Growthora, I am ${leadName.trim()}. Department: ${leadDept}. ${leadMsg.trim()}`;
    window.open(
      `https://wa.me/${GROWTHORA_WHATSAPP}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
    setFormNotice("Opening WhatsApp consultation with our team...");
  };

  const handleShare = () => {
    trackEvent("tour_share");
    const url = window.location.href.split("#")[0];
    window.open(
      `https://wa.me/?text=${encodeURIComponent(`See who works on your file at Growthora: ${url}`)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const completedCount = checkedSteps.filter(Boolean).length;
  const highlightedWorkbench = tailoredDep ? WORKBENCH_MAP[tailoredDep.idx] : [];

  return (
    <div className="ig-page">
      {/* 1. Interactive 3D Growthora HQ Hero */}
      <GrowthoraHQHero
        onScrollExplore={() => {
          trackEvent("tour_start");
          document.getElementById("ig-story")?.scrollIntoView({ behavior: "smooth" });
        }}
      />

      {/* 2. Connected Intelligence */}
      <section className="ig-section" id="ig-story">
        <h2 className="ig-rv">More than departments. One connected intelligence.</h2>
        <p className="ig-lead">
          You bring an idea. It becomes questions, then numbers, then pages. Here is what happens in
          between.
        </p>
        <div className="ig-story">
          {STORIES.map((item) => (
            <div className="ig-rv" key={item.q}>
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Interactive 3D Virtual Office */}
      <section className="ig-section" id="ig-office">
        <h2>Open any door</h2>
        <InsideGrowthora3D
          selectedRoom={selectedRoom}
          onSelectRoom={setSelectedRoom}
          onOpenDepartment={scrollToDepartment}
        />
      </section>

      {/* 4. Six Department Rooms */}
      {DEPARTMENTS.map((dep, idx) => (
        <section
          key={dep.id}
          id={dep.id}
          className={`ig-section ig-dep ${dep.variant} ${
            tailoredDep?.idx === idx ? "is-tailored" : ""
          }`}
        >
          <div className="ig-rv">
            <small className="ig-dep-badge">{dep.name}</small>
            <h2>{dep.headline}</h2>
            <p className="ig-lead">{dep.lead}</p>
            <p>{dep.body}</p>

            <div className="ig-dep-cols">
              <div>
                <h3>What we do</h3>
                <ul>
                  {dep.whatWeDo.map((w) => (
                    <li key={w}>{w}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>How it flows</h3>
                <ol>
                  {dep.howItFlows.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>
            </div>

            <p>
              <strong>You receive:</strong> {dep.output}
            </p>
            <button
              type="button"
              className="ig-btn"
              onClick={() => openSampleModal(dep.output, dep.sampleBullets)}
            >
              {dep.cta}
            </button>
          </div>

          <button
            type="button"
            className="ig-dep-visual"
            onClick={() => openSampleModal(dep.output, dep.sampleBullets)}
          >
            <span className="ig-vis-tag">Deliverable preview</span>
            <span className="ig-vis-title">{dep.output}</span>
            <ul className="ig-vis-items">
              {dep.sampleBullets.map((b) => (
                <li key={b}>• {b}</li>
              ))}
            </ul>
            <span className="ig-vis-cta">Inspect redacted sample →</span>
          </button>
        </section>
      ))}

      {/* 5. Finance Studio DPR Walkthrough */}
      <section className="ig-section ig-cr">
        <h2 className="ig-rv">Inside the Finance Studio: how your DPR is prepared</h2>
        <div className="ig-two">
          <ol>
            <li>
              <strong>Understand project cost.</strong> List assets, set-up expenses and working
              capital, and how they may be funded.
            </li>
            <li>
              <strong>Build revenue assumptions.</strong> Set capacity, pricing and demand, with the
              reason for each.
            </li>
            <li>
              <strong>Model cash flow and repayment.</strong> See when money comes in, goes out and
              services debt.
            </li>
            <li>
              <strong>Review consistency and risks.</strong> Check that the story and numbers agree,
              and note what could change them.
            </li>
          </ol>

          <div className="ig-chart-card">
            <div className="ig-chart" aria-label="Illustrative chart with no real data">
              <i style={{ height: "30%", animationDelay: "0s" }} />
              <i style={{ height: "45%", animationDelay: "0.15s" }} />
              <i style={{ height: "40%", animationDelay: "0.3s" }} />
              <i style={{ height: "62%", animationDelay: "0.45s" }} />
              <i style={{ height: "75%", animationDelay: "0.6s" }} />
              <i style={{ height: "88%", animationDelay: "0.75s" }} />
            </div>
            <p>
              <small>Illustrative shape only, not real figures.</small>
            </p>
            <button
              type="button"
              className="ig-btn"
              onClick={() =>
                openSampleModal("Redacted financial model (sample)", [
                  "Project cost, term loan & promoter contribution schedules",
                  "Monthly cash-flow runway and DSCR coverage summary",
                  "Sensitivity notes for raw-material and capacity shifts",
                ])
              }
            >
              View redacted sample
            </button>
          </div>
        </div>
      </section>

      {/* 6. Delivery Timeline */}
      <section className="ig-section">
        <h2 className="ig-rv">From first thought to final delivery</h2>
        <div className="ig-line">
          {DELIVERY_TIMELINE.map((step) => (
            <div className="ig-rv" key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
        <p className="ig-line-note">
          This is an example route. The departments involved and their order depend on your
          requirement.
        </p>
      </section>

      {/* 7. Inside the Workbench */}
      <section className="ig-section ig-cr">
        <h2>Inside the workbench</h2>
        <p>All items are illustrative samples, not client work.</p>
        <div className="ig-works">
          {WORKBENCH_ITEMS.map((item, idx) => {
            const isHighlighted = highlightedWorkbench.includes(idx);
            const isDimmed =
              highlightedWorkbench.length > 0 && !highlightedWorkbench.includes(idx);
            return (
              <button
                key={item.title}
                type="button"
                className={`ig-doc ig-rv ${isHighlighted ? "is-highlighted" : ""} ${
                  isDimmed ? "is-dimmed" : ""
                }`}
                onClick={() => openSampleModal(item.title)}
              >
                <span aria-hidden="true" />
                <strong>{item.label}</strong>
              </button>
            );
          })}
        </div>
      </section>

      {/* 8. Our Quality Process */}
      <section className="ig-section">
        <h2 className="ig-rv">Our quality process</h2>
        <p>
          <strong>Proposed process, pending team approval.</strong>
        </p>
        <div className="ig-checks">
          {QUALITY_CHECKS.map((step, idx) => (
            <label key={step}>
              <input
                type="checkbox"
                checked={checkedSteps[idx]}
                onChange={() => toggleQualityStep(idx)}
              />
              <span>{step}</span>
            </label>
          ))}
        </div>
        <p className="ig-check-progress" aria-live="polite">
          {completedCount === QUALITY_CHECKS.length
            ? "All 5 quality review checks walked through."
            : `${completedCount} of ${QUALITY_CHECKS.length} steps checked — tick the steps to walk through the review.`}
        </p>
      </section>

      {/* 9. Smart Department Finder Prototype */}
      <section className="ig-section ig-cr" id="ig-finder">
        <h2>Smart Department Finder (prototype)</h2>
        <p>
          Describe what you need. A small machine learning model in your browser suggests a
          department.
        </p>
        <textarea
          className="ig-finder-textarea"
          rows={3}
          aria-label="Your requirement"
          placeholder="e.g. I need a project report for a bank loan"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="ig-finder-actions">
          <button type="button" className="ig-btn" onClick={handleSuggestTeam}>
            Suggest a team
          </button>
          {tailoredDep && (
            <a className="ig-btn ig-btn-outline" href={`#ig-dep${tailoredDep.idx}`}>
              Open {tailoredDep.name}
            </a>
          )}
        </div>
        <h3 className="ig-finder-result" aria-live="polite">
          {finderStatus}
        </h3>
      </section>

      {/* 10. Benefits Grid */}
      <section className="ig-section">
        <h2 className="ig-rv">What an open door changes</h2>
        <div className="ig-ben">
          {BENEFITS.map((item) => (
            <div className="ig-rv" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Consultation End CTA */}
      <section className="ig-section ig-end">
        <h2>Your file starts with one conversation.</h2>
        <p>
          {tailoredDep
            ? `Talk to our ${tailoredDep.name} team about your requirement.`
            : "Bring the idea, even if it is still rough. We will talk about what it needs next."}
        </p>

        <form className="ig-lead-form" onSubmit={handleBookingSubmit} noValidate>
          <input
            type="text"
            required
            placeholder="Your name"
            aria-label="Your name"
            aria-invalid={(touched.name || submitAttempted) && !nameValid}
            className={(touched.name || submitAttempted) && !nameValid ? "is-invalid" : ""}
            value={leadName}
            onChange={(e) => setLeadName(e.target.value)}
            onBlur={() => setTouched((prev) => ({ ...prev, name: true }))}
          />
          {(touched.name || submitAttempted) && !nameValid && (
            <span className="ig-field-error">Please enter your name (at least 2 characters).</span>
          )}

          <select
            aria-label="Department"
            value={leadDept}
            onChange={(e) => setLeadDept(e.target.value)}
          >
            <option>Not sure yet</option>
            <option>Research</option>
            <option>Finance</option>
            <option>Documentation</option>
            <option>Creative</option>
            <option>Technology</option>
            <option>Client support</option>
          </select>

          <textarea
            required
            rows={3}
            placeholder="What do you need help with?"
            aria-label="Your requirement"
            aria-invalid={(touched.msg || submitAttempted) && !msgValid}
            className={(touched.msg || submitAttempted) && !msgValid ? "is-invalid" : ""}
            value={leadMsg}
            onChange={(e) => setLeadMsg(e.target.value)}
            onBlur={() => setTouched((prev) => ({ ...prev, msg: true }))}
          />
          {(touched.msg || submitAttempted) && !msgValid && (
            <span className="ig-field-error">Please share a brief note on what you need.</span>
          )}

          <button type="submit" className="ig-btn">
            {tailoredDep
              ? `Book a ${tailoredDep.name} consultation`
              : "Book a consultation on WhatsApp"}
          </button>
        </form>

        <div className="ig-share-wrap">
          <button type="button" className="ig-btn" onClick={handleShare}>
            Share this tour
          </button>
        </div>
        <p className="ig-form-status" role="status">
          {formNotice}
        </p>
      </section>

      <GrowthoraFooter />

      {/* Accessible Native Modal Dialog */}
      <dialog
        ref={dialogRef}
        className="ig-dialog"
        closedby="any"
        aria-labelledby="ig-dialog-title"
        onClose={() => {
          if (dialogRef.current) dialogRef.current.returnValue = "";
          setActiveSample(null);
        }}
      >
        <h1 id="ig-dialog-title">{activeSample?.title || "Sample Deliverable"}</h1>
        <p>Ask us for a redacted sample walkthrough during your consultation.</p>
        {activeSample?.bullets && (
          <ul className="ig-dialog-list">
            {activeSample.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        )}
        <form method="dialog" className="ig-dialog-actions">
          <button type="submit" className="ig-btn" autoFocus>
            Close
          </button>
        </form>
      </dialog>
    </div>
  );
}
