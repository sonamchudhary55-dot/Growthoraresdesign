import { useEffect, useState } from "react";
import growthoraLogo from "../assets/growthora-official-logo.webp";
import mapBgVideo from "../assets/imgg18.mp4";
import heroBgImg from "../assets/imgg19.jpg";
import cardsBgImg from "../assets/imgg20.jpg";
import "./ContactHero.css";

const OFFICES = [
  {
    n: "Ahmedabad",
    a: "A-204, Empire Business Hub, Nr. Shukan Mall, Science City Road, Sola, Ahmedabad",
    q: "Empire Business Hub Science City Road Sola Ahmedabad",
    x: 42,
    y: 38,
  },
  {
    n: "Bengaluru",
    a: "MFAR Silver Line Tech Park, 180, EPIP Zone, Whitefield, Bengaluru 560066",
    q: "MFAR Silver Line Tech Park Whitefield Bengaluru",
    x: 68,
    y: 76,
  },
  {
    n: "Pune",
    a: "Office No. 902, Maruti Millennium Tower, Pune-Mumbai Highway, Baner, Pune",
    q: "Maruti Millennium Tower Baner Pune",
    x: 62,
    y: 55,
  },
  {
    n: "Jaipur",
    a: "Plot No. 350, Ramkripa Tower, 3rd Floor, Himmat Nagar, Bajaj Nagar, Tonk Road, Jaipur",
    q: "Plot No 350 Ramkripa Tower Himmat Nagar Bajaj Nagar Tonk Road Jaipur",
    x: 24,
    y: 22,
  },
  {
    n: "Chennai",
    a: "Workzen Business Centre, 73C, Secretariat Colony, Venkatapuram, Ambattur, Chennai 600053",
    q: "Workzen Business Centre Ambattur Chennai",
    x: 80,
    y: 40,
  },
];

// Route order: Jaipur -> Ahmedabad -> Pune -> Chennai -> Bengaluru
const ROUTE_PATH = "M 24 22 L 42 38 L 62 55 L 80 40 L 68 76";

export default function ContactHero() {
  const [i, setI] = useState(3); // Jaipur by default
  const [slide, setSlide] = useState(0); // 0 = map, 1 = visit/call/email cards
  const [paused, setPaused] = useState(false);
  const o = OFFICES[i];

  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => {
      setSlide((prev) => (prev === 0 ? 1 : 0));
    }, 6500);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <div className="cu">
      {/* HERO */}
      <section className="cu-hero">
        <img className="cu-hero-bg" src={heroBgImg} alt="" aria-hidden="true" />
        <div className="cu-hero-scrim" aria-hidden="true" />
        <div className="cu-hero-glow-tl" aria-hidden="true" />
        <div className="cu-hero-glow-br" aria-hidden="true" />
        <img
          src={growthoraLogo}
          alt="Growthora Advisory"
          className="cu-hero-logo"
        />
        <h1>Contact Us</h1>
        <p>
          Need an expert? You are more than welcomed to leave your contact info
          and we will be in touch shortly
        </p>

        <div className="cu-tabs">
          {OFFICES.map((c, k) => (
            <button
              type="button"
              key={c.n}
              className={k === i ? "on" : ""}
              onClick={() => setI(k)}
            >
              {c.n}
            </button>
          ))}
        </div>
      </section>

      {/* CONTINUOUS SLIDER: MAP -> VISIT / CALL / EMAIL */}
      <section
        className="cu-stage"
        aria-live="polite"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
      >
        <div
          className="cu-slider-track"
          style={{ transform: `translateX(-${slide * 50}%)` }}
        >
          {/* SLIDE 1: 5-CITY GROWTHORA LOCATIONS MAP */}
          <div className="cu-slide cu-map">
            <video
              className="cu-map-bg"
              src={mapBgVideo}
              autoPlay
              loop
              muted
              playsInline
              aria-hidden="true"
            />
            <div className="cu-map-scrim" aria-hidden="true" />

            <svg
              className="cu-route-svg"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                className="cu-route-base"
                d={ROUTE_PATH}
                fill="none"
                vectorEffect="non-scaling-stroke"
              />
              <path
                className="cu-route-flow"
                d={ROUTE_PATH}
                fill="none"
                pathLength="100"
                vectorEffect="non-scaling-stroke"
              />
              <circle r="1.4" className="cu-route-dot">
                <animateMotion dur="5.5s" repeatCount="indefinite" path={ROUTE_PATH} />
              </circle>
            </svg>

            <div className="cu-pins-layer" role="region" aria-label="Growthora 5 Office Locations">
              {OFFICES.map((office, idx) => {
                const isAct = idx === i;
                return (
                  <button
                    key={office.n}
                    type="button"
                    className={`cu-pin${isAct ? " is-active" : ""}`}
                    style={{ left: `${office.x}%`, top: `${office.y}%` }}
                    onClick={() => setI(idx)}
                    aria-label={`Select ${office.n} office`}
                  >
                    <span className="cu-pin-pulse" aria-hidden="true" />
                    <span className="cu-pin-dot" aria-hidden="true" />
                    <span className="cu-pin-label">{office.n}</span>
                  </button>
                );
              })}
            </div>

            <div className="cu-info">
              <div>
                <b>Growthora Advisory – {o.n}</b>
                <span>{o.a}</span>
              </div>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.q)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Directions
              </a>
            </div>
          </div>

          {/* SLIDE 2: VISIT / CALL / EMAIL */}
          <div className="cu-slide cu-cards-wrap">
            <img className="cu-cards-bg" src={cardsBgImg} alt="" aria-hidden="true" />
            <div className="cu-cards-scrim" aria-hidden="true" />
            <div className="cu-cards">
              <a
                className="cu-card"
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.q)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg viewBox="0 0 24 24">
                  <path d="M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6" />
                </svg>
                <h3>Visit Us</h3>
                <p>{o.a}</p>
                <span className="cu-card-link">Open in Google Maps →</span>
              </a>

              <a className="cu-card" href="tel:+919005427979">
                <svg viewBox="0 0 24 24">
                  <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />
                </svg>
                <h3>Call Us</h3>
                <p>
                  Talk to our senior consultants, Mon – Sat, 9:00 AM – 6:00 PM IST.
                </p>
                <span className="cu-card-link">+91 90054 27979</span>
                <small>Toll-Free: 1800 410 2598</small>
              </a>

              <a
                className="cu-card"
                href="mailto:info@growthoraadvisory.com"
              >
                <svg viewBox="0 0 24 24">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M3 7l9 6 9-6" />
                </svg>
                <h3>Email Us</h3>
                <p>Send us your query and we will reply within 24 hours.</p>
                <span className="cu-card-link">info@growthoraadvisory.com</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
