import { FeaturesStrip, ServiceGrid, SiteLayout } from "../components/vibez-site";
export function ServicesPage() {
  return (
    <SiteLayout active="services">
      <div className="site-container directory-page">
        <div className="page-heading">
          <p className="section-kicker">VibeZ networks</p>
          <h1>Choose your service</h1>
          <p className="page-heading__description">
            Find the caller-tune service available on your mobile network.
          </p>
        </div>
        <ServiceGrid />
        <FeaturesStrip />
      </div>
    </SiteLayout>
  );
}
