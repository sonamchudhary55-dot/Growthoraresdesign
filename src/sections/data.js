import { SERVICES_CONFIG } from './servicesConfig';

export const FAQS = [
["What does a digital marketing agency do?","A digital marketing agency helps a business get found and chosen online. This includes SEO, paid ads on Google and Meta, social media, content and websites, all planned around getting more enquiries and sales."],
["How much do digital marketing services cost in India?","It depends on the services and your ad budget. Small businesses usually start with one or two channels and expand later. Growthora shares a custom quote after a free audit, and ad spend is paid directly to Google or Meta."],
["Which digital marketing service is best for a startup?","Most startups do well with Meta or Google Ads for early leads and SEO for long-term traffic. The right mix depends on your product, customer and budget, which our free audit helps decide."],
["How long does SEO take to show results?","SEO usually takes 3 to 6 months to show steady movement, depending on competition and your website. Paid ads can start bringing enquiries within the first couple of weeks."],
["Is Meta Ads or Google Ads better for a small business?","Google Ads reaches people already searching for your service. Meta Ads reaches people based on interests and location, which works well for awareness and lead forms. Many businesses use both."],
["Do you work with businesses outside Jaipur?","Yes. Our office is in Jaipur and we work with clients across India through calls, WhatsApp and video meetings."],
["Will I own my ad accounts and website?","Yes. Ad accounts, Google Business Profile and website stay in your name. You keep full access at all times."],
["Do you have long-term contracts?","No. Our plans are monthly. We recommend giving SEO at least 3 months, but you are never locked in."]];

const I = ['<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M10 12l-2 2 2 2M14 12l2 2-2 2"/>','<circle cx="10.5" cy="10.5" r="6.5"/><path d="M20.5 20.5l-5.4-5.4M7.5 12.5l2-2.5 1.5 1.5 2.5-3.5"/>','<path d="M3 10v4h3l7 4V6L6 10H3z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>','<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M10 7h4v4h-4zM10.5 16h3"/>','<path d="M12 3l5 7-5 11-5-11 5-7z"/><circle cx="12" cy="10.5" r="1.5"/><path d="M12 12v9"/>','<rect x="3" y="4" width="14" height="12" rx="2"/><path d="M13 12l7 3-3 1-1 3-3-7z"/>','<path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>','<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4M10.5 12h3"/>','<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 10l3 2-3 2M12 15h5"/>','<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>','<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"/>','<path d="M2 9l10-5 10 5-10 5L2 9z"/><path d="M6 11.5V16c3 2.5 9 2.5 12 0v-4.5M22 9v6"/>','<path d="M4 20l1-4L16 5l3 3L8 19l-4 1z"/><path d="M14 7l3 3M12 20h8"/>','<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>'];

export const SERVICES = SERVICES_CONFIG.map((s, i) => ({
  id: s.id,
  title: s.title,
  desc: s.description,
  route: s.route,
  icon: I[i],
  details: s.details,
  points: s.points,
}));
