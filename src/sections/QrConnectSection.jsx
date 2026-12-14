import { useMemo } from "react";
import QRCode from "qrcode";

const SOCIAL_SCANNERS = [
  {
    id: "facebook",
    eyebrow: "Follow us on",
    title: "Facebook",
    handle: "@Facebook Page",
    href: "https://www.facebook.com/share/1TdvSogAKd/",
    cardClass: "is-facebook",
    hasCenterIcon: false,
  },
  {
    id: "instagram",
    eyebrow: "Follow us on",
    title: "Instagram",
    handle: "@Instagram Page",
    href: "https://instagram.com/growthora_advisory",
    cardClass: "is-instagram",
    hasCenterIcon: false,
  },
  {
    id: "google",
    eyebrow: "Review us on",
    title: "Google",
    handle: "@Google Page",
    href: "https://www.google.com/search?q=Growthora+Advisory",
    cardClass: "is-google",
    hasCenterIcon: true,
  },
  {
    id: "whatsapp",
    eyebrow: "Follow us on",
    title: "WhatsApp",
    handle: "@WhatsApp Channel",
    href: "https://wa.me/919005427979",
    cardClass: "is-whatsapp",
    hasCenterIcon: true,
  },
];

function TopBrandBadge({ id }) {
  if (id === "facebook") {
    return (
      <svg viewBox="0 0 48 48" className="ss-qr-standee-icon" aria-hidden="true">
        <defs>
          <linearGradient id="ssFbTopGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#26A2FF" />
            <stop offset="100%" stopColor="#0866FF" />
          </linearGradient>
        </defs>
        <circle cx="24" cy="24" r="22" fill="url(#ssFbTopGrad)" />
        <path
          d="M28.8 25.8l.9-5.4h-5.2v-3.5c0-1.5.7-2.9 3-2.9h2.4V9.4s-2.1-.4-4.2-.4c-4.3 0-7.1 2.6-7.1 7.3v4.1h-4.7v5.4h4.7V40h5.9V25.8h4.3z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  if (id === "instagram") {
    return (
      <svg viewBox="0 0 48 48" className="ss-qr-standee-icon" aria-hidden="true">
        <defs>
          <linearGradient id="ssIgTopGrad" x1="12%" y1="92%" x2="88%" y2="8%">
            <stop offset="0%" stopColor="#FFCE54" />
            <stop offset="45%" stopColor="#EE2A7B" />
            <stop offset="100%" stopColor="#7232BD" />
          </linearGradient>
        </defs>
        <rect x="3" y="3" width="42" height="42" rx="12" fill="url(#ssIgTopGrad)" />
        <rect
          x="11"
          y="11"
          width="26"
          height="26"
          rx="7.5"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="3.2"
        />
        <circle
          cx="24"
          cy="24"
          r="6.2"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="3.1"
        />
        <circle cx="31.5" cy="16.5" r="2" fill="#FFFFFF" />
      </svg>
    );
  }

  if (id === "google") {
    return (
      <svg viewBox="0 0 48 48" className="ss-qr-standee-icon" aria-hidden="true">
        <circle cx="24" cy="24" r="22" fill="#232B35" />
        <path
          fill="#4285F4"
          d="M35.6 24.3c0-.9-.1-1.7-.2-2.5H24v4.8h6.6c-.3 1.5-1.2 2.9-2.5 3.7v3.1h4c2.3-2.1 3.5-5.3 3.5-9.1z"
        />
        <path
          fill="#34A853"
          d="M24 36c3.3 0 6.1-1.1 8.1-3l-4-3.1c-1.1.7-2.5 1.2-4.1 1.2-3.2 0-5.9-2.1-6.9-5h-4.1v3.2c2.1 4.1 6.3 6.7 11 6.7z"
        />
        <path
          fill="#FBBC05"
          d="M17.1 26.1c-.2-.7-.4-1.4-.4-2.1s.1-1.4.4-2.1v-3.2h-4.1c-.8 1.6-1.3 3.4-1.3 5.3s.5 3.7 1.3 5.3l4.1-3.2z"
        />
        <path
          fill="#EA4335"
          d="M24 16.9c1.8 0 3.4.6 4.7 1.8l3.5-3.5C30.1 13.2 27.3 12 24 12c-4.7 0-8.9 2.6-11 6.7l4.1 3.2c1-2.9 3.7-5 6.9-5z"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 48 48" className="ss-qr-standee-icon" aria-hidden="true">
      <defs>
        <linearGradient id="ssWaTopGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#4AF37A" />
          <stop offset="100%" stopColor="#16B54D" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="22" fill="url(#ssWaTopGrad)" />
      <path
        d="M24 11.2A12.6 12.6 0 0 0 13.4 30.6l-1.8 6.4 6.6-1.7A12.6 12.6 0 1 0 24 11.2zm6.6 17.6c-.3.8-1.5 1.4-2.3 1.5-.6.1-1.4.2-3.6-.7-3.3-1.3-5.4-4.7-5.6-4.9-.2-.2-1.3-1.8-1.3-3.4s.8-2.4 1.1-2.7c.3-.3.6-.4.9-.4h.7c.2 0 .5 0 .8.7l1.1 2.8c.1.2.1.5 0 .8l-.5.7c-.2.2-.3.4-.1.7.2.4 1.1 1.9 2.5 3.1 1.7 1.5 3.1 2 3.5 2.1.3.1.6.1.8-.2l1.1-1.3c.3-.3.5-.3.9-.1l2.7 1.3c.4.2.7.3.8.5.1.4 0 1.2-.3 1.9z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function MiniCenterMark({ id }) {
  if (id === "google") {
    return (
      <span className="ss-qr-inline-mark is-google" aria-hidden="true">
        G
      </span>
    );
  }
  if (id === "whatsapp") {
    return (
      <span className="ss-qr-inline-mark is-whatsapp" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="13" height="13" fill="none">
          <circle cx="12" cy="12" r="10.5" fill="#FFFFFF" stroke="#111111" strokeWidth="1.8" />
          <path
            d="M9.4 7.7c-.2-.4-.4-.4-.7-.4h-.5c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.1 3.1 1.3 3.3c.2.2 2.2 3.4 5.4 4.7 2.7 1.1 3.2.8 3.8.8.6-.1 1.9-.8 2.1-1.5.3-.8.3-1.4.2-1.5-.1-.1-.3-.2-.7-.4l-1.9-.9c-.3-.1-.5-.2-.7.2l-.8 1c-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.5-1.6-.9-.8-1.5-1.9-1.7-2.2-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6l-.9-2z"
            fill="#111111"
          />
        </svg>
      </span>
    );
  }
  return null;
}

/**
 * Generates an inline SVG QR code using Error Correction Level H so cards remain
 * sharp and scannable at standee dimensions.
 */
function StandeeQrSvg({ url, centerId, hasCenterIcon }) {
  const { pathData, viewSize } = useMemo(() => {
    const qr = QRCode.create(url, { errorCorrectionLevel: "H" });
    const size = qr.modules.size;
    const data = qr.modules.data;
    const margin = 1;
    const mid = (size - 1) / 2;
    const clearHalf = 2.8;

    let d = "";
    for (let r = 0; r < size; r += 1) {
      for (let c = 0; c < size; c += 1) {
        if (
          hasCenterIcon &&
          Math.abs(r - mid) <= clearHalf &&
          Math.abs(c - mid) <= clearHalf
        ) {
          continue;
        }
        if (data[r * size + c]) {
          d += `M${c + margin},${r + margin}h1v1h-1z`;
        }
      }
    }

    return {
      pathData: d,
      viewSize: size + margin * 2,
    };
  }, [url, hasCenterIcon]);

  return (
    <div className="ss-qr-standee-qrbox">
      <svg
        viewBox={`0 0 ${viewSize} ${viewSize}`}
        className="ss-qr-svg"
        role="img"
        aria-label={`QR code for ${url}`}
        shapeRendering="crispEdges"
      >
        <rect width={viewSize} height={viewSize} fill="#FFFFFF" />
        <path d={pathData} fill="#111111" />
      </svg>
      {hasCenterIcon && <MiniCenterMark id={centerId} />}
    </div>
  );
}

export default function QrConnectSection() {
  return (
    <div className="ss-qr-section" aria-labelledby="ss-qr-heading">
      <div className="ss-qr-header">
        <h3 id="ss-qr-heading" className="ss-qr-heading">
          Scan to Connect With Us
        </h3>
        <p className="ss-qr-subtitle">
          Scan any QR code below to connect with Growthora Advisory Private
          Limited.
        </p>
      </div>

      <div className="ss-qr-social-grid" aria-label="Growthora social QR codes">
        {SOCIAL_SCANNERS.map((item) => (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`ss-qr-standee-card ${item.cardClass}`}
            aria-label={`${item.eyebrow} ${item.title} — ${item.handle}`}
          >
            <div className="ss-qr-standee-top">
              <div className="ss-qr-standee-badge-wrap">
                <TopBrandBadge id={item.id} />
              </div>
              <span className="ss-qr-standee-eyebrow">{item.eyebrow}</span>
              <strong className="ss-qr-standee-title">{item.title}</strong>
            </div>

            <div className="ss-qr-standee-arch">
              <StandeeQrSvg
                url={item.href}
                centerId={item.id}
                hasCenterIcon={item.hasCenterIcon}
              />
            </div>

            <div className="ss-qr-standee-footer">
              <span>{item.handle}</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
