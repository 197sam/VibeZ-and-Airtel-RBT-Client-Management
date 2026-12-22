import { Monitor, AudioLines, Languages, Moon, CalendarClock, ChartNoAxesCombined, Cloud, ShieldCheck, QrCode, Music, Megaphone, Users, Info, Gift, Rocket, CalendarDays, ShoppingCart, Network, Shuffle, Radio, Target, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SiteLayout, ServiceGrid, FeaturesStrip } from '../components/vibez-site';
import { features, rbtTypes, solutionIntro, solutionsSummary } from '../data/enterprise';
import { useErbtLanguage } from '../i18n/Language';
import solutionsDoodle from '../assets/vibez/crbt-solutions-doodle.webp';
import './solutions-doodle.css';

const capabilityIcons = [Monitor, AudioLines, Languages, Moon, CalendarClock, ChartNoAxesCombined, Cloud, ShieldCheck, QrCode];
const typeIcons = [Music, Megaphone, Users, Info, Gift, Rocket, CalendarDays, ShoppingCart, Network, Shuffle, Radio, Target];

export function ServicesPage() {
  const { t } = useErbtLanguage();
  return (
    <SiteLayout active="services">
      <div className="site-container directory-page crbt-solutions">
        <header className="crbt-solution-intro crbt-solutions-hero">
          <div className="crbt-solutions-hero-copy">
            <h1>{t('Enterprise RBT Solutions')}</h1>
            <p className="crbt-services-tagline">{t('Transforming Every Call into a Meaningful Brand Experience')}</p>
            {solutionIntro.map(text => <p key={text} className="page-heading__description" dir="auto">{t(text)}</p>)}
          </div>
          <div className="crbt-solutions-hero-art" aria-hidden="true">
            <img src={solutionsDoodle} alt="" width={335} height={362} decoding="async" />
          </div>
        </header>
        <section className="erbt-content-section">
          <h2>{t('Platform Capabilities')}</h2>
          <div className="erbt-info-grid">
            {features.map((item, i) => {
              const Icon = capabilityIcons[i];
              return <article className="erbt-info-card" key={item.title}><Icon aria-hidden="true"/><h3 dir="auto">{t(item.title)}</h3><p dir="auto">{t(item.description)}</p></article>;
            })}
          </div>
        </section>
        <section className="erbt-content-section">
          <h2>{t('Enterprise RBT – Features')}</h2>
          <p className="crbt-section-subtitle">{t('One Platform. Multiple Possibilities.')}</p>
          <p className="crbt-section-description" dir="auto">{t('Our Enterprise RBT solution offers flexible audio communication options to address diverse corporate branding, marketing and customer engagement requirements.')}</p>
          <div className="erbt-info-grid">
            {rbtTypes.map((item, i) => {
              const Icon = typeIcons[i];
              return <article className="erbt-info-card" key={item.title}><Icon aria-hidden="true"/><h3 dir="auto">{t(item.title)}</h3><p dir="auto">{t(item.description)}</p></article>;
            })}
          </div>
          <p className="erbt-service-note">{t('Solution capabilities may depend on operator integration and configuration.')}</p>
        </section>
        <section className="crbt-connect crbt-solution-cta">
          <div><h2>{t('Make Every Call Count')}</h2>{solutionsSummary.map(text => <p key={text} dir="auto">{t(text)}</p>)}</div>
          <Link className="crbt-primary-link" to="/contact">{t('Contact Us')} <ArrowRight size={17} aria-hidden="true"/></Link>
        </section>
        <section className="erbt-content-section">
          <h2>{t('Our Telecom Networks')}</h2>
          <p>{t('Choose your mobile network to access its service.')}</p>
          <div className="erbt-network-grid"><ServiceGrid/></div>
        </section>
        <FeaturesStrip/>
      </div>
    </SiteLayout>
  );
}
