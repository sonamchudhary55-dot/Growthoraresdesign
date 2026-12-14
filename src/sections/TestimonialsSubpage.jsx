import { useCallback, useEffect, useRef } from "react";
import { Award, Handshake, Play, ArrowLeft, Star } from "lucide-react";
import {
  CLIENT_CUTOUTS,
  GROWTHORA_BASE,
  VIDEO_STORIES,
} from "./successStoriesCatalog";
import "./successStoriesExact.css";

const STAGE_W = 1280;
const STAGE_H = 680;
const LOOP_DURATION_SEC = 11.2;

// Full-width collage slots [x1, y1, x2, y2] in 1280x680 coordinate space
const CIRCLE_COLLAGE_BOXES = [
  [165, 48, 315, 208],
  [375, 74, 520, 232],
  [585, 42, 735, 202],
  [795, 70, 945, 230],
  [1005, 48, 1155, 208],
  [35, 195, 185, 355],
  [245, 230, 395, 390],
  [460, 212, 610, 372],
  [675, 224, 825, 384],
  [885, 205, 1035, 365],
  [1095, 198, 1245, 358],
  [135, 382, 285, 542],
  [345, 400, 495, 560],
  [555, 376, 705, 536],
  [765, 394, 915, 554],
  [975, 374, 1125, 534],
  [35, 495, 178, 645],
  [445, 512, 588, 658],
  [655, 504, 798, 650],
  [1102, 492, 1245, 642],
];

const COLLAGE_SCRIPT_WORDS = [
  ["Stories", 345, 44, -0.05],
  ["Founders", 92, 124, -0.11],
  ["Growth", 1192, 124, 0.1],
  ["Trust", 220, 405, -0.08],
  ["Scale", 1072, 412, 0.08],
  ["Funding", 275, 610, -0.06],
  ["MSMEs", 848, 615, 0.04],
  ["Verified", 988, 608, -0.04],
  ["India", 640, 206, 0.03],
];

// 20 unique Growthora clients with clean caption-free portraits
const UNIQUE_COLLAGE_CLIENTS = [
  { ...CLIENT_CUTOUTS[23], storyId: 2 }, // Yoshita Saxena (assets/23)
  { ...CLIENT_CUTOUTS[22], storyId: 3 }, // Pragnesh Thakkar (assets/22)
  { ...CLIENT_CUTOUTS[21], storyId: 11 }, // Avanta International (assets/21)
  { ...CLIENT_CUTOUTS[26], storyId: 5 }, // Neeraj Gupta (assets/26)
  { ...CLIENT_CUTOUTS[28], storyId: 6 }, // Gayatri (assets/28)
  { ...CLIENT_CUTOUTS[29], storyId: 4 }, // Web Gurumantra (assets/29)
  { ...CLIENT_CUTOUTS[30], storyId: 8 }, // Nexus Tech Innovations (assets/30)
  { ...CLIENT_CUTOUTS[31], storyId: 7 }, // Precision Engineering (assets/31)
  { ...CLIENT_CUTOUTS[24], storyId: 10 }, // Sakshi Sharma (assets/24)
  {
    photo: `${GROWTHORA_BASE}/testimonial/1.jpg`,
    cutoutClass: "cutout-raj-bw",
    storyId: 1,
  },
  {
    photo: `${GROWTHORA_BASE}/testimonial/24.png`,
    cutoutClass: "cutout-live-poster",
    storyId: 12,
  },
  {
    photo: `${GROWTHORA_BASE}/testimonial/13.png`,
    cutoutClass: "cutout-live-poster",
    storyId: 13,
  },
  {
    photo: `${GROWTHORA_BASE}/testimonial/14.png`,
    cutoutClass: "cutout-live-poster",
    storyId: 14,
  },
  {
    photo: `${GROWTHORA_BASE}/testimonial/15.png`,
    cutoutClass: "cutout-live-poster",
    storyId: 15,
  },
  {
    photo: `${GROWTHORA_BASE}/testimonial/25.png`,
    cutoutClass: "cutout-live-poster",
    storyId: 16,
  },
  {
    photo: `${GROWTHORA_BASE}/testimonial/18.webp`,
    cutoutClass: "cutout-live-poster",
    storyId: 18,
  },
  {
    photo: `${GROWTHORA_BASE}/testimonial/20.png`,
    cutoutClass: "cutout-live-poster",
    storyId: 20,
  },
  {
    photo: `${GROWTHORA_BASE}/testimonial/21.png`,
    cutoutClass: "cutout-live-poster",
    storyId: 21,
  },
  {
    photo: `${GROWTHORA_BASE}/testimonial/22.png`,
    cutoutClass: "cutout-live-poster",
    storyId: 22,
  },
  {
    photo: `${GROWTHORA_BASE}/testimonial/23.png`,
    cutoutClass: "cutout-live-poster",
    storyId: 17,
  },
];

const easeSmooth = (t) => {
  const clamped = Math.min(1, Math.max(0, t));
  return clamped * clamped * (3 - 2 * clamped);
};

export default function TestimonialsSubpage({ onOpenVideo }) {
  const cardRefs = useRef([]);
  const wordRefs = useRef([]);
  const rafRef = useRef(null);
  const startRef = useRef(0);

  const featuredCutout = CLIENT_CUTOUTS[26];
  const featured =
    VIDEO_STORIES.find((s) => s.id === 5) || VIDEO_STORIES[0];

  const handleOpenStory = (story, cutoutPhoto) => {
    if (!story) return;
    if (onOpenVideo) {
      onOpenVideo({
        ...story,
        photo: cutoutPhoto || story.photo,
      });
    }
  };

  const handleWatchFeatured = () => {
    if (onOpenVideo && featured) {
      onOpenVideo({
        ...featured,
        photo: featuredCutout?.photo || featured.photo,
      });
    }
  };

  const collageItems = CIRCLE_COLLAGE_BOXES.map((box, i) => {
    const cutout = UNIQUE_COLLAGE_CLIENTS[i];
    const story =
      VIDEO_STORIES.find((s) => s.id === cutout.storyId) || VIDEO_STORIES[0];
    return { box, cutout, story, idx: i };
  });

  const startLoopAnimation = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    startRef.current = 0;

    const frame = (now) => {
      if (!startRef.current) startRef.current = now;
      const elapsed = (now - startRef.current) / 1000;
      const t = elapsed % LOOP_DURATION_SEC;
      const loopFade =
        t > 10.2 ? 1 - easeSmooth((t - 10.2) / 0.85) : 1;

      CIRCLE_COLLAGE_BOXES.forEach((q, i) => {
        const el = cardRefs.current[i];
        if (!el) return;
        const a = easeSmooth((t - i * 0.04) / 0.55) * loopFade;
        if (a <= 0.01) {
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
          return;
        }
        el.style.pointerEvents = "auto";
        const R = i < 13 ? 235 : i < 19 ? 116 : 0;
        const ang =
          2 * Math.PI * (i < 13 ? i / 13 : i < 19 ? (i - 13) / 6 : 0) +
          0.95 * Math.min(t, 4.0);
        const k = easeSmooth((t - 3.6 - i * 0.055) / 1.45);
        const rx = 640 + R * Math.cos(ang);
        const ry = 340 + R * Math.sin(ang);
        const cx = rx + ((q[0] + q[2]) / 2 - rx) * k;
        const cy = ry + ((q[1] + q[3]) / 2 - ry) * k;
        const s = (0.68 + 0.32 * k) * (0.3 + 0.7 * a);
        const w = (q[2] - q[0]) * s;
        const h = (q[3] - q[1]) * s;

        el.style.opacity = String(a);
        el.style.left = `${(cx / STAGE_W) * 100}%`;
        el.style.top = `${(cy / STAGE_H) * 100}%`;
        el.style.width = `${(w / STAGE_W) * 100}%`;
        el.style.height = `${(h / STAGE_H) * 100}%`;
      });

      COLLAGE_SCRIPT_WORDS.forEach(([, , , rot], i) => {
        const el = wordRefs.current[i];
        if (!el) return;
        const alpha = easeSmooth((t - 5.2 - i * 0.14) / 0.65) * loopFade;
        el.style.opacity = String(alpha);
        el.style.transform = `translate(-50%, -50%) rotate(${rot}rad)`;
      });

      rafRef.current = requestAnimationFrame(frame);
    };

    rafRef.current = requestAnimationFrame(frame);
  }, []);

  useEffect(() => {
    startLoopAnimation();
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [startLoopAnimation]);

  return (
    <div className="at-page">
      {/* Light White Hero with Black/Orange typography & upright portrait */}
      <section className="at-hero" aria-labelledby="at-hero-title">
        <div className="at-container">
          <div className="at-hero-grid">
            <div className="at-hero-content">
              <div className="at-kicker">
                <span className="at-kicker-dot" aria-hidden="true" />
                Verified Client Experiences
              </div>

              <h1 id="at-hero-title" className="at-hero-title">
                Real Voices.
                <span>Real Growth.</span>
              </h1>

              <p className="at-hero-copy">
                Watch entrepreneurs and business owners share their Growthora
                journey, from the first consultation to registrations,
                certifications, funding, and measurable business progress.
              </p>

              <div className="at-hero-actions">
                <button
                  type="button"
                  className="at-primary-action"
                  onClick={handleWatchFeatured}
                >
                  <span className="at-primary-play" aria-hidden="true">
                    <Play size={15} fill="currentColor" />
                  </span>
                  Watch Featured Story
                  <ArrowLeft
                    size={16}
                    className="at-action-arrow"
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  className="at-secondary-action"
                  onClick={() => {
                    document
                      .querySelector(".at-testimonials-section")
                      ?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                >
                  <span className="at-secondary-play" aria-hidden="true">
                    <Play size={13} fill="currentColor" />
                  </span>
                  Explore Success Stories
                </button>
              </div>

              <div className="at-hero-stats">
                <div className="at-hero-stat">
                  <Handshake size={27} aria-hidden="true" />
                  <div>
                    <strong>2,137+</strong>
                    <span>Businesses Supported</span>
                  </div>
                </div>

                <div className="at-hero-stat">
                  <Award size={27} aria-hidden="true" />
                  <div>
                    <strong>98%</strong>
                    <span>Success Rate</span>
                  </div>
                </div>

                <div className="at-hero-stat">
                  <Star size={27} aria-hidden="true" />
                  <div>
                    <strong>500+</strong>
                    <span>Verified Reviews</span>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="at-hero-stage"
              aria-label="Featured client testimonial"
            >
              <div className="at-trust-bubble">
                <span className="at-trust-quote" aria-hidden="true">
                  “
                </span>
                <div>
                  <strong>Trusted by 2,137+</strong>
                  <span>Businesses Across India</span>
                  <div className="at-trust-stars" aria-label="5 star rating">
                    {[1, 2, 3, 4, 5].map((starNum) => (
                      <Star
                        key={starNum}
                        size={14}
                        fill="currentColor"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>
              </div>

              {featured && (
                <button
                  type="button"
                  className="at-featured-story"
                  onClick={handleWatchFeatured}
                  aria-label={`Play ${featured.name} featured testimonial`}
                >
                  <img
                    src={featuredCutout.photo}
                    alt={`${featured.name} featured Growthora client testimonial`}
                    className={featuredCutout.cutoutClass}
                  />
                  <span className="at-featured-shade" aria-hidden="true" />
                  <span className="at-featured-play" aria-hidden="true">
                    <Play size={20} fill="currentColor" />
                  </span>
                </button>
              )}

              <div className="at-success-bubble">
                <Award size={32} aria-hidden="true" />
                <strong>98%</strong>
                <span>
                  Success
                  <br />
                  Rate
                </span>
              </div>

              <div className="at-quote-bubble">
                <span className="at-quote-avatar" aria-hidden="true">
                  NS
                </span>
                <div>
                  <strong>
                    <span>“</span> Growthora helped us secure our official
                    certificates and scale with clarity! <span>”</span>
                  </strong>
                  <small>— {featured.name}, {featured.company}</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Transparent Full-Width Continuously Looping Photo Circle Collage (20 unique clients) */}
      <section
        id="all-testimonials-grid"
        className="at-testimonials-section at-circle-section"
        aria-labelledby="at-section-title"
      >
        <div className="at-container">
          <div className="at-section-header at-section-header-centered">
            <div>
              <div className="at-section-kicker">
                <span className="at-section-kicker-line" aria-hidden="true" />
                Client Testimonials
              </div>
              <h2 id="at-section-title" className="at-section-title">
                Stories from our <em>clients</em>
              </h2>
            </div>
          </div>

          <div className="at-circle-stage-wrap">
            <div className="at-circle-stage">
              {collageItems.map(({ cutout, story, idx }) => (
                <button
                  key={`circle-card-${idx}`}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  type="button"
                  className="at-circle-card"
                  onClick={() => handleOpenStory(story, cutout.photo)}
                  aria-label={`Watch testimonial by ${story.name}, ${story.company}`}
                >
                  <img
                    src={cutout.photo}
                    alt={`${story.name} — ${story.company}`}
                    className={`at-circle-img ${cutout.cutoutClass}`}
                    loading="eager"
                  />
                  <span className="at-circle-play-badge" aria-hidden="true">
                    <Play size={10} fill="currentColor" />
                  </span>
                </button>
              ))}

              {COLLAGE_SCRIPT_WORDS.map(([word, x, y], i) => (
                <span
                  key={word}
                  ref={(el) => {
                    wordRefs.current[i] = el;
                  }}
                  className="at-circle-word"
                  style={{
                    left: `${(x / STAGE_W) * 100}%`,
                    top: `${(y / STAGE_H) * 100}%`,
                  }}
                  aria-hidden="true"
                >
                  {word}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
