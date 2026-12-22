import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { SiteLayout } from "../components/vibez-site";
import { useErbtLanguage } from "../i18n/Language";
import { findService } from "../data/services";
export function ServicePage() {
  const {t}=useErbtLanguage();
  const { serviceId } = useParams();
  const service = findService(serviceId ?? "");
  if(service?.destinationUrl) return <Navigate to={service.destinationUrl} replace />;

  return (
    <SiteLayout active="services">
      <div className="site-container detail-page">
        
          <Link className="service-back-link" to="/services">
            <ArrowLeft aria-hidden="true" />
            {t('Back to solutions')}
          </Link>
        
        {service ? (
          <section className="service-detail" aria-labelledby="service-detail-title">
            <div className="service-detail__logo-frame">
              <img className="service-detail__logo" src={service.logo} alt={`${service.name} logo`} />
            </div>
            <p className="service-detail__eyebrow">{t('Caller tune service')}</p>
            <h1 id="service-detail-title">{service.name}</h1>
            <p className="service-detail__country">{t(service.country)}</p>
          </section>
        ) : (
          <section className="service-unavailable">
            <h1>{t('Service not found')}</h1>
            <p>{t('This caller-tune service is not available.')}</p>
          </section>
        )}
      </div>
    </SiteLayout>
  );
}
