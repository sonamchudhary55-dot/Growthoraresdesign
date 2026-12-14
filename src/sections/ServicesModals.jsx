import { useEffect, useState } from "react";
import {
  PRACTICES,
  BUSINESS_STAGES,
  CONSULT_COVERAGE,
  CONSULT_STATS,
} from "./servicesCatalog";

function useEscapeToClose(onClose) {
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);
}

const polarPoint = (deg, radius) => {
  const rad = (deg * Math.PI) / 180;
  return {
    x: +(270 + radius * Math.sin(rad)).toFixed(2),
    y: +(270 - radius * Math.cos(rad)).toFixed(2),
  };
};

export function ServicesExplorerModal({
  logo,
  initialPracticeId = 1,
  onClose,
  onBookPractice,
}) {
  useEscapeToClose(onClose);
  const [activeId, setActiveId] = useState(initialPracticeId || 1);
  const activePractice =
    PRACTICES.find((p) => p.id === activeId) || PRACTICES[0];
  const activeIdx = PRACTICES.findIndex((p) => p.id === activePractice.id);

  const selectPrev = () => {
    const nextIdx = (activeIdx - 1 + PRACTICES.length) % PRACTICES.length;
    setActiveId(PRACTICES[nextIdx].id);
  };

  const selectNext = () => {
    const nextIdx = (activeIdx + 1) % PRACTICES.length;
    setActiveId(PRACTICES[nextIdx].id);
  };

  return (
    <div
      className="shm-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="shm-explorer-title"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="shm-dialog shm-explorer-dialog">
        <button
          type="button"
          className="shm-close-btn"
          aria-label="Close services explorer"
          onClick={onClose}
        >
          ✕
        </button>

        <div className="shm-explorer-header">
          <div>
            <div className="shm-eyebrow">OUR PRACTICE SPECTRUM</div>
            <h2 id="shm-explorer-title" className="shm-explorer-title">
              Our Advisory <span>Practices</span>
            </h2>
          </div>
          <p className="shm-explorer-sub">
            Explore our 9 specialised services designed for every stage of your
            business growth.
          </p>
        </div>

        <div className="shm-explorer-grid">
          <div className="shm-wheel-col">
            <div className="shm-wheel-wrap">
              <svg
                viewBox="0 0 540 540"
                className="shm-wheel-svg"
                role="region"
                aria-label="Growthora 9 Advisory Practices Wheel"
              >
                <defs>
                  <linearGradient
                    id="shmWheelActiveGrad"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#680062" />
                    <stop offset="60%" stopColor="#4B0B63" />
                    <stop offset="100%" stopColor="#350647" />
                  </linearGradient>
                  <radialGradient id="shmHubGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="85%" stopColor="#FFFBF8" />
                    <stop offset="100%" stopColor="#FDF4EC" />
                  </radialGradient>
                </defs>

                <circle
                  cx="270"
                  cy="270"
                  r="238"
                  fill="none"
                  stroke="#F3E5D8"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  opacity="0.7"
                />

                {PRACTICES.map((item, idx) => {
                  const isAct = item.id === activePractice.id;
                  const midAngle = 40 * idx;
                  const startAngle = midAngle - 18.75;
                  const endAngle = midAngle + 18.75;
                  const outerR = isAct ? 254 : 236;
                  const innerR = 104;

                  const p1 = polarPoint(startAngle, outerR);
                  const p2 = polarPoint(endAngle, outerR);
                  const p3 = polarPoint(endAngle, innerR);
                  const p4 = polarPoint(startAngle, innerR);

                  const pathData = `M ${p1.x} ${p1.y} A ${outerR} ${outerR} 0 0 1 ${p2.x} ${p2.y} L ${p3.x} ${p3.y} A ${innerR} ${innerR} 0 0 0 ${p4.x} ${p4.y} Z`;
                  const labelPos = polarPoint(midAngle, isAct ? 174 : 168);

                  return (
                    <g
                      key={item.id}
                      role="button"
                      tabIndex={0}
                      aria-pressed={isAct}
                      aria-label={`Select practice ${item.code} - ${item.name}`}
                      style={{ cursor: "pointer", outline: "none" }}
                      onClick={() => setActiveId(item.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveId(item.id);
                        }
                      }}
                    >
                      <path
                        d={pathData}
                        fill={isAct ? "url(#shmWheelActiveGrad)" : "#FFFFFF"}
                        stroke={isAct ? "#680062" : "#F3DEC9"}
                        strokeWidth={isAct ? "2" : "1.2"}
                        strokeLinejoin="round"
                      />
                      {isAct && (
                        <path
                          d={`M ${p1.x} ${p1.y} A ${outerR} ${outerR} 0 0 1 ${p2.x} ${p2.y}`}
                          fill="none"
                          stroke="#FF5A00"
                          strokeWidth="4"
                          strokeLinecap="round"
                        />
                      )}
                      <circle
                        cx={labelPos.x}
                        cy={labelPos.y - 20}
                        r="4.5"
                        fill={isAct ? "#FF8A3D" : "#FF5A00"}
                      />
                      <text
                        x={labelPos.x}
                        y={labelPos.y - 2}
                        textAnchor="middle"
                        fill={isAct ? "#FFD7B8" : "#4B0B63"}
                        fontSize="11.5"
                        fontWeight="800"
                        style={{ pointerEvents: "none", userSelect: "none" }}
                      >
                        {item.code}
                      </text>
                      {item.lines.length > 1 ? (
                        <text
                          x={labelPos.x}
                          y={labelPos.y + 13}
                          textAnchor="middle"
                          fill={isAct ? "#FFFFFF" : "#151B35"}
                          fontSize="10.5"
                          fontWeight="700"
                          style={{ pointerEvents: "none", userSelect: "none" }}
                        >
                          <tspan x={labelPos.x} dy="0">
                            {item.lines[0]}
                          </tspan>
                          <tspan x={labelPos.x} dy="12.5">
                            {item.lines[1]}
                          </tspan>
                        </text>
                      ) : (
                        <text
                          x={labelPos.x}
                          y={labelPos.y + 15}
                          textAnchor="middle"
                          fill={isAct ? "#FFFFFF" : "#151B35"}
                          fontSize="10.5"
                          fontWeight="700"
                          style={{ pointerEvents: "none", userSelect: "none" }}
                        >
                          {item.name}
                        </text>
                      )}
                    </g>
                  );
                })}

                <g style={{ pointerEvents: "none" }}>
                  <circle
                    cx="270"
                    cy="270"
                    r="102"
                    fill="url(#shmHubGlow)"
                    stroke="#F2D8C2"
                    strokeWidth="2"
                  />
                  <circle
                    cx="270"
                    cy="270"
                    r="94"
                    fill="none"
                    stroke="#F8EADB"
                    strokeWidth="1.2"
                  />
                  {logo && (
                    <image
                      href={logo}
                      x="222"
                      y="222"
                      width="96"
                      height="96"
                      preserveAspectRatio="xMidYMid meet"
                    />
                  )}
                </g>
              </svg>
            </div>
          </div>

          <div className="shm-panel-card">
            <div className="shm-panel-top">
              <div className="shm-panel-badge-row">
                <span className="shm-panel-code">PRACTICE {activePractice.code}</span>
                <span className="shm-panel-pill">{activePractice.name}</span>
              </div>
              <h3 className="shm-panel-heading">{activePractice.heading}</h3>
              <p className="shm-panel-desc">{activePractice.description}</p>
            </div>

            <div className="shm-panel-services-head">
              <span>Key Services Include</span>
              <div className="shm-panel-rule" />
            </div>

            <div className="shm-panel-services-grid">
              {activePractice.items.map((srv) => (
                <div key={srv} className="shm-panel-service-item">
                  <svg
                    viewBox="0 0 24 24"
                    width="15"
                    height="15"
                    fill="none"
                    stroke="#FF5A00"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ flexShrink: 0 }}
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>{srv}</span>
                </div>
              ))}
            </div>

            <div className="shm-panel-actions">
              <a
                href={activePractice.path}
                target="_blank"
                rel="noopener noreferrer"
                className="shm-btn-outline"
              >
                <span>Explore Practice Details</span>
                <span>→</span>
              </a>
              <button
                type="button"
                className="shm-btn-primary"
                onClick={() => onBookPractice(activePractice)}
              >
                <span>Book Consultation</span>
                <span>→</span>
              </button>
            </div>
          </div>
        </div>

        <div className="shm-bottom-nav">
          <button
            type="button"
            className="shm-nav-arrow"
            onClick={selectPrev}
            aria-label="Previous Practice"
          >
            ←
          </button>
          <div className="shm-nav-nums">
            {PRACTICES.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`shm-nav-num${
                  item.id === activePractice.id ? " is-active" : ""
                }`}
                onClick={() => setActiveId(item.id)}
                title={`${item.code} — ${item.name}`}
              >
                {item.code}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="shm-nav-arrow"
            onClick={selectNext}
            aria-label="Next Practice"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}

export function ServicesConsultationModal({
  initialServiceName = "",
  onClose,
}) {
  useEscapeToClose(onClose);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [stage, setStage] = useState(BUSINESS_STAGES[0]);
  const [message, setMessage] = useState(
    initialServiceName
      ? `Interested in ${initialServiceName} advisory support.`
      : ""
  );
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="shm-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="shm-consult-title"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="shm-dialog shm-consult-dialog">
        <button
          type="button"
          className="shm-close-btn"
          aria-label="Close consultation booking modal"
          onClick={onClose}
        >
          ✕
        </button>

        <div className="shm-consult-grid">
          <div className="shm-consult-form-card">
            <div className="shm-eyebrow">GET EXPERT GUIDANCE</div>
            <h2 id="shm-consult-title" className="shm-consult-title">
              Request a <span>consultation.</span>
            </h2>
            <p className="shm-consult-sub">
              Fill this form and we&apos;ll confirm a time within one working
              day.
            </p>

            {submitted ? (
              <div className="shm-success-box">
                <div className="shm-success-icon">✓</div>
                <h3>Consultation Request Received</h3>
                <p>
                  Thank you, <strong>{name || "Founder"}</strong>! Our senior
                  advisor will contact you at{" "}
                  <strong>{phone || email}</strong> to confirm your free
                  30-minute consultation slot.
                </p>
                <div className="shm-success-meta">
                  <span>Stage: {stage}</span>
                  {initialServiceName && (
                    <span>Focus: {initialServiceName}</span>
                  )}
                </div>
                <div className="shm-success-actions">
                  <button
                    type="button"
                    className="shm-btn-outline"
                    onClick={() => setSubmitted(false)}
                  >
                    Edit Request
                  </button>
                  <button
                    type="button"
                    className="shm-btn-primary"
                    onClick={onClose}
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form className="shm-form" onSubmit={handleSubmit}>
                <div className="shm-field">
                  <label htmlFor="shm-name">
                    Full Name <span>*</span>
                  </label>
                  <input
                    id="shm-name"
                    type="text"
                    required
                    placeholder="Your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="shm-field-row">
                  <div className="shm-field">
                    <label htmlFor="shm-phone">
                      Phone <span>*</span>
                    </label>
                    <input
                      id="shm-phone"
                      type="tel"
                      required
                      inputMode="numeric"
                      maxLength={10}
                      placeholder="98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                  <div className="shm-field">
                    <label htmlFor="shm-email">
                      Email <span>*</span>
                    </label>
                    <input
                      id="shm-email"
                      type="email"
                      required
                      placeholder="you@business.in"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>

                <div className="shm-field-row">
                  <div className="shm-field">
                    <label htmlFor="shm-company">Company Name</label>
                    <input
                      id="shm-company"
                      type="text"
                      placeholder="Your company's full name"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                    />
                  </div>
                  <div className="shm-field">
                    <label htmlFor="shm-stage">Business Stage</label>
                    <select
                      id="shm-stage"
                      value={stage}
                      onChange={(e) => setStage(e.target.value)}
                    >
                      {BUSINESS_STAGES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="shm-field">
                  <label htmlFor="shm-msg">
                    What do you need help with?
                  </label>
                  <textarea
                    id="shm-msg"
                    rows={3}
                    placeholder="Funding, registration, compliance, branding, growth, or legal support."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>

                <div className="shm-form-footer">
                  <button type="submit" className="shm-btn-primary">
                    <span>Book consultation</span>
                    <span>→</span>
                  </button>
                  <span className="shm-confidential">
                    Your information is confidential and used only to schedule
                    this consultation.
                  </span>
                </div>
              </form>
            )}
          </div>

          <div className="shm-consult-info-card">
            <h3 className="shm-info-title">What the call covers.</h3>
            <p className="shm-info-sub">
              A focused 30-minute discussion to understand your goals and guide
              you on the best next steps.
            </p>

            <ul className="shm-coverage-list">
              {CONSULT_COVERAGE.map((pt) => (
                <li key={pt}>
                  <span className="shm-cov-dot">✓</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            <div className="shm-stats-grid">
              {CONSULT_STATS.map((st) => (
                <div key={st.label} className="shm-stat-tile">
                  <div className="shm-stat-val">{st.value}</div>
                  <div className="shm-stat-lbl">{st.label}</div>
                  <div className="shm-stat-sub">{st.sub}</div>
                </div>
              ))}
            </div>

            <div className="shm-talk-first">
              <div className="shm-talk-label">Prefer to talk first?</div>
              <div className="shm-talk-links">
                <a href="tel:+919005427979">
                  <strong>Call us</strong>
                  <span>+91 90054 27979</span>
                </a>
                <a href="mailto:info@growthora.co.in">
                  <strong>Email us</strong>
                  <span>info@growthora.co.in</span>
                </a>
                <a
                  href="https://wa.me/919005427979"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <strong>WhatsApp</strong>
                  <span>Message us</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
