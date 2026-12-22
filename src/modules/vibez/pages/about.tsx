import { ArrowRight, PhoneCall, Clapperboard, Monitor, Wallet, Building2, Globe2, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SiteLayout } from '../components/vibez-site';
import { OfficeMap } from '../components/OfficeMap';
import { useErbtLanguage } from '../i18n/Language';
import teamImage from '../assets/vibez/crbt-about-team.webp';
import { groupIntro, verticals, groupCompaniesIntro, indiaCompanies, africaCompanies, groupCompaniesSummary, globalPresence, vision, mission, commitment, groupTagline } from '../data/enterprise';

const verticalIcons = [PhoneCall, Clapperboard, Monitor, Wallet, Building2];
export function AboutPage() {
  const { t } = useErbtLanguage();
  return (
    <SiteLayout active="about">
      <div className="site-container crbt-about">
        <section className="crbt-about-hero">
          <div>
            <p className="section-kicker">{t('About Us')}</p>
            <h1>{t('Krishil7 Group of Companies')}</h1>
            <p className="crbt-services-tagline" dir="auto">{t('Driving Digital Innovation. Connecting Markets. Creating Opportunities.')}</p>
            <p dir="auto">{t(groupIntro[0])}</p>
          </div>
          <img src={teamImage} alt={t('Illustration of business professionals collaborating')} width="527" height="374"/>
        </section>
        <section className="crbt-profile-section">
          <h2>{t('Who We Are')}</h2>
          {groupIntro.slice(1).map(text => <p key={text} dir="auto">{t(text)}</p>)}
        </section>
        <section className="erbt-content-section crbt-verticals">
          <h2>{t('Our Business Verticals')}</h2>
          <div className="erbt-info-grid">
            {verticals.map((item,i) => {const Icon=verticalIcons[i]; return <article className="erbt-info-card" key={item.title}><Icon aria-hidden="true"/><h3 dir="auto">{t(item.title)}</h3><p dir="auto">{t(item.description)}</p></article>;})}
          </div>
        </section>
        <section className="crbt-profile-section">
          <h2>{t('Our Group Companies')}</h2>
          <p dir="auto">{t(groupCompaniesIntro)}</p>
          <div className="crbt-group-grid">
            {[{region:'India',companies:indiaCompanies},{region:'Africa',companies:africaCompanies}].map(({region,companies}) => <article className="crbt-region" key={region}><h3><MapPin size={22} aria-hidden="true"/>{t(region)}</h3><ul>{companies.map(name=><li key={name} dir="ltr">{name}</li>)}</ul></article>)}
          </div>
          <p dir="auto">{t(groupCompaniesSummary)}</p>
        </section>
        <section className="crbt-what-we-do">
          <h2 className="crbt-global-heading"><Globe2 aria-hidden="true"/>{t('Our Global Presence')}</h2>
          {globalPresence.map(text=><p key={text} dir="auto">{t(text)}</p>)}
          <OfficeMap/>
        </section>
        <section className="crbt-purpose crbt-purpose-three">
          {[['Our Vision',vision],['Our Mission',mission],['Our Commitment',commitment]].map(([title,copy])=><article key={title}><h2>{t(title)}</h2><p dir="auto">{t(copy)}</p></article>)}
        </section>
        <section className="crbt-connect">
          <div><h2>{t('Krishil7 Group of Companies')}</h2><p dir="auto">{t(groupTagline)}</p></div>
          <Link className="crbt-primary-link" to="/contact">{t('Contact Us')} <ArrowRight size={17} aria-hidden="true"/></Link>
        </section>
      </div>
    </SiteLayout>
  );
}
