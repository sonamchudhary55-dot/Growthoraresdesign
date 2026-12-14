import { useId } from "react";
import founderCutout from "../assets/founder-hero-cutout.png";
import "./successStoriesExact.css";

export default function SuccessStoriesHero({ onJumpTo, onOpenTestimonials }) {
  const gradId = useId();

  const handleJump = (e, targetId) => {
    if (onJumpTo) {
      e?.preventDefault();
      onJumpTo(targetId);
    }
  };

  return (
    <section className="gh-hero" aria-labelledby="hero-title">
      <div className="gh-hero-sheet">
        <div className="gh-hero-inner">
          <h1 id="hero-title" className="gh-hero-title">
            Real Businesses.
            <br />
            <em>Real Growth.</em>
          </h1>

          <svg
            className="gh-deco gh-deco-star"
            aria-hidden="true"
            width="92"
            height="92"
            viewBox="0 0 100 100"
            fill="none"
            stroke="#f97128"
            strokeWidth="6"
            strokeLinecap="round"
          >
            <path d="M50 6V38M50 62V94M6 50H38M62 50H94M19 19L41 41M59 59L81 81M81 19L59 41M41 59L19 81" />
          </svg>

          <svg
            className="gh-deco gh-deco-rays"
            aria-hidden="true"
            width="48"
            height="56"
            viewBox="0 0 48 56"
            fill="none"
            stroke="#f97128"
            strokeWidth="6"
            strokeLinecap="round"
          >
            <path d="M6 18L24 6M14 32L42 28M10 45L32 52" />
          </svg>

          <div className="gh-side-left">
            <p className="gh-side-desc">
              From business challenges to measurable outcomes, discover how
              Growthora Advisory helps entrepreneurs unlock funding, compliance
              and sustainable growth.
            </p>
            <a
              href="#verified-register"
              className="gh-outline-btn"
              onClick={(e) => handleJump(e, "verified-register")}
            >
              Explore Success Stories
            </a>
          </div>

          <div className="gh-side-right">
            <div
              className="gh-growth-card"
              role="img"
              aria-label="Growthora client success growth chart rising steadily to 98%"
            >
              <div className="gh-growth-head">
                <span className="gh-growth-title">Client Growth</span>
                <span className="gh-growth-pill">+98% Rate</span>
              </div>

              <div className="gh-growth-chart-wrap">
                <div className="gh-growth-yaxis" aria-hidden="true">
                  <span>100%</span>
                  <span>75%</span>
                  <span>50%</span>
                  <span>25%</span>
                </div>

                <svg
                  className="gh-growth-svg"
                  viewBox="0 0 210 96"
                  fill="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient
                      id={`${gradId}-area`}
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="#FF6900" stopOpacity="0.34" />
                      <stop offset="70%" stopColor="#FF9A52" stopOpacity="0.12" />
                      <stop offset="100%" stopColor="#FFF6F0" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  <line x1="0" y1="12" x2="210" y2="12" className="gh-growth-grid" />
                  <line x1="0" y1="36" x2="210" y2="36" className="gh-growth-grid" />
                  <line x1="0" y1="60" x2="210" y2="60" className="gh-growth-grid" />
                  <line x1="0" y1="84" x2="210" y2="84" className="gh-growth-grid" />

                  <path
                    d="M6 80 C 30 78, 44 68, 66 56 C 82 47, 94 64, 112 52 C 130 40, 146 30, 166 28 C 180 26, 192 14, 202 10 L 202 92 L 6 92 Z"
                    fill={`url(#${gradId}-area)`}
                  />
                  <path
                    d="M6 80 C 30 78, 44 68, 66 56 C 82 47, 94 64, 112 52 C 130 40, 146 30, 166 28 C 180 26, 192 14, 202 10"
                    className="gh-growth-line-base"
                  />
                  <path
                    d="M6 80 C 30 78, 44 68, 66 56 C 82 47, 94 64, 112 52 C 130 40, 146 30, 166 28 C 180 26, 192 14, 202 10"
                    className="gh-growth-line"
                  />
                  <circle cx="202" cy="10" r="6" fill="#FFE6D6" className="gh-growth-peak-ring" />
                  <circle cx="202" cy="10" r="3.5" fill="#FF6900" className="gh-growth-peak-dot" />
                </svg>
              </div>
            </div>

            <div className="gh-side-stat-block">
              <div
                role="img"
                aria-label="Five out of five stars"
                className="gh-stars"
              >
                ★★★★★
              </div>
              <div className="gh-stat-num">2,137+</div>
              <div className="gh-stat-label">Businesses Supported</div>
            </div>
          </div>

          <div className="gh-stage">
            <div className="gh-stage-circle" aria-hidden="true" />
            <img
              src={founderCutout}
              alt="Smiling founder in a black blazer raising both fists"
              className="gh-founder-img"
              loading="eager"
            />
            <svg
              className="gh-deco gh-deco-arrow"
              aria-hidden="true"
              width="100"
              height="130"
              viewBox="0 0 100 130"
              fill="none"
              stroke="#31231f"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <path d="M62 6C20 26 6 66 34 72C60 76 54 44 34 56C12 74 30 106 82 112M68 99L84 112L67 123" />
            </svg>
            <div className="gh-cta-bar">
              <button
                type="button"
                className="gh-cta-primary"
                style={{ border: "none", cursor: "pointer", fontFamily: "inherit" }}
                onClick={() => {
                  if (onOpenTestimonials) {
                    onOpenTestimonials();
                  } else {
                    handleJump(null, "video-testimonials");
                  }
                }}
              >
                Watch Client Stories
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
