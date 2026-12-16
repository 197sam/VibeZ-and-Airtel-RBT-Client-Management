import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { SiteLayout } from "../components/vibez-site";
import { findService } from "../data/services";
export function ServicePage() {
  const { serviceId } = useParams();
  const service = findService(serviceId ?? "");
  if(service?.destinationUrl) return <Navigate to={service.destinationUrl} replace />;

  return (
    <SiteLayout active="services">
      <div className="site-container detail-page">
        
          <Link className="service-back-link" to="/services">
            <ArrowLeft aria-hidden="true" />
            Back to services
          </Link>
        
        {service ? (
          <section className="service-detail" aria-labelledby="service-detail-title">
            <div className="service-detail__logo-frame">
              <img className="service-detail__logo" src={service.logo} alt={`${service.name} logo`} />
            </div>
            <p className="service-detail__eyebrow">Caller tune service</p>
            <h1 id="service-detail-title">{service.name}</h1>
            <p className="service-detail__country">{service.country}</p>
          </section>
        ) : (
          <section className="service-unavailable">
            <h1>Service not found</h1>
            <p>This caller-tune service is not available.</p>
          </section>
        )}
      </div>
    </SiteLayout>
  );
}
