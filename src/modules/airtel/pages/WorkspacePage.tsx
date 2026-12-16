import { useEffect, useState } from 'react';
import { Navigate, Link, useLocation, useNavigate, useParams } from '../routing';
import { ArrowLeft, ArrowRight, Building2, FileBarChart, AudioLines, CircleMinus, Settings, Plus, List } from 'lucide-react';
import { PageLayout } from '../components/layout/PageLayout';
import { Container } from '../components/ui/Container';
import { SESSION } from '../utils/localAuth';

const modules = [
  { id:'create-client', title:'Create / Edit RBT Client', text:'Register organizations and manage corporate contacts.', icon:Plus },
  { id:'list-clients', title:'List of Clients', text:'View, edit and delete saved RBT clients.', icon:List },
  { id:'activate', title:'Activate RBT', text:'Upload WAV audio and activate single or bulk numbers.', icon:AudioLines },
  { id:'deactivate', title:'Deactivate RBT', text:'Retrieve and remove active caller tunes.', icon:CircleMinus },
  { id:'reports', title:'Generate Reports', text:'Generate reports for one or multiple organizations over a selected date range.', icon:FileBarChart },
  { id:'settings', title:'Account Settings', text:'Account details and session controls.', icon:Settings },
];
type Engine = {open:(section:string)=>void;leave:()=>void;confirm:(fn:()=>void)=>void};
const engine = () => (window as Window & {ccmWorkspace?:Engine}).ccmWorkspace;
let loading: Promise<void> | undefined;
function loadScript(name:string) { return new Promise<void>((resolve,reject)=>{const el=document.createElement('script');el.src=`${import.meta.env.BASE_URL}${name}`;el.onload=()=>resolve();el.onerror=()=>reject(new Error('Unable to load workspace assets.'));document.head.append(el);}); }
function loadEngine(){if(engine())return Promise.resolve();if(!loading)loading=loadScript('ccm-phone.js').then(()=>loadScript('ccm-engine.js'));return loading;}
function EnginePanel({section}:{section:string}) {
  const [error,setError]=useState('');
  useEffect(()=>{let cancelled=false;loadEngine().then(()=>{if(!cancelled)engine()?.open(section);}).catch(e=>{if(!cancelled)setError(String(e));});return()=>{cancelled=true;engine()?.leave();};},[section]);
  return <div id="ccm-engine"><link rel="stylesheet" href={`${import.meta.env.BASE_URL}ccm-engine.css`} /><div id="app">{error||'Loading corporate operations…'}</div><div id="toast" role="status" aria-live="polite" /></div>;
}
export function WorkspacePage(){
  const {section}=useParams();const navigate=useNavigate();const location=useLocation();
  const signedIn=!!sessionStorage.getItem(SESSION);
  const current=modules.findIndex(m=>m.id===section);
  const item=modules[current];
  const go=(path:string)=>{const fn=()=>navigate(path);if(engine()&&document.getElementById('ccm-engine'))engine()?.confirm(fn);else fn();};
  useEffect(()=>{const handler=(e:Event)=>navigate('/workspace/'+(e as CustomEvent<string>).detail);window.addEventListener('ccm:navigate',handler);return()=>window.removeEventListener('ccm:navigate',handler);},[navigate]);
  if(!signedIn)return <Navigate to={`/login?next=${encodeURIComponent(location.pathname)}`} replace />;
  if(section==='delete-client')return <Navigate to="/workspace/list-clients" replace/>;
  if(section&&!item&&section!=='client')return <Navigate to="/workspace" replace/>;
  const title=item?.title||(section==='client'?'Client Management':'Corporate Workspace');
  let user:{name?:string;email?:string}={};try{user=JSON.parse(sessionStorage.getItem(SESSION)||'{}');}catch{/* local session unavailable */}
  const navButton='inline-flex items-center gap-2 rounded-md border border-[#d9e0e6] bg-white px-3 py-2 text-sm font-medium text-[#e40000] hover:bg-[#fff1f1]';
  return <PageLayout title={title}><Container className="py-6 sm:py-8">
    <div className="ccm-route-nav mb-6 flex flex-wrap items-center justify-between gap-3 text-sm">
      <div className="flex flex-wrap items-center gap-2"><button className={navButton} onClick={()=>go(section?'/workspace':'/')}><ArrowLeft size={16}/>{section?'Workspace':'Home'}</button><span className="text-slate-500">Home / Workspace{section?` / ${title}`:''}</span></div>
      <button className={navButton} onClick={()=>go('/')}>Homepage <ArrowRight size={16}/></button>
    </div>
    <div className="mb-6"><h1 className="text-3xl font-semibold tracking-tight text-[var(--color-dark)]">{title}</h1><p className="mt-2 text-sm text-slate-600">{item?.text||'Manage corporate clients, caller tunes and operational reports.'}</p></div>
    <nav aria-label="Corporate workspace" className="ccm-route-nav ccm-workspace-nav mb-6 flex flex-wrap gap-2 border-b border-[#d9e0e6] pb-4">
      <button className={navButton} onClick={()=>go('/workspace/client')}><Building2 size={16}/>Client</button>
      {modules.map(m=><button key={m.id} aria-current={section===m.id?'page':undefined} className={`${navButton} ${section===m.id?'!bg-[#e40000] !text-white':''}`} onClick={()=>go('/workspace/'+m.id)}>{m.title}</button>)}
    </nav>
    {!section?<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{modules.map(m=><Link key={m.id} to={'/workspace/'+m.id} className="group flex flex-col gap-3 rounded-lg border border-[#d9e0e6] bg-white p-6 hover:border-[#e40000]"><m.icon className="text-[#e40000]" size={24}/><h2 className="font-semibold text-[#18252F]">{m.title}</h2><p className="text-sm text-slate-600">{m.text}</p><ArrowRight size={18} className="mt-auto self-end text-[#e40000]"/></Link>)}</div>:section==='settings'?<section className="rounded-lg border border-[#d9e0e6] bg-white p-6"><h2 className="font-semibold">Account details</h2><p className="mt-3">Name: {user.name||'—'}</p><p>Email: {user.email||'—'}</p><button className={`${navButton} mt-6`} onClick={()=>{engine()?.leave();sessionStorage.removeItem(SESSION);navigate('/',{replace:true});}}>Logout <ArrowRight size={16}/></button></section>:<EnginePanel section={section}/>}
    {section&&<div className="ccm-route-nav mt-6 flex flex-wrap justify-between gap-3"><button className={navButton} onClick={()=>go(current>0?'/workspace/'+modules[current-1].id:'/workspace')}><ArrowLeft size={16}/>{current>0?modules[current-1].title:'Workspace'}</button><button className={navButton} onClick={()=>go(current>=0&&current<modules.length-1?'/workspace/'+modules[current+1].id:'/workspace')}>{current>=0&&current<modules.length-1?modules[current+1].title:'Workspace'}<ArrowRight size={16}/></button></div>}
  </Container></PageLayout>;
}
