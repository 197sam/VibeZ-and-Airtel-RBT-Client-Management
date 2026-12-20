import { AudioLines, Building2, Network, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SiteLayout } from '../components/vibez-site';
import { useErbtLanguage } from '../i18n/Language';
import teamImage from '../assets/vibez/crbt-about-team.webp';

export function AboutPage() {
  const { t } = useErbtLanguage();
  return (
    <SiteLayout active="about">
      <div className="site-container crbt-about">
        <section className="crbt-about-hero">
          <div>
            <p className="section-kicker">{t('About Us')}</p>
            <h1>{t('Connecting brands through every call.')}</h1>
            <p>{t('CRBT brings together enterprise ring back tone solutions across mobile networks. Organizations can use tailored audio messages to communicate with callers, strengthen their brand and promote their services.')}</p>
          </div>
          <img src={teamImage} alt={t('Illustration of business professionals collaborating')} width="527" height="374"/>
        </section>
        <section className="crbt-profile-section">
          <h2>{t('Who We Are')}</h2>
          <article>
            <h3>Krista7 Technologies Pvt Ltd</h3>
            <p>{t('Krista7 Technologies Private Limited is a technology company based in Hyderabad, India. Its enterprise RBT solution focuses on branded caller experiences, corporate audio communication and centralized service management.')}</p>
            <p>{t('The platform is designed to help organizations manage audio content, corporate clients and RBT operations through telecom operator integrations.')}</p>
          </article>
          <article>
            <h3>Krishil7 Communication &amp; Services</h3>
            <p>{t('Krishil7 Communication & Services provides telecom and digital solutions, including value-added services, fintech, marketplace and enterprise solutions, with a presence across African markets.')}</p>
            <p>{t('Its service portfolio includes voice, SMS, IVR, USSD, WAP and mobile applications, together with emerging technologies such as AI and 5G infotainment.')}</p>
          </article>
        </section>
        <section className="crbt-what-we-do">
          <h2>{t('What We Do')}</h2>
          <p>{t('Our CRBT solution enables businesses to deliver customized audio messages, manage corporate RBT services and coordinate campaigns through telecom operator integrations.')}</p>
          <div className="crbt-pillars">
            {[[AudioLines,'Corporate Audio Branding'],[Building2,'Enterprise RBT Management'],[Network,'Telecom Integration']].map(([Icon,label])=>{
              const Pillar = Icon as typeof AudioLines;
              return <div key={label as string}><Pillar size={32} aria-hidden="true"/><strong>{t(label as string)}</strong></div>;
            })}
          </div>
        </section>
        <section className="crbt-purpose">
          <article><h2>{t('Our Vision')}</h2><p>{t('To make every ringback tone a meaningful opportunity for business communication.')}</p></article>
          <article><h2>{t('Our Mission')}</h2><p>{t('To deliver accessible, reliable and scalable enterprise RBT solutions for businesses and telecom operators.')}</p></article>
        </section>
        <section className="crbt-connect">
          <div><h2>{t('Let’s connect')}</h2><p>{t('Speak with our team about enterprise RBT solutions.')}</p></div>
          <Link className="crbt-primary-link" to="/contact">{t('Contact Us')} <ArrowRight size={17} aria-hidden="true"/></Link>
        </section>
      </div>
    </SiteLayout>
  );
}
