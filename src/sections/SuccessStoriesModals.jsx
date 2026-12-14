import { useEffect, useId, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  BarChart3,
  Briefcase,
  Building2,
  Check,
  CheckCircle2,
  Compass,
  HelpCircle,
  Landmark,
  Lightbulb,
  Lock,
  Mail,
  MapPin,
  Megaphone,
  Rocket,
  Scale,
  Settings,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  User,
  Users,
  X,
} from "lucide-react";
import officialLogo from "../assets/growthora-official-logo.webp";
import {
  ENTITY_TYPES,
  SECTOR_OPTIONS,
  TURNOVER_OPTIONS,
  computeEligibilityMatch,
} from "./successStoriesCatalog";

function useNativeDialog(isOpen, onClose) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };

    dialog.addEventListener("close", handleClose);

    // Fallback light-dismiss for browsers without native closedby="any" (e.g. Safari)
    let cleanupFallback = () => { };
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      const onPointerDown = (e) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e) => {
        if (pressedOutside && isOutside(e) && dialog.open) {
          dialog.close();
        }
        pressedOutside = false;
      };
      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
      cleanupFallback = () => {
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      cleanupFallback();
    };
  }, [onClose]);

  return dialogRef;
}

export function VideoTestimonialDialog({ item, onClose }) {
  const titleId = useId();
  const dialogRef = useNativeDialog(Boolean(item), onClose);

  return (
    <dialog
      ref={dialogRef}
      className="ss-dialog ss-video-dialog"
      closedby="any"
      aria-labelledby={titleId}
    >
      {item && (
        <div className="ss-dialog-body">
          <div className="ss-dialog-head">
            <div>
              <span className="ss-dialog-kicker">{item.tag}</span>
              <h1 id={titleId} className="ss-dialog-title">
                {item.name} — {item.company || item.role}
              </h1>
            </div>
            <button
              type="button"
              className="ss-dialog-close"
              aria-label="Close video testimonial"
              onClick={onClose}
              autoFocus
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>
          {item.quote && <p className="ss-dialog-quote">“{item.quote}”</p>}
          <video
            key={item.videoSrc}
            className="ss-dialog-video"
            src={item.videoSrc}
            poster={item.photo}
            controls
            autoPlay
            playsInline
          />
        </div>
      )}
    </dialog>
  );
}

export function CaseStudyDialog({ item, onClose, onConsult }) {
  const titleId = useId();
  const dialogRef = useNativeDialog(Boolean(item), onClose);

  return (
    <dialog
      ref={dialogRef}
      className="ss-dialog ss-case-dialog"
      closedby="any"
      aria-labelledby={titleId}
    >
      {item && (
        <div className="ss-dialog-body">
          <div className="ss-dialog-head">
            <div>
              <span className="ss-dialog-kicker">{item.scheme}</span>
              <h1 id={titleId} className="ss-dialog-title">
                {item.company} — {item.amount} {item.amountLabel}
              </h1>
              <p className="ss-dialog-submeta">
                <MapPin size={14} aria-hidden="true" /> {item.location} ·{" "}
                {item.industry}
              </p>
            </div>
            <button
              type="button"
              className="ss-dialog-close"
              aria-label="Close case study details"
              onClick={onClose}
              autoFocus
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <div className="ss-case-modal-grid">
            <div className="ss-case-modal-media">
              <img
                src={item.image}
                alt={`${item.company} case study`}
                loading="lazy"
              />
              <span className="ss-case-seal">
                <ShieldCheck size={14} aria-hidden="true" />
                {item.sealText}
              </span>
            </div>

            <div className="ss-case-modal-metrics">
              {item.metrics.map((m) => (
                <div key={m.label} className="ss-case-modal-metric">
                  <strong>{m.val}</strong>
                  <span>{m.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="ss-case-modal-steps">
            <div className="ss-case-modal-block">
              <h2>01. The Challenge</h2>
              <p>{item.challenge}</p>
            </div>
            <div className="ss-case-modal-block">
              <h2>02. Growthora’s Strategy</h2>
              <p>{item.strategy}</p>
            </div>
            <div className="ss-case-modal-block is-outcome">
              <h2>
                <CheckCircle2 size={16} aria-hidden="true" /> 03. Measurable
                Outcome
              </h2>
              <p>{item.outcome}</p>
            </div>
          </div>

          <blockquote className="ss-case-modal-quote">
            <p>“{item.quote}”</p>
            <footer>
              — <strong>{item.founder}</strong>, {item.founderRole}
            </footer>
          </blockquote>

          <div className="ss-case-modal-actions">
            <button
              type="button"
              className="gs-pill"
              onClick={() => {
                onClose();
                onConsult?.();
              }}
            >
              Check Your Eligibility Like {item.company}
              <i>
                <ArrowUpRight size={16} aria-hidden="true" />
              </i>
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}

const CONSULT_NEEDS = [
  {
    title: "Business Registration",
    icon: Building2,
    color: "#301039",
    bg: "#F6EEF7",
    desc: "Start or structure your business",
  },
  {
    title: "Finance & Funding",
    icon: TrendingUp,
    color: "#EA580C",
    bg: "#FFF7ED",
    desc: "Loans, grants, working capital & funding",
  },
  {
    title: "Certifications & Compliance",
    icon: ShieldCheck,
    color: "#059669",
    bg: "#ECFDF5",
    desc: "Government certifications and compliance",
  },
  {
    title: "Branding & Marketing",
    icon: Megaphone,
    color: "#DC2626",
    bg: "#FEF2F2",
    desc: "Build and grow your brand",
  },
  {
    title: "Legal & CA",
    icon: Scale,
    color: "#D97706",
    bg: "#FFFBEB",
    desc: "Legal, taxation and compliance support",
  },
  {
    title: "Operations",
    icon: Settings,
    color: "#7C3AED",
    bg: "#F5F3FF",
    desc: "HR, CRM, sales and business systems",
  },
  {
    title: "MSME Benefits",
    icon: Award,
    color: "#B45309",
    bg: "#FEF3C7",
    desc: "Government schemes and MSME benefits",
  },
  {
    title: "IPO & Capital Markets",
    icon: Landmark,
    color: "#6B21A8",
    bg: "#FAF5FF",
    desc: "Prepare for scale and public markets",
  },
  {
    title: "Business Valuation",
    icon: BarChart3,
    color: "#C2410C",
    bg: "#FFF4EC",
    desc: "Understand your company's value",
  },
];

const CONSULT_STAGES = [
  { label: "Idea Stage", icon: Lightbulb },
  { label: "New Business", icon: Rocket },
  { label: "Early Stage (1–3 Years)", icon: TrendingUp },
  { label: "Established (3+ Years)", icon: Building2 },
];

const CONSULT_TYPES = [
  { label: "Proprietorship", icon: User },
  { label: "Partnership", icon: Users },
  { label: "LLP", icon: Briefcase },
  { label: "Private Limited", icon: Building2 },
  { label: "Other", icon: Sparkles },
];

const CONSULT_TURNOVERS = [
  "Pre-Revenue",
  "Below ₹10 Lakh",
  "₹10 Lakh – ₹50 Lakh",
  "₹50 Lakh – ₹2 Crore",
  "₹2 Crore+",
];

const CONSULT_REQUIREMENTS = [
  {
    title: "Start my business",
    icon: Rocket,
    bg: "#F5F3FF",
    color: "#7C3AED",
  },
  {
    title: "Raise funding",
    icon: TrendingUp,
    bg: "#FEF3C7",
    color: "#D97706",
  },
  {
    title: "Get government benefits",
    icon: Landmark,
    bg: "#FFF4EC",
    color: "#EA580C",
  },
  {
    title: "Improve compliance",
    icon: ShieldCheck,
    bg: "#F6EEF7",
    color: "#6B21A8",
  },
  {
    title: "Build my brand",
    icon: Megaphone,
    bg: "#FFF7ED",
    color: "#EA580C",
  },
  {
    title: "Improve business operations",
    icon: Settings,
    bg: "#FFFBEB",
    color: "#CA8A04",
  },
  {
    title: "Prepare for growth",
    icon: BarChart3,
    bg: "#ECFDF5",
    color: "#16A34A",
  },
  {
    title: "Business valuation",
    icon: Compass,
    bg: "#ECFDF5",
    color: "#059669",
  },
  {
    title: "IPO readiness",
    icon: Award,
    bg: "#FFF4EC",
    color: "#D95500",
  },
  {
    title: "Not sure — I need guidance",
    icon: HelpCircle,
    bg: "#F8F6F4",
    color: "#57433C",
  },
];

const INITIAL_FORM = {
  selectedNeed: "Business Registration",
  businessStage: "New Business",
  businessType: "Private Limited",
  turnover: "Pre-Revenue",
  requirement: "Start my business",
  fullName: "",
  phone: "",
  email: "",
  city: "",
  companyName: "",
  agreed: true,
};

export function ConsultationWizardDialog({ isOpen, onClose }) {
  const titleId = useId();
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState(INITIAL_FORM);
  const [error, setError] = useState("");

  const handleClose = () => {
    setStep(1);
    setSubmitted(false);
    setError("");
    onClose();
  };

  const dialogRef = useNativeDialog(isOpen, handleClose);

  const canProceed = () => {
    if (step === 1) return Boolean(form.selectedNeed);
    if (step === 2) {
      return Boolean(form.businessStage && form.businessType && form.turnover);
    }
    if (step === 3) return Boolean(form.requirement);
    if (step === 4) {
      return Boolean(
        form.fullName.trim() &&
        form.phone.replace(/\D/g, "").length >= 10 &&
        form.email.includes("@") &&
        form.city.trim() &&
        form.agreed
      );
    }
    return false;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.city.trim()) {
      setError("Please fill in all required fields.");
      return;
    }
    if (form.phone.replace(/\D/g, "").length < 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (!form.email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!form.agreed) {
      setError("Please accept the contact agreement to proceed.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <dialog
      ref={dialogRef}
      className="gc-consult-dialog"
      aria-labelledby={titleId}
      closedby="any"
    >
      <div className="gc-consult-card">
        <button
          type="button"
          className="gc-consult-close"
          onClick={onClose}
          aria-label="Close modal"
        >
          <X size={16} strokeWidth={2.2} aria-hidden="true" />
        </button>

        {/* Left Brand Sidebar (Growthora Live 4-Step Journey Sidebar) */}
        <aside className="gc-consult-sidebar">
          <div>
            <div className="gc-brand-row">
              <div className="gc-brand-logo-box">
                <img src={officialLogo} alt="Growthora" />
              </div>
              <div>
                <div className="gc-brand-name">GROWTHORA ADVISORY</div>
                <div className="gc-brand-tagline">
                  Guiding Growth. Empowering Futures.
                </div>
              </div>
            </div>

            <div className="gc-sidebar-hero">
              <h2>
                Your Growth <span>Journey</span> Starts Here
              </h2>
              <p>From ideas to impact, we&apos;re with you at every step.</p>
            </div>

            <div className="gc-journey-mini">
              <div className="gc-mini-steps">
                {[
                  ["START", "Setup", 1],
                  ["BUILD", "Compliance", 2],
                  ["GROW", "Funding", 3],
                  ["SCALE", "Expansion", 4],
                ].map(([label, sub, sNum]) => {
                  const active = step >= sNum;
                  return (
                    <div key={label} className="gc-mini-step">
                      <span
                        className={`gc-mini-dot${active ? " is-active" : ""}`}
                        aria-hidden="true"
                      >
                        {step >= sNum && sNum < 4 ? (
                          <Check size={10} strokeWidth={3} />
                        ) : (
                          `0${sNum}`
                        )}
                      </span>
                      <div>
                        <strong>{label}</strong>
                        <small>{sub}</small>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="gc-roadmap-card">
                <div className="gc-roadmap-banner">
                  BIGGER BUSINESSES
                  <br />
                  BRIGHTER TOMORROWS
                </div>
                <div className="gc-roadmap-pills">
                  <div>
                    <strong>SCALE</strong>
                    <small>Expand Globally</small>
                  </div>
                  <div>
                    <strong>GROW</strong>
                    <small>Get Funding</small>
                  </div>
                  <div>
                    <strong>BUILD</strong>
                    <small>Stay Compliant</small>
                  </div>
                  <div>
                    <strong>START</strong>
                    <small>Idea to Reality</small>
                  </div>
                </div>
              </div>
            </div>

            <div className="gc-sidebar-divider">
              <span>Together Towards Sustainable Growth</span>
            </div>

            <div className="gc-pillar-list">
              <div className="gc-pillar-item">
                <span className="gc-pillar-icon" aria-hidden="true">
                  <MapPin size={12} />
                </span>
                <div>
                  <strong>Local Expertise</strong>
                  <small>Deep understanding of regional markets</small>
                </div>
              </div>
              <div className="gc-pillar-item">
                <span className="gc-pillar-icon" aria-hidden="true">
                  <ShieldCheck size={12} />
                </span>
                <div>
                  <strong>Trust &amp; Integrity</strong>
                  <small>Transparent and ethical advisory</small>
                </div>
              </div>
              <div className="gc-pillar-item">
                <span className="gc-pillar-icon" aria-hidden="true">
                  <TrendingUp size={12} />
                </span>
                <div>
                  <strong>Strategic Growth</strong>
                  <small>Driving sustainable success</small>
                </div>
              </div>
            </div>
          </div>

          <div className="gc-sidebar-trust-bar">
            <span>
              <ShieldCheck size={11} aria-hidden="true" /> 100% Secure
            </span>
            <span>|</span>
            <span>
              <Lock size={11} aria-hidden="true" /> No Spam
            </span>
            <span>|</span>
            <span>
              <Award size={11} aria-hidden="true" /> Expert Help
            </span>
          </div>
        </aside>

        {/* Right Interactive 4-Step Wizard */}
        <div className="gc-consult-main">
          {submitted ? (
            <div className="gc-consult-success">
              <div className="gc-success-icon" aria-hidden="true">
                <CheckCircle2 size={30} />
              </div>
              <h3 id={titleId}>You&apos;re All Set!</h3>
              <p>
                Thank you for reaching out to{" "}
                <strong>Growthora Advisory</strong>. Our senior consultant will
                review your requirement for{" "}
                <strong className="gc-highlight">{form.selectedNeed}</strong>{" "}
                and call you shortly.
              </p>
              <div className="gc-success-pill">
                ✓ Consultation request successfully submitted
              </div>
              <button
                type="button"
                className="gc-back-home-btn"
                onClick={() => {
                  setSubmitted(false);
                  setStep(1);
                  onClose();
                }}
              >
                <span>Back to Website</span>
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            </div>
          ) : (
            <>
              <div className="gc-progress-wrap">
                <div className="gc-progress-meta">
                  <span className="gc-step-label">STEP {step} OF 4</span>
                  <span className="gc-pct-label">{step * 25}% Complete</span>
                </div>
                <div className="gc-progress-track" aria-hidden="true">
                  <div
                    className="gc-progress-fill"
                    style={{ width: `${step * 25}%` }}
                  />
                </div>
              </div>

              <div className="gc-step-body">
                {step === 1 && (
                  <div>
                    <h3 id={titleId} className="gc-step-title">
                      How can Growthora help your business?
                    </h3>
                    <p className="gc-step-subtitle">
                      Choose the area where you need expert guidance.
                    </p>
                    <div className="gc-needs-grid">
                      {CONSULT_NEEDS.map((need) => {
                        const Icon = need.icon;
                        const active = form.selectedNeed === need.title;
                        return (
                          <button
                            key={need.title}
                            type="button"
                            aria-pressed={active}
                            onClick={() =>
                              setForm((f) => ({
                                ...f,
                                selectedNeed: need.title,
                              }))
                            }
                            className={`gc-need-card${active ? " is-active" : ""}`}
                          >
                            <span
                              className="gc-need-icon"
                              style={{ background: need.bg, color: need.color }}
                              aria-hidden="true"
                            >
                              <Icon size={15} />
                            </span>
                            <strong>{need.title}</strong>
                            <span>{need.desc}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <h3 id={titleId} className="gc-step-title">
                      Tell us about your business
                    </h3>
                    <p className="gc-step-subtitle">
                      A few details will help us recommend the right Growthora
                      solution.
                    </p>

                    <div className="gc-field-group">
                      <span className="gc-field-label">Business Stage</span>
                      <div className="gc-pill-row">
                        {CONSULT_STAGES.map((st) => {
                          const Icon = st.icon;
                          const active = form.businessStage === st.label;
                          return (
                            <button
                              key={st.label}
                              type="button"
                              aria-pressed={active}
                              onClick={() =>
                                setForm((f) => ({
                                  ...f,
                                  businessStage: st.label,
                                }))
                              }
                              className={`gc-chip-btn${active ? " is-active" : ""}`}
                            >
                              <Icon size={12} aria-hidden="true" />
                              <span>{st.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="gc-field-group">
                      <span className="gc-field-label">Business Type</span>
                      <div className="gc-pill-row">
                        {CONSULT_TYPES.map((tp) => {
                          const Icon = tp.icon;
                          const active = form.businessType === tp.label;
                          return (
                            <button
                              key={tp.label}
                              type="button"
                              aria-pressed={active}
                              onClick={() =>
                                setForm((f) => ({
                                  ...f,
                                  businessType: tp.label,
                                }))
                              }
                              className={`gc-chip-btn${active ? " is-active" : ""}`}
                            >
                              <Icon size={12} aria-hidden="true" />
                              <span>{tp.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="gc-field-group">
                      <span className="gc-field-label">Annual Turnover</span>
                      <div className="gc-pill-row">
                        {CONSULT_TURNOVERS.map((tv) => {
                          const active = form.turnover === tv;
                          return (
                            <button
                              key={tv}
                              type="button"
                              aria-pressed={active}
                              onClick={() =>
                                setForm((f) => ({ ...f, turnover: tv }))
                              }
                              className={`gc-chip-btn${active ? " is-active" : ""}`}
                            >
                              <span>{tv}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div>
                    <h3 id={titleId} className="gc-step-title">
                      What is your current requirement?
                    </h3>
                    <p className="gc-step-subtitle">
                      Select what you would like our advisory team to help you
                      achieve.
                    </p>
                    <div className="gc-req-grid">
                      {CONSULT_REQUIREMENTS.map((req) => {
                        const Icon = req.icon;
                        const active = form.requirement === req.title;
                        return (
                          <button
                            key={req.title}
                            type="button"
                            aria-pressed={active}
                            onClick={() =>
                              setForm((f) => ({
                                ...f,
                                requirement: req.title,
                              }))
                            }
                            className={`gc-req-item${active ? " is-active" : ""}`}
                          >
                            <span
                              className="gc-req-icon"
                              style={{ background: req.bg, color: req.color }}
                              aria-hidden="true"
                            >
                              <Icon size={13} />
                            </span>
                            <span className="gc-req-text">{req.title}</span>
                            {active && (
                              <Check
                                size={14}
                                strokeWidth={2.5}
                                className="gc-req-check"
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div>
                    <h3 id={titleId} className="gc-step-title">
                      Where should we send your consultation details?
                    </h3>
                    <p className="gc-step-subtitle">
                      Our advisor will review your requirements and contact you
                      with the right next steps.
                    </p>
                    {error && (
                      <div className="gc-form-error" role="alert">
                        {error}
                      </div>
                    )}
                    <form
                      id="consultation-wizard-form"
                      onSubmit={handleSubmit}
                      className="gc-wizard-form"
                    >
                      <div className="gc-form-grid">
                        <label className="gc-input-block">
                          <span>Full Name *</span>
                          <div className="gc-input-box">
                            <User size={14} aria-hidden="true" />
                            <input
                              type="text"
                              required
                              placeholder="Enter your full name"
                              value={form.fullName}
                              onChange={(e) =>
                                setForm((f) => ({
                                  ...f,
                                  fullName: e.target.value,
                                }))
                              }
                            />
                          </div>
                        </label>

                        <label className="gc-input-block">
                          <span>Mobile Number *</span>
                          <div className="gc-input-box">
                            <strong className="gc-prefix">+91</strong>
                            <input
                              type="tel"
                              required
                              placeholder="98765 43210"
                              value={form.phone}
                              onChange={(e) =>
                                setForm((f) => ({
                                  ...f,
                                  phone: e.target.value,
                                }))
                              }
                            />
                          </div>
                        </label>

                        <label className="gc-input-block">
                          <span>Email Address *</span>
                          <div className="gc-input-box">
                            <Mail size={14} aria-hidden="true" />
                            <input
                              type="email"
                              required
                              placeholder="you@company.com"
                              value={form.email}
                              onChange={(e) =>
                                setForm((f) => ({
                                  ...f,
                                  email: e.target.value,
                                }))
                              }
                            />
                          </div>
                        </label>

                        <label className="gc-input-block">
                          <span>City *</span>
                          <div className="gc-input-box">
                            <MapPin size={14} aria-hidden="true" />
                            <input
                              type="text"
                              required
                              placeholder="Your city"
                              value={form.city}
                              onChange={(e) =>
                                setForm((f) => ({
                                  ...f,
                                  city: e.target.value,
                                }))
                              }
                            />
                          </div>
                        </label>
                      </div>

                      <label className="gc-input-block">
                        <span>Company / Business Name (Optional)</span>
                        <div className="gc-input-box">
                          <Building2 size={14} aria-hidden="true" />
                          <input
                            type="text"
                            placeholder="Your company name (optional)"
                            value={form.companyName}
                            onChange={(e) =>
                              setForm((f) => ({
                                ...f,
                                companyName: e.target.value,
                              }))
                            }
                          />
                        </div>
                      </label>

                      <label className="gc-agree-row">
                        <input
                          type="checkbox"
                          checked={form.agreed}
                          onChange={(e) =>
                            setForm((f) => ({
                              ...f,
                              agreed: e.target.checked,
                            }))
                          }
                        />
                        <span>
                          I agree to be contacted by Growthora Advisory
                          regarding my consultation enquiry.
                        </span>
                      </label>
                    </form>
                  </div>
                )}
              </div>

              <div className="gc-wizard-footer">
                <div className="gc-footer-badges">
                  <span className="gc-sec-tag">
                    <ShieldCheck size={12} aria-hidden="true" /> 100% Secure
                  </span>
                  <span>•</span>
                  <span>No Spam</span>
                  <span>•</span>
                  <span>Free Advisory</span>
                </div>

                <div className="gc-footer-actions">
                  {step > 1 && (
                    <button
                      type="button"
                      className="gc-btn-back"
                      onClick={() => setStep((s) => Math.max(1, s - 1))}
                    >
                      <ArrowLeft size={14} aria-hidden="true" />
                      <span>Back</span>
                    </button>
                  )}

                  {step < 4 ? (
                    <button
                      type="button"
                      disabled={!canProceed()}
                      className="gc-btn-next"
                      onClick={() => setStep((s) => Math.min(4, s + 1))}
                    >
                      <span>Continue</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      form="consultation-wizard-form"
                      disabled={!canProceed()}
                      className="gc-btn-next"
                    >
                      <span>Get Free Consultation</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </dialog>
  );
}

export function EligibilityMatchDialog({ isOpen, onClose }) {
  const titleId = useId();
  const formId = useId();
  const dialogRef = useNativeDialog(isOpen, onClose);
  const [eligForm, setEligForm] = useState({
    businessName: "",
    entityType: ENTITY_TYPES[0],
    sector: SECTOR_OPTIONS[0],
    turnover: TURNOVER_OPTIONS[2],
    phone: "",
  });
  const [eligError, setEligError] = useState("");
  const [eligResult, setEligResult] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanedPhone = eligForm.phone.replace(/\D/g, "");
    if (!eligForm.businessName.trim()) {
      setEligError("Please enter your business name.");
      return;
    }
    if (cleanedPhone.length < 10) {
      setEligError("Please enter a valid 10-digit mobile number.");
      return;
    }
    setEligError("");
    const matches = computeEligibilityMatch(eligForm);
    setEligResult({
      businessName: eligForm.businessName.trim(),
      entityType: eligForm.entityType,
      sector: eligForm.sector,
      turnover: eligForm.turnover,
      matches,
    });
  };

  return (
    <dialog
      ref={dialogRef}
      className="ss-dialog ss-elig-dialog"
      closedby="any"
      aria-labelledby={titleId}
    >
      <div className="ss-dialog-body ss-elig-dialog-body">
        <div className="ss-elig-dialog-top">
          <div className="ss-elig-card-header" style={{ marginBottom: 0 }}>
            <h2 id={titleId} className="ss-elig-form-title">
              Check Your Business Eligibility
            </h2>
            <p className="ss-elig-form-desc">
              Find the right government funding scheme, subsidy, or compliance
              pathway for your business.
            </p>
          </div>

          <div className="ss-elig-dialog-actions-top">
            <div className="ss-elig-dialog-badge" aria-hidden="true">
              <b>30</b>
              <span>
                Min Free
                <br />
                Consult
              </span>
            </div>
            <button
              type="button"
              className="ss-dialog-close"
              aria-label="Close eligibility check dialog"
              onClick={onClose}
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="ss-form-grid">
            <div className="ss-form-field">
              <label htmlFor={`${formId}-biz`} className="ss-form-label">
                Business Name <span className="ss-required-mark">*</span>
              </label>
              <input
                id={`${formId}-biz`}
                type="text"
                required
                autoComplete="organization"
                placeholder="e.g. Apex Industries"
                value={eligForm.businessName}
                onChange={(e) =>
                  setEligForm((f) => ({ ...f, businessName: e.target.value }))
                }
              />
            </div>

            <div className="ss-form-field">
              <label htmlFor={`${formId}-entity`} className="ss-form-label">
                Entity Type <span className="ss-required-mark">*</span>
              </label>
              <div className="ss-select-wrap">
                <select
                  id={`${formId}-entity`}
                  value={eligForm.entityType}
                  onChange={(e) =>
                    setEligForm((f) => ({ ...f, entityType: e.target.value }))
                  }
                >
                  {ENTITY_TYPES.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="ss-form-field">
              <label htmlFor={`${formId}-sector`} className="ss-form-label">
                Primary Sector <span className="ss-required-mark">*</span>
              </label>
              <div className="ss-select-wrap">
                <select
                  id={`${formId}-sector`}
                  value={eligForm.sector}
                  onChange={(e) =>
                    setEligForm((f) => ({ ...f, sector: e.target.value }))
                  }
                >
                  {SECTOR_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="ss-form-field">
              <label htmlFor={`${formId}-turnover`} className="ss-form-label">
                Annual Turnover <span className="ss-required-mark">*</span>
              </label>
              <div className="ss-select-wrap">
                <select
                  id={`${formId}-turnover`}
                  value={eligForm.turnover}
                  onChange={(e) =>
                    setEligForm((f) => ({ ...f, turnover: e.target.value }))
                  }
                >
                  {TURNOVER_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="ss-form-field ss-grid-full">
              <label htmlFor={`${formId}-phone`} className="ss-form-label">
                Mobile Number (for report delivery){" "}
                <span className="ss-required-mark">*</span>
              </label>
              <input
                id={`${formId}-phone`}
                type="tel"
                inputMode="numeric"
                maxLength={10}
                required
                pattern="[6-9][0-9]{9}"
                autoComplete="tel-national"
                placeholder="10-digit mobile number"
                value={eligForm.phone}
                onChange={(e) =>
                  setEligForm((f) => ({ ...f, phone: e.target.value }))
                }
              />
            </div>
          </div>

          {eligError && (
            <p
              role="alert"
              style={{
                color: "#dc2626",
                fontSize: "13px",
                fontWeight: 600,
                margin: "10px 0 0",
              }}
            >
              {eligError}
            </p>
          )}

          <div className="ss-form-actions">
            <a
              href="tel:18004102598"
              className="ss-btn-back"
              style={{
                background: "none",
                border: "none",
                color: "#70278D",
                fontSize: "13px",
                fontWeight: 600,
                cursor: "pointer",
                padding: 0,
                textDecoration: "none",
              }}
            >
              Talk to Advisor Instead
            </a>

            <button
              type="submit"
              className="ss-hero-btn-primary"
              style={{
                padding: "12px 24px",
                fontSize: "14px",
                borderRadius: "10px",
              }}
            >
              <span>Run Eligibility Match</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>

          {eligResult && (
            <div
              className="ss-elig-result-card"
              role="status"
              aria-live="polite"
            >
              <h4>
                Matched Schemes for {eligResult.businessName} (
                {eligResult.entityType})
              </h4>
              <ul>
                {eligResult.matches.map((m) => (
                  <li key={m.name}>
                    <strong>{m.name}</strong> — {m.cap} ({m.fit})
                  </li>
                ))}
              </ul>
              <a
                href={`https://wa.me/919005427979?text=${encodeURIComponent(
                  `Hi Growthora, I ran an eligibility check for ${eligResult.businessName} (${eligResult.entityType}, ${eligResult.sector}, ${eligResult.turnover}). Please share my detailed roadmap.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="ss-hero-btn-primary"
                style={{
                  padding: "10px 18px",
                  fontSize: "13px",
                  borderRadius: "10px",
                  display: "inline-flex",
                }}
              >
                <span>Get Full Roadmap on WhatsApp</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          )}

          <div
            style={{
              marginTop: "16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "16px",
              fontSize: "11px",
              color: "#777",
            }}
          >
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: "4px",
              }}
            >
              <ShieldCheck size={14} color="#16A34A" aria-hidden="true" />{" "}
              100% Free &amp; Confidential
            </span>
            <span>•</span>
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: "4px",
              }}
            >
              <Sparkles size={14} color="#F26522" aria-hidden="true" /> 100+
              Schemes Mapped
            </span>
          </div>
        </form>
      </div>
    </dialog>
  );
}
