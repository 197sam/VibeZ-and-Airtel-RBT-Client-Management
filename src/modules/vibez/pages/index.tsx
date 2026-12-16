import { FeaturesStrip, ServiceGrid, SiteLayout } from "../components/vibez-site";
export function Index() {
  return (
    <SiteLayout active="home">
      <div className="site-container home-content">
        <section id="services" className="home-services" aria-labelledby="home-services-title">
          <h1 id="home-services-title" className="sr-only">Mobile tune services by network</h1>
          <ServiceGrid />
        </section>
        <FeaturesStrip />
      </div>
    </SiteLayout>
  );
}

