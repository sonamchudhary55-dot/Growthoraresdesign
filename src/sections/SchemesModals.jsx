import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Mail,
  Phone,
  ShieldCheck,
  Sparkles,
  User,
  X,
} from "lucide-react";
import {
  BUSINESS_TYPE_OPTIONS,
  FUNDING_AMOUNT_OPTIONS,
  LOOKING_FOR_OPTIONS,
  matchSchemesFinder,
} from "./schemesCatalog";

export function SchemeFinderModal({ onClose, onBookScheme }) {
  const [lookingFor, setLookingFor] = useState("Funding");
  const [businessType, setBusinessType] = useState("Manufacturing");
  const [fundingAmount, setFundingAmount] = useState("₹10L – ₹50L");
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const matches = matchSchemesFinder(lookingFor, businessType, fundingAmount);

  const scrollToResults = () => {
    const el = document.getElementById("sch-finder-results");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return createPortal(
    <div
      className="sch-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sch-finder-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="sch-finder-modal">
        <div className="sch-finder-topbar" aria-hidden="true" />
        <button
          type="button"
          className="sch-overlay-close"
          aria-label="Close scheme finder"
          onClick={onClose}
        >
          <X size={18} />
        </button>

        <div className="sch-finder-head">
          <div>
            <span className="sch-finder-tag">
              <Sparkles size={13} aria-hidden="true" />
              Find Your Opportunity
            </span>
            <h2 id="sch-finder-title">Which Government Scheme Fits Your Business?</h2>
            <p>
              Answer 3 quick questions and discover schemes matching your business profile, funding requirement, and sector.
            </p>
          </div>
          <div className="sch-finder-algo">
            <strong>⚡ Real-time Match Algorithm</strong>
            <span>Under 1 minute check</span>
          </div>
        </div>

        <div className="sch-finder-steps">
          <div className="sch-step-col">
            <div className="sch-step-lbl">
              <i>1</i>
              <span>What are you looking for?</span>
            </div>
            <div className="sch-step-grid">
              {LOOKING_FOR_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  className={`sch-step-opt${lookingFor === opt ? " is-selected" : ""}`}
                  onClick={() => setLookingFor(opt)}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div className="sch-step-col">
            <div className="sch-step-lbl">
              <i>2</i>
              <span>What&apos;s your business type?</span>
            </div>
            <div className="sch-step-grid">
              {BUSINESS_TYPE_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  className={`sch-step-opt${businessType === opt ? " is-selected" : ""}`}
                  onClick={() => setBusinessType(opt)}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div className="sch-step-col">
            <div className="sch-step-lbl">
              <i>3</i>
              <span>How much funding do you need?</span>
            </div>
            <div className="sch-step-grid">
              {FUNDING_AMOUNT_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  className={`sch-step-opt${fundingAmount === opt ? " is-selected" : ""}`}
                  onClick={() => setFundingAmount(opt)}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="sch-finder-action">
          <button type="button" className="sch-finder-show" onClick={scrollToResults}>
            Show {matches.length} Matching Schemes <ArrowRight size={16} aria-hidden="true" />
          </button>
          <span className="sch-finder-summary">
            Selected: <strong>{lookingFor}</strong> • <strong>{businessType}</strong> •{" "}
            <strong>{fundingAmount}</strong>
          </span>
        </div>

        <div id="sch-finder-results" className="sch-finder-results">
          <div className="sch-results-head">
            <h3>Matching Government Schemes ({matches.length})</h3>
            <button
              type="button"
              onClick={() => {
                setLookingFor("Funding");
                setBusinessType("Manufacturing");
                setFundingAmount("Not Sure");
              }}
            >
              Reset Filters
            </button>
          </div>

          <div className="sch-results-grid">
            {matches.map((s) => {
              const isOpen = expandedId === s.id;
              return (
                <article className="sch-res-card" key={s.id}>
                  <div className="sch-res-top">
                    <span className="sch-res-logo">{s.logoText}</span>
                    <span className="sch-res-badge">{s.badge}</span>
                  </div>
                  <h4>{s.fullName}</h4>
                  <p className="sch-res-desc">{s.description}</p>
                  <div className="sch-res-chips">
                    {s.chips.map((c) => (
                      <span key={c}>{c}</span>
                    ))}
                  </div>
                  <div className="sch-res-stats">
                    <div>
                      <small>Funding / Benefit</small>
                      <strong>{s.fundingAmount}</strong>
                    </div>
                    <div>
                      <small>Subsidy / Terms</small>
                      <strong>{s.subsidyRate}</strong>
                    </div>
                  </div>

                  {isOpen && (
                    <div className="sch-res-details">
                      <p>
                        <strong>Eligibility:</strong> {s.eligibility}
                      </p>
                      <div className="sch-res-docs">
                        <strong>Key Documents:</strong>
                        <ul>
                          {s.documentsNeeded.map((d) => (
                            <li key={d}>{d}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  <div className="sch-res-foot">
                    <button
                      type="button"
                      className="sch-res-more"
                      onClick={() => setExpandedId(isOpen ? null : s.id)}
                    >
                      {isOpen ? "Hide Details" : "View Eligibility & Docs"}
                    </button>
                    <button
                      type="button"
                      className="sch-res-apply"
                      onClick={() => onBookScheme(s.name)}
                    >
                      Apply / Consult <ArrowRight size={14} aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

export function SchemeConsultationModal({ defaultScheme = "", onClose }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [businessType, setBusinessType] = useState("Manufacturing");
  const [fundingNeed, setFundingNeed] = useState("₹10L – ₹50L");
  const [errorMsg, setErrorMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const digits = phone.replace(/\D/g, "");
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setErrorMsg("Please enter your full name.");
      return;
    }
    if (digits.length < 10) {
      setErrorMsg("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(trimmedEmail)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setErrorMsg("");
    setSubmitted(true);
  };

  return createPortal(
    <div
      className="sch-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sch-consult-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="sch-consult-modal">
        <div className="sch-consult-head">
          <button
            type="button"
            className="sch-consult-close"
            aria-label="Close consultation modal"
            onClick={onClose}
          >
            <X size={18} />
          </button>
          <span className="sch-consult-tag">Growthora Advisory</span>
          <h2 id="sch-consult-title">Book Free Scheme Consultation</h2>
          <p>
            Get personalized scheme match analysis and DPR support from our senior advisors.
          </p>
        </div>

        <div className="sch-consult-body">
          {submitted ? (
            <div className="sch-consult-success">
              <div className="sch-consult-ico">
                <CheckCircle2 size={32} aria-hidden="true" />
              </div>
              <h3>Consultation Request Received!</h3>
              <p>
                Thank you, <strong>{name}</strong>. Our senior government scheme specialist will call you at{" "}
                <strong>{phone}</strong> within 24 hours.
              </p>
              <button type="button" className="sch-consult-done" onClick={onClose}>
                Done
              </button>
            </div>
          ) : (
            <form className="sch-consult-form" onSubmit={handleSubmit}>
              {defaultScheme && (
                <div className="sch-consult-selected">
                  Selected Scheme: <strong>{defaultScheme}</strong>
                </div>
              )}

              <div className="sch-field">
                <label htmlFor="sch-c-name">
                  Your Full Name <span className="sch-req">*</span>
                </label>
                <div className="sch-input-wrap">
                  <User size={15} className="sch-input-icon" aria-hidden="true" />
                  <input
                    id="sch-c-name"
                    type="text"
                    required
                    placeholder="e.g. Ramesh Patel"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              </div>

              <div className="sch-field-row">
                <div className="sch-field">
                  <label htmlFor="sch-c-phone">
                    Phone Number <span className="sch-req">*</span>
                  </label>
                  <div className="sch-input-wrap">
                    <Phone size={15} className="sch-input-icon" aria-hidden="true" />
                    <input
                      id="sch-c-phone"
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                </div>
                <div className="sch-field">
                  <label htmlFor="sch-c-email">
                    Email Address <span className="sch-req">*</span>
                  </label>
                  <div className="sch-input-wrap">
                    <Mail size={15} className="sch-input-icon" aria-hidden="true" />
                    <input
                      id="sch-c-email"
                      type="email"
                      required
                      placeholder="name@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <div className="sch-field-row">
                <div className="sch-field">
                  <label htmlFor="sch-c-biz">Business Type</label>
                  <div className="sch-input-wrap">
                    <Building2 size={15} className="sch-input-icon" aria-hidden="true" />
                    <select
                      id="sch-c-biz"
                      value={businessType}
                      onChange={(e) => setBusinessType(e.target.value)}
                    >
                      <option value="Manufacturing">Manufacturing</option>
                      <option value="Services">Services / IT</option>
                      <option value="Trading">Trading / Retail</option>
                      <option value="Startup">Early-Stage Startup</option>
                      <option value="Food Processing">Food Processing</option>
                      <option value="Agriculture">Agriculture &amp; Allied</option>
                    </select>
                  </div>
                </div>
                <div className="sch-field">
                  <label htmlFor="sch-c-need">Funding Need</label>
                  <select
                    id="sch-c-need"
                    value={fundingNeed}
                    onChange={(e) => setFundingNeed(e.target.value)}
                  >
                    <option value="Below ₹10L">Below ₹10 Lakhs</option>
                    <option value="₹10L – ₹50L">₹10L – ₹50 Lakhs</option>
                    <option value="₹50L – ₹1Cr">₹50L – ₹1 Crore</option>
                    <option value="₹1Cr – ₹5Cr">₹1Cr – ₹5 Crore</option>
                    <option value="Above ₹5Cr">Above ₹5 Crore</option>
                  </select>
                </div>
              </div>

              {errorMsg && <div className="sch-consult-err">{errorMsg}</div>}

              <button type="submit" className="sch-consult-submit">
                Request Free Call Back <ArrowRight size={16} aria-hidden="true" />
              </button>

              <p className="sch-consult-note">
                <ShieldCheck size={14} aria-hidden="true" />
                <span>100% Confidential • No upfront consultation charges</span>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
