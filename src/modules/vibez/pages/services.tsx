import {
  Monitor,
  AudioLines,
  Languages,
  Moon,
  CalendarClock,
  ChartNoAxesCombined,
  Cloud,
  ShieldCheck,
  QrCode,
  Music,
  Megaphone,
  Users,
  Info,
  Gift,
  Rocket,
  CalendarDays,
  ShoppingCart,
  Network,
  Shuffle,
  Radio,
  Target,
  CheckCircle2,
} from 'lucide-react';

import {
  SiteLayout,
  ServiceGrid,
  FeaturesStrip,
} from '../components/vibez-site';
import { features, rbtTypes } from '../data/enterprise';
import { useErbtLanguage } from '../i18n/Language';

const featureIcons = [
  Monitor,
  AudioLines,
  Languages,
  Moon,
  CalendarClock,
  ChartNoAxesCombined,
  Cloud,
  ShieldCheck,
  QrCode,
];

const typeIcons = [
  Music,
  Megaphone,
  Users,
  Info,
  Gift,
  Rocket,
  CalendarDays,
  ShoppingCart,
  Network,
  Shuffle,
  Radio,
  Target,
  CheckCircle2,
];

export function ServicesPage() {
  const { t } = useErbtLanguage();

  return (
    <SiteLayout active="services">
      <div className="site-container directory-page">
        {/* Enterprise RBT concept and scope — Slide 2 */}
        <div className="page-heading">
          <h1>{t('Enterprise Ring Back Tone (ERBT) Solutions')}</h1>
          <p className="crbt-services-tagline">{t('Transforming Every Call into a Meaningful Brand Experience')}</p>

          <p className="page-heading__description">
            {t(
              'Enterprise RBT replaces the conventional ringback tone heard by callers with tailored audio messages, allowing businesses to communicate with employees, clients and customers during everyday calls.'
            )}
          </p>

          <p className="page-heading__description">
            {t(
              'From leadership greetings and motivational clips to company jingles, promotional campaigns and informative updates, ERBT helps organizations reinforce their brand, engage audiences and create opportunities for lead generation.'
            )}
          </p>
        </div>

        {/* Nine key features — Slide 3 + QR code discovery */}
        <section className="erbt-content-section">
          <h2>{t('Key Features')}</h2>

          <div className="erbt-info-grid">
            {features.map((item, i) => {
              const Icon = featureIcons[i];

              return (
                <article className="erbt-info-card" key={item.title}>
                  <Icon aria-hidden="true" />
                  <h3>{t(item.title)}</h3>
                  <p>{t(item.description)}</p>
                </article>
              );
            })}
          </div>
        </section>

        {/* Twelve types of enterprise RBT — Slide 4 */}
        <section className="erbt-content-section">
          <h2>{t('Types of Enterprise RBT')}</h2>

          <div className="erbt-info-grid">
            {rbtTypes.map((item, i) => {
              const Icon = typeIcons[i];

              return (
                <article className="erbt-info-card" key={item.title}>
                  <Icon aria-hidden="true" />
                  <h3>{t(item.title)}</h3>
                  <p>{t(item.description)}</p>
                </article>
              );
            })}
          </div>

          <p className="erbt-service-note">
            {t(
              'Solution capabilities may depend on operator integration and configuration.'
            )}
          </p>
        </section>

        <section className="erbt-content-section">
          <h2>{t('Benefits of Enterprise RBT')}</h2>
          <ul className="crbt-benefits">
            {['Brand Recognition','Customer Engagement','Service Promotion','Consistent Communication','Centralized Management','Flexible Scheduling','Multilingual Audiences','Content Discovery & Lead Generation'].map(benefit => <li key={benefit}><CheckCircle2 size={20} aria-hidden="true"/>{t(benefit)}</li>)}
          </ul>
        </section>

        {/* Existing operator links */}
        <section className="erbt-content-section">
          <h2>{t('Our Telecom Networks')}</h2>
          <p>
            {t('Choose your mobile network to access its service.')}
          </p>
          <div className="erbt-network-grid">
            <ServiceGrid />
          </div>
        </section>

        <FeaturesStrip />
      </div>
    </SiteLayout>
  );
}
