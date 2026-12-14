import { useId } from 'react';

/* Miniature 3D / layered SVG illustrations for all 14 services */
export function ServiceIllustration({ serviceId, className = '' }) {
  const uid = useId().replace(/:/g, '');
  const gOr = `${uid}-or`;
  const gNv = `${uid}-nv`;
  const gSf = `${uid}-sf`;

  const renderGraphic = () => {
    switch (serviceId) {
      case 'website-development':
        return (
          <>
            <ellipse cx="32" cy="52" rx="22" ry="4" fill="#111827" opacity="0.12" />
            <rect x="10" y="12" width="44" height="30" rx="5" fill={`url(#${gNv})`} />
            <rect x="13" y="15" width="38" height="24" rx="3" fill={`url(#${gOr})`} />
            <path d="M25 23l-5 4 5 4M39 23l5 4-5 4M34 21l-4 12" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M5 44h54l-3 5H8l-3-5z" fill="#334155" />
            <rect x="26" y="45" width="12" height="2" rx="1" fill="#94A3B8" />
          </>
        );

      case 'seo-organic-growth':
        return (
          <>
            <ellipse cx="32" cy="53" rx="22" ry="4" fill="#111827" opacity="0.1" />
            <rect x="8" y="12" width="42" height="32" rx="6" fill={`url(#${gSf})`} stroke="#E5E7EB" strokeWidth="1.5" />
            <path d="M8 20h42v-3a5 5 0 0 0-5-5H13a5 5 0 0 0-5 5v3z" fill={`url(#${gOr})`} />
            <circle cx="14" cy="16" r="1.5" fill="#FFFFFF" />
            <circle cx="19" cy="16" r="1.5" fill="#FFFFFF" opacity="0.7" />
            <path d="M14 36l7-7 5 4 8-8" stroke="#F97316" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="42" cy="34" r="10.5" fill="#FFFFFF" stroke={`url(#${gNv})`} strokeWidth="3.2" />
            <circle cx="42" cy="34" r="6.5" fill="#FFF7ED" />
            <path d="M49.5 41.5L57 49" stroke={`url(#${gOr})`} strokeWidth="4.5" strokeLinecap="round" />
          </>
        );

      case 'digital-marketing':
        return (
          <>
            <ellipse cx="32" cy="53" rx="20" ry="4" fill="#111827" opacity="0.1" />
            <path d="M21 34l4 13a2.5 2.5 0 0 0 4.5.7L33 41" fill="#1E293B" />
            <path d="M12 27c0-2.5 2-4.5 4.5-4.5H23l22-10v32l-22-10h-6.5A4.5 4.5 0 0 1 12 30v-3z" fill={`url(#${gOr})`} />
            <ellipse cx="45" cy="28.5" rx="4.5" ry="16" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2" />
            <ellipse cx="45" cy="28.5" rx="2" ry="8" fill="#111827" opacity="0.2" />
            <path d="M53 20l4-3M54 28.5h5M53 37l4 3" stroke="#F59E0B" strokeWidth="2.6" strokeLinecap="round" />
          </>
        );

      case 'mobile-app-development':
        return (
          <>
            <ellipse cx="32" cy="55" rx="16" ry="3.5" fill="#111827" opacity="0.12" />
            <rect x="17" y="7" width="30" height="47" rx="6" fill={`url(#${gNv})`} />
            <rect x="20" y="11" width="24" height="37" rx="3.5" fill="#FFFFFF" />
            <rect x="23" y="15" width="8" height="8" rx="2" fill={`url(#${gOr})`} />
            <rect x="33" y="15" width="8" height="8" rx="2" fill="#3B82F6" />
            <rect x="23" y="25" width="8" height="8" rx="2" fill="#FBBF24" />
            <rect x="33" y="25" width="8" height="8" rx="2" fill="#1E293B" />
            <rect x="23" y="36" width="18" height="7" rx="2" fill="#FFF7ED" stroke="#F97316" strokeWidth="1.2" />
            <circle cx="32" cy="51" r="1.6" fill="#94A3B8" />
          </>
        );

      case 'branding-graphic-design':
        return (
          <>
            <ellipse cx="32" cy="53" rx="21" ry="4" fill="#111827" opacity="0.1" />
            <path d="M31 11c-11.5 0-20 8.2-20 18.8 0 9.8 7.5 17.2 17 17.2 2.8 0 4.6-1.8 4.6-4 0-1.1-.4-2.1-1.1-2.9-.7-.8-.2-2 .9-2h4.2c7.5 0 13.4-5.4 13.4-12.6C50 17.2 41.8 11 31 11z" fill={`url(#${gOr})`} />
            <circle cx="22" cy="24" r="3.2" fill="#EF4444" />
            <circle cx="31" cy="19" r="3.2" fill="#FDE047" />
            <circle cx="40" cy="24" r="3.2" fill="#3B82F6" />
            <circle cx="21" cy="34" r="3.2" fill="#22C55E" />
            <path d="M38 35l14-16c1.2-1.3 3.2-.2 2.5 1.4L44 39l-6-4z" fill={`url(#${gNv})`} />
            <path d="M34 41c1.8-2.4 5.2-2.2 6.4.4-1.7 2.2-4.7 2.7-7 1.7.3-.8.3-1.5.6-2.1z" fill="#EA580C" />
          </>
        );

      case 'ui-ux-design':
        return (
          <>
            <ellipse cx="32" cy="52" rx="22" ry="4" fill="#111827" opacity="0.1" />
            <rect x="8" y="11" width="44" height="34" rx="6" fill={`url(#${gSf})`} stroke="#CBD5E1" strokeWidth="1.5" />
            <rect x="8" y="11" width="44" height="9" rx="4" fill={`url(#${gNv})`} />
            <circle cx="14" cy="15.5" r="1.4" fill="#F97316" />
            <circle cx="19" cy="15.5" r="1.4" fill="#FBBF24" />
            <rect x="13" y="24" width="15" height="16" rx="2.5" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.2" />
            <rect x="31" y="24" width="16" height="6" rx="2" fill="#FFF7ED" stroke="#F97316" strokeWidth="1.2" />
            <rect x="31" y="33" width="12" height="3" rx="1.5" fill="#CBD5E1" />
            <path d="M39 33l14 7-6 2.5-2.5 6L39 33z" fill={`url(#${gOr})`} stroke="#FFFFFF" strokeWidth="1.5" strokeLinejoin="round" />
          </>
        );

      case 'e-commerce-solutions':
        return (
          <>
            <ellipse cx="33" cy="53" rx="20" ry="4" fill="#111827" opacity="0.1" />
            <path d="M8 14h8l5.5 23h25l5-17H19" fill="none" stroke={`url(#${gOr})`} strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M19 20h32l-4.5 16h-25L19 20z" fill="#FDBA74" opacity="0.35" />
            <path d="M26 24v9M34 24v9M42 24v9" stroke="#EA580C" strokeWidth="2" strokeLinecap="round" />
            <circle cx="24" cy="45" r="4.2" fill={`url(#${gNv})`} />
            <circle cx="43" cy="45" r="4.2" fill={`url(#${gNv})`} />
            <circle cx="24" cy="45" r="1.6" fill="#FFFFFF" />
            <circle cx="43" cy="45" r="1.6" fill="#FFFFFF" />
          </>
        );

      case 'ai-business-automation':
        return (
          <>
            <ellipse cx="32" cy="54" rx="18" ry="3.5" fill="#111827" opacity="0.1" />
            <path d="M24 9v6M32 9v6M40 9v6M24 47v6M32 47v6M40 47v6M10 23h6M10 31h6M10 39h6M48 23h6M48 31h6M48 39h6" stroke="#F59E0B" strokeWidth="2.8" strokeLinecap="round" />
            <rect x="16" y="15" width="32" height="32" rx="7" fill={`url(#${gOr})`} />
            <rect x="20" y="19" width="24" height="24" rx="4" fill="#FFF7ED" opacity="0.2" />
            <text x="32" y="36" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="800" fontFamily="Figtree, system-ui, sans-serif">AI</text>
          </>
        );

      case 'custom-software':
        return (
          <>
            <ellipse cx="32" cy="54" rx="19" ry="3.5" fill="#111827" opacity="0.12" />
            <rect x="9" y="11" width="46" height="32" rx="5" fill={`url(#${gNv})`} />
            <rect x="13" y="15" width="38" height="24" rx="3" fill="#334155" />
            <path d="M27 43h10l2 7H25l2-7z" fill="#475569" />
            <rect x="21" y="49" width="22" height="3" rx="1.5" fill="#1E293B" />
            <circle cx="32" cy="27" r="7" fill={`url(#${gOr})`} />
            <path d="M32 17v3M32 34v3M22 27h3M39 27h3M25 20l2 2M37 32l2 2M39 20l-2 2M27 32l-2 2" stroke="#F97316" strokeWidth="3" strokeLinecap="round" />
            <circle cx="32" cy="27" r="3" fill="#1E293B" />
          </>
        );

      case 'social-media-management':
        return (
          <>
            <ellipse cx="32" cy="54" rx="20" ry="3.5" fill="#111827" opacity="0.1" />
            <rect x="10" y="21" width="24" height="20" rx="6" fill={`url(#${gOr})`} />
            <path d="M18 35v-6l3-5c1-1.5 3-1 3 1v2h4c1.3 0 2.2 1.1 1.9 2.4l-1.1 5c-.2 1-1.1 1.6-2.1 1.6H18z" fill="#FFFFFF" />
            <rect x="35" y="24" width="20" height="17" rx="5" fill="#3B82F6" />
            <path d="M40 31h10M40 35h6" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
            <rect x="22" y="9" width="20" height="15" rx="5" fill="#EF4444" />
            <path d="M32 20s-4.5-2.8-4.5-5.5a2.5 2.5 0 0 1 4.5-1.5 2.5 2.5 0 0 1 4.5 1.5C36.5 17.2 32 20 32 20z" fill="#FFFFFF" />
          </>
        );

      case 'event-management':
        return (
          <>
            <ellipse cx="32" cy="54" rx="20" ry="3.5" fill="#111827" opacity="0.1" />
            <rect x="10" y="13" width="40" height="36" rx="6" fill={`url(#${gSf})`} stroke="#E5E7EB" strokeWidth="1.5" />
            <path d="M10 22h40v-4a5 5 0 0 0-5-5H15a5 5 0 0 0-5 5v4z" fill={`url(#${gOr})`} />
            <rect x="18" y="8" width="4" height="8" rx="2" fill={`url(#${gNv})`} />
            <rect x="38" y="8" width="4" height="8" rx="2" fill={`url(#${gNv})`} />
            <rect x="16" y="27" width="6" height="5" rx="1.2" fill="#CBD5E1" />
            <rect x="25" y="27" width="6" height="5" rx="1.2" fill="#CBD5E1" />
            <rect x="16" y="35" width="6" height="5" rx="1.2" fill="#CBD5E1" />
            <rect x="25" y="35" width="6" height="5" rx="1.2" fill="#FDBA74" />
            <circle cx="46" cy="40" r="10" fill={`url(#${gOr})`} stroke="#FFFFFF" strokeWidth="2" />
            <path d="M41.5 40l3 3 6-6" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </>
        );

      case 'educational-solutions':
        return (
          <>
            <ellipse cx="32" cy="52" rx="21" ry="4" fill="#111827" opacity="0.1" />
            <path d="M18 30v10c0 4 6.5 7 14 7s14-3 14-7V30l-14 7-14-7z" fill="#1E293B" />
            <path d="M32 14L7 25l25 11 25-11-25-11z" fill={`url(#${gNv})`} />
            <path d="M51 27v13" stroke={`url(#${gOr})`} strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="51" cy="42" r="3" fill="#F97316" />
          </>
        );

      case 'content-creation':
        return (
          <>
            <ellipse cx="32" cy="54" rx="20" ry="3.5" fill="#111827" opacity="0.1" />
            <rect x="11" y="10" width="34" height="40" rx="5" fill={`url(#${gSf})`} stroke="#E5E7EB" strokeWidth="1.5" />
            <rect x="17" y="18" width="16" height="3.2" rx="1.6" fill="#F97316" />
            <rect x="17" y="25" width="22" height="2.6" rx="1.3" fill="#CBD5E1" />
            <rect x="17" y="31" width="20" height="2.6" rx="1.3" fill="#CBD5E1" />
            <rect x="17" y="37" width="14" height="2.6" rx="1.3" fill="#CBD5E1" />
            <path d="M39 42l14-14 5 5-14 14-6 1 1-6z" fill={`url(#${gOr})`} stroke="#FFFFFF" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M51 26l5 5" stroke="#111827" strokeWidth="2.5" strokeLinecap="round" />
          </>
        );

      case 'digital-consulting':
      default:
        return (
          <>
            <ellipse cx="34" cy="54" rx="21" ry="3.5" fill="#111827" opacity="0.1" />
            <rect x="23" y="12" width="31" height="25" rx="4" fill="#FFFFFF" stroke={`url(#${gNv})`} strokeWidth="2.4" />
            <path d="M29 31v-5M36 31v-8M43 31v-11" stroke="#F97316" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M28 24l7-4 8-5" fill="none" stroke="#111827" strokeWidth="2" strokeLinecap="round" />
            <circle cx="16" cy="24" r="5" fill="#FDBA74" />
            <path d="M9 47c0-6.5 3.2-11 7-11s7 4.5 7 11H9z" fill={`url(#${gOr})`} />
            <path d="M20 38l8-6" stroke="#F97316" strokeWidth="3" strokeLinecap="round" />
          </>
        );
    }
  };

  return (
    <svg
      className={className}
      viewBox="0 0 64 60"
      width="56"
      height="52"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={gOr} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FB923C" />
          <stop offset="100%" stopColor="#EA580C" />
        </linearGradient>
        <linearGradient id={gNv} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <linearGradient id={gSf} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F8FAFC" />
        </linearGradient>
      </defs>
      {renderGraphic()}
    </svg>
  );
}

/* Reusable 4-square grid icon for Explore Services button & drawer header */
export function GridMenuIcon({ size = 18, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="3" y="3" width="7" height="7" rx="1.8" />
      <rect x="14" y="3" width="7" height="7" rx="1.8" />
      <rect x="3" y="14" width="7" height="7" rx="1.8" />
      <rect x="14" y="14" width="7" height="7" rx="1.8" />
    </svg>
  );
}
