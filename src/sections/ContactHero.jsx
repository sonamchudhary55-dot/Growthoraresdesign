import { useId } from "react";
import "./ContactHero.css";

export default function ContactHero() {
  const uid = useId();
  const shadowId = `${uid}-sh`;
  const orangeGradId = `${uid}-or`;

  return (
    <section className="cu-hero">
      <div className="cu-hero-wrap">
        <div className="cu-hero-inner">
          <div className="cu-hl">
            <h1>
              Your Next Big Opportunity
              <br />
              <span>Starts With One Conversation.</span>
            </h1>
            <div className="cu-ln" aria-hidden="true" />
            <p className="cu-sub">
              Connect with our experts, share your vision, and discover the
              right way forward.
            </p>
            <div className="cu-cta">
              <a className="cu-btn cu-b1" href="tel:18004102598">
                Call 1800 410 2598
              </a>
              <a
                className="cu-btn cu-b2"
                href="mailto:info@growthoraadvisory.com"
              >
                info@growthoraadvisory.com
              </a>
            </div>
          </div>

          <div className="cu-hr">
            <svg
              className="cu-hp"
              viewBox="0 0 540 590"
              role="img"
              aria-label="Orange and black support headset"
            >
              <defs>
                <filter
                  id={shadowId}
                  x="-30%"
                  y="-30%"
                  width="160%"
                  height="170%"
                >
                  <feDropShadow
                    dx="0"
                    dy="26"
                    stdDeviation="24"
                    floodColor="#F26B1D"
                    floodOpacity=".25"
                  />
                </filter>
                <linearGradient
                  id={orangeGradId}
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="1"
                >
                  <stop offset="0" stopColor="#FF8F45" />
                  <stop offset="1" stopColor="#E4570D" />
                </linearGradient>
              </defs>
              <circle
                cx="268"
                cy="282"
                r="158"
                fill="#fff"
                filter={`url(#${shadowId})`}
              />
              <path
                d="M92 330C82 170 170 88 270 88C370 88 458 170 448 330"
                fill="none"
                stroke="#111"
                strokeWidth="44"
                strokeLinecap="round"
              />
              <path
                d="M112 250C132 156 200 112 270 110"
                fill="none"
                stroke="#fff"
                strokeOpacity=".14"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <path
                d="M100 296L88 352"
                stroke="#bdbdbd"
                strokeWidth="15"
                strokeLinecap="round"
              />
              <path
                d="M100 296L88 352"
                stroke="#f6f6f6"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d="M440 296L452 352"
                stroke="#bdbdbd"
                strokeWidth="15"
                strokeLinecap="round"
              />
              <path
                d="M440 296L452 352"
                stroke="#f6f6f6"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <ellipse
                cx="56"
                cy="398"
                rx="56"
                ry="120"
                fill={`url(#${orangeGradId})`}
              />
              <ellipse cx="92" cy="396" rx="62" ry="112" fill="#111" />
              <ellipse cx="104" cy="398" rx="34" ry="72" fill="#050505" />
              <ellipse
                cx="78"
                cy="352"
                rx="12"
                ry="40"
                fill="#fff"
                opacity=".08"
              />
              <ellipse cx="418" cy="384" rx="40" ry="104" fill="#111" />
              <ellipse
                cx="474"
                cy="392"
                rx="60"
                ry="122"
                fill={`url(#${orangeGradId})`}
                transform="rotate(3 474 392)"
              />
              <ellipse
                cx="480"
                cy="392"
                rx="40"
                ry="90"
                fill="#fff"
                opacity=".14"
              />
              <ellipse
                cx="462"
                cy="330"
                rx="10"
                ry="36"
                fill="#fff"
                opacity=".25"
              />
              <path
                d="M456 500C436 566 330 574 236 548"
                fill="none"
                stroke="#111"
                strokeWidth="10"
                strokeLinecap="round"
              />
              <rect
                x="150"
                y="522"
                width="96"
                height="52"
                rx="26"
                fill="#111"
                transform="rotate(-16 198 548)"
              />
              <g transform="translate(236 150)">
                <path
                  d="M12 38V30a20 20 0 0 1 40 0v8"
                  stroke="#F26B1D"
                  strokeWidth="5"
                  strokeLinecap="round"
                  fill="none"
                />
                <rect
                  x="8"
                  y="34"
                  width="11"
                  height="17"
                  rx="5.5"
                  fill="#F26B1D"
                />
                <rect
                  x="45"
                  y="34"
                  width="11"
                  height="17"
                  rx="5.5"
                  fill="#F26B1D"
                />
                <path
                  d="M51 50q0 8-13 8"
                  stroke="#F26B1D"
                  strokeWidth="4"
                  strokeLinecap="round"
                  fill="none"
                />
                <circle cx="36" cy="58" r="3.5" fill="#F26B1D" />
              </g>
              <text
                x="268"
                y="300"
                textAnchor="middle"
                fontSize="74"
                fontWeight="700"
                fill="#E8590C"
                letterSpacing="-2"
              >
                24H
              </text>
              <text
                x="268"
                y="352"
                textAnchor="middle"
                fontSize="38"
                fontWeight="600"
                fill="#111"
              >
                Expert
              </text>
              <text
                x="268"
                y="394"
                textAnchor="middle"
                fontSize="38"
                fontWeight="600"
                fill="#111"
              >
                Response
              </text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
