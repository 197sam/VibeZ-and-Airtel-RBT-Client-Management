import { useState, type ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowRight, AudioLines, Building2, Layers3, Menu, X } from 'lucide-react';
import { services, getServiceHref, type MobileTuneService } from '../data/services';
import crbtLogo from '../assets/vibez/crbt-symbol.webp';
import { LanguagePicker, useErbtLanguage } from '../i18n/Language';
import '../soft-orange.css';

type SiteSection = 'home' | 'services' | 'about' | 'contact';

export function ErbtMark(){
  const {t}=useErbtLanguage();
  return <span className="erbt-lockup"><img src={crbtLogo} className="crbt-logo-symbol" alt="" /><span className="erbt-text"><strong>CRBT</strong><small>{t('Corporate Ring Back Tone Management System')}</small><em>{t('Powered by Krista 7')}</em></span></span>;
}
function NavigationLinks({onNavigate}:{onNavigate?:()=>void}){
  const {t}=useErbtLanguage();
  return <div className="site-nav__links">
    {[['/','Home'],['/services','Solutions'],['/about','About Us'],['/contact','Contact Us']].map(([to,label])=><NavLink key={to} to={to} end={to==='/'} onClick={onNavigate} className={({isActive})=>isActive?'site-nav__link site-nav__link--active':'site-nav__link'}>{t(label)}</NavLink>)}
  </div>;
}
function SiteHeader(){
  const [menuOpen,setMenuOpen]=useState(false);
  const {t,status}=useErbtLanguage();
  return <header className="site-header">
    <div className="site-header__inner">
      <Link to="/" className="site-brand" aria-label={'CRBT – '+t('Home')}><ErbtMark/></Link>
      <nav className="desktop-nav" aria-label={t('Main navigation')}><NavigationLinks/></nav>
      <div className="site-header__actions"><LanguagePicker/><button type="button" className="site-menu-toggle" aria-label={t(menuOpen?'Close navigation menu':'Open navigation menu')} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={()=>setMenuOpen(open=>!open)}>{menuOpen?<X aria-hidden="true"/>:<Menu aria-hidden="true"/>}</button></div>
    </div>
    {status&&<p className="erbt-translation-status" role="status">{t(status)}</p>}
    {menuOpen&&<nav id="mobile-navigation" className="mobile-nav" aria-label={t('Main navigation')}><NavigationLinks onNavigate={()=>setMenuOpen(false)}/></nav>}
  </header>;
}
export function SiteLayout({active:_active,children}:{active:SiteSection;children:ReactNode}){
  const {lang}=useErbtLanguage();
  const rtl=/^(ar|fa|he|iw|ur|ps|sd|ug|yi|dv|ckb|ks)(-|$)/i.test(lang);
  return <div className="site-frame" dir={rtl?'rtl':'ltr'} lang={lang}><SiteHeader/><main className="site-main">{children}</main><SiteFooter/></div>;
}
function ServiceCard({service}:{service:MobileTuneService}){
  const {t}=useErbtLanguage();
  return <Link className="service-card" to={getServiceHref(service)} aria-label={service.name+', '+t(service.country)}>
    <span className="service-card__logo-frame" aria-hidden="true"><img className="service-card__logo" src={service.logo} alt="" loading="lazy"/></span>
    <span className="service-card__divider" aria-hidden="true"/>
    <span className="service-card__details"><span className="service-card__name">{service.name}</span><span className="service-card__country">{t(service.country)}</span></span>
    <svg className="service-card__wave" viewBox="0 0 200 65" preserveAspectRatio="none" aria-hidden="true"><path d="M0 65 C95 65 120 7 200 0 V65Z" fill="#F9D7B5"/><path d="M48 65 C120 65 155 21 200 16 V65Z" fill="#E4A16B"/></svg>
    <span className="service-card__arrow" aria-hidden="true"><ArrowRight size={19} strokeWidth={2.2}/></span>
  </Link>;
}
export function ServiceGrid(){return <div className="service-grid">{services.map(service=><ServiceCard key={service.id} service={service}/>)}</div>}
export function FeaturesStrip(){
  const {t}=useErbtLanguage();
  return <section className="feature-strip" aria-label={t('Service highlights')}><ul className="feature-strip__items">
    <li className="feature-strip__item"><AudioLines size={29} aria-hidden="true"/><span>{t('Custom Audio Branding')}</span></li>
    <li className="feature-strip__item"><Building2 size={29} aria-hidden="true"/><span>{t('Enterprise RBT Management')}</span></li>
    <li className="feature-strip__item"><Layers3 size={29} aria-hidden="true"/><span>{t('Multiple Networks')}</span></li>
  </ul></section>;
}
function SiteFooter(){
  const {t}=useErbtLanguage();
  return <footer className="site-footer site-footer--spectrum">
    <svg className="spectrum-wave-cap" viewBox="0 0 1440 110" preserveAspectRatio="none" aria-hidden="true">
      <path d="M-240 78 C-40 15 100 4 310 48 S650 108 880 49 S1270 -6 1680 53 V120 H-240Z" fill="#F1C397"/>
      <path d="M-240 90 C-20 48 135 32 340 74 S680 120 910 77 S1280 22 1680 82 V120 H-240Z" fill="#D58B52"/>
      <path d="M-240 95 C-35 72 110 56 335 88 S665 123 910 91 S1250 44 1680 96 V120 H-240Z" fill="#463127"/>
    </svg>
    <div className="spectrum-body"><div className="site-footer__inner">
      <div className="site-footer__copy"><p>{t('Powered by')}</p><p className="site-footer__company">KRISTA7 TECHNOLOGIES PVT LTD</p><p>{t('Connecting people through digital innovation.')}</p><p className="footer-copyright">© {new Date().getFullYear()} CRBT. {t('All rights reserved.')}</p></div>
      <div className="spectrum-music" aria-hidden="true"><svg className="spectrum-frequency" viewBox="0 0 360 120" preserveAspectRatio="none"><path d="M0 60 Q30 12 60 60 T120 60 T180 60 T240 60 T300 60 T360 60" fill="none" stroke="#F0B57D"/><path d="M0 60 Q30 92 60 60 T120 60 T180 60 T240 60 T300 60 T360 60" fill="none" stroke="#D89058"/></svg><div className="spectrum-bars">{[16,27,43,25,60,76,42,92,58,100,67,45,80,56,33,49,28,16,9].map((height,i)=><i key={i} style={{height:height+'%'}}/>)}</div></div>
    </div></div>
  </footer>;
}
