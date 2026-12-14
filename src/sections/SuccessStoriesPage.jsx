import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  BarChart2,
  Briefcase,
  Building2,
  CalendarDays,
  Check,
  Coins,
  FileText,
  Handshake,
  Headphones,
  Heart,
  HeartPulse,
  Landmark,
  Laptop,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  Minus,
  Phone,
  Play,
  Plus,
  Rocket,
  RotateCcw,
  Send,
  Settings,
  ShieldCheck,
  Sparkles,
  Sprout,
  TrendingUp,
  Users,
  XCircle,
} from "lucide-react";
import baBeforeClay from "../assets/ba-before-clay.png";
import baAfterClay from "../assets/ba-after-clay.png";
import SuccessStoriesHero from "./SuccessStoriesHero";
import TestimonialsSubpage from "./TestimonialsSubpage";
import QrConnectSection from "./QrConnectSection";
import {
  ConsultationWizardDialog,
  EligibilityMatchDialog,
  VideoTestimonialDialog,
} from "./SuccessStoriesModals";
import {
  AFTER_GROWTHORA_POINTS,
  BEFORE_GROWTHORA_POINTS,
  CITY_HUBS,
  CLIENT_CUTOUTS,
  GROWTHORA_BASE,
  GROWTHORA_OFFICES,
  INDIA_ISLANDS_PATHS,
  INDIA_MAP_MAIN_PATH,
  RECENT_OUTCOME_ROWS,
  REGISTER_SCHEMES,
  REVIEW_SLIDES,
  SPOTLIGHT_CLIENTS,
  SUCCESS_FAQS,
  VERIFIED_REGISTER,
  VIDEO_STORIES,
} from "./successStoriesCatalog";
import "./successStoriesExact.css";

const REGISTER_TABS = [
  { id: "all", label: "All", count: 11 },
  { id: "funding", label: "Funding", count: 4 },
  { id: "certificates", label: "Certificates", count: 4 },
  { id: "registration", label: "Registration & compliance", count: 3 },
];

const BEFORE_ICONS = [Coins, FileText, AlertCircle, XCircle];
const AFTER_ICONS = [ShieldCheck, FileText, Sparkles, TrendingUp];
const FAQ_ICONS = [
  TrendingUp,
  Landmark,
  Coins,
  CalendarDays,
  Building2,
  Rocket,
];

function CityIndustryIcon({ name }) {
  if (name === "Manufacturing") {
    return <Settings size={13} className="ss-dash-ind-icon" aria-hidden="true" />;
  }
  if (name === "Healthcare") {
    return <HeartPulse size={13} className="ss-dash-ind-icon" aria-hidden="true" />;
  }
  if (name === "Technology") {
    return <Laptop size={13} className="ss-dash-ind-icon" aria-hidden="true" />;
  }
  if (name === "Agriculture") {
    return <Sprout size={13} className="ss-dash-ind-icon" aria-hidden="true" />;
  }
  return <Rocket size={13} className="ss-dash-ind-icon" aria-hidden="true" />;
}

function GoogleBadgeIcon({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
      />
    </svg>
  );
}

function QuoteGlyphIcon({ size = 32, color = "currentColor" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={color}
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <path d="M9.983 3v7.391c0 5.704-3.731 9.57-8.983 10.609l-.995-2.151c2.432-.917 3.995-3.638 3.995-5.849h-4v-10h9.983zm14.017 0v7.391c0 5.704-3.748 9.571-9 10.609l-.996-2.151c2.433-.917 3.996-3.638 3.996-5.849h-3.983v-10h9.983z" />
    </svg>
  );
}

const FEATURED_CLIENT_MEDIA = {
  "Priya Raghavan": `${GROWTHORA_BASE}/images/stories/yoshita_saxena_clean.jpg`,
  "Meera Iyer": `${GROWTHORA_BASE}/images/stories/avatars/yoshita_saxena.webp`,
  "Raj Shekhar": `${GROWTHORA_BASE}/images/stories/raj_shekhar_clean.jpg`,
};

function splitFeaturedReview(text) {
  const idx = text.indexOf(". ");
  if (idx === -1) return { lead: text, body: "" };
  return {
    lead: text.slice(0, idx + 1),
    body: text.slice(idx + 2),
  };
}

function OutlineQuoteMark({ mirrored = false }) {
  return (
    <svg
      width="44"
      height="36"
      viewBox="0 0 48 38"
      fill="none"
      aria-hidden="true"
      className="ss-feat-quote-svg"
      style={mirrored ? { transform: "scale(-1, -1)" } : undefined}
    >
      <path
        d="M11 35C5.6 35 2 31.1 2 25.2C2 17.5 6.8 9.7 16.5 3L19.6 6.8C13.7 11.4 11.2 15.8 10.7 19.6C15.8 19.9 19.4 23.2 19.4 27.9C19.4 32.1 15.8 35 11 35ZM34.5 35C29.1 35 25.5 31.1 25.5 25.2C25.5 17.5 30.3 9.7 40 3L43.1 6.8C37.2 11.4 34.7 15.8 34.2 19.6C39.3 19.9 42.9 23.2 42.9 27.9C42.9 32.1 39.3 35 34.5 35Z"
        stroke="#F26522"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FeaturedTestimonialCard({ review }) {
  const imgSrc = FEATURED_CLIENT_MEDIA[review.name];
  const [imgFailed, setImgFailed] = useState(false);
  const { lead, body } = splitFeaturedReview(review.review);

  return (
    <article className="ss-featured-review-card">
      <div className="ss-feat-glow-amber" aria-hidden="true" />
      <div className="ss-feat-glow-sky" aria-hidden="true" />

      <div className="ss-feat-header">
        <span className="ss-feat-kicker">Customer</span>
        <h3 className="ss-feat-heading">Testimonials</h3>
        <svg
          className="ss-feat-swoosh"
          width="146"
          height="14"
          viewBox="0 0 146 14"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 8.2C38 2.8 88 2.1 142 5.2C99 6.1 68 7.8 55 11.4C76 10.7 96 10.8 109 12.2"
            stroke="#F26522"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="ss-feat-stage">
        <svg
          className="ss-feat-frame-svg"
          viewBox="0 0 420 340"
          preserveAspectRatio="none"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M 118 22 H 404 V 232"
            stroke="rgba(242, 101, 34, 0.85)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 378 302 C 394 282 403 262 404 244"
            stroke="rgba(242, 101, 34, 0.85)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M 16 146 V 318 H 294"
            stroke="rgba(242, 101, 34, 0.85)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 16 132 C 16 98 25 74 44 54"
            stroke="rgba(242, 101, 34, 0.85)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>

        <div className="ss-feat-quote-top" aria-hidden="true">
          <OutlineQuoteMark />
        </div>
        <div className="ss-feat-quote-bottom" aria-hidden="true">
          <OutlineQuoteMark mirrored />
        </div>

        <div className="ss-feat-frame-body">
          <div className="ss-feat-photo-stack">
            <div className="ss-feat-photo-back" aria-hidden="true" />
            <div className="ss-feat-photo-card">
              {imgSrc && !imgFailed ? (
                <img
                  src={imgSrc}
                  alt={review.name}
                  className="ss-feat-photo-img"
                  loading="lazy"
                  onError={() => setImgFailed(true)}
                />
              ) : (
                <div className="ss-feat-photo-fallback" aria-hidden="true">
                  {review.initials}
                </div>
              )}
            </div>
          </div>

          <div className="ss-feat-quote-col">
            <div className="ss-feat-stars" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg
                  key={i}
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="#F26522"
                  aria-hidden="true"
                >
                  <path d="M12 2.5l2.85 5.77 6.37.93-4.61 4.49 1.09 6.34L12 17.03l-5.7 3 1.09-6.34-4.61-4.49 6.37-.93L12 2.5z" />
                </svg>
              ))}
            </div>
            <blockquote className="ss-feat-blockquote">
              <p className="ss-feat-lead">“{lead}</p>
              {body && <p className="ss-feat-body">{body}”</p>}
            </blockquote>
          </div>
        </div>
      </div>

      <div className="ss-feat-footer">
        <div className="ss-feat-author-meta">
          <strong className="ss-feat-author-name">{review.name}</strong>
          <span className="ss-feat-author-role">{review.role}</span>
        </div>
        <div className="ss-feat-tags" aria-hidden="true">
          <span>#ClientReview</span>
          <span>#CustomerTestimonial</span>
        </div>
      </div>
    </article>
  );
}

function GradientQuote3DIcon({ size = 28 }) {
  const gradId = useId();
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF9159" />
          <stop offset="100%" stopColor="#E85D16" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${gradId})`}
        d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"
      />
    </svg>
  );
}

function SupportingReviewsDeck({ reviews }) {
  const groups = useMemo(() => {
    const out = [];
    for (let i = 0; i < reviews.length; i += 3) {
      const slice = reviews.slice(i, i + 3);
      if (slice.length === 3) out.push(slice);
    }
    return out.length > 0 ? out : [reviews.slice(0, 3)];
  }, [reviews]);

  const [groupIdx, setGroupIdx] = useState(0);
  const [centerOffset, setCenterOffset] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [likedIds, setLikedIds] = useState({});

  useEffect(() => {
    if (isPaused || groups.length <= 1) return undefined;
    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return undefined;

    const timer = window.setInterval(() => {
      setGroupIdx((g) => (g + 1) % groups.length);
      setCenterOffset(0);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [isPaused, groups.length]);

  const trio = groups[groupIdx] || [];
  if (trio.length === 0) return null;

  const leftIdx = (centerOffset + 2) % trio.length;
  const rightIdx = (centerOffset + 1) % trio.length;
  const slots = [
    { pos: "left", idx: leftIdx, rev: trio[leftIdx] },
    { pos: "center", idx: centerOffset, rev: trio[centerOffset] },
    { pos: "right", idx: rightIdx, rev: trio[rightIdx] },
  ];

  const toggleLike = (id) => {
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div
      className="ss-supporting-reviews-grid ss-deck-root"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setIsPaused(false);
        }
      }}
    >
      <div key={groupIdx} className="ss-deck-stage ss-deck-group-slide">
        {slots.map(({ pos, idx, rev }) => {
          const isCenter = pos === "center";
          const isLiked = Boolean(likedIds[rev.id]);

          return (
            <article
              key={`${pos}-${rev.id}`}
              className={`ss-deck-card is-${pos}`}
              onClick={!isCenter ? () => setCenterOffset(idx) : undefined}
              onKeyDown={
                !isCenter
                  ? (e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setCenterOffset(idx);
                      }
                    }
                  : undefined
              }
              role={!isCenter ? "button" : undefined}
              tabIndex={!isCenter ? 0 : undefined}
              aria-label={
                !isCenter ? `Focus review from ${rev.name}` : undefined
              }
            >
              {isCenter && (
                <>
                  <div className="ss-deck-card-bg" aria-hidden="true">
                    <div className="ss-deck-watermark-quote">
                      <QuoteGlyphIcon
                        size={150}
                        color="rgba(242, 101, 34, 0.085)"
                      />
                    </div>
                  </div>
                  <div className="ss-deck-heart-bubble" aria-hidden="true">
                    <Heart size={11} fill="#FFFFFF" stroke="#FFFFFF" />
                    <Heart size={11} fill="#FFFFFF" stroke="#FFFFFF" />
                  </div>
                </>
              )}

              <div className="ss-deck-card-top">
                <div className="ss-deck-quote-mark" aria-hidden="true">
                  <GradientQuote3DIcon size={isCenter ? 26 : 20} />
                </div>

                <div className="ss-deck-author-row">
                  <div
                    className={`ss-support-avatar-circle ${
                      rev.avatarBg === "orange" ? "bg-orange" : "bg-purple"
                    }`}
                    aria-hidden="true"
                  >
                    {rev.initials}
                  </div>
                  <div className="ss-deck-author-info">
                    <strong className="ss-deck-author-name">{rev.name}</strong>
                    <span className="ss-deck-author-role">{rev.role}</span>
                  </div>
                </div>
              </div>

              <div className="ss-deck-quote-wrap">
                <blockquote className="ss-deck-quote">
                  “{rev.review}”
                </blockquote>
              </div>

              <div className="ss-deck-card-bottom">
                <div className="ss-deck-engagement">
                  {isCenter ? (
                    <button
                      type="button"
                      className={`ss-deck-engage-btn${
                        isLiked ? " is-liked" : ""
                      }`}
                      aria-pressed={isLiked}
                      aria-label={
                        isLiked
                          ? `Unlike review by ${rev.name}`
                          : `Like review by ${rev.name}`
                      }
                      onClick={() => toggleLike(rev.id)}
                    >
                      <Heart
                        size={16}
                        fill={isLiked ? "#F26522" : "rgba(242, 101, 34, 0.25)"}
                        stroke="#F26522"
                      />
                    </button>
                  ) : (
                    <span className="ss-deck-engage-icon" aria-hidden="true">
                      <Heart
                        size={14}
                        fill="rgba(242, 101, 34, 0.2)"
                        stroke="#F26522"
                      />
                    </span>
                  )}
                  <span className="ss-deck-engage-icon" aria-hidden="true">
                    <MessageCircle size={isCenter ? 15 : 14} strokeWidth={1.75} />
                  </span>
                  <span className="ss-deck-engage-icon" aria-hidden="true">
                    <Send size={isCenter ? 15 : 14} strokeWidth={1.75} />
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

function handleTablistKeyDown(e, items, activeIndex, onSelect) {
  if (
    e.key !== "ArrowRight" &&
    e.key !== "ArrowLeft" &&
    e.key !== "Home" &&
    e.key !== "End"
  ) {
    return;
  }
  e.preventDefault();
  let nextIdx = activeIndex;
  if (e.key === "ArrowRight") nextIdx = (activeIndex + 1) % items.length;
  if (e.key === "ArrowLeft")
    nextIdx = (activeIndex - 1 + items.length) % items.length;
  if (e.key === "Home") nextIdx = 0;
  if (e.key === "End") nextIdx = items.length - 1;
  onSelect(nextIdx);
  const buttons = e.currentTarget.querySelectorAll('[role="tab"]');
  buttons[nextIdx]?.focus();
}

function PanoramicTestimonialsArc({
  items,
  activeIdx,
  onSelectIdx,
  onOpenVideo,
  isPaused,
  onTogglePause,
}) {
  const total = items.length;
  const [winWidth, setWinWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1280
  );
  const touchStartRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onResize = () => setWinWidth(window.innerWidth);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const stepBy = useCallback(
    (dir) => {
      if (total === 0) return;
      onSelectIdx((activeIdx + dir + total) % total);
    },
    [activeIdx, onSelectIdx, total]
  );

  // Continuous sequential auto-scroll every 2.4s (respects pause, modal & reduced motion)
  useEffect(() => {
    if (isPaused || total <= 1) return undefined;
    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return undefined;

    const timer = window.setInterval(() => {
      onSelectIdx((activeIdx + 1) % total);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [activeIdx, isPaused, onSelectIdx, total]);

  const cardWidth = winWidth <= 600 ? 128 : winWidth <= 980 ? 136 : 146;
  const cardGap = winWidth <= 600 ? 12 : 16;
  const visibleRadius = winWidth <= 640 ? 2 : winWidth <= 1120 ? 3 : 4;

  const getSignedOffset = (idx) => {
    let diff = (idx - activeIdx) % total;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const heightsByDist =
    winWidth <= 600
      ? [174, 198, 224, 252, 280]
      : [188, 212, 240, 272, 306];

  return (
    <div
      className="ss-pan-arc-root"
      role="region"
      aria-label="Client Video Stories Panoramic Showcase"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          stepBy(-1);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          stepBy(1);
        } else if (e.key === " ") {
          e.preventDefault();
          onTogglePause();
        }
      }}
      onTouchStart={(e) => {
        touchStartRef.current = {
          x: e.touches[0].clientX,
          y: e.touches[0].clientY,
        };
      }}
      onTouchEnd={(e) => {
        const dx = touchStartRef.current.x - e.changedTouches[0].clientX;
        const dy = touchStartRef.current.y - e.changedTouches[0].clientY;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
          stepBy(dx > 0 ? 1 : -1);
        }
      }}
    >
      <div className="ss-pan-stage">
        {items.map((item, idx) => {
          const rel = getSignedOffset(idx);
          const abs = Math.abs(rel);
          const isRendered = abs <= visibleRadius + 1;
          if (!isRendered) return null;

          const isActive = rel === 0;
          const isWing = abs > visibleRadius;
          const h = heightsByDist[Math.min(abs, heightsByDist.length - 1)];
          const x = rel * (cardWidth + cardGap) - Math.sign(rel) * abs * abs * 2.5;
          const rotY = Math.max(-34, Math.min(34, -rel * 8.5));
          const z = abs * abs * 12;
          const opacity = isWing
            ? 0
            : abs === visibleRadius
              ? 0.56
              : abs === visibleRadius - 1
                ? 0.9
                : 1;

          return (
            <button
              key={item.id}
              type="button"
              className={`ss-pan-card${isActive ? " is-highlighted" : ""}${isWing ? " is-wing" : ""
                }`}
              aria-pressed={isActive}
              aria-label={
                isActive
                  ? `Play testimonial video of ${item.name}`
                  : `Highlight ${item.name} testimonial`
              }
              style={{
                width: `${cardWidth}px`,
                height: `${h}px`,
                opacity,
                zIndex: isActive ? 25 : 10 + abs,
                transform: `translate3d(${x.toFixed(1)}px, -50%, ${z.toFixed(1)}px) rotateY(${rotY.toFixed(1)}deg)`,
              }}
              onClick={() => {
                if (isActive) {
                  onOpenVideo(item);
                } else {
                  onSelectIdx(idx);
                }
              }}
            >
              <img
                src={item.photo}
                alt={`${item.name} — ${item.company}`}
                className="ss-pan-card-img"
                loading={abs <= 2 ? "eager" : "lazy"}
              />
              <span className="ss-pan-card-shade" aria-hidden="true" />
              <span className="ss-pan-card-dur" aria-hidden="true">
                {item.dur}
              </span>
              {isActive && (
                <span className="ss-pan-play-pill" aria-hidden="true">
                  <Play size={20} fill="currentColor" />
                </span>
              )}
              <span className="ss-pan-card-caption">
                <strong>{item.name}</strong>
                <span>{item.tag}</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function SuccessStoriesPage() {
  const [activeView, setActiveView] = useState("stories");
  const [activeVideo, setActiveVideo] = useState(null);
  const [isConsultOpen, setIsConsultOpen] = useState(false);
  const [isEligOpen, setIsEligOpen] = useState(false);

  // Before / After Comparison Slider
  const [splitPct, setSplitPct] = useState(50);
  const [isDraggingSplit, setIsDraggingSplit] = useState(false);
  const [activeBaPairIdx, setActiveBaPairIdx] = useState(null);
  const [baInView, setBaInView] = useState(false);
  const stageRef = useRef(null);
  const baSectionRef = useRef(null);

  // Video Theatre + Panoramic Curved Client Stories Arc
  const [activeVideoIdx, setActiveVideoIdx] = useState(0);
  const [isVideoAutoPaused, setIsVideoAutoPaused] = useState(false);

  // Verified Client Register
  const [registerFilter, setRegisterFilter] = useState("all");
  const [showAllRegister, setShowAllRegister] = useState(false);

  // India's Success Map
  const [activeCityId, setActiveCityId] = useState(CITY_HUBS[0].id);
  const [mapZoomKey, setMapZoomKey] = useState(0);

  // FAQ Accordion
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const formId = useId();

  // Newsletter
  const [newsletterMsg, setNewsletterMsg] = useState("");

  useEffect(() => {
    const prevTitle = document.title;
    document.title = "Client Success Stories & Case Studies | Growthora";
    return () => {
      document.title = prevTitle;
    };
  }, []);

  const scrollToSection = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleOpenTestimonials = useCallback(() => {
    setActiveView("testimonials");
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const handleBackToStories = useCallback(() => {
    setActiveView("stories");
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  // Before / After entrance observer
  useEffect(() => {
    const node = baSectionRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setBaInView(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setBaInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Before / After drag listener
  useEffect(() => {
    if (!isDraggingSplit) return undefined;

    const updateFromClientX = (clientX) => {
      const rect = stageRef.current?.getBoundingClientRect();
      if (!rect || rect.width <= 0) return;
      const pct = ((clientX - rect.left) / rect.width) * 100;
      setSplitPct(Math.min(75, Math.max(25, pct)));
    };

    const onPointerMove = (e) => updateFromClientX(e.clientX);
    const onPointerUp = () => setIsDraggingSplit(false);

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
    };
  }, [isDraggingSplit]);

  const handleSelectVideoStory = useCallback((idx) => {
    setActiveVideoIdx(idx);
  }, []);

  const filteredRegister = useMemo(() => {
    if (registerFilter === "all") return VERIFIED_REGISTER;
    return VERIFIED_REGISTER.filter((r) => r.type === registerFilter);
  }, [registerFilter]);

  const visibleRegister = showAllRegister
    ? filteredRegister
    : filteredRegister.slice(0, 4);

  const activeCity =
    CITY_HUBS.find((c) => c.id === activeCityId) || CITY_HUBS[0];
  const activeFeaturedVideo = VIDEO_STORIES[activeVideoIdx] || VIDEO_STORIES[0];
  const activeReviewSlide = REVIEW_SLIDES[0];
  const allSupportingReviews = useMemo(
    () => REVIEW_SLIDES.flatMap((s) => s.reviews),
    []
  );

  const baModeClass =
    splitPct > 60 ? "mode-before" : splitPct < 40 ? "mode-after" : "mode-both";

  const spotlightBentoColumns = useMemo(() => {
    const findStory = (id) => VIDEO_STORIES.find((s) => s.id === id);
    const findClient = (id) => SPOTLIGHT_CLIENTS.find((c) => c.id === id);

    const divya = findStory(13);
    const pragnesh = findStory(3);
    const yoshita = findClient("client-yoshita-saxena");
    const prashant = findStory(14);
    const sunil = findStory(16);
    const avanta = findClient("client-avanta-international");

    return [
      {
        id: "bento-col-1",
        cards: [
          {
            kind: "quote",
            initials: "DV",
            client: divya,
          },
          {
            kind: "photo",
            client: pragnesh,
            imageSrc: CLIENT_CUTOUTS[22].photo,
            cropClass: CLIENT_CUTOUTS[22].cutoutClass,
          },
        ],
      },
      {
        id: "bento-col-2",
        cards: [
          {
            kind: "photo",
            client: yoshita,
            imageSrc: CLIENT_CUTOUTS[23].photo,
            cropClass: CLIENT_CUTOUTS[23].cutoutClass,
          },
          {
            kind: "quote",
            initials: "PK",
            client: prashant,
          },
        ],
      },
      {
        id: "bento-col-3",
        cards: [
          {
            kind: "quote",
            initials: "SP",
            client: sunil,
          },
          {
            kind: "photo",
            client: avanta,
            imageSrc: CLIENT_CUTOUTS[21].photo,
            cropClass: CLIENT_CUTOUTS[21].cutoutClass,
          },
        ],
      },
    ];
  }, []);

  const handleExploreCity = () => {
    scrollToSection("founder-spotlight");
  };

  const uid = useId();

  return (
    <div className="ss-page-root">
      {activeView === "testimonials" ? (
        <TestimonialsSubpage
          onBack={handleBackToStories}
          onOpenVideo={setActiveVideo}
        />
      ) : (
        <div id="main-content">
          {/* ---------------- 1. Success Stories Hero ---------------- */}
          <div id="top">
            <SuccessStoriesHero
              onJumpTo={scrollToSection}
              onOpenTestimonials={handleOpenTestimonials}
            />
          </div>

          {/* ---------------- 2. Recent Outcomes Ticker ---------------- */}
          <section className="ss-ticker-bar" aria-label="Recent client achievements">
            <div className="ss-ticker-badge">
              <TrendingUp size={14} aria-hidden="true" />
              <span>Recent Outcomes</span>
            </div>
            <div className="ss-ticker-viewport">
              <div className="ss-ticker-track">
                {[0, 1].map((dup) => (
                  <ul
                    key={dup}
                    className="ss-ticker-list"
                    aria-hidden={dup === 1 || undefined}
                  >
                    {RECENT_OUTCOME_ROWS.map((item) => (
                      <li
                        key={`${dup}-${item.company}`}
                        className="ss-ticker-item"
                      >
                        <b>{item.company}</b> {item.outcome}
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </section>

          {/* ---------------- 4. Client Video Stories Panoramic Concave Arc ---------------- */}
          <section
            id="video-testimonials"
            className="ss-theatre-section ss-pan-section"
            aria-labelledby="theatre-title"
          >
            <div className="ss-container">
              <div className="ss-sec-head center ss-pan-head">
                <span className="ss-kicker">
                  <span className="ss-kicker-dot" />
                  Client Video Stories
                </span>
                <h2 id="theatre-title" className="ss-sec-title">
                  Watch Real Founders <em>Share Their Journey.</em>
                </h2>
                <p className="ss-sec-desc">
                  Hear directly from business owners across India on how they
                  unlocked collateral-free loans, government subsidies, and
                  regulatory certifications with Growthora.
                </p>
              </div>
            </div>

            <PanoramicTestimonialsArc
              items={VIDEO_STORIES}
              activeIdx={activeVideoIdx}
              onSelectIdx={handleSelectVideoStory}
              onOpenVideo={setActiveVideo}
              isPaused={isVideoAutoPaused || Boolean(activeVideo)}
              onTogglePause={() => setIsVideoAutoPaused((p) => !p)}
            />

            <div className="ss-container">
              <div
                key={activeFeaturedVideo.id}
                className="ss-pan-spotlight-bar"
                aria-live="polite"
              >
                <div className="ss-pan-spot-client-head">
                  <h3 className="ss-pan-spot-name">
                    {activeFeaturedVideo.name}
                  </h3>
                  <span className="ss-pan-spot-role">
                    {activeFeaturedVideo.role === activeFeaturedVideo.company
                      ? activeFeaturedVideo.role
                      : `${activeFeaturedVideo.role} · ${activeFeaturedVideo.company}`}
                  </span>
                </div>

                <span className="ss-pan-spot-divider" aria-hidden="true" />

                <p className="ss-pan-spot-quote">
                  “{activeFeaturedVideo.quote}”
                </p>

                <span className="ss-pan-spot-outcome">
                  <ShieldCheck size={12} aria-hidden="true" />
                  <span>Verified Growth · {activeFeaturedVideo.tag}</span>
                </span>
              </div>
            </div>
          </section>

          {/* ---------------- 3. Interactive Before vs After Comparison ---------------- */}
          <section
            ref={baSectionRef}
            id="before-after"
            className={`ss-feature-section ss-ba-section${baInView ? " is-revealed" : ""
              }`}
            aria-labelledby="ba-heading"
          >
            <div className="ss-feature-container">
              <div className="ss-feature-header center">
                <span className="ss-feature-badge">
                  <Sparkles
                    size={14}
                    className="ss-badge-icon"
                    aria-hidden="true"
                  />
                  <span>Interactive Comparison</span>
                </span>
                <h2 id="ba-heading" className="ss-feature-title">
                  Before Growthora <em>vs</em> After Growthora
                </h2>
                <p className="ss-feature-desc">
                  See the transformative difference between navigating government
                  funding alone versus having Growthora&apos;s strategic advisory
                  by your side.
                </p>
                <div
                  className="ss-ba-presets"
                  role="group"
                  aria-label="Slider position presets"
                >
                  <button
                    type="button"
                    aria-pressed={splitPct > 60}
                    className={`ss-ba-preset-btn${splitPct > 60 ? " active" : ""}`}
                    onClick={() => setSplitPct(70)}
                  >
                    Focus Before (70 / 30)
                  </button>
                  <button
                    type="button"
                    aria-pressed={splitPct >= 45 && splitPct <= 55}
                    className={`ss-ba-preset-btn${splitPct >= 45 && splitPct <= 55 ? " active" : ""
                      }`}
                    onClick={() => setSplitPct(50)}
                  >
                    50 / 50 Comparison
                  </button>
                  <button
                    type="button"
                    aria-pressed={splitPct < 40}
                    className={`ss-ba-preset-btn${splitPct < 40 ? " active" : ""}`}
                    onClick={() => setSplitPct(30)}
                  >
                    Focus After (30 / 70)
                  </button>
                </div>
              </div>

              <div
                ref={stageRef}
                className={`ss-ba-card-stage ${baModeClass}${isDraggingSplit ? " is-dragging" : ""
                  }`}
                onMouseLeave={() => setActiveBaPairIdx(null)}
              >
                {/* Left 3D Tactile Card: BEFORE */}
                <div
                  className="ss-ba-panel ss-ba-panel-before"
                  style={{ flex: `${splitPct} 1 0%` }}
                >
                  <div className="ss-ba-panel-inner">
                    <div className="ss-ba-pin-top">
                      <span className="ss-ba-card-badge before">BEFORE</span>
                    </div>

                    <div className="ss-ba-clay-wrap before">
                      <img
                        src={baBeforeClay}
                        alt="Overwhelmed founder handling complex funding paperwork alone before Growthora"
                        className="ss-ba-clay-img"
                        loading="lazy"
                      />
                    </div>

                    <div className="ss-ba-panel-copy-head">
                      <h3 className="ss-ba-panel-title before">
                        Bottlenecks &amp; Delays
                      </h3>
                      <p className="ss-ba-panel-subtitle">
                        High collateral friction, procedural hurdles, and zero
                        visibility into eligible government subsidies.
                      </p>
                    </div>

                    <div className="ss-ba-points-list">
                      {BEFORE_GROWTHORA_POINTS.map((pt, idx) => {
                        const Icon = BEFORE_ICONS[idx] || AlertCircle;
                        return (
                          <div
                            key={pt.title}
                            className={`ss-ba-item-card before${activeBaPairIdx === idx ? " is-pair-active" : ""
                              }`}
                            style={{ "--stagger": idx }}
                            onMouseEnter={() => setActiveBaPairIdx(idx)}
                          >
                            <div
                              className="ss-ba-item-icon before"
                              aria-hidden="true"
                            >
                              <Icon size={18} />
                            </div>
                            <div className="ss-ba-item-text">
                              <h4>{pt.title}</h4>
                              <p>{pt.desc}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Center Floating Circular Transformation Arrow / Draggable Handle */}
                <div
                  className={`ss-ba-divider-handle${isDraggingSplit ? " is-dragging" : ""
                    }`}
                  style={{
                    left: `calc(${splitPct}% + ${(50 - splitPct) * 0.28}px)`,
                  }}
                  role="slider"
                  tabIndex={0}
                  aria-label="Comparison slider position"
                  aria-valuemin={25}
                  aria-valuemax={75}
                  aria-valuenow={Math.round(splitPct)}
                  onPointerDown={(e) => {
                    e.preventDefault();
                    setIsDraggingSplit(true);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowLeft") {
                      e.preventDefault();
                      setSplitPct((p) => Math.max(25, p - 5));
                    } else if (e.key === "ArrowRight") {
                      e.preventDefault();
                      setSplitPct((p) => Math.min(75, p + 5));
                    } else if (e.key === "Home") {
                      e.preventDefault();
                      setSplitPct(25);
                    } else if (e.key === "End") {
                      e.preventDefault();
                      setSplitPct(75);
                    }
                  }}
                >
                  <div
                    className="ss-ba-handle-grip"
                    title="Drag horizontally to compare"
                  >
                    <ArrowRight
                      size={22}
                      strokeWidth={2.5}
                      className="ss-ba-arrow-icon"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="ss-ba-drag-tooltip">
                    {isDraggingSplit
                      ? `${Math.round(splitPct)}% / ${Math.round(100 - splitPct)}%`
                      : "Drag to Compare"}
                  </div>
                </div>

                {/* Right 3D Tactile Card: AFTER */}
                <div
                  className="ss-ba-panel ss-ba-panel-after"
                  style={{ flex: `${100 - splitPct} 1 0%` }}
                >
                  <div className="ss-ba-panel-inner">
                    <div className="ss-ba-pin-top">
                      <span className="ss-ba-card-badge after">AFTER</span>
                    </div>

                    <div className="ss-ba-clay-wrap after">
                      <img
                        src={baAfterClay}
                        alt="Confident, relaxed business founder scaling smoothly with Growthora Advisory"
                        className="ss-ba-clay-img"
                        loading="lazy"
                      />
                    </div>

                    <div className="ss-ba-panel-copy-head">
                      <h3 className="ss-ba-panel-title after">
                        Empowered &amp; Scaling
                      </h3>
                      <p className="ss-ba-panel-subtitle">
                        Clear scheme roadmap, sanctioned collateral-free capital,
                        and structured business expansion.
                      </p>
                    </div>

                    <div className="ss-ba-points-list">
                      {AFTER_GROWTHORA_POINTS.map((pt, idx) => {
                        const Icon = AFTER_ICONS[idx] || ShieldCheck;
                        return (
                          <div
                            key={pt.title}
                            className={`ss-ba-item-card after${activeBaPairIdx === idx ? " is-pair-active" : ""
                              }`}
                            style={{ "--stagger": idx }}
                            onMouseEnter={() => setActiveBaPairIdx(idx)}
                          >
                            <div
                              className="ss-ba-item-icon after"
                              aria-hidden="true"
                            >
                              <Icon size={18} />
                            </div>
                            <div className="ss-ba-item-text">
                              <h4>{pt.title}</h4>
                              <p>{pt.desc}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="ss-ba-panel-footer">
                      <button
                        type="button"
                        className="ss-ba-action-btn"
                        onClick={() => setIsConsultOpen(true)}
                      >
                        <span>Experience This Transformation</span>
                        <ArrowRight size={16} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="ss-ba-outcome-divider" aria-hidden="true">
                <span className="ss-ba-outcome-line" />
                <p className="ss-ba-outcome-tagline">
                  Structured roadmap. <span>Measurable growth.</span>
                </p>
                <span className="ss-ba-outcome-line" />
              </div>
            </div>
          </section>

          {/* ---------------- 7. Client Success Spotlight Bento Grid ---------------- */}
          <section
            id="founder-spotlight"
            className="ss-feature-section ss-spotlight-section ss-bento-spotlight-section"
            aria-labelledby="spotlight-heading"
          >
            <div className="ss-bento-container">
              <div className="ss-bento-header">
                <h2 id="spotlight-heading" className="ss-bento-title">
                  Client Success <em>Spotlight</em>
                </h2>
              </div>

              <div className="ss-bento-grid">
                {spotlightBentoColumns.map((col) => (
                  <div key={col.id} className="ss-bento-col">
                    {col.cards.map((card) => {
                      const client = card.client;
                      if (!client) return null;

                      if (card.kind === "quote") {
                        return (
                          <article
                            key={`${col.id}-${client.id}`}
                            className="ss-bento-quote-card"
                          >
                            <div className="ss-bento-card-top">
                              <span
                                className="ss-bento-quote-mark"
                                aria-hidden="true"
                              >
                                “
                              </span>
                              <span
                                className="ss-bento-avatar-circle"
                                aria-hidden="true"
                              >
                                {card.initials}
                              </span>
                              <div className="ss-bento-quote-author">
                                <span className="ss-bento-author-name">
                                  {client.name}
                                </span>
                                <span className="ss-bento-author-meta">
                                  {client.role} • {client.company}
                                </span>
                              </div>
                            </div>

                            <div className="ss-bento-quote-body">
                              <p className="ss-bento-quote-text">
                                “{client.quote}”
                              </p>
                            </div>

                            <div className="ss-bento-card-footer">
                              <Heart size={15} aria-hidden="true" />
                              <MessageCircle size={15} aria-hidden="true" />
                              <Send size={15} aria-hidden="true" />
                            </div>

                            <span
                              className="ss-bento-watermark"
                              aria-hidden="true"
                            >
                              ”
                            </span>
                          </article>
                        );
                      }

                      return (
                        <article
                          key={`${col.id}-${client.id}`}
                          className="ss-bento-photo-card"
                        >
                          <button
                            type="button"
                            className="ss-bento-photo-trigger"
                            aria-label={`Watch ${client.name} from ${client.company} testimonial`}
                            onClick={() =>
                              setActiveVideo({
                                name: client.name,
                                company: client.company,
                                role: client.role,
                                tag: client.tag || client.badge,
                                dur: client.dur || client.duration,
                                quote: client.quote,
                                videoSrc: client.videoSrc,
                                photo: client.photo,
                              })
                            }
                          >
                            <img
                              src={card.imageSrc}
                              alt={`${client.name}, ${client.role} at ${client.company}`}
                              className={`ss-bento-photo-img${card.cropClass ? ` ${card.cropClass}` : ""}`}
                              loading="lazy"
                            />
                            <span
                              className="ss-bento-photo-hover"
                              aria-hidden="true"
                            >
                              <span className="ss-bento-photo-pill">
                                <Play
                                  size={12}
                                  fill="currentColor"
                                  aria-hidden="true"
                                />
                                <span>
                                  {client.name} • {client.company}
                                </span>
                              </span>
                            </span>
                          </button>
                        </article>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ---------------- 8. Verified Client Register + Schemes Sidebar ---------------- */}
          <section
            id="verified-register"
            className="ss-record-section"
            aria-labelledby="record-title"
          >
            <div className="ss-record-container">
              <div className="ss-record-header-wrap">
                <span className="ss-kicker">
                  <span className="ss-kicker-dot" />
                  Verified Client Register
                </span>
                <h2 id="record-title" className="ss-sec-title">
                  Proof, Written <em>Client by Client.</em>
                </h2>
                <p className="ss-sec-desc">
                  Every row below represents an authentic enterprise with verified
                  outcomes: sanctioned funding, certificates issued, or statutory
                  registrations cleared.
                </p>
                <div
                  className="ss-filter-pills"
                  role="group"
                  aria-label="Filter success records"
                >
                  {REGISTER_TABS.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      className={`ss-filter-btn${registerFilter === tab.id ? " active" : ""
                        }`}
                      onClick={() => {
                        setRegisterFilter(tab.id);
                        setShowAllRegister(false);
                      }}
                    >
                      {tab.label} <small>{tab.count}</small>
                    </button>
                  ))}
                </div>
              </div>

              <div className="ss-record-grid">
                <div className="ss-record-main-col">
                  <div className="ss-record-list">
                    {visibleRegister.map((rec, idx) => {
                      const monoBg =
                        idx % 3 === 0
                          ? "#E85D16"
                          : idx % 3 === 1
                            ? "#FF782B"
                            : "#8A5A1E";
                      return (
                        <article key={rec.id} className="ss-record-card">
                          <div className="ss-record-top-grid">
                            <div className="ss-record-id-wrap">
                              <div
                                className="ss-record-mono"
                                style={{ backgroundColor: monoBg }}
                                aria-hidden="true"
                              >
                                {rec.mono}
                              </div>
                              <div className="ss-record-company">
                                <h4>{rec.name}</h4>
                                <p>{rec.location}</p>
                              </div>
                            </div>
                            <div className="ss-record-service-col">
                              <span className="label">Service</span>
                              <strong>{rec.service}</strong>
                            </div>
                            <div className="ss-record-outcome-col">
                              <span className="label">Outcome</span>
                              <strong>{rec.outcome}</strong>
                              <small>{rec.outcomeDetail}</small>
                            </div>
                          </div>

                          <ol
                            className="ss-journey-row"
                            aria-label="Completed Journey Steps"
                          >
                            {rec.steps.map((step) => (
                              <li key={step} className="ss-journey-step">
                                <div className="ss-journey-dot">
                                  <Check
                                    size={12}
                                    strokeWidth={3}
                                    aria-hidden="true"
                                  />
                                </div>
                                <span>{step}</span>
                              </li>
                            ))}
                          </ol>
                        </article>
                      );
                    })}
                  </div>

                  {filteredRegister.length > 4 && (
                    <div className="ss-rec-more">
                      <button
                        type="button"
                        className="ss-btn-show-all"
                        aria-expanded={showAllRegister}
                        onClick={() => setShowAllRegister((s) => !s)}
                      >
                        {showAllRegister
                          ? "Show fewer records"
                          : `Show all ${filteredRegister.length} records`}
                      </button>
                    </div>
                  )}
                </div>

                <aside
                  className="ss-schemes-sidebar"
                  aria-label="Schemes behind these stories"
                >
                  <div className="ss-schemes-sidebar-sticky">
                    <div className="ss-scheme-card">
                      <h3 className="ss-scheme-card-title">
                        Schemes behind these stories
                      </h3>
                      <p className="ss-scheme-card-desc">
                        The government schemes our clients use most.
                      </p>
                      <ul className="ss-scheme-list">
                        {REGISTER_SCHEMES.map((sch) => (
                          <li key={sch.name} className="ss-scheme-item">
                            <a
                              href={sch.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="ss-scheme-link"
                            >
                              <div className="ss-scheme-info">
                                <strong className="ss-scheme-name">
                                  {sch.name}
                                </strong>
                                <span className="ss-scheme-sub">{sch.desc}</span>
                              </div>
                              <ArrowUpRight
                                size={16}
                                className="ss-scheme-arrow"
                                aria-hidden="true"
                              />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="ss-elig-card">
                      <h3 className="ss-elig-title">
                        Not sure which scheme fits you?
                      </h3>
                      <p className="ss-elig-desc">
                        Get a free eligibility check. The first 30-minute
                        consultation costs nothing.
                      </p>
                      <button
                        type="button"
                        className="ss-btn-elig-cta"
                        onClick={() => setIsEligOpen(true)}
                      >
                        Check my eligibility
                      </button>
                    </div>
                  </div>
                </aside>
              </div>
            </div>
          </section>

          {/* ---------------- 9. India's Success Map ---------------- */}
          <section
            id="india-map"
            className="ss-map-section-v2 compact"
            aria-labelledby="map-heading"
          >
            <div className="ss-map-outer-container compact">
              <div
                className="ss-map-bg-waves-wrap compact"
                aria-hidden="true"
              >
                <svg
                  className="ss-map-bg-waves-svg"
                  viewBox="0 0 1440 260"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M -40 200 C 220 170, 380 230, 560 195 C 740 160, 920 220, 1140 185 C 1320 150, 1420 195, 1500 185 L 1500 280 L -40 280 Z"
                    fill={`url(#${uid}-mapWaveA)`}
                  />
                  <path
                    d="M -40 220 C 190 195, 410 245, 620 215 C 820 185, 1020 240, 1260 205 C 1390 190, 1460 215, 1500 215 L 1500 280 L -40 280 Z"
                    fill={`url(#${uid}-mapWaveB)`}
                  />
                  <defs>
                    <linearGradient
                      id={`${uid}-mapWaveA`}
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor="#FFA166" stopOpacity="0.2" />
                      <stop offset="50%" stopColor="#FF7A29" stopOpacity="0.1" />
                      <stop offset="100%" stopColor="#FFE0CC" stopOpacity="0.03" />
                    </linearGradient>
                    <linearGradient
                      id={`${uid}-mapWaveB`}
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.12" />
                      <stop offset="50%" stopColor="#FFA66B" stopOpacity="0.06" />
                      <stop offset="100%" stopColor="#FFF2E8" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              <div className="ss-map-main-grid compact">
                <div className="ss-map-col-left compact">
                  <div
                    key={mapZoomKey}
                    className="e2i-root"
                    role="region"
                    aria-label="Interactive 3D Earth to India Success Map"
                  >
                    <div className="e2i-india-map-container">
                      <svg
                        viewBox="-15 -20 650 710"
                        className="e2i-india-svg"
                        aria-label="3D India Map with Growthora Network Hubs"
                      >
                        <defs>
                          <linearGradient
                            id={`${uid}-e2iExtr`}
                            x1="0%"
                            y1="0%"
                            x2="100%"
                            y2="100%"
                          >
                            <stop offset="0%" stopColor="#FFA870" />
                            <stop offset="40%" stopColor="#FF7826" />
                            <stop offset="100%" stopColor="#E65100" />
                          </linearGradient>
                          <linearGradient
                            id={`${uid}-e2iBase`}
                            x1="0%"
                            y1="0%"
                            x2="0%"
                            y2="100%"
                          >
                            <stop offset="0%" stopColor="#FF701E" />
                            <stop offset="100%" stopColor="#C93F00" />
                          </linearGradient>
                          <linearGradient
                            id={`${uid}-e2iTop`}
                            x1="0%"
                            y1="0%"
                            x2="100%"
                            y2="100%"
                          >
                            <stop offset="0%" stopColor="#FFFFFF" />
                            <stop offset="70%" stopColor="#FFFDFC" />
                            <stop offset="100%" stopColor="#FFF6EE" />
                          </linearGradient>
                          <filter
                            id={`${uid}-pinSh`}
                            x="-50%"
                            y="-50%"
                            width="200%"
                            height="200%"
                          >
                            <feDropShadow
                              dx="0"
                              dy="2.5"
                              stdDeviation="3"
                              floodColor="#351044"
                              floodOpacity="0.25"
                            />
                          </filter>
                          <filter
                            id={`${uid}-pinGlow`}
                            x="-60%"
                            y="-60%"
                            width="220%"
                            height="220%"
                          >
                            <feDropShadow
                              dx="0"
                              dy="3.5"
                              stdDeviation="5"
                              floodColor="#FF6B00"
                              floodOpacity="0.55"
                            />
                          </filter>
                        </defs>

                        <path
                          d={INDIA_MAP_MAIN_PATH}
                          fill="rgba(53, 16, 68, 0.08)"
                          transform="translate(12, 20)"
                          className="e2i-ambient-shadow"
                        />
                        <path
                          d={INDIA_MAP_MAIN_PATH}
                          fill={`url(#${uid}-e2iBase)`}
                          transform="translate(8, 13)"
                        />
                        <path
                          d={INDIA_MAP_MAIN_PATH}
                          fill={`url(#${uid}-e2iExtr)`}
                          transform="translate(4, 8)"
                        />
                        <path
                          d={INDIA_MAP_MAIN_PATH}
                          fill="#FFAE7B"
                          transform="translate(2, 3)"
                        />
                        <path
                          d={INDIA_MAP_MAIN_PATH}
                          fill={`url(#${uid}-e2iTop)`}
                          stroke="#FFC2A1"
                          strokeWidth="1.6"
                          strokeLinejoin="round"
                        />

                        {INDIA_ISLANDS_PATHS.map((dPath, i) => (
                          <g key={i}>
                            <path
                              d={dPath}
                              fill={`url(#${uid}-e2iExtr)`}
                              transform="translate(3, 6)"
                            />
                            <path
                              d={dPath}
                              fill={`url(#${uid}-e2iTop)`}
                              stroke="#FFC2A1"
                              strokeWidth="1.2"
                            />
                          </g>
                        ))}

                        <path
                          d="M 166.5 239.0 C 130 265, 108 290, 105.1 322.6 C 102 360, 116 385, 129.6 419.4 C 148 465, 185 495, 201.1 538.6"
                          fill="none"
                          stroke="#FF6B00"
                          strokeWidth="2.4"
                          strokeDasharray="5 5"
                          strokeLinecap="round"
                          className="e2i-network-path ss-map-network-line"
                        />

                        {CITY_HUBS.map((city) => {
                          const isActive = city.id === activeCityId;
                          const pillW = city.pillW || 76;
                          return (
                            <g
                              key={city.id}
                              className={`e2i-hub-pin-group${isActive ? " is-selected" : ""
                                }`}
                              role="button"
                              tabIndex={0}
                              aria-label={`Select ${city.name} Hub`}
                              style={{ cursor: "pointer" }}
                              onClick={() => setActiveCityId(city.id)}
                              onKeyDown={(e) => {
                                if (e.key === "Enter" || e.key === " ") {
                                  e.preventDefault();
                                  setActiveCityId(city.id);
                                }
                              }}
                            >
                              <ellipse
                                cx={city.cx}
                                cy={city.cy}
                                rx={isActive ? 26 : 16}
                                ry={isActive ? 13 : 8}
                                className={`e2i-ripple outer${isActive ? " active" : ""
                                  }`}
                              />
                              <ellipse
                                cx={city.cx}
                                cy={city.cy}
                                rx={isActive ? 15 : 9}
                                ry={isActive ? 7.5 : 4.5}
                                className={`e2i-ripple inner${isActive ? " active" : ""
                                  }`}
                              />
                              <g
                                transform={`translate(${city.cx}, ${city.cy})`}
                                filter={`url(#${uid}-${isActive ? "pinGlow" : "pinSh"
                                  })`}
                                className="e2i-pin-marker"
                              >
                                <path
                                  d="M 0 0 C -4 -4.8 -8 -10 -8 -15 A 8 8 0 1 1 8 -15 C 8 -10 4 -4.8 0 0 Z"
                                  fill="#FF6B00"
                                  stroke="#FFFFFF"
                                  strokeWidth="1.6"
                                  strokeLinejoin="round"
                                />
                                <circle cx="0" cy="-15" r="3" fill="#FFFFFF" />
                              </g>
                              <g
                                transform={`translate(${city.cx + 16}, ${city.cy - 24})`}
                                className={`e2i-pill-tag${isActive ? " selected" : ""
                                  }`}
                              >
                                <rect
                                  x="0"
                                  y="0"
                                  width={pillW}
                                  height="24"
                                  rx="12"
                                  fill={isActive ? "#FF6B00" : "#351044"}
                                  stroke={
                                    isActive
                                      ? "#FFFFFF"
                                      : "rgba(255, 255, 255, 0.25)"
                                  }
                                  strokeWidth={isActive ? "1.5" : "0.8"}
                                />
                                <text
                                  x={pillW / 2}
                                  y="16"
                                  fill="#FFFFFF"
                                  fontSize="11.5"
                                  fontWeight="700"
                                  textAnchor="middle"
                                  fontFamily="inherit"
                                >
                                  {city.name}
                                </text>
                              </g>
                            </g>
                          );
                        })}
                      </svg>
                    </div>

                    <div className="e2i-controls-bar">
                      <button
                        type="button"
                        className="e2i-btn-ctrl"
                        title="Replay 3D Earth-to-India Animation"
                        aria-label="Replay 3D Earth-to-India Animation"
                        onClick={() => setMapZoomKey((k) => k + 1)}
                      >
                        <RotateCcw size={13} aria-hidden="true" />
                        <span>Replay 3D Intro</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="ss-map-col-right compact">
                  <div className="ss-map-header-block compact">
                    <div className="ss-map-title-row">
                      <span className="ss-map-header-pin-wrap" aria-hidden="true">
                        <MapPin size={22} className="ss-map-header-pin-icon" />
                      </span>
                      <h2 id="map-heading" className="ss-map-heading-text">
                        India&apos;s Success Map
                      </h2>
                    </div>
                    <p className="ss-map-subtitle-text">
                      Our on-ground impact across key business hubs.
                    </p>
                    <div className="ss-map-accent-bar" aria-hidden="true" />
                  </div>

                  <div
                    className="ss-map-city-tabs compact"
                    role="tablist"
                    aria-label="Key City Hubs"
                    onKeyDown={(e) => {
                      const curIdx = CITY_HUBS.findIndex(
                        (c) => c.id === activeCityId
                      );
                      handleTablistKeyDown(e, CITY_HUBS, curIdx, (idx) =>
                        setActiveCityId(CITY_HUBS[idx].id)
                      );
                    }}
                  >
                    {CITY_HUBS.map((city) => {
                      const isSelected = city.id === activeCityId;
                      return (
                        <button
                          key={city.id}
                          type="button"
                          role="tab"
                          aria-selected={isSelected}
                          tabIndex={isSelected ? 0 : -1}
                          className={`ss-map-tab-pill${isSelected ? " active" : ""
                            }`}
                          onClick={() => setActiveCityId(city.id)}
                        >
                          <MapPin
                            size={14}
                            className="ss-tab-pill-icon"
                            aria-hidden="true"
                          />
                          <span>{city.name}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="ss-map-city-dashboard">
                    <div className="ss-dash-top-row">
                      <div className="ss-dash-city-info">
                        <div className="ss-dash-title-flex">
                          <MapPin
                            size={22}
                            className="ss-dash-inline-pin"
                            aria-hidden="true"
                          />
                          <h3 className="ss-dash-city-name">
                            {activeCity.headingLine1}
                            <br />
                            {activeCity.headingLine2}
                          </h3>
                        </div>
                        <p className="ss-dash-desc">
                          {activeCity.supportingText}
                        </p>
                      </div>

                      <div className="ss-dash-metrics-container">
                        <div className="ss-dash-metric-card">
                          <div className="ss-dash-icon-box" aria-hidden="true">
                            <Briefcase size={26} className="ss-dash-metric-lucide" />
                          </div>
                          <div className="ss-dash-metric-text-group">
                            <span className="ss-dash-metric-number">
                              {activeCity.storiesCount}
                            </span>
                            <span className="ss-dash-metric-title">
                              Success Stories
                            </span>
                          </div>
                        </div>

                        <div className="ss-dash-metric-card">
                          <div className="ss-dash-icon-box" aria-hidden="true">
                            <Layers size={26} className="ss-dash-metric-lucide" />
                          </div>
                          <div className="ss-dash-metric-text-group">
                            <span className="ss-dash-metric-number">
                              {activeCity.industriesCount}
                            </span>
                            <span className="ss-dash-metric-title">
                              Industries Supported
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="ss-dash-industries-row">
                      <h4 className="ss-dash-industries-title">
                        Key Industries in {activeCity.name}
                      </h4>
                      <div className="ss-dash-tags-list">
                        {activeCity.keyIndustries.map((ind) => (
                          <span key={ind} className="ss-dash-industry-tag">
                            <CityIndustryIcon name={ind} />
                            <span>{ind}</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      className="ss-dash-explore-button"
                      aria-label={`Explore ${activeCity.name} Success Stories`}
                      onClick={() => handleExploreCity(activeCity)}
                    >
                      <span>Explore {activeCity.name} Success Stories</span>
                      <ArrowRight
                        size={17}
                        className="ss-dash-arrow-icon"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </div>

              <div className="ss-map-bottom-strip-v2 compact">
                <div className="ss-strip-metric-block">
                  <div className="ss-strip-metric-icon-wrap" aria-hidden="true">
                    <BarChart2 size={22} className="ss-strip-metric-lucide" />
                  </div>
                  <span className="ss-strip-metric-text">4 Key Cities</span>
                </div>
                <div className="ss-strip-metric-divider" aria-hidden="true" />
                <div className="ss-strip-metric-block">
                  <div className="ss-strip-metric-icon-wrap" aria-hidden="true">
                    <Layers size={22} className="ss-strip-metric-lucide" />
                  </div>
                  <span className="ss-strip-metric-text">Multiple Industries</span>
                </div>
                <div className="ss-strip-metric-divider" aria-hidden="true" />
                <div className="ss-strip-metric-block">
                  <div className="ss-strip-metric-icon-wrap" aria-hidden="true">
                    <Users size={22} className="ss-strip-metric-lucide" />
                  </div>
                  <span className="ss-strip-metric-text">
                    20+ Verified Clients
                  </span>
                </div>
                <div className="ss-strip-metric-divider" aria-hidden="true" />
                <div className="ss-strip-metric-block">
                  <div className="ss-strip-metric-icon-wrap" aria-hidden="true">
                    <ShieldCheck size={22} className="ss-strip-metric-lucide" />
                  </div>
                  <span className="ss-strip-metric-text">
                    Government Scheme Success
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* ---------------- 10. Verified Google Reviews ---------------- */}
          <section
            className="ss-reviews-section"
            aria-labelledby="reviews-title"
          >
            <div className="ss-reviews-container">
              <div className="ss-reviews-header-row">
                <div className="ss-reviews-title-box">
                  <div className="ss-reviews-eyebrow">
                    <span className="ss-reviews-orange-dot" aria-hidden="true" />
                    <span>VERIFIED GOOGLE REVIEWS</span>
                  </div>
                  <h2 id="reviews-title" className="ss-reviews-main-title">
                    Real Words. <em>Real Trust.</em>
                  </h2>
                  <p className="ss-reviews-subtitle">
                    Discover what entrepreneurs and business owners say about
                    their journey with Growthora Advisory.
                  </p>
                </div>
              </div>

              <div
                className="ss-reviews-showcase"
                role="region"
                aria-label="Google Reviews"
              >
                <div className="ss-reviews-slide-grid">
                  <div className="ss-reviews-left-col">
                    <FeaturedTestimonialCard review={activeReviewSlide.featured} />
                    <QrConnectSection />
                  </div>

                  <div className="ss-reviews-right-col">
                    <div className="ss-reviews-deck-wrap">
                      <SupportingReviewsDeck reviews={allSupportingReviews} />
                    </div>

                    <div className="ss-google-summary-box">
                      <div className="ss-gsummary-left">
                        <GoogleBadgeIcon size={34} />
                      </div>
                      <div className="ss-gsummary-divider" aria-hidden="true" />
                      <div className="ss-gsummary-center">
                        <div className="ss-gsummary-score-row">
                          <span className="ss-gsummary-score">4.9/5</span>
                          <span
                            className="ss-gsummary-stars"
                            aria-label="5 out of 5 stars"
                          >
                            ★★★★★
                          </span>
                        </div>
                        <span className="ss-gsummary-count">
                          Based on 500+ Google Reviews
                        </span>
                      </div>
                      <div className="ss-gsummary-right">
                        <a
                          href="https://www.google.com/search?q=growthora"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ss-gsummary-btn"
                        >
                          <span>Read All Reviews on Google</span>
                          <ArrowUpRight
                            size={14}
                            className="ss-gsummary-arrow"
                            aria-hidden="true"
                          />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ---------------- 12. Clarity & Transparency: Founder FAQs ---------------- */}
          <section className="ss-faq-section" aria-labelledby="faq-title">
            <div className="ss-container">
              <div className="ss-faq-grid">
                <div className="ss-faq-left">
                  <div className="ss-faq-badge-wrap">
                    <span className="ss-faq-badge">
                      <span className="ss-faq-badge-dot">•</span>CLARITY &amp;
                      TRANSPARENCY<span className="ss-faq-badge-dot">•</span>
                    </span>
                  </div>

                  <h2 id="faq-title" className="ss-faq-heading">
                    What Founders <em>Ask Us</em> Most.
                  </h2>

                  <div
                    className="ss-faq-heading-underline-wrap"
                    aria-hidden="true"
                  >
                    <svg
                      className="ss-faq-heading-underline-svg"
                      viewBox="0 0 160 12"
                      fill="none"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M 3 8 C 45 3, 115 2, 157 9"
                        stroke="#FF6500"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>

                  <p className="ss-faq-desc">
                    Clear answers to key questions on collateral-free funding,
                    registration timelines, and eligibility criteria.
                  </p>

                  <div className="ss-faq-cta-wrap">
                    <button
                      type="button"
                      className="ss-faq-cta-btn"
                      aria-label="Run Eligibility Match"
                      onClick={() => setIsEligOpen(true)}
                    >
                      <span>Run Eligibility Match</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </button>
                  </div>

                  <div className="ss-faq-trust-card">
                    <div className="ss-faq-trust-item">
                      <div className="ss-faq-trust-icon-box" aria-hidden="true">
                        <Headphones size={18} />
                      </div>
                      <span className="ss-faq-trust-label">
                        Expert
                        <br />
                        Guidance
                      </span>
                    </div>
                    <div className="ss-faq-trust-divider" aria-hidden="true" />
                    <div className="ss-faq-trust-item">
                      <div className="ss-faq-trust-icon-box" aria-hidden="true">
                        <Layers size={18} />
                      </div>
                      <span className="ss-faq-trust-label">
                        Transparent
                        <br />
                        Process
                      </span>
                    </div>
                    <div className="ss-faq-trust-divider" aria-hidden="true" />
                    <div className="ss-faq-trust-item">
                      <div className="ss-faq-trust-icon-box" aria-hidden="true">
                        <Handshake size={18} />
                      </div>
                      <span className="ss-faq-trust-label">
                        Personalized
                        <br />
                        Support
                      </span>
                    </div>
                  </div>
                </div>

                <div
                  className="ss-faq-list"
                  role="region"
                  aria-label="Frequently Asked Questions Accordion"
                >
                  {SUCCESS_FAQS.map((item, idx) => {
                    const isOpen = openFaqIdx === idx;
                    const QIcon = FAQ_ICONS[idx] || Sparkles;
                    const panelId = `faq-answer-${idx}`;
                    const qId = `faq-question-${idx}`;
                    return (
                      <div
                        key={item.q}
                        className={`ss-faq-item${isOpen ? " open" : ""}`}
                      >
                        <button
                          type="button"
                          className="ss-faq-trigger"
                          id={qId}
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                        >
                          <div className="ss-faq-q-icon" aria-hidden="true">
                            <QIcon size={16} />
                          </div>
                          <h4 className="ss-faq-trigger-title">{item.q}</h4>
                          <div className="ss-faq-icon" aria-hidden="true">
                            {isOpen ? (
                              <Minus size={14} strokeWidth={2.5} />
                            ) : (
                              <Plus size={14} strokeWidth={2.5} />
                            )}
                          </div>
                        </button>
                        <div
                          id={panelId}
                          role="region"
                          aria-labelledby={qId}
                          className="ss-faq-body"
                        >
                          <div className="ss-faq-body-inner">{item.a}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

        </div>
      )}

      {/* ---------------- Growthora Footer ---------------- */}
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
                {[
                  ["Registration", "/services/registration"],
                  ["Finance & Funding", "/services/finance-funding"],
                  ["Certifications", "/services/certifications"],
                  ["Branding", "/services/branding"],
                  ["Operations", "/services/operations"],
                  ["Legal & CA", "/services/legal-ca"],
                  ["MSME Benefits", "/services/msme-benefits"],
                  ["IPO & Valuation", "/services/ipo"],
                ].map(([label, path]) => (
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
                {[
                  ["PMEGP", "/schemes/pmegp"],
                  ["Mudra Loan", "/schemes/mudra-loan"],
                  ["CGTMSE", "/schemes/cgtmse"],
                  ["Startup India", "/schemes/startup-india-seed-fund"],
                  ["Stand-Up India", "/schemes/standup-india"],
                  ["CLCSS / ZED", "/schemes/zed-scheme"],
                  ["NIDHI Schemes", "/schemes/nidhi-prayas"],
                ].map(([label, path]) => (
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
                {[
                  ["About", "/about"],
                  ["Success Stories", "/success-stories"],
                  ["Growthora Insights", "/growthora-insights"],
                  ["Blogs", "/blog"],
                  ["Business Suchna", "/business-suchna"],
                  ["Careers", "/careers"],
                  ["Contact", "/contact"],
                  ["Case Studies", "/case-studies"],
                  ["Company Profile (PDF)", "/company-profile.pdf"],
                ].map(([label, path]) => (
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
              <a
                href="mailto:info@growthoraadvisory.com"
                className="contact-card"
              >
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
                  {[
                    [
                      "jaipur",
                      "Jaipur",
                      "Plot No. 350 Ramkripa Tower, 3rd Floor, Himmat Nagar, Bajaj Nagar, Tonk Road, Jaipur, Rajasthan",
                    ],
                    [
                      "ahmedabad",
                      "Ahmedabad",
                      "A-204, Empire Business Hub, Nr Shukan Mall, Science City Road, Sola, Ahmedabad, Gujarat",
                    ],
                    [
                      "pune",
                      "Pune",
                      "Office No. 902, Maruti Millennium Tower, Pune-Mumbai Highway, Baner, Pune, Maharashtra",
                    ],
                    [
                      "bengaluru",
                      "Bengaluru",
                      "MFAR Silver Line Tech Park, Hub.iTrosys, Plot No. 180, EPIP Zone, Whitefield, Bengaluru, Karnataka",
                    ],
                    [
                      "chennai",
                      "Chennai",
                      "Workzen Business Centre, 73C, Secretariat Colony, Venkatapuram, Ambattur, Chennai, Tamil Nadu - 600053",
                    ],
                  ].map(([slug, label, query]) => (
                    <a
                      key={slug}
                      className={`map-pin pin-${slug}`}
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        query
                      )}`}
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
                <form
                  className="newsletter-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    const inp = e.currentTarget.elements.newsletterEmail;
                    if (inp && inp.value.trim()) {
                      setNewsletterMsg(
                        `Subscribed ${inp.value.trim()} successfully.`
                      );
                      inp.value = "";
                    }
                  }}
                >
                  <label htmlFor={`${formId}-news`} className="ss-sr-only">
                    Email address
                  </label>
                  <input
                    id={`${formId}-news`}
                    type="email"
                    name="newsletterEmail"
                    placeholder="Enter your email address"
                    required
                    autoComplete="email"
                  />
                  <button type="submit" aria-label="Subscribe to newsletter">
                    <ArrowRight size={18} aria-hidden="true" />
                  </button>
                </form>
                {newsletterMsg && (
                  <p
                    className="ss-news-ok"
                    role="status"
                    style={{ marginBottom: "8px" }}
                  >
                    {newsletterMsg}
                  </p>
                )}
                <label className="newsletter-consent">
                  <input type="checkbox" defaultChecked />
                  <span>
                    I agree to receive important updates from Growthora.
                  </span>
                </label>
              </div>
            </div>

            <div className="offices-section">
              <div className="offices-header-row">
                <h4>Our Offices</h4>
              </div>
              <div className="offices-grid">
                {[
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
                ].map((off) => (
                  <a
                    key={off.city}
                    className="office-card"
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      off.address
                    )}`}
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
                        <ArrowUpRight
                          size={16}
                          className="ext-icon"
                          aria-hidden="true"
                        />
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

      {/* ---------------- Native Dialog Modals ---------------- */}
      <VideoTestimonialDialog
        item={activeVideo}
        onClose={() => setActiveVideo(null)}
      />
      <ConsultationWizardDialog
        isOpen={isConsultOpen}
        onClose={() => setIsConsultOpen(false)}
      />
      <EligibilityMatchDialog
        isOpen={isEligOpen}
        onClose={() => setIsEligOpen(false)}
      />
    </div>
  );
}
