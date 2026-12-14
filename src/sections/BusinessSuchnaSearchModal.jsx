import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  SCHEME_CATEGORIES,
  getSchemesForModal,
  resolveInitialCategory,
} from "./suchnaCatalog";

export default function BusinessSuchnaSearchModal({
  initialQuery,
  formCriteria = null,
  onClose,
}) {
  const startCategory =
    (formCriteria?.businessType && SCHEME_CATEGORIES[formCriteria.businessType]
      ? formCriteria.businessType
      : resolveInitialCategory(initialQuery)) || "Manufacturing";

  const [activeCategory, setActiveCategory] = useState(() => startCategory);
  const [queryFilter, setQueryFilter] = useState(() =>
    formCriteria ? "" : initialQuery || ""
  );
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [requirement, setRequirement] = useState(() =>
    formCriteria
      ? `Eligibility Check: ${startCategory} | ${formCriteria.state || "All India"} | ${formCriteria.turnover || "Any Turnover"}`
      : initialQuery
        ? `Inquiry regarding ${initialQuery} Government Schemes`
        : `Inquiry for ${startCategory} Government Schemes`
  );
  const [formErr, setFormErr] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const catObj = SCHEME_CATEGORIES[activeCategory] || SCHEME_CATEGORIES.Manufacturing;
  const schemes = getSchemesForModal(activeCategory, queryFilter);
  const categories = Object.keys(SCHEME_CATEGORIES);

  const handleApplyClick = (schemeTitle, subsidy) => {
    setSubmitted(false);
    setFormErr("");
    setRequirement(`I want to apply for ${schemeTitle} (${catObj.categoryName}) - ${subsidy}`);
    const el = document.getElementById("bsn-modal-lead-form");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, "");
    if (!name.trim()) {
      setFormErr("Please enter your full name.");
      return;
    }
    if (digits.length < 10) {
      setFormErr("Please enter a valid 10-digit mobile number.");
      return;
    }
    setFormErr("");
    setSubmitted(true);
  };

  return createPortal(
    <div
      className="bsn-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bsn-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bsn-modal-card">
        <button
          type="button"
          className="bsn-modal-close"
          aria-label="Close Search Results"
          onClick={onClose}
        >
          ✕
        </button>

        <div className="bsn-modal-head">
          <span className="bsn-modal-emoji" aria-hidden="true">
            {catObj.icon}
          </span>
          <div>
            <h3 id="bsn-modal-title">{catObj.categoryName} MSME Schemes</h3>
            <p>{catObj.tagline}</p>
          </div>
        </div>

        <div className="bsn-modal-cats" role="tablist" aria-label="Scheme Categories">
          {categories.map((cName) => {
            const isActive = cName === activeCategory;
            const cInfo = SCHEME_CATEGORIES[cName];
            return (
              <button
                key={cName}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`bsn-modal-cat-pill ${isActive ? "is-active" : ""}`}
                onClick={() => {
                  setActiveCategory(cName);
                  setQueryFilter("");
                  setRequirement(`Inquiry for ${cName} Government Schemes`);
                }}
              >
                <span>{cInfo.icon}</span>
                <span>{cName}</span>
              </button>
            );
          })}
        </div>

        <div className="bsn-modal-meta">
          <span>
            Showing <strong>{schemes.length} verified schemes</strong> for{" "}
            {queryFilter ? `"${queryFilter}" (${catObj.categoryName})` : catObj.categoryName} in{" "}
            {formCriteria?.state || "All India"}
            {formCriteria?.turnover ? ` (${formCriteria.turnover})` : ""}
          </span>
          <span className="bsn-modal-updated">Updated for 2026</span>
        </div>

        <div className="bsn-modal-list">
          {schemes.map((sch, idx) => (
            <div className="bsn-scheme-card" key={`${activeCategory}-${idx}`}>
              <div className="bsn-scheme-badges">
                <span className={`bsn-scheme-badge tone-${sch.badgeTone || "amber"}`}>
                  {sch.badge}
                </span>
                <span className="bsn-scheme-subsidy">{sch.subsidy}</span>
              </div>

              <h4>{sch.title}</h4>
              <p className="bsn-scheme-desc">{sch.description}</p>

              <div className="bsn-scheme-benefits">
                <div className="bsn-benefits-lbl">Key Benefits:</div>
                <ul>
                  {sch.keyBenefits.map((b, bIdx) => (
                    <li key={bIdx}>
                      <span>✓</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bsn-scheme-foot">
                <span>{sch.officialMinistry}</span>
                <button
                  type="button"
                  onClick={() => handleApplyClick(sch.title, sch.subsidy)}
                >
                  Apply for this Scheme →
                </button>
              </div>
            </div>
          ))}
        </div>

        {submitted ? (
          <div className="bsn-modal-success">
            <div className="bsn-success-ico">🎉</div>
            <h4>Application Request Received!</h4>
            <p>
              Our senior {catObj.categoryName} scheme specialist will call you shortly on {phone}.
            </p>
          </div>
        ) : (
          <form id="bsn-modal-lead-form" className="bsn-modal-lead" onSubmit={handleSubmit}>
            <div className="bsn-lead-head">
              <strong>Apply with Growthora Expert Guidance:</strong>
              <span>Free Document Verification &amp; Eligibility Check</span>
            </div>
            {formErr && <p className="bsn-lead-err">{formErr}</p>}
            <div className="bsn-lead-grid">
              <input
                type="text"
                placeholder="Your Full Name *"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <input
                type="tel"
                placeholder="10-Digit Mobile Number *"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <input
              type="text"
              className="bsn-lead-req"
              placeholder="Scheme / Requirement details"
              value={requirement}
              onChange={(e) => setRequirement(e.target.value)}
            />
            <button type="submit" className="bsn-lead-submit">
              Get Free Eligibility Check &amp; Apply →
            </button>
          </form>
        )}
      </div>
    </div>,
    document.body
  );
}
