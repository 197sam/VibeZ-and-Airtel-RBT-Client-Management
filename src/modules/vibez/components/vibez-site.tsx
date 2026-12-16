import { useState, type ReactNode } from "react";
import { Link, NavLink } from "react-router-dom";
import { ArrowRight, Headphones, Layers3, Menu, Music2, X, Zap } from "lucide-react";


import brandLogo from "../assets/vibez/vibez-logo.png";
import { services, type MobileTuneService } from "../data/services";



type SiteSection = "home" | "services" | "about";

function NavigationLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="site-nav__links">
      <NavLink to="/" end className={({isActive}) => isActive ? "site-nav__link site-nav__link--active" : "site-nav__link"}
        onClick={onNavigate}
      >
        Home
      </NavLink>
      <NavLink to="/services" className={({isActive}) => isActive ? "site-nav__link site-nav__link--active" : "site-nav__link"}
        onClick={onNavigate}
      >
        Services
      </NavLink>
      <NavLink to="/about" className={({isActive}) => isActive ? "site-nav__link site-nav__link--active" : "site-nav__link"}
        onClick={onNavigate}
      >
        About
      </NavLink>
    </div>
  );
}

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link to="/" className="site-brand" aria-label="VibeZ home">
          <img src={brandLogo} alt="VibeZ, powered by Krista 7" />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <NavigationLinks />
        </nav>
        <div className="site-header__actions">
          <div className="site-rbt-pill" aria-label="Caller Tune service badge">
            <Headphones size={18} aria-hidden="true" />
            <span>Caller Tune (RBT)</span>
          </div>
          <button
            type="button" className="site-menu-toggle"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
      {menuOpen ? (
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
          <NavigationLinks onNavigate={() => setMenuOpen(false)} />
          <div className="mobile-nav__pill">
            <Headphones size={17} aria-hidden="true" />
            <span>Caller Tune (RBT)</span>
          </div>
        </nav>
      ) : null}
    </header>
  );
}

export function SiteLayout({
  active: _active,
  children,
}: {
  active: SiteSection;
  children: ReactNode;
}) {
  return (
    <div className="site-frame">
      <SiteHeader />
      <main className="site-main">{children}</main>
      <SiteFooter />
    </div>
  );
}

function ServiceCardContent({ service }: { service: MobileTuneService }) {
  return (
    <>
      <span className="service-card__logo-frame" aria-hidden="true">
        <img className="service-card__logo" src={service.logo} alt="" loading="lazy" />
      </span>
      <span className="service-card__divider" aria-hidden="true" />
      <span className="service-card__details">
        <span className="service-card__name">{service.name}</span>
        <span className="service-card__country">{service.country}</span>
      </span>
      <svg
        className="service-card__wave"
        viewBox="0 0 200 65"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 65 C95 65 120 7 200 0 V65Z" fill="#DCC2FA" />
        <path d="M48 65 C120 65 155 21 200 16 V65Z" fill="#AD72EC" />
      </svg>
      <span className="service-card__arrow" aria-hidden="true">
        <ArrowRight size={19} strokeWidth={2.2} />
      </span>
    </>
  );
}

function ServiceCard({ service }: { service: MobileTuneService }) {
  return <Link className="service-card" to={service.destinationUrl ?? `/services/${service.id}`} aria-label={`${service.name}, ${service.country}`}><ServiceCardContent service={service} /></Link>;
}

export function ServiceGrid() {
  return (
    <div className="service-grid">
      {services.map((service) => (
        <ServiceCard key={service.id} service={service} />
      ))}
    </div>
  );
}

export function FeaturesStrip() {
  return (
    <section className="feature-strip" aria-label="VibeZ service highlights">
      <ul className="feature-strip__items">
        <li className="feature-strip__item">
          <Music2 size={29} strokeWidth={2.3} aria-hidden="true" />
          <span>Popular Songs</span>
        </li>
        <li className="feature-strip__item">
          <Zap size={28} fill="currentColor" strokeWidth={1.6} aria-hidden="true" />
          <span>Quick Activation</span>
        </li>
        <li className="feature-strip__item">
          <Layers3 size={29} strokeWidth={2.3} aria-hidden="true" />
          <span>Multiple Networks</span>
        </li>
      </ul>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer site-footer--spectrum">
      <svg className="spectrum-wave-cap" viewBox="0 0 1440 110" preserveAspectRatio="none" aria-hidden="true">
        <path className="spectrum-wave-cap__orange" d="M-240 78 C-40 15 100 4 310 48 S650 108 880 49 S1270 -6 1680 53 V120 H-240Z" fill="#FF9D35" />
        <path className="spectrum-wave-cap__pink" d="M-240 83 C-35 65 100 9 330 62 S650 114 875 64 S1250 7 1680 69 V120 H-240Z" fill="#D92691" />
        <path className="spectrum-wave-cap__purple" d="M-240 90 C-20 48 135 32 340 74 S680 120 910 77 S1280 22 1680 82 V120 H-240Z" fill="#9209B8" />
        <path className="spectrum-wave-cap__base" d="M-240 95 C-35 72 110 56 335 88 S665 123 910 91 S1250 44 1680 96 V120 H-240Z" fill="#34045E" />
      </svg>
      <div className="spectrum-body">
        <div className="site-footer__inner">
          <div className="site-footer__copy">
            <p>Powered by</p>
            <p className="site-footer__company">KRISTA7 TECHNOLOGIES PVT LTD</p>
            <p>Connecting people through digital innovation.</p>
            <p className="footer-copyright">© {new Date().getFullYear()} VibeZ. All rights reserved.</p>
          </div>
          <div className="spectrum-music" aria-hidden="true">
            <svg className="spectrum-frequency" viewBox="0 0 360 120" preserveAspectRatio="none">
              <path className="spectrum-frequency__one" d="M-360 60 Q-330 12 -300 60 T-240 60 T-180 60 T-120 60 T-60 60 T0 60 T60 60 T120 60 T180 60 T240 60 T300 60 T360 60 T420 60 T480 60 T540 60 T600 60 T660 60 T720 60" />
              <path className="spectrum-frequency__two" d="M-360 60 Q-340 29 -320 60 T-280 60 T-240 60 T-200 60 T-160 60 T-120 60 T-80 60 T-40 60 T0 60 T40 60 T80 60 T120 60 T160 60 T200 60 T240 60 T280 60 T320 60 T360 60 T400 60 T440 60 T480 60 T520 60 T560 60 T600 60 T640 60 T680 60 T720 60" />
            </svg>
            <div className="spectrum-bars">
              {[16, 27, 43, 25, 60, 76, 42, 92, 58, 100, 67, 45, 80, 56, 33, 49, 28, 16, 9].map((height, index) => (
                <i key={index} style={{ height: `${height}%`, animationDelay: `${-index * 0.12}s`, animationDuration: `${1.4 + (index % 4) * 0.19}s` }} />
              ))}
            </div>
            <Music2 className="spectrum-note spectrum-note--one" size={24} />
            <Music2 className="spectrum-note spectrum-note--two" size={16} />
          </div>
        </div>
      </div>
    </footer>
  );
}
