import { useEffect, useRef, useState } from 'react';
import growthDiagram from '../assets/growthora-digital-business-growth.webp';
import './BusinessGrowthSection.css';

const BENEFITS = [
  'Build a Strong Digital Presence',
  'Attract High-Quality Leads',
  'Improve Customer Engagement',
  'Automate and Scale Your Business',
];

export default function BusinessGrowthSection() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    if (
      typeof window === 'undefined' ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const scrollToServices = (e) => {
    e.preventDefault();
    const target =
      document.getElementById('svcGrid')?.closest('section') ||
      document.getElementById('svcGrid');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToConsultation = (e) => {
    e.preventDefault();
    const auditSection = document.getElementById('audit');
    if (auditSection) {
      auditSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.setTimeout(() => {
        const nameInput = document.getElementById('n');
        nameInput?.focus({ preventScroll: true });
      }, 450);
    }
  };

  return (
    <section
      ref={sectionRef}
      className={`bgs-section${isVisible ? ' is-visible' : ''}`}
      aria-labelledby="bgs-heading"
    >
      <svg className="bgs-deco bgs-deco-tr" viewBox="0 0 220 140" fill="none" aria-hidden="true">
        <path
          d="M20 -10C70 40 135 70 230 85"
          stroke="#FED7AA"
          strokeWidth="2"
          opacity="0.55"
        />
        <path
          d="M65 -15C110 25 165 50 235 60"
          stroke="#F97316"
          strokeWidth="1.5"
          opacity="0.22"
        />
      </svg>

      <div className="bgs-container">
        <div className="bgs-grid">
          <div className="bgs-intro">
            <span className="bgs-badge">
              <span className="bgs-badge-dot" aria-hidden="true" />
              YOUR DIGITAL GROWTH PARTNER
            </span>

            <h2 id="bgs-heading">
              How Growthora Helps Your{' '}
              <span className="bgs-accent">Business Grow</span>
            </h2>

            <p className="bgs-desc">
              From building your digital presence to attracting customers and
              automating business operations, Growthora Advisory provides
              integrated digital solutions designed to support sustainable
              business growth.
            </p>
          </div>

          <figure className="bgs-media">
            <img
              src={growthDiagram}
              alt="Growthora Advisory digital business growth solutions including website development, SEO, digital marketing, mobile apps, branding, e-commerce and business automation."
              width="1024"
              height="1024"
              loading="lazy"
              decoding="async"
            />
          </figure>

          <div className="bgs-details">
            <ul className="bgs-benefits">
              {BENEFITS.map((item) => (
                <li key={item}>
                  <span className="bgs-check" aria-hidden="true">
                    <svg
                      width="11"
                      height="11"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="bgs-actions">
              <a
                href="#svcGrid"
                className="bgs-btn bgs-btn-primary"
                onClick={scrollToServices}
                data-track="bgs_explore_services"
              >
                <span>Explore Our Services</span>
                <span className="bgs-btn-arrow" aria-hidden="true">&rarr;</span>
              </a>
              <a
                href="#audit"
                className="bgs-btn bgs-btn-secondary"
                onClick={scrollToConsultation}
                data-track="bgs_free_consultation"
              >
                Get a Free Consultation
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
