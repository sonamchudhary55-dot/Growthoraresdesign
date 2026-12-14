import "./UpdatesTicker.css";

const liveUpdates = [
  {
    icon: "🔥",
    title: "90+ Govt Schemes:",
    desc: "Get Subsidy up to 35% on Project Cost under PMEGP & CGTMSE",
    cta: "Explore Schemes",
    href: "https://growthora.co.in/govtschemes",
  },
  {
    icon: "⚡",
    title: "Collateral-Free Loans:",
    desc: "Fast-track MSME & Startup Funding up to ₹5 Crore",
    cta: "Check Eligibility",
    href: "https://growthora.co.in/services/finance-funding",
  },
  {
    icon: "🏆",
    title: "Proven Track Record:",
    desc: "₹19+ Cr Funding Facilitated · 2,170+ Businesses Empowered",
    cta: "View Success Stories",
    href: "https://growthora.co.in/about",
  },
  {
    icon: "📜",
    title: "Compliance & Registrations:",
    desc: "Udyam, GST, ISO & Startup India Recognition",
    cta: "Register Now",
    href: "https://growthora.co.in/services/registration",
  },
  {
    icon: "💡",
    title: "Free Expert Consultation:",
    desc: "Speak with verified MSME & Growth Advisors today",
    cta: "Book Free Slot",
    href: "https://growthora.co.in/book-a-consultation",
  },
];

const breakingUpdates = [
  {
    source: "MSME Ministry",
    time: "15m ago",
    text: "PMEGP 2026 Revised Margin Money & Subsidy Disbursement Norms Released"
  },
  {
    source: "CGTMSE",
    time: "42m ago",
    text: "Collateral-Free Loan Guarantee Coverage Expanded to ₹10 Crore"
  },
  {
    source: "RBI",
    time: "1h ago",
    text: "MSME Priority Sector Lending Restructuring Window Extended"
  },
  {
    source: "GST Council",
    time: "Yesterday",
    text: "Late Fee Cap Relief for Turnover Under ₹5 Crore Notified"
  },
  {
    source: "Karnataka Govt",
    time: "Yesterday",
    text: "25% Industrial Machinery Capital Subsidy Window Open for MSMEs"
  },
  {
    source: "SIDBI",
    time: "2d ago",
    text: "6.5% Concessional Interest 4E Energy Efficiency Loans Live"
  }
];

function UpdatesTicker({ variant = "default" }) {
  if (variant === "suchna") {
    return (
      <section className="breaking-section" aria-label="Breaking Updates">
        <div className="breaking-inner">
          <div className="breaking-badge">
            <span className="breaking-ping-wrap" aria-hidden="true">
              <span className="breaking-ping" />
              <span className="breaking-dot-core" />
            </span>
            <span>BREAKING UPDATES</span>
          </div>

          <div className="breaking-track">
            <div className="breaking-content">
              {[...breakingUpdates, ...breakingUpdates].map((item, index) => (
                <div className="breaking-item" key={index}>
                  <span className="breaking-source">{item.source}</span>
                  <span className="breaking-time">({item.time})</span>
                  <span className="breaking-text">{item.text}</span>
                  <span className="breaking-sep" aria-hidden="true" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="updates-section" aria-label="Growthora Updates">
      <div className="updates-inner">
        <div className="updates-label">
          <span className="updates-ping-wrap" aria-hidden="true">
            <span className="updates-ping" />
            <span className="updates-dot-core" />
          </span>
          <span>UPDATES</span>
        </div>

        <div className="updates-track">
          <div className="updates-content">
            {[0, 1].map((dup) => (
              <div
                key={dup}
                className="updates-group"
                aria-hidden={dup === 1 ? "true" : undefined}
              >
                {liveUpdates.map((item, index) => (
                  <div className="update-item" key={`${dup}-${index}`}>
                    <span>{item.icon}</span>
                    <span className="update-title">{item.title}</span>
                    <span className="update-desc">{item.desc}</span>
                    <a
                      className="update-cta"
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={dup === 1 ? -1 : undefined}
                    >
                      <span>{item.cta}</span>
                      <span aria-hidden="true">→</span>
                    </a>
                    <span className="update-sep" aria-hidden="true">•</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default UpdatesTicker;