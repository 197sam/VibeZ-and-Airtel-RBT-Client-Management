import { useLayoutEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { AirtelRoutes } from './modules/airtel/App';
import { startLanguage } from './modules/airtel/components/ui/LanguagePicker';
import { Index } from './modules/vibez/pages/index';
import { AboutPage } from './modules/vibez/pages/about';
import { ServicesPage } from './modules/vibez/pages/services';
import { ServicePage } from './modules/vibez/pages/service-detail';
import { ErbtContactPage } from './modules/vibez/pages/contact';
import { ErbtLanguageProvider, useErbtLanguage } from './modules/vibez/i18n/Language';

function AirtelPortal(){
  useLayoutEffect(()=>startLanguage(),[]);
  return <div id="airtel-app"><AirtelRoutes/></div>;
}
function Missing(){
  const {t}=useErbtLanguage();
  return <main className="p-8"><h1>{t('Page not found')}</h1><Link to="/">{t('Back to home')}</Link></main>;
}
function Pages(){
  const {pathname}=useLocation();
  const airtel=/^\/airtel(?:\/|$)/.test(pathname);
  useLayoutEffect(()=>{
    document.documentElement.dataset.portal=airtel?'airtel':'vibez';
    const icon=document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if(icon)icon.href=airtel?'/favicon.png':'/crbt-favicon.png';
    window.scrollTo(0,0);
  },[pathname,airtel]);
  if(airtel)return <Routes><Route path="/airtel/*" element={<AirtelPortal/>}/></Routes>;
  return <ErbtLanguageProvider><Routes>
    <Route path="/" element={<Index/>}/>
    <Route path="/about" element={<AboutPage/>}/>
    <Route path="/services" element={<ServicesPage/>}/>
    <Route path="/services/:serviceId" element={<ServicePage/>}/>
    <Route path="/contact" element={<ErbtContactPage/>}/>
    <Route path="*" element={<Missing/>}/>
  </Routes></ErbtLanguageProvider>;
}
export default function App(){return <BrowserRouter><Pages/></BrowserRouter>}
