import { ServiceIllustration } from './ServiceIcons';
import './ServiceDiscovery.css';

export default function ServiceRecommendationCard({ service, onSelectService }) {
  return (
    <a
      href={service.route}
      className="rs-card"
      aria-label={`${service.title} — ${service.shortDescription}`}
      data-track={`related_service_${service.id}`}
      onClick={(e) => {
        if (onSelectService) {
          e.preventDefault();
          onSelectService(service.index);
        }
      }}
    >
      <span className="rs-card-icon" aria-hidden="true">
        <ServiceIllustration serviceId={service.id} className="rs-card-svg" />
      </span>
      <h3>{service.title}</h3>
      <p>{service.shortDescription}</p>
    </a>
  );
}
