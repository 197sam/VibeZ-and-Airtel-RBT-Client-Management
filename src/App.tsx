import { useLayoutEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { AirtelRoutes } from './modules/airtel/App';
import { startLanguage } from './modules/airtel/components/ui/LanguagePicker';
import { Index } from './modules/vibez/pages/index';
import { AboutPage } from './modules/vibez/pages/about';
import { ServicesPage } from './modules/vibez/pages/services';
import { ServicePage } from './modules/vibez/pages/service-detail';
function AirtelPortal(){useLayoutEffect(()=>startLanguage(),[]);return <div id="airtel-app"><AirtelRoutes/></div>}
function Pages(){const {pathname}=useLocation();const airtel=/^\/airtel(?:\/|$)/.test(pathname);useLayoutEffect(()=>{document.documentElement.dataset.portal=airtel?'airtel':'vibez';if(!airtel){document.documentElement.lang='en';document.title='VibeZ | Mobile Tune Services';}window.scrollTo(0,0);},[pathname,airtel]);return <Routes><Route path="/" element={<Index/>}/><Route path="/about" element={<AboutPage/>}/><Route path="/services" element={<ServicesPage/>}/><Route path="/services/:serviceId" element={<ServicePage/>}/><Route path="/airtel/*" element={<AirtelPortal/>}/><Route path="*" element={<main className="p-8"><h1>Page not found</h1><Link to="/">Back to VibeZ</Link></main>}/></Routes>}
export default function App(){return <BrowserRouter><Pages/></BrowserRouter>}
