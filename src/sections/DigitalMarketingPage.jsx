import { useEffect, useRef, useState } from 'react'
import consultant from '../assets/consultant.webp'
import footerLogo from '../assets/growthora-footer-logo.webp'
import DigitalMarketingHero from './DigitalMarketingHero'
import ServiceBoxes from './ServiceBoxes'
import ServiceDetailPage from './ServiceDetailPage'
import usePageEffects from './usePageEffects'
import BusinessGrowthSection from '../components/BusinessGrowthSection'
import ExpandToggleButton from '../components/ExpandToggleButton'
import { getRouteForServiceKey, parseServiceFromHash } from './servicesConfig'
import './DigitalMarketingPage.css'

export default function DigitalMarketingPage() {
  const [activeServiceIdx, setActiveServiceIdx] = useState(() =>
    parseServiceFromHash(window.location.hash)
  )
  const [showAllDetails, setShowAllDetails] = useState(false)
  const detailSectionRef = useRef(null)

  usePageEffects(activeServiceIdx === null)

  useEffect(() => {
    const syncFromLocation = (e) => {
      const nextKey =
        e?.state && Object.prototype.hasOwnProperty.call(e.state, 'serviceKey')
          ? e.state.serviceKey
          : parseServiceFromHash(window.location.hash)
      setActiveServiceIdx(nextKey)
      if (nextKey !== null) {
        window.scrollTo({ top: 0, behavior: 'auto' })
      }
    }
    window.addEventListener('popstate', syncFromLocation)
    window.addEventListener('hashchange', syncFromLocation)
    return () => {
      window.removeEventListener('popstate', syncFromLocation)
      window.removeEventListener('hashchange', syncFromLocation)
    }
  }, [])

  const openService = (key) => {
    const route = getRouteForServiceKey(key)
    if (window.location.hash !== route) {
      window.history.pushState({ serviceKey: key }, '', route)
    }
    setActiveServiceIdx(key)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  const returnHome = (hash) => {
    const targetHash = hash || '#top'
    if (window.location.hash !== targetHash) {
      window.history.pushState({ serviceKey: null }, '', targetHash)
    }
    setActiveServiceIdx(null)
    if (hash) {
      window.setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
      }, 60)
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }

  return (
    <>
      <header><div className="w hd">
        <a className="logo" href="#top" aria-label="Growthora home" onClick={() => returnHome('#top')}>Growthora<span>.</span></a>
        <nav aria-label="Main">
          <a href="#services" onClick={() => returnHome('#services')}>Services</a>
          <a href="#process" onClick={() => returnHome('#process')}>Process</a>
          <a href="#pricing" onClick={() => returnHome('#pricing')}>Pricing</a>
          <a href="#faq" onClick={() => returnHome('#faq')}>FAQ</a>
        </nav>
        <a className="btn bo" href="#audit" id="cta-header" data-track="cta_free_audit_header" onClick={() => returnHome('#audit')}>Free Audit</a>
      </div></header>
      {activeServiceIdx !== null ? (
        <ServiceDetailPage
          serviceKey={activeServiceIdx}
          onSelectService={openService}
        />
      ) : (
        <main id="top">


          <DigitalMarketingHero />

          <BusinessGrowthSection />

          <ServiceBoxes onOpenService={openService} />


          <section className="alt"><div className="w g2 wm">
            <div><h2>Why Digital Marketing Matters for Your Business</h2>
              <p>Your customers already search online, compare brands, read reviews and check social pages before they call. A clear digital presence helps you show up at exactly that moment.</p>
              <ul className="tk hl" id="hl"><li>Reach the right audience</li><li>Bring more visitors to your website</li><li>Improve search visibility</li><li>Generate qualified leads</li><li>Build brand awareness</li><li>Support sales and enquiries</li><li>Improve customer engagement</li><li>Measure what marketing brings in</li></ul>
              <p>At Growthora, we look beyond clicks and impressions. The aim is to connect your online visibility with enquiries you can actually track.</p></div>
            <div className="gl"><div className="ci"><img src={consultant} width="760" height="761" alt="Smiling consultant pointing towards the benefits of digital marketing services in India" decoding="async" />
              <div className="pls" aria-hidden="true"><span className="pl">Reach the right audience</span><span className="pl">Bring more visitors</span><span className="pl">Improve search visibility</span><span className="pl">Generate qualified leads</span><span className="pl">Build brand awareness</span><span className="pl">Support sales and enquiries</span><span className="pl">Improve customer engagement</span><span className="pl">Measure what marketing brings in</span></div></div></div>
          </div></section>


          <section id="services"><div className="w">
            <div className="ct"><h2>What Our Digital Marketing Agency Does for You</h2>
              <p className="lead">We offer complete digital marketing services in India under one roof. Take one service or a full plan, depending on where your business is today.</p></div>
            <div className="grid g4">
            <div className="card sv" role="button" tabIndex={0} style={{cursor:'pointer'}} onClick={() => openService('SEO Services')} onKeyDown={(e) => e.key === 'Enter' && openService('SEO Services')}><svg className="si" viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="#0B2545" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="10" cy="10" r="6" /><path d="M15 15l5 5" /><path d="M8 12v-2M10 12V8M12 12V9.5" stroke="#F26B1D" /></svg><h3>SEO Services</h3><p>Keyword research, technical fixes, search-focused pages and authority building, so you rank for searches that bring real buyers.</p></div>
            <div className="card sv" role="button" tabIndex={0} style={{cursor:'pointer'}} onClick={() => openService('AEO and GEO')} onKeyDown={(e) => e.key === 'Enter' && openService('AEO and GEO')}><svg className="si" viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="#0B2545" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z" /><path d="M12 8v5M9.5 10.5h5" stroke="#F26B1D" /></svg><h3>AEO and GEO</h3><p>Content, FAQs and schema structured so Google, ChatGPT, Gemini and Perplexity can understand and mention your business.</p></div>
            <div className="card sv" role="button" tabIndex={0} style={{cursor:'pointer'}} onClick={() => openService('Meta Ads')} onKeyDown={(e) => e.key === 'Enter' && openService('Meta Ads')}><svg className="si" viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="#0B2545" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 10v4h3l7 4V6L7 10z" /><path d="M17.5 9a4 4 0 0 1 0 6" stroke="#F26B1D" /></svg><h3>Meta Ads</h3><p>Facebook and Instagram lead forms, WhatsApp and sales campaigns with targeting, creatives, testing and budget control.</p></div>
            <div className="card sv" role="button" tabIndex={0} style={{cursor:'pointer'}} onClick={() => openService('Google Ads Management')} onKeyDown={(e) => e.key === 'Enter' && openService('Google Ads Management')}><svg className="si" viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="#0B2545" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><circle cx="11" cy="11" r="2.5" stroke="#F26B1D" /><path d="M15 15l6 2-3 1.5L16.5 21z" /></svg><h3>Google Ads Management</h3><p>Search, Display, YouTube and Performance Max campaigns that reach people already looking for your service.</p></div>
            <div className="card sv" role="button" tabIndex={0} style={{cursor:'pointer'}} onClick={() => openService('Social Media Marketing')} onKeyDown={(e) => e.key === 'Enter' && openService('Social Media Marketing')}><svg className="si" viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="#0B2545" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="7" y="3" width="10" height="18" rx="2" /><path d="M11 18h2" /><path d="M12 12.5s-3-1.8-3-3.6a1.7 1.7 0 0 1 3-.9 1.7 1.7 0 0 1 3 .9c0 1.8-3 3.6-3 3.6z" stroke="#F26B1D" /></svg><h3>Social Media Marketing</h3><p>Monthly calendars, post and reel designs, captions and page management for Instagram, Facebook and LinkedIn.</p></div>
            <div className="card sv" role="button" tabIndex={0} style={{cursor:'pointer'}} onClick={() => openService('Content Marketing')} onKeyDown={(e) => e.key === 'Enter' && openService('Content Marketing')}><svg className="si" viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="#0B2545" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4" /><path d="M9 12h6M9 16h4" stroke="#F26B1D" /></svg><h3>Content Marketing</h3><p>Blogs, landing page copy, newsletters and video scripts written for your customers first and search engines second.</p></div>
            <div className="card sv" role="button" tabIndex={0} style={{cursor:'pointer'}} onClick={() => openService('Website Design and Development')} onKeyDown={(e) => e.key === 'Enter' && openService('Website Design and Development')}><svg className="si" viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="#0B2545" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 9h18" /><path d="M7 14h5" stroke="#F26B1D" /></svg><h3>Website Design and Development</h3><p>Fast, mobile-friendly websites and landing pages built to turn visitors into enquiries, with SEO set up before launch.</p></div>
            <div className="card sv" role="button" tabIndex={0} style={{cursor:'pointer'}} onClick={() => openService('Lead Generation and Tracking')} onKeyDown={(e) => e.key === 'Enter' && openService('Lead Generation and Tracking')}><svg className="si" viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="#0B2545" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 5h16l-6 7v6l-4 2v-8z" /><circle cx="18" cy="18" r="2.2" stroke="#F26B1D" /></svg><h3>Lead Generation and Tracking</h3><p>Forms, WhatsApp, call tracking, GA4 and Meta Pixel set up so you know which channel brings which lead.</p></div>
            </div>

          </div></section>


          <section className="alt" ref={detailSectionRef}><div className="w">
            <h2>Our Digital Marketing Services in Detail</h2>
            <p className="lead">Here is what each service includes, so you know exactly what you are paying for.</p>
            <div className="dt"><div><h3>Search Engine Optimization (SEO)</h3><p>Help the right people find your website when they search for what you sell.</p>
              <ul className="tk"><li>Technical SEO fixes</li><li>On-page SEO</li><li>Keyword research</li><li>Competitor analysis</li><li>Content optimisation</li><li>Internal linking</li><li>Off-page and authority building</li><li>Website speed improvements</li><li>SEO reporting</li></ul>
              <p>We focus on steady organic growth, not short-term tricks.</p></div><div className="ill"><svg viewBox="0 0 320 220" role="img" aria-hidden="true"><rect width="320" height="220" rx="16" fill="#EAF1FB" /><circle cx="160" cy="112" r="84" fill="none" stroke="#C9D8EE" strokeDasharray="3 6" /><circle cx="160" cy="112" r="38" fill="#BBD3F5" /><path d="M136.4 148.9q23.6 -28.5 47.1 0z" fill="#F26B1D" /><circle cx="160" cy="109.0" r="16.0" fill="#F2B48C" /><path d="M143.3 108.2q3.8 -22.0 16.7 -19.0q12.9 0 16.7 19.0q-7.6 -9.1 -16.7 -7.6q-9.1 0 -16.7 7.6z" fill="#0B2545" /><circle cx="154.7" cy="110.1" r="1.7" fill="#0B2545" /><circle cx="165.3" cy="110.1" r="1.7" fill="#0B2545" /><path d="M156.2 115.8q3.8 3.8 7.6 0" stroke="#0B2545" strokeWidth="1.4" fill="none" strokeLinecap="round" /><circle cx="62" cy="70" r="19" fill="#CDEBD9" /><path d="M50.2 88.4q11.8 -14.2 23.6 0z" fill="#2E8B6B" /><circle cx="62" cy="68.5" r="8.0" fill="#E8A67A" /><path d="M53.6 68.1q1.9 -11.0 8.4 -9.5q6.5 0 8.4 9.5q-3.8 -4.6 -8.4 -3.8q-4.6 0 -8.4 3.8z" fill="#3B2A20" /><circle cx="59.3" cy="69.0" r="1.0" fill="#0B2545" /><circle cx="64.7" cy="69.0" r="1.0" fill="#0B2545" /><path d="M60.1 71.9q1.9 1.9 3.8 0" stroke="#0B2545" strokeWidth="1.4" fill="none" strokeLinecap="round" /><circle cx="258" cy="86" r="19" fill="#FFE0CF" /><path d="M246.2 104.4q11.8 -14.2 23.6 0z" fill="#163A66" /><circle cx="258" cy="84.5" r="8.0" fill="#F2B48C" /><path d="M249.6 84.1q1.9 -11.0 8.4 -9.5q6.5 0 8.4 9.5q-3.8 -4.6 -8.4 -3.8q-4.6 0 -8.4 3.8z" fill="#0B2545" /><circle cx="255.3" cy="85.0" r="1.0" fill="#0B2545" /><circle cx="260.7" cy="85.0" r="1.0" fill="#0B2545" /><path d="M256.1 87.9q1.9 1.9 3.8 0" stroke="#0B2545" strokeWidth="1.4" fill="none" strokeLinecap="round" /><circle cx="254" cy="170" r="19" fill="#FFD9D0" /><path d="M242.2 188.4q11.8 -14.2 23.6 0z" fill="#F26B1D" /><circle cx="254" cy="168.5" r="8.0" fill="#E8A67A" /><path d="M245.6 168.1q1.9 -11.0 8.4 -9.5q6.5 0 8.4 9.5q-3.8 -4.6 -8.4 -3.8q-4.6 0 -8.4 3.8z" fill="#5A2D1B" /><circle cx="251.3" cy="169.1" r="1.0" fill="#0B2545" /><circle cx="256.7" cy="169.1" r="1.0" fill="#0B2545" /><path d="M252.1 171.9q1.9 1.9 3.8 0" stroke="#0B2545" strokeWidth="1.4" fill="none" strokeLinecap="round" /><g><rect x="78" y="22" width="76" height="22" rx="11" fill="#0B2545" /><path d="M92 42l-3 8 9-7z" fill="#0B2545" /><text x="116.0" y="37" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff" fontFamily="Bricolage Grotesque,sans-serif">Rank #1!</text></g><g><rect x="188" y="18" width="90" height="22" rx="11" fill="#F26B1D" /><path d="M202 38l-3 8 9-7z" fill="#F26B1D" /><text x="233.0" y="33" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff" fontFamily="Bricolage Grotesque,sans-serif">Found you!</text></g><g className="fl" transform="translate(40 150)"><circle r="15" fill="#fff" stroke="#E1E8F2" /><text x="0" y="5" textAnchor="middle" fontSize="15" fontWeight="800" fill="#4285F4" fontFamily="Arial">G</text></g><g className="fl" transform="translate(160 196)"><circle r="15" fill="#fff" stroke="#E1E8F2" /><circle cx="-2" cy="-2" r="5.5" fill="none" stroke="#0B2545" strokeWidth="2" /><path d="M2 2l6 6" stroke="#F26B1D" strokeWidth="2.4" strokeLinecap="round" /></g><g className="fl" transform="translate(292 128)"><circle r="15" fill="#fff" stroke="#E1E8F2" /><path d="M-8 6l5-6 4 3 7-9" fill="none" stroke="#0B2545" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /><circle cx="8" cy="-6" r="2.4" fill="#F26B1D" /></g></svg></div></div>
            <div className="dt rv"><div><h3>Social Media Marketing</h3><p>Stay visible on the platforms where your customers spend time, with a consistent and professional look.</p>
              <ul className="tk"><li>Social media strategy</li><li>Monthly content calendar</li><li>Post and banner design</li><li>Reels and short videos</li><li>Captions and copywriting</li><li>Hashtag planning</li><li>Community replies</li><li>Campaign support</li><li>Monthly performance review</li></ul>
              <p>Works across Instagram, Facebook, LinkedIn and YouTube.</p></div><div className="ill"><svg viewBox="0 0 320 220" role="img" aria-hidden="true"><rect width="320" height="220" rx="16" fill="#EAF1FB" /><circle cx="160" cy="112" r="84" fill="none" stroke="#C9D8EE" strokeDasharray="3 6" /><circle cx="160" cy="112" r="38" fill="#BBD3F5" /><path d="M136.4 148.9q23.6 -28.5 47.1 0z" fill="#163A66" /><circle cx="160" cy="109.0" r="16.0" fill="#E8A67A" /><path d="M143.3 108.2q3.8 -22.0 16.7 -19.0q12.9 0 16.7 19.0q-7.6 -9.1 -16.7 -7.6q-9.1 0 -16.7 7.6z" fill="#5A2D1B" /><circle cx="154.7" cy="110.1" r="1.7" fill="#0B2545" /><circle cx="165.3" cy="110.1" r="1.7" fill="#0B2545" /><path d="M156.2 115.8q3.8 3.8 7.6 0" stroke="#0B2545" strokeWidth="1.4" fill="none" strokeLinecap="round" /><circle cx="62" cy="70" r="19" fill="#CDEBD9" /><path d="M50.2 88.4q11.8 -14.2 23.6 0z" fill="#163A66" /><circle cx="62" cy="68.5" r="8.0" fill="#F2B48C" /><path d="M53.6 68.1q1.9 -11.0 8.4 -9.5q6.5 0 8.4 9.5q-3.8 -4.6 -8.4 -3.8q-4.6 0 -8.4 3.8z" fill="#0B2545" /><circle cx="59.3" cy="69.0" r="1.0" fill="#0B2545" /><circle cx="64.7" cy="69.0" r="1.0" fill="#0B2545" /><path d="M60.1 71.9q1.9 1.9 3.8 0" stroke="#0B2545" strokeWidth="1.4" fill="none" strokeLinecap="round" /><circle cx="258" cy="86" r="19" fill="#FFD9D0" /><path d="M246.2 104.4q11.8 -14.2 23.6 0z" fill="#F26B1D" /><circle cx="258" cy="84.5" r="8.0" fill="#E8A67A" /><path d="M249.6 84.1q1.9 -11.0 8.4 -9.5q6.5 0 8.4 9.5q-3.8 -4.6 -8.4 -3.8q-4.6 0 -8.4 3.8z" fill="#5A2D1B" /><circle cx="255.3" cy="85.0" r="1.0" fill="#0B2545" /><circle cx="260.7" cy="85.0" r="1.0" fill="#0B2545" /><path d="M256.1 87.9q1.9 1.9 3.8 0" stroke="#0B2545" strokeWidth="1.4" fill="none" strokeLinecap="round" /><circle cx="254" cy="170" r="19" fill="#CDEBD9" /><path d="M242.2 188.4q11.8 -14.2 23.6 0z" fill="#2E8B6B" /><circle cx="254" cy="168.5" r="8.0" fill="#E8A67A" /><path d="M245.6 168.1q1.9 -11.0 8.4 -9.5q6.5 0 8.4 9.5q-3.8 -4.6 -8.4 -3.8q-4.6 0 -8.4 3.8z" fill="#3B2A20" /><circle cx="251.3" cy="169.1" r="1.0" fill="#0B2545" /><circle cx="256.7" cy="169.1" r="1.0" fill="#0B2545" /><path d="M252.1 171.9q1.9 1.9 3.8 0" stroke="#0B2545" strokeWidth="1.4" fill="none" strokeLinecap="round" /><g><rect x="78" y="22" width="83" height="22" rx="11" fill="#0B2545" /><path d="M92 42l-3 8 9-7z" fill="#0B2545" /><text x="119.5" y="37" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff" fontFamily="Bricolage Grotesque,sans-serif">Welcome!!</text></g><g><rect x="188" y="28" width="76" height="22" rx="11" fill="#F26B1D" /><path d="M202 48l-3 8 9-7z" fill="#F26B1D" /><text x="226.0" y="43" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff" fontFamily="Bricolage Grotesque,sans-serif">Join us!</text></g><g className="fl" transform="translate(40 150)"><circle r="15" fill="#fff" stroke="#E1E8F2" /><rect x="-8" y="-8" width="16" height="16" rx="5" fill="none" stroke="#E1306C" strokeWidth="2" /><circle r="3.6" fill="none" stroke="#E1306C" strokeWidth="2" /></g><g className="fl" transform="translate(160 196)"><circle r="15" fill="#fff" stroke="#E1E8F2" /><rect x="-10" y="-7" width="20" height="14" rx="4" fill="#E62117" /><path d="M-3 -3.5l7 3.5-7 3.5z" fill="#fff" /></g><g className="fl" transform="translate(292 128)"><circle r="15" fill="#fff" stroke="#E1E8F2" /><circle r="9" fill="#1877F2" /><text x="1" y="6" textAnchor="middle" fontSize="14" fontWeight="800" fill="#fff" fontFamily="Arial">f</text></g><g className="fl" transform="translate(108 150)"><circle r="15" fill="#fff" stroke="#E1E8F2" /><rect x="-9" y="-9" width="18" height="18" rx="4" fill="#0A66C2" /><text x="0" y="5" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff" fontFamily="Arial">in</text></g></svg></div></div>
            <div
              id="dm-detail-more"
              className={`dm-expand-wrap${showAllDetails ? ' is-open' : ''}`}
              aria-hidden={!showAllDetails}
            >
              <div className="dm-expand-inner">
                <div className="dt"><div><h3>Google Ads and PPC Management</h3><p>Reach people at the moment they are searching for your product or service.</p>
                  <ul className="tk"><li>Search campaigns</li><li>Display and YouTube campaigns</li><li>Remarketing</li><li>Keyword research</li><li>Ad copy writing</li><li>Landing page suggestions</li><li>Conversion tracking</li><li>Budget monitoring</li><li>Performance reporting</li></ul>
                  <p>Campaigns are built around your goals, locations and budget.</p></div><div className="ill"><svg viewBox="0 0 320 220" role="img" aria-hidden="true"><rect width="320" height="220" rx="16" fill="#EAF1FB" /><circle cx="160" cy="112" r="84" fill="none" stroke="#C9D8EE" strokeDasharray="3 6" /><circle cx="160" cy="112" r="38" fill="#BBD3F5" /><path d="M136.4 148.9q23.6 -28.5 47.1 0z" fill="#6B5BD2" /><circle cx="160" cy="109.0" r="16.0" fill="#F2B48C" /><path d="M143.3 108.2q3.8 -22.0 16.7 -19.0q12.9 0 16.7 19.0q-7.6 -9.1 -16.7 -7.6q-9.1 0 -16.7 7.6z" fill="#2B1B12" /><circle cx="154.7" cy="110.1" r="1.7" fill="#0B2545" /><circle cx="165.3" cy="110.1" r="1.7" fill="#0B2545" /><path d="M156.2 115.8q3.8 3.8 7.6 0" stroke="#0B2545" strokeWidth="1.4" fill="none" strokeLinecap="round" /><circle cx="62" cy="70" r="19" fill="#CDEBD9" /><path d="M50.2 88.4q11.8 -14.2 23.6 0z" fill="#F26B1D" /><circle cx="62" cy="68.5" r="8.0" fill="#E8A67A" /><path d="M53.6 68.1q1.9 -11.0 8.4 -9.5q6.5 0 8.4 9.5q-3.8 -4.6 -8.4 -3.8q-4.6 0 -8.4 3.8z" fill="#5A2D1B" /><circle cx="59.3" cy="69.0" r="1.0" fill="#0B2545" /><circle cx="64.7" cy="69.0" r="1.0" fill="#0B2545" /><path d="M60.1 71.9q1.9 1.9 3.8 0" stroke="#0B2545" strokeWidth="1.4" fill="none" strokeLinecap="round" /><circle cx="258" cy="86" r="19" fill="#CDEBD9" /><path d="M246.2 104.4q11.8 -14.2 23.6 0z" fill="#2E8B6B" /><circle cx="258" cy="84.5" r="8.0" fill="#E8A67A" /><path d="M249.6 84.1q1.9 -11.0 8.4 -9.5q6.5 0 8.4 9.5q-3.8 -4.6 -8.4 -3.8q-4.6 0 -8.4 3.8z" fill="#3B2A20" /><circle cx="255.3" cy="85.0" r="1.0" fill="#0B2545" /><circle cx="260.7" cy="85.0" r="1.0" fill="#0B2545" /><path d="M256.1 87.9q1.9 1.9 3.8 0" stroke="#0B2545" strokeWidth="1.4" fill="none" strokeLinecap="round" /><circle cx="254" cy="170" r="19" fill="#FFE0CF" /><path d="M242.2 188.4q11.8 -14.2 23.6 0z" fill="#163A66" /><circle cx="254" cy="168.5" r="8.0" fill="#F2B48C" /><path d="M245.6 168.1q1.9 -11.0 8.4 -9.5q6.5 0 8.4 9.5q-3.8 -4.6 -8.4 -3.8q-4.6 0 -8.4 3.8z" fill="#0B2545" /><circle cx="251.3" cy="169.1" r="1.0" fill="#0B2545" /><circle cx="256.7" cy="169.1" r="1.0" fill="#0B2545" /><path d="M252.1 171.9q1.9 1.9 3.8 0" stroke="#0B2545" strokeWidth="1.4" fill="none" strokeLinecap="round" /><g><rect x="78" y="22" width="90" height="22" rx="11" fill="#0B2545" /><path d="M92 42l-3 8 9-7z" fill="#0B2545" /><text x="123.0" y="37" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff" fontFamily="Bricolage Grotesque,sans-serif">New click!</text></g><g><rect x="188" y="18" width="76" height="22" rx="11" fill="#F26B1D" /><path d="M202 38l-3 8 9-7z" fill="#F26B1D" /><text x="226.0" y="33" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff" fontFamily="Bricolage Grotesque,sans-serif">Lead in!</text></g><g className="fl" transform="translate(40 150)"><circle r="15" fill="#fff" stroke="#E1E8F2" /><text x="0" y="5" textAnchor="middle" fontSize="15" fontWeight="800" fill="#4285F4" fontFamily="Arial">G</text></g><g className="fl" transform="translate(160 196)"><circle r="15" fill="#fff" stroke="#E1E8F2" /><rect x="-10" y="-7" width="20" height="14" rx="4" fill="#E62117" /><path d="M-3 -3.5l7 3.5-7 3.5z" fill="#fff" /></g><g className="fl" transform="translate(292 128)"><circle r="15" fill="#fff" stroke="#E1E8F2" /><text x="0" y="6" textAnchor="middle" fontSize="16" fontWeight="800" fill="#2E8B6B" fontFamily="Arial">₹</text></g></svg></div></div>
                <div className="dt rv"><div><h3>Content Marketing</h3><p>Useful content attracts visitors, shows your expertise and supports both SEO and lead generation.</p>
                  <ul className="tk"><li>Website content</li><li>Blog articles</li><li>Service and industry pages</li><li>Social media content</li><li>Video scripts</li><li>Case studies</li><li>Newsletters</li><li>Marketing copy</li></ul>
                  <p>We write around customer questions and search intent first.</p></div><div className="ill"><svg viewBox="0 0 320 220" role="img" aria-hidden="true"><rect width="320" height="220" rx="16" fill="#EAF1FB" /><circle cx="160" cy="112" r="84" fill="none" stroke="#C9D8EE" strokeDasharray="3 6" /><circle cx="160" cy="112" r="38" fill="#BBD3F5" /><path d="M136.4 148.9q23.6 -28.5 47.1 0z" fill="#2E8B6B" /><circle cx="160" cy="109.0" r="16.0" fill="#E8A67A" /><path d="M143.3 108.2q3.8 -22.0 16.7 -19.0q12.9 0 16.7 19.0q-7.6 -9.1 -16.7 -7.6q-9.1 0 -16.7 7.6z" fill="#0B2545" /><circle cx="154.7" cy="110.1" r="1.7" fill="#0B2545" /><circle cx="165.3" cy="110.1" r="1.7" fill="#0B2545" /><path d="M156.2 115.8q3.8 3.8 7.6 0" stroke="#0B2545" strokeWidth="1.4" fill="none" strokeLinecap="round" /><circle cx="62" cy="70" r="19" fill="#CDEBD9" /><path d="M50.2 88.4q11.8 -14.2 23.6 0z" fill="#2E8B6B" /><circle cx="62" cy="68.5" r="8.0" fill="#E8A67A" /><path d="M53.6 68.1q1.9 -11.0 8.4 -9.5q6.5 0 8.4 9.5q-3.8 -4.6 -8.4 -3.8q-4.6 0 -8.4 3.8z" fill="#3B2A20" /><circle cx="59.3" cy="69.0" r="1.0" fill="#0B2545" /><circle cx="64.7" cy="69.0" r="1.0" fill="#0B2545" /><path d="M60.1 71.9q1.9 1.9 3.8 0" stroke="#0B2545" strokeWidth="1.4" fill="none" strokeLinecap="round" /><circle cx="258" cy="86" r="19" fill="#FFE0CF" /><path d="M246.2 104.4q11.8 -14.2 23.6 0z" fill="#163A66" /><circle cx="258" cy="84.5" r="8.0" fill="#F2B48C" /><path d="M249.6 84.1q1.9 -11.0 8.4 -9.5q6.5 0 8.4 9.5q-3.8 -4.6 -8.4 -3.8q-4.6 0 -8.4 3.8z" fill="#0B2545" /><circle cx="255.3" cy="85.0" r="1.0" fill="#0B2545" /><circle cx="260.7" cy="85.0" r="1.0" fill="#0B2545" /><path d="M256.1 87.9q1.9 1.9 3.8 0" stroke="#0B2545" strokeWidth="1.4" fill="none" strokeLinecap="round" /><circle cx="254" cy="170" r="19" fill="#FFD9D0" /><path d="M242.2 188.4q11.8 -14.2 23.6 0z" fill="#F26B1D" /><circle cx="254" cy="168.5" r="8.0" fill="#E8A67A" /><path d="M245.6 168.1q1.9 -11.0 8.4 -9.5q6.5 0 8.4 9.5q-3.8 -4.6 -8.4 -3.8q-4.6 0 -8.4 3.8z" fill="#5A2D1B" /><circle cx="251.3" cy="169.1" r="1.0" fill="#0B2545" /><circle cx="256.7" cy="169.1" r="1.0" fill="#0B2545" /><path d="M252.1 171.9q1.9 1.9 3.8 0" stroke="#0B2545" strokeWidth="1.4" fill="none" strokeLinecap="round" /><g><rect x="78" y="22" width="90" height="22" rx="11" fill="#0B2545" /><path d="M92 42l-3 8 9-7z" fill="#0B2545" /><text x="123.0" y="37" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff" fontFamily="Bricolage Grotesque,sans-serif">Read this!</text></g><g><rect x="188" y="28" width="83" height="22" rx="11" fill="#F26B1D" /><path d="M202 48l-3 8 9-7z" fill="#F26B1D" /><text x="229.5" y="43" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff" fontFamily="Bricolage Grotesque,sans-serif">Great tip</text></g><g className="fl" transform="translate(40 150)"><circle r="15" fill="#fff" stroke="#E1E8F2" /><rect x="-6" y="-8" width="12" height="16" rx="2" fill="none" stroke="#0B2545" strokeWidth="2" /><path d="M-3 -2h6M-3 2h6" stroke="#F26B1D" strokeWidth="1.8" /></g><g className="fl" transform="translate(160 196)"><circle r="15" fill="#fff" stroke="#E1E8F2" /><circle r="9" fill="#F26B1D" /><path d="M-3 -5l8 5-8 5z" fill="#fff" /></g><g className="fl" transform="translate(292 128)"><circle r="15" fill="#fff" stroke="#E1E8F2" /><path d="M0 -10Q1.5 -1.5 10 0Q1.5 1.5 0 10Q-1.5 1.5 -10 0Q-1.5 -1.5 0 -10z" fill="#6B5BD2" /></g></svg></div></div>
                <div className="dt"><div><h3>Lead Generation</h3><p>Traffic only helps when it turns into enquiries. We connect discovery, website and follow-up into one clear journey.</p>
                  <ul className="tk"><li>SEO and Google Ads</li><li>Meta lead forms</li><li>WhatsApp integration</li><li>Landing pages</li><li>Conversion optimisation</li><li>Remarketing</li><li>CRM integration</li><li>Follow-up automation</li></ul></div><div className="ill"><svg viewBox="0 0 320 220" role="img" aria-hidden="true"><rect width="320" height="220" rx="16" fill="#EAF1FB" /><circle cx="160" cy="112" r="84" fill="none" stroke="#C9D8EE" strokeDasharray="3 6" /><circle cx="160" cy="112" r="38" fill="#BBD3F5" /><path d="M136.4 148.9q23.6 -28.5 47.1 0z" fill="#F26B1D" /><circle cx="160" cy="109.0" r="16.0" fill="#F2B48C" /><path d="M143.3 108.2q3.8 -22.0 16.7 -19.0q12.9 0 16.7 19.0q-7.6 -9.1 -16.7 -7.6q-9.1 0 -16.7 7.6z" fill="#0B2545" /><circle cx="154.7" cy="110.1" r="1.7" fill="#0B2545" /><circle cx="165.3" cy="110.1" r="1.7" fill="#0B2545" /><path d="M156.2 115.8q3.8 3.8 7.6 0" stroke="#0B2545" strokeWidth="1.4" fill="none" strokeLinecap="round" /><circle cx="62" cy="70" r="19" fill="#CDEBD9" /><path d="M50.2 88.4q11.8 -14.2 23.6 0z" fill="#163A66" /><circle cx="62" cy="68.5" r="8.0" fill="#F2B48C" /><path d="M53.6 68.1q1.9 -11.0 8.4 -9.5q6.5 0 8.4 9.5q-3.8 -4.6 -8.4 -3.8q-4.6 0 -8.4 3.8z" fill="#0B2545" /><circle cx="59.3" cy="69.0" r="1.0" fill="#0B2545" /><circle cx="64.7" cy="69.0" r="1.0" fill="#0B2545" /><path d="M60.1 71.9q1.9 1.9 3.8 0" stroke="#0B2545" strokeWidth="1.4" fill="none" strokeLinecap="round" /><circle cx="258" cy="86" r="19" fill="#FFD9D0" /><path d="M246.2 104.4q11.8 -14.2 23.6 0z" fill="#F26B1D" /><circle cx="258" cy="84.5" r="8.0" fill="#E8A67A" /><path d="M249.6 84.1q1.9 -11.0 8.4 -9.5q6.5 0 8.4 9.5q-3.8 -4.6 -8.4 -3.8q-4.6 0 -8.4 3.8z" fill="#5A2D1B" /><circle cx="255.3" cy="85.0" r="1.0" fill="#0B2545" /><circle cx="260.7" cy="85.0" r="1.0" fill="#0B2545" /><path d="M256.1 87.9q1.9 1.9 3.8 0" stroke="#0B2545" strokeWidth="1.4" fill="none" strokeLinecap="round" /><circle cx="254" cy="170" r="19" fill="#CDEBD9" /><path d="M242.2 188.4q11.8 -14.2 23.6 0z" fill="#2E8B6B" /><circle cx="254" cy="168.5" r="8.0" fill="#E8A67A" /><path d="M245.6 168.1q1.9 -11.0 8.4 -9.5q6.5 0 8.4 9.5q-3.8 -4.6 -8.4 -3.8q-4.6 0 -8.4 3.8z" fill="#3B2A20" /><circle cx="251.3" cy="169.1" r="1.0" fill="#0B2545" /><circle cx="256.7" cy="169.1" r="1.0" fill="#0B2545" /><path d="M252.1 171.9q1.9 1.9 3.8 0" stroke="#0B2545" strokeWidth="1.4" fill="none" strokeLinecap="round" /><g><rect x="78" y="22" width="97" height="22" rx="11" fill="#0B2545" /><path d="M92 42l-3 8 9-7z" fill="#0B2545" /><text x="126.5" y="37" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff" fontFamily="Bricolage Grotesque,sans-serif">Hi, enquiry</text></g><g><rect x="188" y="18" width="76" height="22" rx="11" fill="#F26B1D" /><path d="M202 38l-3 8 9-7z" fill="#F26B1D" /><text x="226.0" y="33" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff" fontFamily="Bricolage Grotesque,sans-serif">Replied!</text></g><g className="fl" transform="translate(40 150)"><circle r="15" fill="#fff" stroke="#E1E8F2" /><circle r="9" fill="#25D366" /><path d="M-4 -3q1 8 8 9l2-2.5-3-1.5-1 1q-2.5-1-3.5-3.5l1-1-1.5-3z" fill="#fff" /></g><g className="fl" transform="translate(160 196)"><circle r="15" fill="#fff" stroke="#E1E8F2" /><rect x="-9" y="-6" width="18" height="12" rx="2.5" fill="none" stroke="#0B2545" strokeWidth="2" /><path d="M-8 -5l8 6 8-6" fill="none" stroke="#F26B1D" strokeWidth="2" /></g><g className="fl" transform="translate(292 128)"><circle r="15" fill="#fff" stroke="#E1E8F2" /><path d="M-9 -7h18l-7 8v7l-4-2v-5z" fill="#F26B1D" /></g></svg></div></div>
                <div className="dt rv"><div><h3>Local SEO</h3><p>If you serve a city or area, local search is often where your next customer finds you.</p>
                  <ul className="tk"><li>Google Business Profile optimisation</li><li>Local keyword research</li><li>Local landing pages</li><li>Citation management</li><li>Review strategy</li><li>Location-based content</li></ul>
                  <p>Helps nearby customers see you first.</p></div><div className="ill"><svg viewBox="0 0 320 220" role="img" aria-hidden="true"><rect width="320" height="220" rx="16" fill="#EAF1FB" /><circle cx="160" cy="112" r="84" fill="none" stroke="#C9D8EE" strokeDasharray="3 6" /><circle cx="160" cy="112" r="38" fill="#BBD3F5" /><path d="M136.4 148.9q23.6 -28.5 47.1 0z" fill="#163A66" /><circle cx="160" cy="109.0" r="16.0" fill="#E8A67A" /><path d="M143.3 108.2q3.8 -22.0 16.7 -19.0q12.9 0 16.7 19.0q-7.6 -9.1 -16.7 -7.6q-9.1 0 -16.7 7.6z" fill="#5A2D1B" /><circle cx="154.7" cy="110.1" r="1.7" fill="#0B2545" /><circle cx="165.3" cy="110.1" r="1.7" fill="#0B2545" /><path d="M156.2 115.8q3.8 3.8 7.6 0" stroke="#0B2545" strokeWidth="1.4" fill="none" strokeLinecap="round" /><circle cx="62" cy="70" r="19" fill="#CDEBD9" /><path d="M50.2 88.4q11.8 -14.2 23.6 0z" fill="#F26B1D" /><circle cx="62" cy="68.5" r="8.0" fill="#E8A67A" /><path d="M53.6 68.1q1.9 -11.0 8.4 -9.5q6.5 0 8.4 9.5q-3.8 -4.6 -8.4 -3.8q-4.6 0 -8.4 3.8z" fill="#5A2D1B" /><circle cx="59.3" cy="69.0" r="1.0" fill="#0B2545" /><circle cx="64.7" cy="69.0" r="1.0" fill="#0B2545" /><path d="M60.1 71.9q1.9 1.9 3.8 0" stroke="#0B2545" strokeWidth="1.4" fill="none" strokeLinecap="round" /><circle cx="258" cy="86" r="19" fill="#CDEBD9" /><path d="M246.2 104.4q11.8 -14.2 23.6 0z" fill="#2E8B6B" /><circle cx="258" cy="84.5" r="8.0" fill="#E8A67A" /><path d="M249.6 84.1q1.9 -11.0 8.4 -9.5q6.5 0 8.4 9.5q-3.8 -4.6 -8.4 -3.8q-4.6 0 -8.4 3.8z" fill="#3B2A20" /><circle cx="255.3" cy="85.0" r="1.0" fill="#0B2545" /><circle cx="260.7" cy="85.0" r="1.0" fill="#0B2545" /><path d="M256.1 87.9q1.9 1.9 3.8 0" stroke="#0B2545" strokeWidth="1.4" fill="none" strokeLinecap="round" /><circle cx="254" cy="170" r="19" fill="#FFE0CF" /><path d="M242.2 188.4q11.8 -14.2 23.6 0z" fill="#163A66" /><circle cx="254" cy="168.5" r="8.0" fill="#F2B48C" /><path d="M245.6 168.1q1.9 -11.0 8.4 -9.5q6.5 0 8.4 9.5q-3.8 -4.6 -8.4 -3.8q-4.6 0 -8.4 3.8z" fill="#0B2545" /><circle cx="251.3" cy="169.1" r="1.0" fill="#0B2545" /><circle cx="256.7" cy="169.1" r="1.0" fill="#0B2545" /><path d="M252.1 171.9q1.9 1.9 3.8 0" stroke="#0B2545" strokeWidth="1.4" fill="none" strokeLinecap="round" /><g><rect x="78" y="22" width="69" height="22" rx="11" fill="#0B2545" /><path d="M92 42l-3 8 9-7z" fill="#0B2545" /><text x="112.5" y="37" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff" fontFamily="Bricolage Grotesque,sans-serif">Near me</text></g><g><rect x="188" y="28" width="62" height="22" rx="11" fill="#F26B1D" /><path d="M202 48l-3 8 9-7z" fill="#F26B1D" /><text x="219.0" y="43" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff" fontFamily="Bricolage Grotesque,sans-serif">5 star</text></g><g className="fl" transform="translate(40 150)"><circle r="15" fill="#fff" stroke="#E1E8F2" /><path d="M0 9C-7 0-7 -9 0-9S7 0 0 9z" fill="#F26B1D" /><circle cy="-3" r="2.8" fill="#fff" /></g><g className="fl" transform="translate(160 196)"><circle r="15" fill="#fff" stroke="#E1E8F2" /><text x="0" y="5" textAnchor="middle" fontSize="15" fontWeight="800" fill="#4285F4" fontFamily="Arial">G</text></g><g className="fl" transform="translate(292 128)"><circle r="15" fill="#fff" stroke="#E1E8F2" /><text x="0" y="6" textAnchor="middle" fontSize="17" fill="#F5A623">★</text></g></svg></div></div>
                <div className="dt"><div><h3>Email Marketing and Automation</h3><p>Stay in touch with leads and past customers without doing it all by hand.</p>
                  <ul className="tk"><li>Email campaign planning</li><li>Newsletters</li><li>Automated follow-ups</li><li>Customer segmentation</li><li>Lead nurturing</li><li>Campaign analytics</li></ul>
                  <p>Automation saves time and keeps your communication regular.</p></div><div className="ill"><svg viewBox="0 0 320 220" role="img" aria-hidden="true"><rect width="320" height="220" rx="16" fill="#EAF1FB" /><circle cx="160" cy="112" r="84" fill="none" stroke="#C9D8EE" strokeDasharray="3 6" /><circle cx="160" cy="112" r="38" fill="#BBD3F5" /><path d="M136.4 148.9q23.6 -28.5 47.1 0z" fill="#6B5BD2" /><circle cx="160" cy="109.0" r="16.0" fill="#F2B48C" /><path d="M143.3 108.2q3.8 -22.0 16.7 -19.0q12.9 0 16.7 19.0q-7.6 -9.1 -16.7 -7.6q-9.1 0 -16.7 7.6z" fill="#2B1B12" /><circle cx="154.7" cy="110.1" r="1.7" fill="#0B2545" /><circle cx="165.3" cy="110.1" r="1.7" fill="#0B2545" /><path d="M156.2 115.8q3.8 3.8 7.6 0" stroke="#0B2545" strokeWidth="1.4" fill="none" strokeLinecap="round" /><circle cx="62" cy="70" r="19" fill="#CDEBD9" /><path d="M50.2 88.4q11.8 -14.2 23.6 0z" fill="#2E8B6B" /><circle cx="62" cy="68.5" r="8.0" fill="#E8A67A" /><path d="M53.6 68.1q1.9 -11.0 8.4 -9.5q6.5 0 8.4 9.5q-3.8 -4.6 -8.4 -3.8q-4.6 0 -8.4 3.8z" fill="#3B2A20" /><circle cx="59.3" cy="69.0" r="1.0" fill="#0B2545" /><circle cx="64.7" cy="69.0" r="1.0" fill="#0B2545" /><path d="M60.1 71.9q1.9 1.9 3.8 0" stroke="#0B2545" strokeWidth="1.4" fill="none" strokeLinecap="round" /><circle cx="258" cy="86" r="19" fill="#FFE0CF" /><path d="M246.2 104.4q11.8 -14.2 23.6 0z" fill="#163A66" /><circle cx="258" cy="84.5" r="8.0" fill="#F2B48C" /><path d="M249.6 84.1q1.9 -11.0 8.4 -9.5q6.5 0 8.4 9.5q-3.8 -4.6 -8.4 -3.8q-4.6 0 -8.4 3.8z" fill="#0B2545" /><circle cx="255.3" cy="85.0" r="1.0" fill="#0B2545" /><circle cx="260.7" cy="85.0" r="1.0" fill="#0B2545" /><path d="M256.1 87.9q1.9 1.9 3.8 0" stroke="#0B2545" strokeWidth="1.4" fill="none" strokeLinecap="round" /><circle cx="254" cy="170" r="19" fill="#FFD9D0" /><path d="M242.2 188.4q11.8 -14.2 23.6 0z" fill="#F26B1D" /><circle cx="254" cy="168.5" r="8.0" fill="#E8A67A" /><path d="M245.6 168.1q1.9 -11.0 8.4 -9.5q6.5 0 8.4 9.5q-3.8 -4.6 -8.4 -3.8q-4.6 0 -8.4 3.8z" fill="#5A2D1B" /><circle cx="251.3" cy="169.1" r="1.0" fill="#0B2545" /><circle cx="256.7" cy="169.1" r="1.0" fill="#0B2545" /><path d="M252.1 171.9q1.9 1.9 3.8 0" stroke="#0B2545" strokeWidth="1.4" fill="none" strokeLinecap="round" /><g><rect x="78" y="22" width="62" height="22" rx="11" fill="#0B2545" /><path d="M92 42l-3 8 9-7z" fill="#0B2545" /><text x="109.0" y="37" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff" fontFamily="Bricolage Grotesque,sans-serif">Hello!</text></g><g><rect x="188" y="18" width="62" height="22" rx="11" fill="#F26B1D" /><path d="M202 38l-3 8 9-7z" fill="#F26B1D" /><text x="219.0" y="33" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff" fontFamily="Bricolage Grotesque,sans-serif">Opened</text></g><g className="fl" transform="translate(40 150)"><circle r="15" fill="#fff" stroke="#E1E8F2" /><rect x="-9" y="-6" width="18" height="12" rx="2.5" fill="none" stroke="#0B2545" strokeWidth="2" /><path d="M-8 -5l8 6 8-6" fill="none" stroke="#F26B1D" strokeWidth="2" /></g><g className="fl" transform="translate(160 196)"><circle r="15" fill="#fff" stroke="#E1E8F2" /><circle r="9" fill="#25D366" /><path d="M-4 -3q1 8 8 9l2-2.5-3-1.5-1 1q-2.5-1-3.5-3.5l1-1-1.5-3z" fill="#fff" /></g><g className="fl" transform="translate(292 128)"><circle r="15" fill="#fff" stroke="#E1E8F2" /><path d="M0 -10Q1.5 -1.5 10 0Q1.5 1.5 0 10Q-1.5 1.5 -10 0Q-1.5 -1.5 0 -10z" fill="#6B5BD2" /></g></svg></div></div>
                <div className="dt rv"><div><h3>AI Search Visibility (AEO and GEO)</h3><p>More people now ask ChatGPT, Gemini and Perplexity before they search on Google. We help your business get understood and mentioned there.</p>
                  <ul className="tk"><li>Question-based content</li><li>FAQ pages</li><li>Schema markup</li><li>Clear business information</li><li>Brand mention building</li><li>Content structured for AI answers</li></ul></div><div className="ill"><svg viewBox="0 0 320 220" role="img" aria-hidden="true"><rect width="320" height="220" rx="16" fill="#EAF1FB" /><circle cx="160" cy="112" r="84" fill="none" stroke="#C9D8EE" strokeDasharray="3 6" /><circle cx="160" cy="112" r="38" fill="#BBD3F5" /><path d="M136.4 148.9q23.6 -28.5 47.1 0z" fill="#2E8B6B" /><circle cx="160" cy="109.0" r="16.0" fill="#E8A67A" /><path d="M143.3 108.2q3.8 -22.0 16.7 -19.0q12.9 0 16.7 19.0q-7.6 -9.1 -16.7 -7.6q-9.1 0 -16.7 7.6z" fill="#0B2545" /><circle cx="154.7" cy="110.1" r="1.7" fill="#0B2545" /><circle cx="165.3" cy="110.1" r="1.7" fill="#0B2545" /><path d="M156.2 115.8q3.8 3.8 7.6 0" stroke="#0B2545" strokeWidth="1.4" fill="none" strokeLinecap="round" /><circle cx="62" cy="70" r="19" fill="#CDEBD9" /><path d="M50.2 88.4q11.8 -14.2 23.6 0z" fill="#163A66" /><circle cx="62" cy="68.5" r="8.0" fill="#F2B48C" /><path d="M53.6 68.1q1.9 -11.0 8.4 -9.5q6.5 0 8.4 9.5q-3.8 -4.6 -8.4 -3.8q-4.6 0 -8.4 3.8z" fill="#0B2545" /><circle cx="59.3" cy="69.0" r="1.0" fill="#0B2545" /><circle cx="64.7" cy="69.0" r="1.0" fill="#0B2545" /><path d="M60.1 71.9q1.9 1.9 3.8 0" stroke="#0B2545" strokeWidth="1.4" fill="none" strokeLinecap="round" /><circle cx="258" cy="86" r="19" fill="#FFD9D0" /><path d="M246.2 104.4q11.8 -14.2 23.6 0z" fill="#F26B1D" /><circle cx="258" cy="84.5" r="8.0" fill="#E8A67A" /><path d="M249.6 84.1q1.9 -11.0 8.4 -9.5q6.5 0 8.4 9.5q-3.8 -4.6 -8.4 -3.8q-4.6 0 -8.4 3.8z" fill="#5A2D1B" /><circle cx="255.3" cy="85.0" r="1.0" fill="#0B2545" /><circle cx="260.7" cy="85.0" r="1.0" fill="#0B2545" /><path d="M256.1 87.9q1.9 1.9 3.8 0" stroke="#0B2545" strokeWidth="1.4" fill="none" strokeLinecap="round" /><circle cx="254" cy="170" r="19" fill="#CDEBD9" /><path d="M242.2 188.4q11.8 -14.2 23.6 0z" fill="#2E8B6B" /><circle cx="254" cy="168.5" r="8.0" fill="#E8A67A" /><path d="M245.6 168.1q1.9 -11.0 8.4 -9.5q6.5 0 8.4 9.5q-3.8 -4.6 -8.4 -3.8q-4.6 0 -8.4 3.8z" fill="#3B2A20" /><circle cx="251.3" cy="169.1" r="1.0" fill="#0B2545" /><circle cx="256.7" cy="169.1" r="1.0" fill="#0B2545" /><path d="M252.1 171.9q1.9 1.9 3.8 0" stroke="#0B2545" strokeWidth="1.4" fill="none" strokeLinecap="round" /><g><rect x="78" y="22" width="62" height="22" rx="11" fill="#0B2545" /><path d="M92 42l-3 8 9-7z" fill="#0B2545" /><text x="109.0" y="37" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff" fontFamily="Bricolage Grotesque,sans-serif">Ask AI</text></g><g><rect x="188" y="28" width="90" height="22" rx="11" fill="#F26B1D" /><path d="M202 48l-3 8 9-7z" fill="#F26B1D" /><text x="233.0" y="43" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff" fontFamily="Bricolage Grotesque,sans-serif">Mentioned!</text></g><g className="fl" transform="translate(40 150)"><circle r="15" fill="#fff" stroke="#E1E8F2" /><path d="M0 -10Q1.5 -1.5 10 0Q1.5 1.5 0 10Q-1.5 1.5 -10 0Q-1.5 -1.5 0 -10z" fill="#6B5BD2" /></g><g className="fl" transform="translate(160 196)"><circle r="15" fill="#fff" stroke="#E1E8F2" /><path d="M-9 -7h18v11h-9l-5 5v-5h-4z" fill="#0B2545" /><circle cx="-4" cy="-1.5" r="1.4" fill="#fff" /><circle cy="-1.5" r="1.4" fill="#fff" /><circle cx="4" cy="-1.5" r="1.4" fill="#fff" /></g><g className="fl" transform="translate(292 128)"><circle r="15" fill="#fff" stroke="#E1E8F2" /><text x="0" y="5" textAnchor="middle" fontSize="15" fontWeight="800" fill="#4285F4" fontFamily="Arial">G</text></g></svg></div></div>
              </div>
            </div>
            <ExpandToggleButton
              expanded={showAllDetails}
              controlsId="dm-detail-more"
              collapsedLabel="See More"
              expandedLabel="See Less"
              dataTrack="toggle_dm_services_detail"
              onClick={() => {
                const next = !showAllDetails
                setShowAllDetails(next)
                if (!next && detailSectionRef.current) {
                  const rect = detailSectionRef.current.getBoundingClientRect()
                  if (rect.top < -120) {
                    detailSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }
                }
              }}
            />
          </div></section>


          <section className="dm-msme">
            <div className="w g2">
              <div className="dm-msme-copy">
                <span className="dm-msme-kicker">BUILT FOR STARTUPS &amp; MSMES</span>
                <h2>
                  Digital Marketing for <span>Startups, MSMEs</span> and Small Businesses
                </h2>
                <p>
                  Growthora already works closely with startups and MSMEs on business advisory and government scheme
                  guidance. We understand tight budgets, small teams and the pressure to show growth to investors or banks.
                </p>
              </div>

              <div className="dm-msme-stage">
                <div className="dm-msme-wave" aria-hidden="true" />
                <div className="dm-msme-cards">
                  <div className="dm-msme-card">
                    <span className="dm-msme-ico" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg>
                    </span>
                    <div>
                      <h3>Flexible Starter Plans</h3>
                      <p>Plans that start small and grow as results come in—zero long-term lock-in.</p>
                    </div>
                  </div>

                  <div className="dm-msme-card">
                    <span className="dm-msme-ico" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 8v4l3 3" /></svg>
                    </span>
                    <div>
                      <h3>Dedicated Point of Contact</h3>
                      <p>One strategist who understands your margins, customers, and business model.</p>
                    </div>
                  </div>

                  <div className="dm-msme-card">
                    <span className="dm-msme-ico" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6" /><path d="M16 13H8M16 17H8" /></svg>
                    </span>
                    <div>
                      <h3>Plain-Language Reports</h3>
                      <p>Simple monthly reports focused on leads and cost-per-lead, not 40-page decks.</p>
                    </div>
                  </div>

                  <div className="dm-msme-card">
                    <span className="dm-msme-ico" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 17l6-6 4 4 8-8" /><path d="M17 7h4v4" /></svg>
                    </span>
                    <div>
                      <h3>Fast Leads + Long-Term SEO</h3>
                      <p>Early enquiries from Meta &amp; Google Ads while organic SEO compounds in parallel.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>


          <section className="alt" id="process"><div className="w">
            <div className="ct"><h2>Our 5-Step Digital Marketing Process</h2></div>
            <ol className="ps">
              <li><span className="ps-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="6" /><path d="m20 20-4.35-4.35" /></svg></span><div><h3>Free Audit</h3><p>We review your website, Google presence, social pages and ads, and share what works and what does not.</p></div></li>
              <li><span className="ps-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="6" y="4" width="12" height="16" rx="2" /><path d="M9 4V2h6v2M9 10h6M9 14h6" /></svg></span><div><h3>Strategy</h3><p>We pick the right channels, set targets and a monthly budget plan with you.</p></div></li>
              <li><span className="ps-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2" /></svg></span><div><h3>Setup</h3><p>Tracking, ad accounts, Google Business Profile, landing pages and content calendar get ready.</p></div></li>
              <li><span className="ps-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" /></svg></span><div><h3>Execution</h3><p>Campaigns go live, content gets published and we optimise every week.</p></div></li>
              <li><span className="ps-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 20h18M6 16v-4M12 16V8M18 16v-6" /></svg></span><div><h3>Reporting</h3><p>A monthly report and review call on leads, cost per lead, traffic and next steps.</p></div></li>
            </ol></div></section>


          <section className="dm-why-circ">
            <div className="w">
              <div className="dm-why-head">
                <h2>
                  Why Businesses Choose <span>Growthora</span>
                </h2>
              </div>
              <div className="dm-circ-grid">
                <div className="dm-circ-item">
                  <div className="dm-circ-badge">
                    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" /></svg>
                    <span>01</span>
                  </div>
                  <h3>Business First</h3>
                  <p>We start by understanding your margins, customers and goals.</p>
                </div>

                <div className="dm-circ-item">
                  <div className="dm-circ-badge">
                    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>
                    <span>02</span>
                  </div>
                  <h3>Full Transparency</h3>
                  <p>Ad accounts stay in your name. You see every rupee spent.</p>
                </div>

                <div className="dm-circ-item">
                  <div className="dm-circ-badge">
                    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                    <span>03</span>
                  </div>
                  <h3>No Lock-in</h3>
                  <p>Monthly plans. We earn the next month by doing good work.</p>
                </div>

                <div className="dm-circ-item">
                  <div className="dm-circ-badge">
                    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                    <span>04</span>
                  </div>
                  <h3>One Team</h3>
                  <p>SEO, ads, social, content and website handled together.</p>
                </div>

                <div className="dm-circ-item">
                  <div className="dm-circ-badge">
                    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z" /></svg>
                    <span>05</span>
                  </div>
                  <h3>AI Search Ready</h3>
                  <p>Optimised for Google and AI tools like ChatGPT and Gemini.</p>
                </div>

                <div className="dm-circ-item">
                  <div className="dm-circ-badge">
                    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10z" /><circle cx="12" cy="11" r="2.2" /></svg>
                    <span>06</span>
                  </div>
                  <h3>Jaipur to Pan-India</h3>
                  <p>Real office, real people, reachable on call and WhatsApp.</p>
                </div>
              </div>
            </div>
          </section>


          <section className="dm-sol"><div className="w">
            <div className="grid g3 dm-sol-grid">
              <div
                className="dm-sol-item"
                role="button"
                tabIndex={0}
                onClick={() => openService('Mobile App Development')}
                onKeyDown={(e) => e.key === 'Enter' && openService('Mobile App Development')}
              >
                <div className="dm-sol-head">
                  <span className="dm-sol-ico" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="6" y="2" width="12" height="20" rx="2.5" /><path d="M10 18h4M9 6h6" /></svg>
                  </span>
                  <h3>MOBILE APP DEVELOPMENT SERVICES</h3>
                </div>
                <p>
                  We design and develop custom mobile apps that offer seamless user experiences and drive business growth.
                  From iOS and Android to cross-platform solutions, we build intuitive, high-performance apps tailored to
                  your goals.
                </p>
              </div>

              <div
                className="dm-sol-item"
                role="button"
                tabIndex={0}
                onClick={() => openService('E-Commerce Solutions')}
                onKeyDown={(e) => e.key === 'Enter' && openService('E-Commerce Solutions')}
              >
                <div className="dm-sol-head">
                  <span className="dm-sol-ico" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="20" r="1.5" /><circle cx="17" cy="20" r="1.5" /><path d="M3 4h3l2.5 11H18L20 8H7" /></svg>
                  </span>
                  <h3>ECOMMERCE DEVELOPMENT SERVICES</h3>
                </div>
                <p>
                  We create custom eCommerce solutions that drive growth. From intuitive UI/UX design to seamless payment and
                  shipping integrations, our process ensures your online store stands out and converts visitors into buyers.
                </p>
              </div>

              <div
                className="dm-sol-item"
                role="button"
                tabIndex={0}
                onClick={() => openService('Website Development')}
                onKeyDown={(e) => e.key === 'Enter' && openService('Website Development')}
              >
                <div className="dm-sol-head">
                  <span className="dm-sol-ico" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="14" rx="2" /><path d="M3 9h18M8 21h8" /></svg>
                  </span>
                  <h3>WEBSITE DEVELOPMENT SERVICES</h3>
                </div>
                <p>
                  We design and develop custom websites that blend clean visuals with fast functionality. From responsive
                  design to smooth user journeys, our work helps businesses grow online and generate qualified enquiries.
                </p>
              </div>
            </div></div></section>


          <section className="alt" id="pricing"><div className="w">
            <div className="dm-pr-eyebrow"><span /><em>GROWTHORA DIGITAL</em><span /></div>
            <h2>Digital Marketing Packages and Pricing</h2>
            <p className="lead">Every business is at a different stage, so we share a custom quote after a free audit.</p>
            <div className="grid g3 dm-pr-grid" style={{ marginTop: '56px' }}>
              <div className="card pr">
                <div className="pr-head">
                  <span className="pr-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" /><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" /></svg></span>
                  <div className="pr-titles"><span className="pr-kicker">STARTER</span><h3>Starter</h3></div>
                </div>
                <p className="sub">For new businesses</p>
                <p>Social media management, Google Business Profile setup and one ad channel.</p>
                <ul className="pr-list">
                  <li>Google Business Profile optimization</li>
                  <li>8–10 monthly social posts &amp; captions</li>
                  <li>1 paid ad channel setup (Meta or Google)</li>
                  <li>Monthly performance summary</li>
                </ul>
                <a className="btn bo" href="#audit" data-track="cta_quote_starter">Get a Custom Quote</a>
              </div>
              <div className="card pr pop">
                <span className="pr-pill is-pop">MOST POPULAR</span>
                <div className="pr-head">
                  <span className="pr-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 20h18M7 16v-4M12 16V9M17 16V5M4 11l6-4 4 2 6-5" /></svg></span>
                  <div className="pr-titles"><span className="pr-kicker">GROWTH</span><h3>Growth</h3></div>
                </div>
                <p className="sub">For businesses ready to scale leads</p>
                <p>SEO, Meta Ads, Google Ads, social media and monthly reporting.</p>
                <ul className="pr-list">
                  <li>Full on-page &amp; technical SEO</li>
                  <li>Meta Ads + Google Search campaigns</li>
                  <li>15+ monthly creatives, reels &amp; copy</li>
                  <li>WhatsApp &amp; GA4 lead tracking</li>
                </ul>
                <a className="btn bo" href="#audit" data-track="cta_quote_growth">Get a Custom Quote</a>
              </div>
              <div className="card pr">
                <div className="pr-head">
                  <span className="pr-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.5" /><path d="M19 5l-5.5 5.5" /></svg></span>
                  <div className="pr-titles"><span className="pr-kicker">PERFORMANCE</span><h3>Performance</h3></div>
                </div>
                <p className="sub">For brands spending more on ads</p>
                <p>Full-funnel campaigns, landing pages, content marketing, AEO/GEO and weekly reviews.</p>
                <ul className="pr-list">
                  <li>Dedicated high-converting landing pages</li>
                  <li>Multi-channel paid scale + remarketing</li>
                  <li>AEO/GEO for ChatGPT &amp; Gemini visibility</li>
                  <li>Weekly strategy &amp; ROI review calls</li>
                </ul>
                <a className="btn bo" href="#audit" data-track="cta_quote_performance">Get a Custom Quote</a>
              </div>
            </div>
            <div className="dm-pr-note"><span /><p className="note">Ad spend is paid directly to Meta or Google and is separate from our management fee.</p><span /></div>
          </div></section>


          <section><div className="w g2" style={{ alignItems: 'start' }}>
            <div><h2>Tools and Platforms We Work With</h2>
              <ul className="tk"><li>Google Ads</li><li>Google Analytics 4</li><li>Google Search Console</li><li>Google Business Profile</li><li>Google Tag Manager</li><li>Meta Ads Manager</li><li>Facebook and Instagram</li><li>LinkedIn and YouTube</li><li>WhatsApp Business</li><li>CRM and email platforms</li></ul>
              <p className="note">The exact tools depend on your goals and what you already use.</p></div>
            <div><h2>Measure What Matters</h2>
              <p>Marketing should be tied to business results. Depending on your campaign, we track:</p>
              <ul className="tk"><li>Leads</li><li>Cost per lead</li><li>Organic traffic</li><li>Search rankings</li><li>Website visitors</li><li>Conversion rate</li><li>Landing page performance</li><li>Social engagement</li><li>Customer enquiries</li></ul>
              <p className="note">Exact KPIs are agreed with you based on your business model and goals.</p></div>
          </div></section>


          <section className="alt dm-faq-sec" id="faq"><div className="w">
            <div className="dm-faq-head">
              <h2>Frequently Asked Questions About <span>Digital Marketing Services</span></h2>
            </div>
            <div className="dm-faq-grid">
              <div id="faqs">
                <details open name="faq"><summary>What does a digital marketing agency do?</summary><p>A digital marketing agency helps a business get found and chosen online. This includes SEO, paid ads on Google and Meta, social media, content and websites, all planned around getting more enquiries and sales.</p></details>
                <details name="faq"><summary>How much do digital marketing services cost in India?</summary><p>It depends on the services and your ad budget. Small businesses usually start with one or two channels and expand later. Growthora shares a custom quote after a free audit, and ad spend is paid directly to Google or Meta.</p></details>
                <details name="faq"><summary>Which digital marketing service is best for a startup?</summary><p>Most startups do well with Meta or Google Ads for early leads and SEO for long-term traffic. The right mix depends on your product, customer and budget, which our free audit helps decide.</p></details>
                <details name="faq"><summary>How long does SEO take to show results?</summary><p>SEO usually takes 3 to 6 months to show steady movement, depending on competition and your website. Paid ads can start bringing enquiries within the first couple of weeks.</p></details>
                <details name="faq"><summary>Is Meta Ads or Google Ads better for a small business?</summary><p>Google Ads reaches people already searching for your service. Meta Ads reaches people based on interests and location, which works well for awareness and lead forms. Many businesses use both.</p></details>
                <details name="faq"><summary>Do you work with businesses outside Jaipur?</summary><p>Yes. Our office is in Jaipur and we work with clients across India through calls, WhatsApp and video meetings.</p></details>
                <details name="faq"><summary>Will I own my ad accounts and website?</summary><p>Yes. Ad accounts, Google Business Profile and website stay in your name. You keep full access at all times.</p></details>
                <details name="faq"><summary>Do you have long-term contracts?</summary><p>No. Our plans are monthly. We recommend giving SEO at least 3 months, but you are never locked in.</p></details>
              </div>
              <aside className="dm-faq-side">
                <div className="dm-faq-cta">
                  <span className="dm-faq-chat" aria-hidden="true">
                    <svg viewBox="0 0 48 48" width="46" height="46" fill="none">
                      <path d="M29 15c7.2 0 13 4.8 13 10.7 0 2.7-1.2 5.2-3.3 7.1l1.5 5.2-5.7-2.4c-1.7.5-3.6.8-5.5.8-7.2 0-13-4.8-13-10.7S21.8 15 29 15z" fill="#ffffff" />
                      <path d="M19 8C11.3 8 5 13.1 5 19.4c0 2.9 1.3 5.5 3.5 7.5L7 32.5l6.1-2.6c1.9.6 3.9.9 5.9.9 7.7 0 14-5.1 14-11.4S26.7 8 19 8z" fill="#f26b21" />
                      <circle cx="14" cy="19.5" r="1.8" fill="#1b1433" />
                      <circle cx="19" cy="19.5" r="1.8" fill="#1b1433" />
                      <circle cx="24" cy="19.5" r="1.8" fill="#1b1433" />
                    </svg>
                  </span>
                  <h3>You have different questions?</h3>
                  <p>Our team will answer all your questions. We ensure a quick response.</p>
                  <a className="btn bo" href="#audit">Contact Us</a>
                </div>
                <a className="dm-faq-call" href="tel:+919005427979">
                  <span className="dm-faq-phone" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                  </span>
                  <div>
                    <small>Your Comfort, Our Priority</small>
                    <b>Mon–Sat, 9 AM – 6 PM</b>
                    <span>+91 90054 27979</span>
                  </div>
                </a>
              </aside>
            </div>
          </div></section>


          <section className="dk" id="audit"><div className="w g2">
            <div className="dm-touch">
              <h2>Get in touch</h2>
              <p className="dm-touch-sub">Book a free digital marketing audit. In a short call, we’ll show you where you’re losing leads and what we’d fix first. No pressure, no obligation.</p>
              <div className="dm-touch-list">
                <div className="dm-touch-item">
                  <span className="dm-touch-ic or" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg></span>
                  <div><b>Location</b><span>Plot No. 350, Ramkripa Tower, 3rd Floor, Tonk Road, Bajaj Nagar, Jaipur</span></div>
                </div>
                <div className="dm-touch-item">
                  <span className="dm-touch-ic nv" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg></span>
                  <div><b>Email us</b><a href="mailto:info@growthoraadvisory.com">info@growthoraadvisory.com</a></div>
                </div>
                <div className="dm-touch-item">
                  <span className="dm-touch-ic or" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" /></svg></span>
                  <div><b>Call us</b><a href="tel:+919005427979">+91 90054 27979</a><span>Toll-free: <a href="tel:18004102598">1800 410 2598</a></span></div>
                </div>
              </div>
              <div className="dm-touch-soc">
                <b>Follow our social media</b>
                <div className="dm-touch-icons">
                  <a
                    className="dm-soc-fb"
                    href="https://www.facebook.com/growthoraadvisory"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow Growthora on Facebook"
                    title="Follow us on Facebook"
                  >
                    <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">
                      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                    </svg>
                  </a>
                  <a
                    className="dm-soc-ig"
                    href="https://www.instagram.com/growthoraadvisory"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow Growthora on Instagram"
                    title="Follow us on Instagram"
                  >
                    <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">
                      <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5Zm9.35 1.9a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4Z" />
                    </svg>
                  </a>
                  <a
                    className="dm-soc-in"
                    href="https://www.linkedin.com/company/growthoraadvisory"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow Growthora on LinkedIn"
                    title="Follow us on LinkedIn"
                  >
                    <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">
                      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5A2 2 0 1 0 5.25 7.5A2 2 0 1 0 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                    </svg>
                  </a>
                  <a
                    className="dm-soc-yt"
                    href="https://www.youtube.com/@growthoraadvisory"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow Growthora on YouTube"
                    title="Follow us on YouTube"
                  >
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
            <div className="card rep dm-audit-card">
              <form id="lf" className="fm" noValidate>
                <label htmlFor="n">Name</label><input id="n" name="name" required autoComplete="name" /><p className="er" data-for="n"></p>
                <label htmlFor="p">Phone (WhatsApp, 10-digit Indian number)</label><input id="p" name="phone" type="tel" inputMode="numeric" maxLength="10" required autoComplete="tel-national" /><p className="er" data-for="p"></p>
                <label htmlFor="b">Business type</label><input id="b" name="business" required /><p className="er" data-for="b"></p>
                <label htmlFor="s">Service needed</label><select id="s" name="service" required><option value="">Select a service</option><option>SEO</option><option>AEO / GEO</option><option>Meta Ads</option><option>Google Ads</option><option>Social media</option><option>Website</option><option>Full plan</option></select><p className="er" data-for="s"></p>
                <button className="btn bo" type="submit" id="submit-audit" data-track="form_submit_audit">Book My Free Audit</button>
              </form>
              <div className="ty" id="ty" role="status" tabIndex="-1"><h3>Thank you</h3><p>We have received your details and opened WhatsApp so you can send them to us. We will get back to you shortly.</p></div>
            </div></div></section>
        </main>
      )}


      <footer className="dm-ft">
        <div className="w">
          <div className="dm-ft-grid">
            <div className="dm-ft-brand">
              <a className="dm-ft-logo" href="https://growthoraadvisory.com/" target="_blank" rel="noopener noreferrer">
                <img className="dm-ft-mark-img" src={footerLogo} alt="Growthora" />
                <span>Growthora<em>.</em></span>
              </a>
              <p>
                Growthora Advisory Private Limited — Helping startups &amp; MSMEs across India scale with SEO,
                performance ads, and business advisory.
              </p>
              <div className="dm-ft-soc" aria-label="Social links">
                <a href="https://www.google.com/search?q=Growthora+Advisory" target="_blank" rel="noopener noreferrer" aria-label="Google">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81z" /></svg>
                </a>
                <a href="https://www.instagram.com/growthoraadvisory/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>
                </a>
                <a href="https://www.linkedin.com/company/growthora-advisory/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5A2 2 0 1 0 5.25 7.5A2 2 0 1 0 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" /></svg>
                </a>
                <a href="https://www.facebook.com/growthoraadvisory/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" /></svg>
                </a>
              </div>
            </div>

            <div className="dm-ft-col">
              <h3>Company</h3>
              <ul>
                <li><a href="/">Home</a></li>
                <li><a href="/success-stories">Success Stories</a></li>
                <li><a href="/blog">Blog</a></li>
                <li><a href="/contact">Contact</a></li>
              </ul>
            </div>

            <div className="dm-ft-col">
              <h3>Services</h3>
              <ul>
                <li><a href="#services" onClick={(e) => { e.preventDefault(); returnHome('#services') }}>SEO Services</a></li>
                <li><a href="#services" onClick={(e) => { e.preventDefault(); returnHome('#services') }}>Meta &amp; Google Ads</a></li>
                <li><a href="#services" onClick={(e) => { e.preventDefault(); returnHome('#services') }}>Social Media</a></li>
                <li><a href="#audit" onClick={(e) => { e.preventDefault(); returnHome('#audit') }}>Free Audit</a></li>
              </ul>
            </div>

            <div className="dm-ft-news">
              <h3>Newsletter</h3>
              <p>Get digital marketing tips, scheme updates, and growth insights.</p>
              <form
                className="dm-ft-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  const inp = e.currentTarget.elements.email;
                  if (inp && inp.value.trim()) {
                    inp.value = "";
                    inp.placeholder = "Subscribed! Thank you.";
                  }
                }}
              >
                <input type="email" name="email" placeholder="Email address" required aria-label="Email address" />
                <button type="submit">Subscribe &rsaquo;</button>
              </form>
            </div>
          </div>

          <div className="dm-ft-bar">
            <span>&copy; 2026 Growthora Advisory Private Limited. All rights reserved.</span>
            <div>
              <a href="/privacy-policy">Privacy Policy</a>
              <a href="/terms">Terms of Service</a>
              <a
                className="dm-ft-loc"
                href="https://www.google.com/maps/search/?api=1&query=Plot+No+350+Ramkripa+Tower+Himmat+Nagar+Bajaj+Nagar+Tonk+Road+Jaipur"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10z" />
                  <circle cx="12" cy="11" r="2.2" />
                </svg>
                Jaipur, India
              </a>
            </div>
          </div>
        </div>
      </footer>

      <a className="wa" href="https://wa.me/919005427979" id="wa-float" data-track="whatsapp_float" aria-label="Chat on WhatsApp"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 21l1.6-4.7A8.5 8.5 0 1 1 8 19.4L3 21z" /><path d="M9 9c0 3 3 6 6 6l1.2-1.4-2-1-.9.7c-.8-.3-1.7-1.2-2-2l.7-.9-1-2L9 9z" /></svg></a>
      <div className="bar"><a href="tel:+919005427979" data-track="call_mobile_bar">Call</a><a href="https://wa.me/919005427979" data-track="whatsapp_mobile_bar">WhatsApp</a></div>
    </>
  )
}
