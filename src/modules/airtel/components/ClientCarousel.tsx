import { useEffect, useRef, useState } from 'react';
import { Building2, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { Container } from './ui/Container';

type PublicClient = { name: string; logo: string | null };

const isLogo = (value: unknown): value is string =>
  typeof value === 'string' && value.length <= 20000 &&
  /^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(value);

export function ClientCarousel() {
  const [names,setNames] = useState<PublicClient[]>([]);
  const [status,setStatus] = useState<'loading'|'ready'|'error'>('loading');
  const [paused,setPaused] = useState(false);
  const [hovered,setHovered] = useState(false);
  const [focused,setFocused] = useState(false);
  const rail=useRef<HTMLDivElement>(null);

  useEffect(()=>{
    let active=true, loading=false;
    const refresh=async()=>{
      if(loading)return;loading=true;
      try{
        const r=await fetch('/api/airtel-auth',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'client-showcase'}),cache:'no-store'});
        if(!r.ok)throw new Error('Unavailable');
        const data=await r.json();
        if(!Array.isArray(data.clients))throw new Error('Invalid clients');
        const next: PublicClient[] = data.clients
          .filter((v: unknown): v is PublicClient => !!v && typeof v === 'object' && 'name' in v && typeof v.name === 'string' && !!v.name.trim())
          .map((v: PublicClient) => ({ name: v.name, logo: isLogo(v.logo) ? v.logo : null }));
        if(active){setNames(old=>JSON.stringify(old)===JSON.stringify(next)?old:next);setStatus('ready');}
      }catch{if(active)setStatus('error');}finally{loading=false;}
    };
    const onStorage=(event:StorageEvent)=>{if(event.key==='airtel_clients_changed')void refresh();};
    const interval=window.setInterval(refresh,15000);
    void refresh();
    window.addEventListener('storage',onStorage);
    window.addEventListener('focus',refresh);
    window.addEventListener('airtel:clients-updated',refresh);
    return()=>{active=false;clearInterval(interval);window.removeEventListener('storage',onStorage);window.removeEventListener('focus',refresh);window.removeEventListener('airtel:clients-updated',refresh);};
  },[]);

  useEffect(()=>{if(rail.current)rail.current.scrollLeft=0;},[names]);

  function getMetrics(el: HTMLDivElement) {
    const first = el.children[0] as HTMLElement | undefined;
    const duplicate = el.children[names.length] as HTMLElement | undefined;
    const next = el.children[1] as HTMLElement | undefined;
    if (!first || !duplicate || !next) return null;
    const period = duplicate.offsetLeft - first.offsetLeft;
    const step = next.offsetLeft - first.offsetLeft;
    return period > 0 && step > 0 ? { period, step } : null;
  }

  function move(direction: number) {
    const el = rail.current;
    if (!el || names.length < 2) return;
    const metrics = getMetrics(el);
    if (!metrics) return;
    const { period, step } = metrics;
    // The duplicated cards make wrapping in either direction seamless.
    el.scrollLeft = ((el.scrollLeft + direction * step) % period + period) % period;
  }

  useEffect(() => {
    const el = rail.current;
    if (!el || names.length < 2 || paused || hovered || focused) return;

    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let previous = 0;
    let position = el.scrollLeft;
    let lastWritten = el.scrollLeft;
    const speed = 42; // pixels per second, not cards per interval

    const tick = (now: number) => {
      const elapsed = previous ? Math.min(now - previous, 50) : 0;
      previous = now;
      if (!document.hidden && !preference.matches) {
        const metrics = getMetrics(el);
        if (metrics) {
          // Respect manual scrolling and arrow navigation.
          if (Math.abs(el.scrollLeft - lastWritten) > 1) {
            position = el.scrollLeft;
          }
          position = (position + speed * elapsed / 1000) % metrics.period;
          el.scrollLeft = position;
          lastWritten = el.scrollLeft;
        }
      }
      frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [names, paused, hovered, focused]);

  // Repeat only the visual strip when it has too few cards to travel across a wide screen.
  const repeats=names.length>1?Math.max(2,Math.ceil(12/names.length)):1;
  const cards=Array.from({length:repeats},(_,copy)=>names.map((client,index)=>({...client,key:copy+'-'+index,copy}))).flat();
  return (
    <section className="border-t border-[#e9ecef] bg-white py-9 sm:py-12" aria-labelledby="ccm-clients-title">
      <Container className="ccm-responsive-container">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 id="ccm-clients-title" className="text-xl font-semibold tracking-tight text-[#18252f] sm:text-2xl">Our Corporate Clients</h2>
            <div className="mt-2 h-[3px] w-10 rounded bg-[#e40000]" aria-hidden="true"/>
          </div>
          {names.length>1&&<div className="flex shrink-0 gap-2">
            <button type="button" aria-label={paused?'Play carousel':'Pause carousel'} onClick={()=>setPaused(v=>!v)} className="grid h-10 w-10 place-items-center rounded-full border border-[#e4e6e9] text-[#e40000] hover:bg-red-50">{paused?<Play size={18}/>:<Pause size={18}/>}</button>
            <button type="button" aria-label="Previous clients" onClick={()=>move(-1)} className="grid h-10 w-10 place-items-center rounded-full border border-[#e4e6e9] text-[#e40000] hover:bg-red-50"><ChevronLeft size={21}/></button>
            <button type="button" aria-label="Next clients" onClick={()=>move(1)} className="grid h-10 w-10 place-items-center rounded-full border border-[#e4e6e9] text-[#e40000] hover:bg-red-50"><ChevronRight size={21}/></button>
          </div>}
        </div>
        {status==='error'&&<p role="status" className="mb-3 text-sm text-slate-600">Unable to refresh corporate clients. Retrying automatically.</p>}
        {names.length===0?<p className="rounded-lg border border-[#e9ecef] bg-[#f8f9fa] p-5 text-center text-sm text-slate-600">{status==='loading'?'Loading corporate clients…':status==='error'?'Client list is currently unavailable.':'No clients have been added yet.'}</p>:
          <div ref={rail} dir="ltr" style={{ scrollBehavior: 'auto', scrollSnapType: 'none' }} className="relative flex gap-4 overflow-x-auto pb-3" tabIndex={0} aria-label="Our Corporate Clients" onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)} onFocus={()=>setFocused(true)} onBlur={()=>setFocused(false)}>
            {cards.map(({name,logo,key,copy})=><article key={key} aria-hidden={copy>0?true:undefined} className="flex min-h-32 w-[min(72vw,245px)] shrink-0 flex-col items-center justify-center gap-3 rounded-xl border border-[#e4e6e9] bg-white p-5 text-center shadow-sm">
              {logo ? <img src={logo} alt="" className="h-14 w-28 rounded bg-white object-contain p-1" decoding="async" /> : <span aria-hidden="true" className="grid h-14 w-14 place-items-center rounded-lg bg-[#fff1f1] text-[#e40000]"><Building2 size={25} strokeWidth={1.7}/></span>}
              <h3 data-no-translate dir="auto" className="max-w-full break-words text-sm font-semibold leading-5 text-[#18252f]">{name}</h3>
            </article>)}
          </div>}
      </Container>
    </section>
  );
}
