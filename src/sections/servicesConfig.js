// Central configuration for all 14 Growthora services, routing aliases, and dynamic recommendations.

export const SERVICES_CONFIG = [
  {
    id: 'website-development',
    index: 0,
    title: 'Website Development',
    route: '#service-website-development',
    description: 'Fast, mobile-friendly websites built to turn visitors into enquiries.',
    shortDescription: 'Fast, mobile-first websites engineered to convert visitors into enquiries.',
    details: 'We design and build websites and landing pages around one goal: turning visitors into enquiries.',
    points: [
      'Mobile-first, fast-loading pages',
      'Clear forms, call and WhatsApp buttons',
      'Basic SEO and tracking set up before launch',
    ],
    recommendations: ['seo-organic-growth', 'ui-ux-design', 'digital-marketing', 'e-commerce-solutions'],
  },
  {
    id: 'seo-organic-growth',
    index: 1,
    title: 'SEO & Organic Growth',
    route: '#service-seo-organic-growth',
    description: 'Search-focused pages and fixes so the right buyers can find you on Google.',
    shortDescription: 'Get found by high-intent buyers on Google.',
    details: 'We improve how your business appears in Google search so the right buyers can find you.',
    points: [
      'Keyword research based on what customers search',
      'Technical fixes and search-focused pages',
      'Authority building with monthly progress reports',
    ],
    recommendations: ['website-development', 'content-creation', 'digital-marketing', 'digital-consulting'],
  },
  {
    id: 'digital-marketing',
    index: 2,
    title: 'Digital Marketing',
    route: '#service-digital-marketing',
    description: 'SEO, ads, social media and content planned together for your budget.',
    shortDescription: 'Run targeted campaigns to generate quality leads.',
    details: 'A planned mix of channels instead of scattered activity, built around your budget.',
    points: [
      'SEO, ads, social and content planned together',
      'Channels chosen for your goals and budget',
      'One monthly report across all channels',
    ],
    recommendations: ['seo-organic-growth', 'social-media-management', 'branding-graphic-design', 'content-creation'],
  },
  {
    id: 'mobile-app-development',
    index: 3,
    title: 'Mobile App Development',
    route: '#service-mobile-app-development',
    description: 'Android and iOS apps planned around how your customers use their phones.',
    shortDescription: 'Intuitive Android and iOS apps built for everyday engagement.',
    details: 'We help plan and build Android and iOS apps around what your customers actually need.',
    points: [
      'Feature planning before development starts',
      'Android and iOS options',
      'Testing and launch support',
    ],
    recommendations: ['seo-organic-growth', 'digital-marketing', 'ui-ux-design', 'digital-consulting'],
  },
  {
    id: 'branding-graphic-design',
    index: 4,
    title: 'Branding & Graphic Design',
    route: '#service-branding-graphic-design',
    description: 'Logos, brand kits and creatives that keep your business looking consistent.',
    shortDescription: 'Memorable logos, brand kits, and campaign creatives.',
    details: 'A consistent visual identity across your website, social media and print material.',
    points: [
      'Logo and brand colour guidelines',
      'Social media and ad creatives',
      'Brochures, visiting cards and presentations',
    ],
    recommendations: ['social-media-management', 'content-creation', 'digital-marketing', 'ui-ux-design'],
  },
  {
    id: 'ui-ux-design',
    index: 5,
    title: 'UI/UX Design',
    route: '#service-ui-ux-design',
    description: 'Clear screens and flows that make your website or app easy to use.',
    shortDescription: 'Create simple, high-converting digital experiences.',
    details: 'We design screens that are easy to understand and simple to use.',
    points: [
      'User flows and wireframes',
      'Clean screen designs for web and mobile',
      'Layouts that guide visitors to enquire',
    ],
    recommendations: ['website-development', 'mobile-app-development', 'branding-graphic-design', 'e-commerce-solutions'],
  },
  {
    id: 'e-commerce-solutions',
    index: 6,
    title: 'E-Commerce Solutions',
    route: '#service-e-commerce-solutions',
    description: 'Online stores set up for products, payments and order management.',
    shortDescription: 'Start and scale your online sales with ease.',
    details: 'Online store setup so you can sell your products with confidence.',
    points: [
      'Product pages and catalogue setup',
      'Payment and shipping integration',
      'Order and inventory management',
    ],
    recommendations: ['website-development', 'seo-organic-growth', 'digital-marketing', 'content-creation'],
  },
  {
    id: 'custom-software',
    index: 7,
    title: 'Custom Software',
    route: '#service-custom-software',
    description: 'Software built around the way your business already works.',
    shortDescription: 'Tailored dashboards, CRMs, and portals built for your team.',
    details: 'Software built around the way your business already works.',
    points: [
      'Requirement discussion and planning',
      'Dashboards, CRMs and customer portals',
      'Support after launch',
    ],
    recommendations: ['mobile-app-development', 'ui-ux-design', 'digital-consulting', 'website-development'],
  },
  {
    id: 'social-media-management',
    index: 8,
    title: 'Social Media Management',
    route: '#service-social-media-management',
    description: 'Calendars, posts, reels and page management for your social channels.',
    shortDescription: 'Consistent calendars, reels, and growth across social channels.',
    details: 'A regular, planned presence on the platforms your customers use.',
    points: [
      'Monthly content calendar',
      'Post and reel designs with captions',
      'Page management for Instagram, Facebook and LinkedIn',
    ],
    recommendations: ['content-creation', 'branding-graphic-design', 'digital-marketing', 'seo-organic-growth'],
  },
  {
    id: 'content-creation',
    index: 9,
    title: 'Content Creation',
    route: '#service-content-creation',
    description: 'Blogs, copy, scripts and creatives written for your customers first.',
    shortDescription: 'Customer-first blogs, landing copy, and video scripts.',
    details: 'Content written for your customers first and search engines second.',
    points: [
      'Blogs and landing page copy',
      'Newsletters and video scripts',
      'Social posts and creatives',
    ],
    recommendations: ['seo-organic-growth', 'social-media-management', 'branding-graphic-design', 'digital-marketing'],
  },
  {
    id: 'digital-consulting',
    index: 10,
    title: 'Digital Consulting',
    route: '#service-digital-consulting',
    description: 'Practical guidance on which digital channels fit your business stage.',
    shortDescription: 'Clear channel and budget roadmaps tailored to your stage.',
    details: 'Practical guidance on which digital channels fit your business stage.',
    points: [
      'Review of your current online presence',
      'Channel and budget recommendations',
      'A clear action plan to follow',
    ],
    recommendations: ['digital-marketing', 'seo-organic-growth', 'website-development', 'custom-software'],
  },
];

// Map secondary service card titles in DigitalMarketingPage.jsx to canonical IDs for drawer highlighting & recommendations
const ALIAS_TO_ID = {
  'SEO Services': 'seo-organic-growth',
  'AEO and GEO': 'seo-organic-growth',
  'Meta Ads': 'digital-marketing',
  'Google Ads Management': 'digital-marketing',
  'Social Media Marketing': 'social-media-management',
  'Content Marketing': 'content-creation',
  'Website Design and Development': 'website-development',
  'Lead Generation and Tracking': 'digital-marketing',
};

const BY_ID = Object.fromEntries(SERVICES_CONFIG.map((s) => [s.id, s]));

export function getServiceById(id) {
  return BY_ID[id] || null;
}

export function resolveCanonicalService(serviceKey) {
  if (typeof serviceKey === 'number') {
    return SERVICES_CONFIG[serviceKey] || SERVICES_CONFIG[0];
  }
  if (typeof serviceKey === 'string') {
    if (BY_ID[serviceKey]) return BY_ID[serviceKey];
    const byTitle = SERVICES_CONFIG.find((s) => s.title === serviceKey);
    if (byTitle) return byTitle;
    if (ALIAS_TO_ID[serviceKey]) return BY_ID[ALIAS_TO_ID[serviceKey]];
  }
  return SERVICES_CONFIG[0];
}

export function getRecommendationsForService(serviceKey) {
  const active = resolveCanonicalService(serviceKey);
  const recs = active.recommendations
    .map((id) => BY_ID[id])
    .filter((item) => item && item.id !== active.id);
  return recs.slice(0, 4);
}

export function parseServiceFromHash(hash) {
  if (!hash || !hash.startsWith('#service-')) return null;
  const raw = decodeURIComponent(hash.slice('#service-'.length));
  if (/^\d+$/.test(raw)) {
    const idx = Number(raw);
    return SERVICES_CONFIG[idx] ? idx : null;
  }
  const byId = BY_ID[raw];
  if (byId) return byId.index;
  const byAlias = Object.keys(ALIAS_TO_ID).find(
    (k) => k.toLowerCase().replace(/[^a-z0-9]+/g, '-') === raw
  );
  if (byAlias) return byAlias;
  return null;
}

export function getRouteForServiceKey(serviceKey) {
  if (typeof serviceKey === 'number' && SERVICES_CONFIG[serviceKey]) {
    return SERVICES_CONFIG[serviceKey].route;
  }
  if (typeof serviceKey === 'string') {
    if (BY_ID[serviceKey]) return BY_ID[serviceKey].route;
    const byTitle = SERVICES_CONFIG.find((s) => s.title === serviceKey);
    if (byTitle) return byTitle.route;
    return `#service-${serviceKey.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  }
  return '#service-website-development';
}
