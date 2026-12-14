import { useEffect, useRef } from "react";
import { SERVICES } from "./data";
import { SERVICE_DETAILS } from "./serviceDetailsData";
import RelatedServices from "../components/RelatedServices";
import CustomSoftware3DHero from "../components/CustomSoftware3DHero";
import img1 from "../assets/website-dev-hero.png";
import img2 from "../assets/dm/imgg2.webp";
import img3 from "../assets/dm/imgg3.webp";
import img4 from "../assets/dm/imgg4.webp";
import img5 from "../assets/imgg5.webp";
import img6 from "../assets/imgg6.webp";
import img7 from "../assets/imgg7.webp";
import img8 from "../assets/imgg8.webp";
import img9 from "../assets/dm/imgg9.webp";
import img10 from "../assets/dm/imgg10.webp";
import img11 from "../assets/dm/Growthoraimg.webp";
import img12 from "../assets/consultant.webp";
import img13 from "../assets/img7.jpg";
import img14 from "../assets/img20.webp";
import whyWebImg from "../assets/why-growthora-web.jpg";
import whyBrainImg from "../assets/why-growthora-brain.jpg";
import whySeoCoreImg from "../assets/why-growthora-seo-core.png";
import whyDmCoreImg from "../assets/why-growthora-dm-core.png";
import whyMobileCoreImg from "../assets/why-growthora-mobile-core.webp";
import brandingHeroImg from "../assets/branding-graphic-hero.png";
import brandingWhyImg from "../assets/branding-graphic-why.png";
import whyBrandingCoreImg from "../assets/why-growthora-branding-core.png";
import ecommerceHeroImg from "../assets/ecommerce-hero.png";
import ecommerceWhyImg from "../assets/ecommerce-why.png";
import whyEcommerceCoreImg from "../assets/why-growthora-ecommerce-core.png";
import contentHeroImg from "../assets/content-creation-hero.png";
import contentWhyImg from "../assets/content-creation-why.png";
import whyContentCoreImg from "../assets/why-growthora-content-core.png";
import uiuxHeroImg from "../assets/uiux-hero.png";
import uiuxWhyImg from "../assets/uiux-why.png";
import whyUiuxCoreImg from "../assets/why-growthora-uiux-core.png";
import digitalConsultingHeroImg from "../assets/digital-consulting-hero.png";
import digitalConsultingWhyImg from "../assets/digital-consulting-why.png";
import whyConsultingCoreImg from "../assets/why-growthora-consulting-core.png";
import socialMediaHeroImg from "../assets/social-media-hero.png";
import socialMediaWhyImg from "../assets/social-media-why.png";
import whySocialCoreImg from "../assets/why-growthora-social-core.png";
import customSoftwareWhyImg from "../assets/custom-software-why.png";
import whyCustomCoreImg from "../assets/why-growthora-custom-core.png";
import "./ServiceDetailPage.css";

const HERO_PHOTOS = [img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11, img12, img13, img14];
const HERO_PHOTOS_BY_TITLE = {
  "Branding & Graphic Design": brandingHeroImg,
  "UI/UX Design": uiuxHeroImg,
  "E-Commerce Solutions": ecommerceHeroImg,
  "Custom Software": img9,
  "Social Media Management": socialMediaHeroImg,
  "Content Creation": contentHeroImg,
  "Digital Consulting": digitalConsultingHeroImg,
};
const WHY_PHOTOS = [whyWebImg, img9, img10, img11, img12, img13, img14, img1, img2, img3, img4, img5, img6, img7];
const WHY_PHOTOS_BY_TITLE = {
  "Branding & Graphic Design": brandingWhyImg,
  "UI/UX Design": uiuxWhyImg,
  "E-Commerce Solutions": ecommerceWhyImg,
  "Custom Software": customSoftwareWhyImg,
  "Social Media Management": socialMediaWhyImg,
  "Content Creation": contentWhyImg,
  "Digital Consulting": digitalConsultingWhyImg,
};
const CORE_PHOTOS = {
  "SEO & Organic Growth": whySeoCoreImg,
  "SEO Services": whySeoCoreImg,
  "Digital Marketing": whyDmCoreImg,
  "Mobile App Development": whyMobileCoreImg,
  "Branding & Graphic Design": whyBrandingCoreImg,
  "UI/UX Design": whyUiuxCoreImg,
  "E-Commerce Solutions": whyEcommerceCoreImg,
  "Custom Software": whyCustomCoreImg,
  "Social Media Management": whySocialCoreImg,
  "Content Creation": whyContentCoreImg,
  "Digital Consulting": whyConsultingCoreImg,
};

export default function ServiceDetailPage({
  serviceKey,
  onSelectService,
}) {
  const rootRef = useRef(null);
  const idx = typeof serviceKey === "number" ? serviceKey : SERVICES.findIndex((x) => x.title === serviceKey);
  const base = idx >= 0 ? SERVICES[idx] : null;
  const title = typeof serviceKey === "string" ? serviceKey : (base?.title || SERVICES[0].title);
  const extra = SERVICE_DETAILS[title] || SERVICE_DETAILS["Website Development"];
  const s = base || { title, icon: SERVICES[2].icon, details: extra.tagline, points: extra.scope.slice(0, 3) };

  const hashIdx = title.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const photoIdx = (idx >= 0 ? idx : hashIdx) % HERO_PHOTOS.length;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const targets = root.querySelectorAll(".sdp-reveal");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-in"));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );
    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [serviceKey, title]);

  return (
    <div className="sdp" ref={rootRef}>
      <section className="sdp-hero">
        <div className="w sdp-hero-grid">
          <div>
            <span className="sdp-badge"><i className="sdp-badge-dot" aria-hidden="true" />GROWTHORA ADVISORY &middot; {s.title.toUpperCase()}</span>
            <h1>
              {s.title.includes(' ') ? (
                <>
                  <span>{s.title.slice(0, s.title.lastIndexOf(' '))}</span>
                  <span className="sdp-title-accent">{s.title.slice(s.title.lastIndexOf(' ') + 1)}</span>
                </>
              ) : (
                s.title
              )}
            </h1>
            <p className="sdp-lead">{extra.tagline}</p>
            <div className="sdp-tags">
              {extra.highlights.map((h) => (
                <span key={h}>{h}</span>
              ))}
            </div>
            <div className="sdp-actions">
              <a className="btn btn-or" href="#sdp-audit">
                Get a Free Consultation &rarr;
              </a>
              <a
                className="btn sdp-wa-btn"
                href={`https://wa.me/919005427979?text=${encodeURIComponent(
                  `Hi Growthora, I want to know more about ${s.title}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>

          <div
            className={`sdp-hero-media${
              s.title === "Custom Software" ? " sdp-hero-media-3d" : " sdp-float"
            }`}
          >
            {s.title === "Custom Software" ? (
              <CustomSoftware3DHero />
            ) : (
              <img
                className="sdp-hero-photo-full"
                src={HERO_PHOTOS_BY_TITLE[s.title] || HERO_PHOTOS[photoIdx]}
                alt={s.title}
              />
            )}
          </div>
        </div>
      </section>

      <section className="sdp-stats-strip">
        <div className="w sdp-stats-grid">
          <div className="sdp-stat"><b>190+</b><span>Indian Brands Scaled</span></div>
          <div className="sdp-stat"><b>3.4x</b><span>Average Client ROI</span></div>
          <div className="sdp-stat"><b>100%</b><span>Asset &amp; Account Ownership</span></div>
          <div className="sdp-stat"><b>0</b><span>Long-Term Lock-In Contracts</span></div>
        </div>
      </section>

      <section className="sdp-section sdp-reveal">
        <div className="w sdp-why-grid">
          <div className="sdp-why-media">
            <img
              src={WHY_PHOTOS_BY_TITLE[s.title] || WHY_PHOTOS[photoIdx]}
              alt={`Why Choose Growthora for ${s.title}`}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div>
            <span className="sdp-badge"><i className="sdp-badge-dot" aria-hidden="true" />SMART EXECUTION</span>
            <h2>How Growthora Powers Your <span className="sdp-title-accent">{s.title}</span></h2>
            <p className="sdp-sub">
              Every {s.title.toLowerCase()} project is engineered for speed, search visibility, and measurable lead
              conversion—without bloated retainers or guesswork.
            </p>
            <ul className="sdp-why-list">
              <li><b>Conversion-First Architecture:</b> Clear user journeys, fast load times, and frictionless enquiry flows.</li>
              <li><b>Data &amp; Tracking Ready:</b> GA4, Meta Pixel, and WhatsApp lead attribution configured from day one.</li>
              <li><b>Dedicated Growth Support:</b> Continuous optimisation and monthly performance reviews with your team.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="sdp-section sdp-alt sdp-reveal">
        <div className="w">
          <div className="sdp-sec-head-center">
            <h2>What&apos;s Included in {s.title}</h2>
            <p className="sdp-sub">
              Every engagement is structured around measurable enquiries, clean execution, and full transparency.
            </p>
          </div>
          <div className="sdp-scope-grid">
            {extra.scope.map((item, idx) => (
              <div key={item} className="sdp-scope-item">
                <b>0{idx + 1}</b>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sdp-section sdp-alt sdp-reveal">
        <div className="w">
          <div className="sdp-sec-head-center">
            <h2>How Growthora Delivers {s.title}</h2>
            <p className="sdp-sub">
              Built for Indian startups, MSMEs, and growing brands — transparent execution with measurable business outcomes.
            </p>
          </div>
          <div className="sdp-grid">
            {(extra.process || [
              ["Discovery & Audit", `We review your current ${s.title.toLowerCase()} setup and map the fastest wins.`],
              ["Custom Strategy", "A clear roadmap tailored to your budget, timeline, and business stage."],
              ["Execution & Launch", "Our team handles design, setup, tracking, and optimization under one roof."],
              ["Reporting & Scale", "Plain-language monthly reports focused on leads, enquiries, and ROI."],
            ]).map(([title, desc], idx) => (
              <div key={title} className="sdp-box">
                <span>0{idx + 1}</span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sdp-stats-strip">
        <div className="w sdp-stats-grid">
          <div className="sdp-stat"><b>190+</b><span>Indian Brands Scaled</span></div>
          <div className="sdp-stat"><b>3.4x</b><span>Average Client ROI</span></div>
          <div className="sdp-stat"><b>100%</b><span>Asset &amp; Account Ownership</span></div>
          <div className="sdp-stat"><b>0</b><span>Long-Term Lock-In Contracts</span></div>
        </div>
      </section>

      <section className="sdp-section sdp-reveal">
        <div className="w sdp-why-grid">
          <div className="sdp-why-media">
            <img
              src={CORE_PHOTOS[s.title] || whyBrainImg}
              alt={`${s.title} core at Growthora`}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div>
            <span className="sdp-badge"><i className="sdp-badge-dot" aria-hidden="true" />CORE FOUNDATION</span>
            <h2>{s.title} <span className="sdp-title-accent">Core</span></h2>
            <p className="sdp-sub">
              Every {s.title.toLowerCase()} project is engineered for speed, search visibility, and measurable lead
              conversion—without bloated retainers or guesswork.
            </p>
            <ul className="sdp-why-list">
              <li><b>Conversion-First Architecture:</b> Clear user journeys, fast load times, and frictionless enquiry flows.</li>
              <li><b>Data &amp; Tracking Ready:</b> GA4, Meta Pixel, and WhatsApp lead attribution configured from day one.</li>
              <li><b>Dedicated Growth Support:</b> Continuous optimisation and monthly performance reviews with your team.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="sdp-section sdp-alt sdp-reveal">
        <div className="w sdp-faq-grid">
          <div className="sdp-faq-intro">
            <span className="sdp-kicker">GOT QUESTIONS?</span>
            <h2>Frequently Asked Questions</h2>
            <p className="sdp-sub">
              Clear answers about timelines, ownership, and how Growthora delivers {s.title}.
            </p>
            <a
              className="sdp-faq-ask"
              href={`https://wa.me/919005427979?text=${encodeURIComponent(
                `Hi Growthora, I have a question about ${s.title}.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ask us directly on WhatsApp &rarr;
            </a>
          </div>
          <div className="sdp-faqs">
            {extra.faqs.map(([q, a], idx) => (
              <details key={q} open={idx === 0} className="sdp-faq-item">
                <summary>
                  <span className="sdp-faq-num">0{idx + 1}</span>
                  <span>{q}</span>
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <RelatedServices
        key={s.title}
        serviceKey={serviceKey}
        onSelectService={onSelectService}
      />

      <section id="sdp-audit" className="sdp-cta">
        <div className="w sdp-cta-box">
          <div className="sdp-cta-copy">
            <span className="sdp-kicker">FREE 30-MIN CONSULTATION</span>
            <h2>Ready to Start {s.title}?</h2>
            <p>Talk to our Jaipur team for a tailored roadmap and transparent quote—zero obligation.</p>
          </div>
          <div className="sdp-actions">
            <a className="btn btn-or" href="tel:+919005427979">
              Call +91 90054 27979
            </a>
            <a
              className="btn sdp-wa-btn"
              href={`https://wa.me/919005427979?text=${encodeURIComponent(
                `Hi Growthora, I would like a quote for ${s.title}.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
