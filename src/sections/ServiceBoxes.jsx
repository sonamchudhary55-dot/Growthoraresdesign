import { useEffect, useRef, useState } from 'react';
import './service-boxes.css';
import { SERVICES_CONFIG } from './servicesConfig';
import { ServiceIllustration } from '../components/ServiceIcons';
import ExpandToggleButton from '../components/ExpandToggleButton';
import websiteDevHeroImg from '../assets/website-dev-hero.png';
import seoHeroImg from '../assets/dm/imgg2.webp';
import dmHeroImg from '../assets/dm/imgg3.webp';
import mobileHeroImg from '../assets/dm/imgg4.webp';
import brandingWhyImg from '../assets/branding-graphic-why.png';
import uiuxHeroImg from '../assets/uiux-hero.png';
import ecommerceHeroImg from '../assets/ecommerce-hero.png';
import customSoftwareWhyImg from '../assets/custom-software-why.png';
import socialMediaHeroImg from '../assets/social-media-hero.png';
import contentHeroImg from '../assets/content-creation-hero.png';
import digitalConsultingHeroImg from '../assets/digital-consulting-hero.png';

const SERVICE_PREVIEW_IMAGES = {
  'website-development': websiteDevHeroImg,
  'seo-organic-growth': seoHeroImg,
  'digital-marketing': dmHeroImg,
  'mobile-app-development': mobileHeroImg,
  'branding-graphic-design': brandingWhyImg,
  'ui-ux-design': uiuxHeroImg,
  'e-commerce-solutions': ecommerceHeroImg,
  'custom-software': customSoftwareWhyImg,
  'social-media-management': socialMediaHeroImg,
  'content-creation': contentHeroImg,
  'digital-consulting': digitalConsultingHeroImg,
};

function getInitialCount() {
  if (typeof window === 'undefined' || !window.matchMedia) return 6;
  if (window.matchMedia('(min-width: 1024px)').matches) return 6;
  if (window.matchMedia('(min-width: 768px)').matches) return 4;
  return 2;
}

function ServiceCard({ service, onOpenService, hidden }) {
  const detailsText = `Includes ${service.points.join(', ').toLowerCase()}.`;
  const previewImg = SERVICE_PREVIEW_IMAGES[service.id];

  const handleOpen = () => {
    if (onOpenService) {
      onOpenService(service.index);
    }
  };

  return (
    <div
      className="sbox"
      role="button"
      tabIndex={hidden ? -1 : 0}
      data-track={`explore_service_${service.id}`}
      aria-label={`Explore ${service.title}`}
      onClick={handleOpen}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleOpen();
        }
      }}
    >
      <span className="ic" aria-hidden="true">
        <ServiceIllustration serviceId={service.id} className="sbox-3d-icon" />
      </span>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      <span className="rd" aria-hidden="true">
        <span>Explore Service</span>
        <span className="rd-arrow">&rarr;</span>
      </span>

      <div className="sbox-pop">
        <div className="sbox-pop-banner">
          {previewImg ? (
            <img
              src={previewImg}
              alt={service.title}
              className="sbox-pop-img"
              loading="lazy"
            />
          ) : (
            <div className="sbox-pop-circle" aria-hidden="true">
              <ServiceIllustration serviceId={service.id} className="sbox-pop-svg" />
            </div>
          )}
        </div>
        <div className="sbox-pop-body">
          <h3>{service.title}</h3>
          <p>{detailsText}</p>
          <a
            href={`https://wa.me/919005427979?text=${encodeURIComponent(
              `Hi, I want to book ${service.title}`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="sbox-pop-cta"
            tabIndex={hidden ? -1 : 0}
            onClick={(e) => e.stopPropagation()}
          >
            Book now
          </a>
        </div>
      </div>
    </div>
  );
}

export function Services({ onOpenService, sectionRef }) {
  const [showAll, setShowAll] = useState(false);
  const [initialCount, setInitialCount] = useState(getInitialCount);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const desktopMq = window.matchMedia('(min-width: 1024px)');
    const tabletMq = window.matchMedia('(min-width: 768px)');
    const syncCount = () => setInitialCount(getInitialCount());

    desktopMq.addEventListener('change', syncCount);
    tabletMq.addEventListener('change', syncCount);
    return () => {
      desktopMq.removeEventListener('change', syncCount);
      tabletMq.removeEventListener('change', syncCount);
    };
  }, []);

  const primaryServices = SERVICES_CONFIG.slice(0, initialCount);
  const extraServices = SERVICES_CONFIG.slice(initialCount);

  const handleToggle = () => {
    const next = !showAll;
    setShowAll(next);
    if (!next && sectionRef?.current) {
      const rect = sectionRef.current.getBoundingClientRect();
      if (rect.top < -120) {
        sectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <div className="svc-wrap" id="svcGrid">
      <div className="svcgrid svcgrid-primary">
        {primaryServices.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            onOpenService={onOpenService}
            hidden={false}
          />
        ))}
      </div>

      <div
        id="svcGridExtra"
        className={`svc-expand-wrap${showAll ? ' is-open' : ''}`}
        aria-hidden={!showAll}
      >
        <div className="svc-expand-inner">
          <div className="svcgrid svcgrid-extra">
            {extraServices.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onOpenService={onOpenService}
                hidden={!showAll}
              />
            ))}
          </div>
        </div>
      </div>

      <ExpandToggleButton
        expanded={showAll}
        controlsId="svcGridExtra"
        collapsedLabel="Explore Services"
        expandedLabel="Show Less"
        dataTrack="toggle_explore_services"
        onClick={handleToggle}
      />
    </div>
  );
}

export default function ServiceBoxes({ onOpenService }) {
  const sectionRef = useRef(null);

  return (
    <section className="prob-section" ref={sectionRef}>
      <div className="w prob">
        <div className="txt">
          <h2>
            Is Your Business Facing <span className="hl">Any of These?</span>
          </h2>
          <p className="close">
            These are fixable. Most of the time the problem isn&apos;t the product, it&apos;s how the business shows up online.
          </p>
        </div>
        <Services onOpenService={onOpenService} sectionRef={sectionRef} />
      </div>
    </section>
  );
}
