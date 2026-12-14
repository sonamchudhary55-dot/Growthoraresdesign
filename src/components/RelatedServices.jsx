import { useState } from 'react';
import {
  SERVICES_CONFIG,
  getRecommendationsForService,
  resolveCanonicalService,
} from '../sections/servicesConfig';
import { GridMenuIcon } from './ServiceIcons';
import ServiceRecommendationCard from './ServiceRecommendationCard';
import './ServiceDiscovery.css';

export default function RelatedServices({ serviceKey, onSelectService }) {
  const [showAll, setShowAll] = useState(false);
  const recommendations = getRecommendationsForService(serviceKey);
  const active = resolveCanonicalService(serviceKey);
  const allOtherServices = SERVICES_CONFIG.filter((s) => s.id !== active.id);
  const visibleServices = showAll ? allOtherServices : recommendations;

  return (
    <section className="rs-section sdp-reveal" aria-labelledby="related-services-heading">
      <div className="rs-container">
        <div className="rs-shell">
          <svg className="rs-curve rs-curve-br" viewBox="0 0 260 160" fill="none" aria-hidden="true">
            <path d="M270 10C205 62 150 115 40 165L270 165Z" fill="#F97316" opacity="0.14" />
            <path d="M270 46C220 88 165 132 95 165L270 165Z" fill="#F97316" opacity="0.26" />
          </svg>

          <div className="rs-head">
            <span className="rs-badge">Our Services</span>
            <h2 id="related-services-heading">
              Explore More Ways to <span className="rs-accent">Grow Your Business</span>
            </h2>
            <p className="rs-sub">
              Discover complementary digital solutions designed to accelerate your business growth.
            </p>
          </div>

          <div className="rs-grid" role="list" aria-label="Explore Growthora services">
            {visibleServices.map((service) => (
              <div key={service.id} role="listitem" className="rs-grid-item">
                <ServiceRecommendationCard
                  service={service}
                  onSelectService={onSelectService}
                />
              </div>
            ))}
          </div>

          <div className="rs-all-wrap">
            <button
              type="button"
              className="rs-all-btn"
              aria-expanded={showAll}
              data-track="explore_all_services"
              onClick={() => setShowAll((prev) => !prev)}
            >
              <GridMenuIcon size={17} />
              <span>{showAll ? 'Show Less' : 'Explore Services'}</span>
              <span className="rs-all-arrow" aria-hidden="true">
                {showAll ? '↑' : '→'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
