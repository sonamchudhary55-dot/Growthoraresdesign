import { useId, useState } from "react";
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone, Send } from "lucide-react";
import { GROWTHORA_BASE, GROWTHORA_OFFICES } from "../sections/successStoriesCatalog";
import "./GrowthoraFooter.css";

const SERVICE_LINKS = [
  ["Registration", "/services/registration"],
  ["Finance & Funding", "/services/finance-funding"],
  ["Certifications", "/services/certifications"],
  ["Branding", "/services/branding"],
  ["Operations", "/services/operations"],
  ["Legal & CA", "/services/legal-ca"],
  ["MSME Benefits", "/services/msme-benefits"],
  ["IPO & Valuation", "/services/ipo"],
];

const SCHEME_LINKS = [
  ["PMEGP", "/schemes/pmegp"],
  ["Mudra Loan", "/schemes/mudra-loan"],
  ["CGTMSE", "/schemes/cgtmse"],
  ["Startup India", "/schemes/startup-india-seed-fund"],
  ["Stand-Up India", "/schemes/standup-india"],
  ["CLCSS / ZED", "/schemes/zed-scheme"],
  ["NIDHI Schemes", "/schemes/nidhi-prayas"],
];

const COMPANY_LINKS = [
  ["About", "/about"],
  ["Success Stories", "/success-stories"],
  ["Growthora Insights", "/growthora-insights"],
  ["Blogs", "/blog"],
  ["Business Suchna", "/business-suchna"],
  ["Careers", "/careers"],
  ["Contact", "/contact"],
  ["Case Studies", "/case-studies"],
  ["Company Profile (PDF)", "/company-profile.pdf"],
];

const OFFICE_CARDS = [
  {
    city: "Ahmedabad",
    img: `${GROWTHORA_BASE}/ahemdabad.webp`,
    address: GROWTHORA_OFFICES[0].address,
  },
  {
    city: "Jaipur",
    img: `${GROWTHORA_BASE}/jaipur.webp`,
    address: GROWTHORA_OFFICES[1].address,
  },
  {
    city: "Bengaluru",
    img: `${GROWTHORA_BASE}/benglore.webp`,
    address: GROWTHORA_OFFICES[2].address,
  },
  {
    city: "Pune",
    img: `${GROWTHORA_BASE}/pune.webp`,
    address: GROWTHORA_OFFICES[3].address,
  },
  {
    city: "Chennai",
    img: `${GROWTHORA_BASE}/chennai.webp`,
    address: GROWTHORA_OFFICES[4].address,
  },
];

const MAP_PINS = [
  ["jaipur", "Jaipur", GROWTHORA_OFFICES[1].address],
  ["ahmedabad", "Ahmedabad", GROWTHORA_OFFICES[0].address],
  ["pune", "Pune", GROWTHORA_OFFICES[3].address],
  ["bengaluru", "Bengaluru", GROWTHORA_OFFICES[2].address],
  ["chennai", "Chennai", GROWTHORA_OFFICES[4].address],
];

/** Shared Growthora Advisory website footer matching growthoraadvisory.com. */
export default function GrowthoraFooter() {
  const formId = useId();
  const [newsletterMsg, setNewsletterMsg] = useState("");
  const [newsletterEmail, setNewsletterEmail] = useState("");

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    const cleaned = newsletterEmail.trim();
    if (!cleaned) return;
    setNewsletterMsg(`Subscribed ${cleaned} successfully.`);
    setNewsletterEmail("");
  };

  return (
    <footer className="premium-footer">
      <div className="premium-footer-top">
        <div className="premium-footer-grid">
          <div className="footer-brand-section">
            <a
              aria-label="Growthora Home"
              href={GROWTHORA_BASE}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                alt="Growthora"
                loading="lazy"
                width="180"
                height="50"
                className="footer-brand-logo"
                src={`${GROWTHORA_BASE}/logofooter.png`}
              />
            </a>
            <h3 className="footer-tagline">
              “From Enterprises
              <br />
              to a Stronger Tomorrow”
            </h3>
            <p className="footer-desc">
              Your trusted partner for business growth, government schemes,
              funding, compliance and end-to-end business support.
            </p>
          </div>

          <div className="footer-links-col">
            <h4>Our Services</h4>
            <ul className="footer-links-list">
              {SERVICE_LINKS.map(([label, path]) => (
                <li key={path}>
                  <a
                    href={`${GROWTHORA_BASE}${path}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {label}
                    <ArrowRight size={14} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-links-col">
            <h4>Popular Schemes</h4>
            <ul className="footer-links-list">
              {SCHEME_LINKS.map(([label, path]) => (
                <li key={path}>
                  <a
                    href={`${GROWTHORA_BASE}${path}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {label}
                  </a>
                </li>
              ))}
              <li className="highlight-link">
                <a
                  href={`${GROWTHORA_BASE}/schemes`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View All Schemes
                  <ArrowRight size={14} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-links-col">
            <h4>Company</h4>
            <ul className="footer-links-list">
              {COMPANY_LINKS.map(([label, path]) => (
                <li key={path}>
                  <a
                    href={`${GROWTHORA_BASE}${path}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-contact-col">
            <h4>Get in Touch</h4>
            <a href="tel:+919005427979" className="contact-card">
              <div className="contact-icon-wrapper" aria-hidden="true">
                <Phone size={14} />
              </div>
              <div className="contact-info">
                <strong>+91 90054 27979</strong>
                <span>Direct Helpline</span>
              </div>
            </a>
            <a href="tel:18004102598" className="contact-card">
              <div className="contact-icon-wrapper" aria-hidden="true">
                <Phone size={14} />
              </div>
              <div className="contact-info">
                <strong>1800 410 2598</strong>
                <span>Toll-Free Number</span>
              </div>
            </a>
            <a href="mailto:info@growthoraadvisory.com" className="contact-card">
              <div className="contact-icon-wrapper" aria-hidden="true">
                <Mail size={14} />
              </div>
              <div className="contact-info">
                <strong>info@growthoraadvisory.com</strong>
              </div>
            </a>

            <h4 className="mt-6">Follow Us</h4>
            <div className="social-links">
              <a
                href="https://www.linkedin.com/company/growthora-advisory-private-limited/home/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon linkedin"
                aria-label="LinkedIn"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/growthora_advisory?stkn=MTVjejR6ODB0MGNrZw=="
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon instagram"
                aria-label="Instagram"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/share/1TdvSogAKd/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon facebook"
                aria-label="Facebook"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="footer-map-section">
            <div className="map-container">
              <div className="india-map-canvas">
                <img
                  src={`${GROWTHORA_BASE}/images/india_map.webp`}
                  alt="India Map"
                  loading="lazy"
                  className="india-map-image"
                />
                {MAP_PINS.map(([slug, label, query]) => (
                  <a
                    key={slug}
                    className={`map-pin pin-${slug}`}
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label} office on Google Maps`}
                  >
                    <svg
                      className="map-pin-icon"
                      viewBox="0 0 24 30"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M12 0C7.58 0 4 3.58 4 8c0 5.25 8 13 8 13s8-7.75 8-13c0-4.42-3.58-8-8-8zm0 11.5c-1.93 0-3.5-1.57-3.5-3.5S10.07 4.5 12 4.5 15.5 6.07 15.5 8 13.93 11.5 12 11.5z"
                        fill="#ea580c"
                      />
                      <circle cx="12" cy="8" r="3.5" fill="#fff" />
                    </svg>
                    <div className="map-pin-shadow" aria-hidden="true" />
                    <span>{label}</span>
                  </a>
                ))}
                <svg
                  className="map-connections"
                  width="100%"
                  height="100%"
                  viewBox="0 0 1000 1050"
                  aria-hidden="true"
                >
                  <path
                    d="M 332 415.5 C 278 432.0375, 269 487.1625, 242 525.75 C 264.2 545.4375, 267.9 611.0625, 279 657 C 340.8 680.94, 351.1 760.74, 382 816.6 C 425.2 814.08, 432.4 805.68, 454 799.8"
                    fill="none"
                    stroke="#ea580c"
                    strokeWidth="5.5"
                    strokeLinecap="round"
                    opacity="0.9"
                  />
                </svg>
              </div>

              <div className="map-copy" aria-hidden="true">
                <div className="pan-india-badge">
                  <div className="badge-arrow">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M7 17C10.5 13.5 15.5 10 20 8"
                        stroke="#ea580c"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                      <path
                        d="M14 7.5L20.5 7.5L20.5 14"
                        stroke="#ea580c"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <span>
                    Pan India
                    <br />
                    Support
                  </span>
                </div>
                <h3 className="map-caption">
                  Expanding
                  <br />
                  Opportunities
                  <br />
                  Across India
                </h3>
              </div>
            </div>
            <div className="skyline-layer" aria-hidden="true" />
          </div>
        </div>

        <div className="footer-middle-section">
          <div className="newsletter-card">
            <div className="newsletter-icon" aria-hidden="true">
              <Send size={20} stroke="#fff" />
            </div>
            <div className="newsletter-content">
              <h3>
                Stay Updated With
                <br />
                New Opportunities
              </h3>
              <p>
                Get the latest schemes, funding updates
                <br />
                and business insights directly in your inbox.
              </p>
              <form className="newsletter-form" onSubmit={handleNewsletterSubmit}>
                <label htmlFor={`${formId}-news`} className="gf-sr-only">
                  Email address
                </label>
                <input
                  id={`${formId}-news`}
                  type="email"
                  name="newsletterEmail"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  autoComplete="email"
                  autocorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                />
                <button type="submit" aria-label="Subscribe to newsletter">
                  <ArrowRight size={18} aria-hidden="true" />
                </button>
              </form>
              {newsletterMsg && (
                <p className="gf-news-ok" role="status">
                  {newsletterMsg}
                </p>
              )}
              <label className="newsletter-consent">
                <input type="checkbox" defaultChecked />
                <span>I agree to receive important updates from Growthora.</span>
              </label>
            </div>
          </div>

          <div className="offices-section">
            <div className="offices-header-row">
              <h4>Our Offices</h4>
            </div>
            <div className="offices-grid">
              {OFFICE_CARDS.map((off) => (
                <a
                  key={off.city}
                  className="office-card"
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(off.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="office-image">
                    <img
                      alt={`${off.city} Office`}
                      loading="lazy"
                      width="300"
                      height="180"
                      src={off.img}
                    />
                  </div>
                  <div className="office-details">
                    <div className="office-header">
                      <h5>{off.city}</h5>
                      <ArrowUpRight size={16} className="ext-icon" aria-hidden="true" />
                    </div>
                    <p>
                      <MapPin size={14} aria-hidden="true" /> {off.address}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="hindi-bottom-tagline-wrapper">
          <h3 className="hindi-bottom-tagline" lang="hi">
            हम बढ़ाएँ आपका बिज़नेस
          </h3>
        </div>
      </div>

      <div className="premium-footer-bottom">
        <div className="legal-bar-container">
          <p>© 2026 Growthora Advisory Private Limited. All Rights Reserved.</p>
          <div className="legal-links">
            <a
              href={`${GROWTHORA_BASE}/legal/privacy-policy`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Privacy Policy
            </a>
            <a
              href={`${GROWTHORA_BASE}/legal/terms`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Terms &amp; Conditions
            </a>
            <a
              href={`${GROWTHORA_BASE}/legal/refund-policy`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Refund Policy
            </a>
            <a
              href={`${GROWTHORA_BASE}/sitemap.xml`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Sitemap
            </a>
          </div>
          <p className="designed-for">
            Designed for a Stronger Tomorrow <span className="orange-dash" />
          </p>
        </div>
      </div>
    </footer>
  );
}
