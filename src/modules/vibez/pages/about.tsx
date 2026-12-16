import { FeaturesStrip, SiteLayout } from "../components/vibez-site";
import brandLogo from "../assets/vibez/vibez-logo.png";
export function AboutPage() {
  return (
    <SiteLayout active="about">
      <div className="site-container about-page">
        <div className="about-layout">
          <section className="about-copy">
            <p className="section-kicker">About VibeZ</p>
            <h1>Music that moves with you.</h1>
            <p>
              VibeZ brings caller-tune experiences together across the mobile networks that connect
              people every day. Find your service, choose a sound that feels like you, and let your
              music speak when you can’t pick up.
            </p>
          </section>
          <div className="about-mark">
            <img src={brandLogo} alt="VibeZ, powered by Krista 7" />
          </div>
        </div>
        <FeaturesStrip />
      </div>
    </SiteLayout>
  );
}
