
if(!window.libphonenumber){document.getElementById('ccm-engine').innerHTML='<p style="padding:40px;font:14px sans-serif">The phone number library could not be loaded. Check your connection and reload the page.</p>';throw new Error('libphonenumber missing')}
const L=window.libphonenumber,$=s=>document.getElementById('ccm-engine')?.querySelector(s),f=id=>($('#'+id)||{}).value||'',esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),uid=()=>Math.random().toString(36).slice(2,8);
const fl=c=>[...c].map(x=>String.fromCodePoint(127397+x.charCodeAt())).join('');
const DN=new Intl.DisplayNames(['en'],{type:'region'});
const CS=L.getCountries().map(c=>({c,k:L.getCountryCallingCode(c),n:DN.of(c)})).sort((a,b)=>a.n.localeCompare(b.n));


const PIN=['IN','KE','NG','ZA','GH','TZ','UG','EG'];
const CLI=c=>`<li role="option" tabindex="0" data-c="${c.c}" data-s="${(c.n+' +'+c.k+' '+c.c).toLowerCase()}" onclick="CP.pick(this)" onkeydown="if(event.key=='Enter')CP.pick(this)"><span>${fl(c.c)} ${c.n}</span><b>+${c.k}</b></li>`;
const CPL='<li class="gl">Popular</li>'+PIN.map(c=>CS.find(x=>x.c==c)).filter(Boolean).map(CLI).join('')+'<li class="gl">All countries</li>'+CS.map(CLI).join('');
const cpick=(fid,d)=>`<div class="cs"><input type="hidden" id="${fid}" value="${d}"><button type="button" class="cb" aria-haspopup="listbox" aria-label="Country code" title="${(CS.find(x=>x.c==d)||{}).n||''}" onclick="CP.open(this)">${fl(d)} +${L.getCountryCallingCode(d)}</button></div>`;
const CP={open(b){const w=b.parentNode,o=w.querySelector('.cp');CP.close();if(o)return;w.insertAdjacentHTML('beforeend',`<div class="cp"><input placeholder="Search country or code" aria-label="Search country" oninput="CP.f(this)"><ul role="listbox">${CPL}</ul></div>`);w.querySelector('.cp input').focus()},close(){(document.getElementById('ccm-engine')||document.createElement('div')).querySelectorAll('.cp').forEach(e=>e.remove())},f(i){const q=i.value.trim().toLowerCase();i.nextSibling.querySelectorAll('li').forEach(l=>{l.hidden=l.classList.contains('gl')?!!q:!l.dataset.s.includes(q)})},pick(l){const w=l.closest('.cs'),c=l.dataset.c;w.querySelector('input[type=hidden]').value=c;w.querySelector('.cb').textContent=fl(c)+' +'+L.getCountryCallingCode(c);w.querySelector('.cb').title=(CS.find(x=>x.c==c)||{}).n||'';CP.close();w.querySelector('.cb').focus()}};
document.addEventListener('click',e=>{if(!e.target.closest('.cs'))CP.close()});document.addEventListener('keydown',e=>{if(e.key=='Escape')CP.close();const cp=e.target.closest&&e.target.closest('.cp');if(!cp)return;const l=[...cp.querySelectorAll('li:not(.gl):not([hidden])')];if(e.key=='Enter'&&e.target.matches('input')&&l[0]){e.preventDefault();CP.pick(l[0])}if(e.key=='ArrowDown'||e.key=='ArrowUp'){e.preventDefault();const i=l.indexOf(document.activeElement),n=e.key=='ArrowDown'?(l[i+1]||l[0]):(i<=0?cp.querySelector('input'):l[i-1]);if(n)n.focus()}});
const ph=(id,d='IN',v='')=>`${cpick(id+'c',d)}<input id="${id}p" inputmode="tel" placeholder="Mobile number *" value="${esc(v)}" aria-label="Mobile number">`;
function pn(raw,def){raw=(raw||'').trim().replace(/[\s()\-.]/g,'');if(!raw)return{ok:0,m:'Empty number'};if(raw.startsWith('00'))raw='+'+raw.slice(2);let p;try{p=L.parsePhoneNumberFromString(raw,raw[0]=='+'?undefined:def)}catch(e){}
 if(!p)return{ok:0,m:'Cannot parse number',raw};if(!p.isValid())return{ok:0,m:'Invalid for '+(p.country||'country rules'),raw};const ty=p.getType&&p.getType();if(ty&&ty!='MOBILE'&&ty!='FIXED_LINE_OR_MOBILE')return{ok:0,m:'Not a mobile number',raw};return{ok:1,e:p.number,c:p.country,raw}}
const nf=e=>{const p=L.parsePhoneNumberFromString(e);return p?fl(p.country||'UN')+' '+p.formatInternational():e};
/* ---- demo storage (localStorage = fictional records only; IndexedDB = WAV blobs) ---- */
const K='ccm_v2';let D;let legacyOrgs=[];let workspaceReady=false,workspaceEpoch=0,clientBusy=false;
const clientRequest=async(action,body={})=>{const r=await fetch('/api/airtel-auth',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,...body})});const data=await r.json().catch(()=>({}));if(!r.ok)throw new Error(data.error||'Client service unavailable.');return data};
const changedClients=()=>{window.dispatchEvent(new Event('airtel:clients-updated'));try{localStorage.setItem('airtel_clients_changed',String(Date.now()))}catch{}};
const save=()=>{try{localStorage.setItem(K,JSON.stringify({...D,orgs:legacyOrgs}))}catch(e){try{toast('Could not save: browser storage is full or blocked. Export a backup.',1)}catch(_){}}};
function ct(n,e,c,p){const r=pn(p,c);return{n,e,c,p,e164:r.e}}
/* Fictional demo records. Reserved 202-555-01xx numbers; never provision live. */
function seed(){
 const now=Date.now(), stamp=new Date();stamp.setDate(1);stamp.setHours(0,0,0,0);
 const ts=Math.min(now,stamp.getTime()+3600000);
 const specs=[
  ['nova','NovaConnect Technologies (Demo)','RBT-DEMO-001',100,'XAF','Monthly','Auto renewal','Enterprise communications','Grace Okemba',2,5],
  ['kili','Kilimanjaro Media (Demo)','RBT-DEMO-002',25,'XAF','Weekly','Pay per use','Media and advertising','Amani Mwangi',2,3],
  ['apex','Apex Business Services (Demo)','RBT-DEMO-003',5,'XOF','Daily','Auto renewal','Business support services','Patrick Mavoungou',1,1]
 ];
 const orgs=[],audios=[],acts=[];
 const phone=i=>'+1202555'+String(100+i).padStart(4,'0');
 specs.forEach(([key,co,tf,amount,cur,validity,nature,bz,sp,numbers,tones],i)=>{
  const id='demo-rbt-'+key,base=i*20;
  const contact=(role,n,j)=>ct(n,role+'@'+key+'.example','US',phone(base+j).slice(2));
  orgs.push({id,co,tf,amount,cur,validity,nature,bz:'Fictional test organization — '+bz,d:contact('director','Demo Director '+(i+1),0),pm:contact('purchase','Demo Purchase Manager '+(i+1),1),sp:contact('spoc',sp,2),cat:ts,uat:ts,demo:1});
  const names=['Welcome Tune.wav','Brand Promotion.wav','Customer Greeting.wav','Service Announcement.wav'];
  names.forEach((name,j)=>audios.push({id:id+'-audio-'+j,org:id,name,size:0,pk:[],demo:1,ts}));
  for(let j=0;j<tones;j++){const a=audios.find(a=>a.id===id+'-audio-'+(j<4?j:0));acts.push({id:id+'-tone-'+j,org:id,aid:a.id,an:a.name,num:phone(base+3+(j<4?0:numbers-1)),st:'active',ts,demo:1});}
  // Spread smaller sets across the requested number of subscribers.
  if(numbers===2&&tones<5)acts[acts.length-1].num=phone(base+4);
 });
 return {orgs,audios,acts};
}
try{D=JSON.parse(localStorage.getItem(K))}catch(e){}
D=D||{users:[],orgs:[],audios:[],acts:[],reqs:[],log:[],gone:{},seeded:1};
// Preserve earlier local clients without publishing them. New records live in Supabase only.
legacyOrgs=Array.isArray(D.orgs)?D.orgs.slice():[];
D.orgs=[];
D.seeded=1;save();
const idb=new Promise((r,j)=>{const q=indexedDB.open('ccm-audio',1);q.onupgradeneeded=()=>q.result.createObjectStore('f');q.onsuccess=()=>r(q.result);q.onerror=j});
const idp=async(m,...a)=>{const d=await idb;return new Promise((r,j)=>{const q=d.transaction('f',m=='get'?'readonly':'readwrite').objectStore('f')[m](...a);q.onsuccess=()=>r(q.result);q.onerror=j})};
/* ---- state ---- */
function dayKeyInit(now,end=false){return `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${end?String(now.getDate()).padStart(2,'0'):'01'}`}
const now=new Date();let S={view:'app',tab:'client',pm:0,bell:0,E:null,q:'',step:1,mode:'single',org:'',sel:[],rows:[],ref:'',rp:0,ro:'',ros:[],rm:now.getMonth(),ry:now.getFullYear(),rq:'',rs:'n',rd:1,rt:'act',rmode:'range',rf:dayKeyInit(now),rto:dayKeyInit(now,true),gen:0,hs:'',hd:'',hp:0,dm:'single',drows:[],dsel:[],dret:0,user:JSON.parse(sessionStorage.getItem('ccm_workspace_session')||'{}')};
const toast=(m,e)=>{const d=document.createElement('div');d.textContent=m;if(e)d.className='e';$('#toast')?.append(d);setTimeout(()=>d.remove(),4200)};
let LF=null;const M=(t,h)=>{LF=document.activeElement;$('#app').insertAdjacentHTML('beforeend',`<div class="mo" onclick="if(event.target==this)X()"><div class="mb" role="dialog" aria-modal="true" aria-label="${esc(t)}" tabindex="-1"><h3>${esc(t)}</h3>${h}</div></div>`);const m=$('#app').lastElementChild.querySelector('.mb');(m.querySelector('input:not([type=hidden]),select,button')||m).focus()};
const X=()=>{$ ('.mo')?.remove();if(LF&&LF.isConnected)LF.focus()};
document.addEventListener('keydown',e=>{const m=$ ('.mo .mb');if(!m)return;if(e.key=='Escape'&&!$ ('.cp'))return X();if(e.key=='Tab'){const l=[...m.querySelectorAll('button,input:not([type=hidden]),select,textarea')].filter(x=>!x.disabled&&x.offsetParent);if(!l.length)return;const a=l[0],z=l[l.length-1];if(e.shiftKey&&document.activeElement==a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement==z){e.preventDefault();a.focus()}}});
const on=n=>D.orgs.find(o=>o.id==n)?.co||(D.gone&&D.gone[n]?D.gone[n]+' (deleted)':'—');
const osel=(id,cur,oc,all)=>`<select id="${id}" onchange="${oc}">${all?'<option value="">All organizations</option>':'<option value="">Select organization…</option>'}${D.orgs.map(o=>`<option value="${o.id}" ${o.id==cur?'selected':''}>${esc(o.co)}</option>`).join('')}</select>`;
const IC={moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',client:'<path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M17 11l2 2 4-4"/>',activate:'<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',deactivate:'<path d="M18.4 6.6a9 9 0 1 1-12.8 0M12 2v10"/>',bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21h4"/>'};
const ic=n=>`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;
const logo=`<span class="row" style="gap:10px"><span class="wave" style="height:24px;gap:2px">${[8,16,24,14,20,10].map((h,i)=>`<i style="height:${h}px;width:3px;animation-delay:${i*.15}s"></i>`).join('')}</span><b>RBT Client Management</b></span>`;
/* ---- auth ---- */
const IPLAY='<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15a1 1 0 0 0 1.5.9l12-7.5a1 1 0 0 0 0-1.8l-12-7.5A1 1 0 0 0 7 4.5z"/></svg>',IPAUSE='<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>';
const CQ=v=>{const s=String(v??'');return /^\+?\d{6,}$/.test(s)?'="'+s+'"':'"'+(/^[=+\-@]/.test(s)?"'":'')+s.replace(/"/g,'""')+'"'};
const CUR=(()=>{const c=['INR','USD','EUR','GBP','AED','KES','NGN','ZAR','GHS','TZS','UGX','EGP','ETB','RWF','XOF','XAF','MAD','ZMW','BWP','MUR'];try{const dn=new Intl.DisplayNames(['en'],{type:'currency'});return c.map(x=>[x,dn.of(x)||x])}catch(e){return c.map(x=>[x,x])}})();
const curOpts=d=>CUR.map(([c,n])=>`<option value="${c}" ${c==d?'selected':''}>${c} – ${esc(n)}</option>`).join('');
const fmt=t=>t?new Date(t).toLocaleString('en-GB',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}):'—';
const DLF=(n,t)=>{try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/csv'}));a.download=n;a.click()}catch(e){}M('Export',`<p class="sm mu">If the download did not start, copy the text below.</p><textarea rows="8" readonly>${esc(t)}</textarea><br><br><button onclick="X()">Close</button>`)};
const CE=()=>{(document.getElementById('ccm-engine')||document.createElement('div')).querySelectorAll('.fe').forEach(e=>e.remove());(document.getElementById('ccm-engine')||document.createElement('div')).querySelectorAll('.bad').forEach(e=>{e.classList.remove('bad');e.removeAttribute('aria-invalid')})};
const SE=E=>{const ks=Object.keys(E);ks.forEach(id=>{const el=$('#'+id);if(!el)return;el.classList.add('bad');el.setAttribute('aria-invalid','true');(el.closest('.ph')||el.closest('label')||el).insertAdjacentHTML('afterend','<div class="fe" role="alert">'+esc(E[id])+'</div>')});const x=$('#'+ks[0]);if(x)x.focus();toast('Please fix the highlighted fields',1)};
/* ---- client ---- */
const orgList=()=>D.orgs.filter(o=>o.co.toLowerCase().includes(S.q.toLowerCase())).map(o=>`<button class="${S.E==o.id?'on':''}" onclick="C.edit('${o.id}')"><b>${esc(o.co)}</b><br><span class="sm mu">${esc(o.tf)} · ${esc(o.cur||'INR')}</span></button>`).join('')||'<p class="mu sm">No organizations match.</p>';
const cb=(k,t,v={})=>`<fieldset class="client-contact"><legend>${t}</legend><div class="client-contact-grid"><div><label class="sm" for="${k}n">Name *</label><input id="${k}n" placeholder="Name *" value="${esc(v.n)}" aria-label="${t} name"></div><div><label class="sm" for="${k}p">Contact number *</label><div class="ph">${ph(k,v.c||'IN',v.p)}</div></div><div><label class="sm" for="${k}e">Email *</label><input id="${k}e" type="email" placeholder="Email ID *" value="${esc(v.e)}" aria-label="${t} email"></div></div></fieldset>`;
const dayKey=t=>{const d=new Date(t);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const selectedOrgs=()=>D.orgs.filter(o=>S.ros.includes(o.id));
const period=()=>S.rf+' to '+S.rto;
const validRange=()=>/^\d{4}-\d{2}-\d{2}$/.test(S.rf)&&/^\d{4}-\d{2}-\d{2}$/.test(S.rto)&&S.rf<=S.rto;
function rep(id){const g=new Map();D.acts.filter(a=>{const t=S.rt==='deact'?a.off:a.ts;return a.org===id&&t&&a.st!=='pending'&&dayKey(t)>=S.rf&&dayKey(t)<=S.rto}).forEach(a=>{const x=g.get(a.num)||{num:a.num,n:0,au:[],ts:0};x.n++;x.au.push(a.an);x.ts=Math.max(x.ts,S.rt==='deact'?a.off:a.ts);g.set(a.num,x)});
 const r=[...g.values()].filter(x=>(x.num+x.au.join()).toLowerCase().includes(S.rq.toLowerCase()));r.sort((a,b)=>(S.rs==='n'?a.n-b.n:a.num.localeCompare(b.num))*S.rd);return r}
const activeTotal=id=>D.acts.filter(a=>(id?a.org===id:selectedOrgs().some(o=>o.id===a.org))&&a.st==='active').length;
const reportFields=o=>[['Organization',o.co],['Tariff ID / plan',o.tf],['Amount',`${o.amount??'—'} ${o.cur||''}`],['Validity',o.validity],['Nature',o.nature],['Director',`${o.d?.n||''} · ${localNum(o.d?.e164||o.d?.p)}`],['SPOC',`${o.sp?.n||''} · ${localNum(o.sp?.e164||o.sp?.p)}`]];
const reportMeta=o=>`<div class="report-meta">${reportFields(o).map(([k,v])=>`<div><b>${esc(k)}</b><span data-no-translate>${esc(v||'—')}</span></div>`).join('')}</div>`;
const reportFilters=()=>`<div class="report-filters noprint"><fieldset class="report-company-picker"><legend>Select organizations *</legend><div class="row"><button type="button" onclick="C.selectOrgs(true)">Select all</button><button type="button" onclick="C.selectOrgs(false)">Clear selection</button><span id="report-count">${selectedOrgs().length} selected</span></div><div class="report-company-list">${D.orgs.map(o=>`<label><input type="checkbox" data-report-org="${esc(o.id)}" ${S.ros.includes(o.id)?'checked':''} onchange="C.reportChanged()"><span data-no-translate>${esc(o.co)}</span></label>`).join('')||'<p class="mu">No clients yet.</p>'}</div></fieldset><div class="report-period"><div><label for="report-from">From date *</label><input id="report-from" type="date" value="${esc(S.rf)}" onchange="C.reportChanged()"></div><div><label for="report-to">To date *</label><input id="report-to" type="date" value="${esc(S.rto)}" onchange="C.reportChanged()"></div><div><label for="report-type">Report type</label><select id="report-type" onchange="C.reportChanged()"><option value="act" ${S.rt==='act'?'selected':''}>Activations</option><option value="deact" ${S.rt==='deact'?'selected':''}>Deactivations</option></select></div></div><div class="row"><input style="width:220px;max-width:100%" placeholder="Search…" aria-label="Search report" value="${esc(S.rq)}" oninput="S.rq=this.value;$('#rt').innerHTML=repT()"><button class="pr" onclick="C.gen()">Generate report</button></div></div>`;
const repT=()=>{if(!S.gen||!selectedOrgs().length||!validRange())return'<p class="mu">Select one or more organizations and a date range, then generate the report.</p>';
 const orgs=selectedOrgs(), all=orgs.flatMap(o=>rep(o.id)), rw=r=>r.map(x=>`<tr><td>${esc(localNum(x.num))}</td><td>${x.n}</td><td>${[...new Set(x.au)].map(esc).join(', ')}</td><td>${fmt(x.ts)}</td></tr>`).join('')||'<tr><td colspan="4" class="mu">No records for this selection.</td></tr>';
 return `<div class="row noprint" style="margin-bottom:10px"><button class="pr" onclick="C.csv()">Download CSV</button><button onclick="C.print()">Print / PDF</button><button onclick="C.share()">Share</button></div><div class="ph2"><img src="${new URL('images/airtel-logo.png',document.querySelector('script[src*="ccm-engine.js"]')?.src||document.baseURI).href}" alt="Airtel" style="height:64px;width:auto;display:block;margin:0 auto 8px"><h2>RBT Client Management</h2><p>${S.rt==='deact'?'Deactivation':'Activation'} report · ${esc(period())} · Generated ${fmt(S.gen)}</p></div><p class="report-summary"><b>${orgs.length} organizations · ${all.length} mobile records · ${all.reduce((n,x)=>n+x.n,0)} tones in period · ${activeTotal()} total active tones (current)</b></p>${orgs.map(o=>{const r=rep(o.id);return `<section class="report-org"><h3 data-no-translate>${esc(o.co)}</h3>${reportMeta(o)}<p><b>${S.rt==='deact'?'Deactivated tones':'Tones'}: ${r.reduce((n,x)=>n+x.n,0)}</b> · ${r.length} numbers</p><div class="ts"><table><tr><th>Mobile</th><th>${S.rt==='deact'?'Deactivated tones':'Tones'}</th><th>Activated audios</th><th>${S.rt==='deact'?'Last deactivation':'Last activation'}</th></tr>${rw(r)}<tr><th>Total active tones (current)</th><th>${activeTotal(o.id)}</th><td colspan="2"></td></tr></table></div></section>`}).join('')}<p class="sm mu">This is a computer-generated report.</p>`};
const localNum=e=>{try{return L.parsePhoneNumberFromString(e)?.nationalNumber||e||'—'}catch{return e||'—'}};
const clientRows = () => `
  <div class="ts">
    <table>
      <tr>
        <th>Client name</th>
        <th>SPOC</th>
        <th>Contact</th>
        <th>Email</th>
        <th>Mobile numbers in RBT</th>
        <th>Tariff ID / plan</th>
        <th>Amount</th>
        <th>Validity</th>
        <th>Nature of tariff</th>
        <th>Actions</th>
      </tr>

      ${D.orgs.map(o => `
        <tr>

          <td><div class="client-name-cell">${logoValue(o.logo)?`<img class="client-list-logo" src="${esc(logoValue(o.logo))}" alt="">`:''}<span>${esc(o.co)}</span></div></td>

          <td>${esc(o.sp?.n)}</td>

          <td>
            ${esc(localNum(o.sp?.e164 || o.sp?.p))}
          </td>

          <td>${esc(o.sp?.e)}</td>

          <td>
            ${new Set(
              D.acts
                .filter(a =>
                  a.org === o.id &&
                  a.st === 'active'
                )
                .map(a => a.num)
            ).size}
          </td>

          <td>${esc(o.tf || '—')}</td>

          <td>
            ${esc(o.amount ?? '—')} ${esc(o.cur || '')}
          </td>

          <td>${esc(o.validity || '—')}</td>

          <td>${esc(o.nature || '—')}</td>

          <td class="client-action-cell">

            <div class="client-actions">

              <!-- EDIT ICON -->

              <button
                type="button"
                class="client-icon-btn client-edit-btn"
                title="Edit Client"
                aria-label="Edit Client"
                onclick="C.openEdit('${esc(o.id)}')"
              >

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 20h9"/>
                  <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L9 17l-4 1 1-4Z"/>
                  <path d="m15 5 4 4"/>
                </svg>

              </button>

              <!-- DELETE ICON -->

              <button
                type="button"
                class="client-icon-btn client-delete-btn"
                title="Delete Client"
                aria-label="Delete Client"
                onclick="C.del('${esc(o.id)}')"
              >

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 6h18"/>
                  <path d="M19 6v14H5V6"/>
                  <path d="M9 6V3h6v3"/>
                  <path d="M10 10v6"/>
                  <path d="M14 10v6"/>
                </svg>

              </button>

            </div>

          </td>

        </tr>
      `).join('') ||
      '<tr><td colspan="10">No clients yet.</td></tr>'}

    </table>
  </div>
`;
const logoValue=v=>typeof v==='string'&&v.length<=20000&&/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(v)?v:'';
const clientLogoField=o=>{
 const v=logoValue(o.logo);
 return `<div class="client-logo-field"><label class="sm" for="client-logo-file">Company Logo (optional)</label><div class="client-logo-row"><div class="client-logo-preview"><img id="client-logo-preview" alt="Company logo preview" ${v?'src="'+esc(v)+'"':'hidden'}><span id="client-logo-empty" ${v?'hidden':''}>No logo</span></div><div class="client-logo-controls"><input type="hidden" id="client-logo-data" value="${esc(v)}"><input id="client-logo-file" type="file" accept="image/png,image/jpeg,image/webp" onchange="C.uploadLogo(this)" aria-describedby="client-logo-help"><button type="button" id="client-logo-remove" onclick="C.removeLogo()" ${v?'':'hidden'}>Remove logo</button><p id="client-logo-help" class="sm mu">PNG, JPG or WebP, up to 5 MB. Upload only approved logos: they appear on the public homepage.</p><p id="client-logo-status" role="status" class="sm mu"></p></div></div></div>`;
};
function showClientLogo(v){
 const value=$('#client-logo-data'),img=$('#client-logo-preview'),empty=$('#client-logo-empty'),remove=$('#client-logo-remove');
 if(!value||!img||!empty||!remove)return;
 value.value=v;
 if(v)img.src=v;else img.removeAttribute('src');
 img.hidden=!v;empty.hidden=!!v;remove.hidden=!v;
}
async function compressClientLogo(file){
 if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>5*1024*1024)throw new Error('Choose a PNG, JPG or WebP image up to 5 MB.');
 const bitmap=await createImageBitmap(file);
 try{
  const canvas=document.createElement('canvas');
  const ctx=canvas.getContext('2d');
  if(!ctx||!bitmap.width||!bitmap.height)throw new Error('Invalid image.');
  for(const size of [256,192,128,96]){
   const scale=Math.min(1,size/Math.max(bitmap.width,bitmap.height));
   canvas.width=Math.max(1,Math.round(bitmap.width*scale));
   canvas.height=Math.max(1,Math.round(bitmap.height*scale));
   ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);
   ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);
   for(const quality of [0.86,0.7,0.5]){
    const data=canvas.toDataURL('image/jpeg',quality);
    if(logoValue(data))return data;
   }
  }
  throw new Error('Image could not be compressed. Choose a smaller logo.');
 }finally{bitmap.close()}
}
const clientV=()=>{const o=D.orgs.find(x=>x.id==S.E)||S.legacy||{};return`<h2>Client</h2>
<details open id="cfa"><summary>Create / Edit RBT Client</summary><div class="client-layout"><aside class="client-selector"><h3>Existing clients</h3><input data-nd="1" placeholder="Search organizations…" value="${esc(S.q)}" oninput="S.q=this.value;$('#ol').innerHTML=orgList()" aria-label="Search organizations"><button class="client-new" onclick="C.edit(null)"><span aria-hidden="true">+</span> <span>New client</span></button><div class="ol" id="ol">${orgList()}</div>${S.user?.role==="admin"&&legacyOrgs.some(o=>!o.demo&&!String(o.id).startsWith("demo-rbt-"))?`<button onclick="C.legacyPicker()">Review old browser clients</button>`:""}</aside>
<div class="client-form"><section class="client-section"><h3>Organization details</h3><div class="client-company-grid"><div><label class="sm" for="co">Company name <span class="rq">*</span></label><input id="co" value="${esc(o.co)}" placeholder="Company name"></div><div><label class="sm" for="bz">Nature of Business</label><textarea id="bz" rows="2" placeholder="Describe the nature of business">${esc(o.bz)}</textarea></div></div>${clientLogoField(o)}</section>
<section class="client-section"><h3>RBT tariff details</h3><div class="client-tariff-grid"><div><label class="sm" for="tf">RBT / tariff ID / plan *</label><input id="tf" value="${esc(o.tf)}"></div><div><label class="sm" for="amount">Amount *</label><div class="client-amount"><input id="amount" type="number" min="0" step="0.01" value="${esc(o.amount)}"><select id="cur" aria-label="Currency">${curOpts(o.cur||'XAF')}</select></div></div><div><label class="sm" for="validity">Validity *</label><select id="validity">${['Daily','Weekly','Monthly'].map(v=>`<option value="${v}" ${o.validity===v?'selected':''}>${v}</option>`).join('')}</select></div><div><label class="sm" for="nature">Nature of tariff</label><select id="nature">${['Auto renewal','Pay per use'].map(v=>`<option value="${v}" ${o.nature===v?'selected':''}>${v}</option>`).join('')}</select></div></div></section>
<section class="client-section client-contacts"><h3>Corporate contacts</h3>${cb('d','Director Details',o.d)}${cb('pm','Purchase Manager Details',o.pm)}${cb('sp','SPOC Details',o.sp)}</section><div class="client-form-actions"><p class="sm mu"><span class="rq">*</span> <span>Required field</span></p><div class="row">${S.E?`<button onclick="C.view()">View</button>`:''}<button class="pr" onclick="C.save()">${S.E?'Save changes':'Save client'}</button></div></div></div></div></details>
<details><summary>List of Clients</summary><div>${clientRows()}</div></details>
<details open id="repsec"><summary>Generate Reports</summary><div><p class="sm mu">Reports use local demo activation data.</p>${reportFilters()}<div id="rt" style="margin-top:12px">${repT()}</div></div></details>`};
const demoAllowed=permission=>{try{const u=JSON.parse(sessionStorage.getItem("ccm_workspace_session")||"{}");return u.role==="admin"||u.permissions?.includes(permission)}catch{return false}};
const C={
async uploadLogo(input){
 const file=input.files?.[0];if(!file)return;
 const token=String(Number(input.dataset.logoToken||0)+1);input.dataset.logoToken=token;
 input.dataset.pending='1';const status=$('#client-logo-status');
 if(status)status.textContent='Preparing logo…';
 try{
  const v=await compressClientLogo(file);
  if(!input.isConnected||input.dataset.logoToken!==token)return;
  showClientLogo(v);S.dirty=1;
  if(status)status.textContent='Logo ready. Save the client to upload it.';
 }catch(e){if(input.isConnected&&input.dataset.logoToken===token&&status)status.textContent=e.message||'Unable to read this image.'}
 finally{if(input.isConnected&&input.dataset.logoToken===token){delete input.dataset.pending;input.value=''}}
},
removeLogo(){
 const input=$('#client-logo-file');if(input){input.dataset.logoToken=String(Number(input.dataset.logoToken||0)+1);delete input.dataset.pending;input.value=''}
 showClientLogo('');S.dirty=1;const status=$('#client-logo-status');if(status)status.textContent='Logo removed. Save changes to confirm.';
},
legacyPicker(){if(S.user?.role!=="admin")return;const prior=legacyOrgs.filter(o=>!o.demo&&!String(o.id).startsWith("demo-rbt-"));M("Review old browser clients",`<p>Choose a client, verify its details, and save to Supabase. Its company name will appear on the public homepage.</p>${prior.map((o,i)=>`<button onclick="C.useLegacy(${i})">${esc(o.co)}</button>`).join("")}<button onclick="X()">Close</button>`)},
useLegacy(i){if(S.user?.role!=="admin")return;const o=legacyOrgs.filter(o=>!o.demo&&!String(o.id).startsWith("demo-rbt-"))[i];if(!o)return;X();S.E=null;S.legacy=o;S.dirty=1;R()},
openEdit(id){if(!demoAllowed("create-client"))return toast("Access not assigned",1);S.legacy=null;S.E=id;S.editFromList=true;S.dirty=0;window.dispatchEvent(new CustomEvent('ccm:navigate',{detail:'create-client'}));},
edit(id){if(!demoAllowed("create-client"))return toast("Access not assigned",1);GD(()=>{S.dirty=0;S.legacy=null;S.E=id;R()})},sort(k){if(S.rs==k)S.rd*=-1;else{S.rs=k;S.rd=1}$('#rt').innerHTML=repT()},
view(){const o=D.orgs.find(x=>x.id==S.E);M(o.co,`<p>Tariff: <b>${esc(o.tf)}</b> (${esc(o.cur||'INR')}) · Amount: ${esc(o.amount??'—')} · Validity: ${esc(o.validity||'—')} · Nature: ${esc(o.nature||'—')}</p><p class="sm mu">Created ${fmt(o.cat)} · Updated ${fmt(o.uat)}</p><p><b>Nature of Business:</b> ${esc(o.bz)}</p>${[['d','Director'],['pm','Purchase Manager'],['sp','SPOC']].map(([k,l])=>`<p><b>${l}</b><br>${esc(o[k].n)} · ${esc(o[k].e)}<br>${o[k].e164?nf(o[k].e164):''}</p>`).join('')}<button onclick="X()">Close</button>`)},
async save(){if(clientBusy)return;if($('#client-logo-file')?.dataset.pending)return toast('Please wait for the logo preview.',1);if(!demoAllowed("create-client"))return toast("Access not assigned",1);(document.getElementById('ccm-engine')||document.createElement('div')).querySelectorAll('.fe').forEach(e=>e.remove());(document.getElementById('ccm-engine')||document.createElement('div')).querySelectorAll('.bad').forEach(e=>{e.classList.remove('bad');e.removeAttribute('aria-invalid')});const co=f('co').trim(),tf=f('tf').trim(),E={};
 if(!co)E.co='Company name is required';else if(D.orgs.some(x=>x.id!=S.E&&x.co.toLowerCase()==co.toLowerCase()))E.co='A client with this name already exists';
 if(!tf)E.tf='RBT plan is required';if(f('amount').trim()===''||!Number.isFinite(Number(f('amount')))||Number(f('amount'))<0)E.amount='Enter a valid amount';
 const old=D.orgs.find(x=>x.id==S.E)||{},o={id:S.E||null,co,tf,amount:Number(f('amount')),validity:f('validity'),nature:f('nature'),cur:f('cur')||'XAF',bz:f('bz'),logo:logoValue(f('client-logo-data'))||null,cat:old.cat||Date.now(),uat:Date.now()};
 for(const k of['d','pm','sp']){const n=f(k+'n').trim(),e=f(k+'e').trim(),r=pn(f(k+'p'),f(k+'c'));if(!n)E[k+'n']='Name is required';
  if(!/^\S+@\S+\.\S+$/.test(e))E[k+'e']='Enter a valid email address';else if(D.orgs.some(x=>x.id!=o.id&&['d','pm','sp'].some(q=>x[q]&&(x[q].e||'').toLowerCase()==e.toLowerCase())))E[k+'e']='Email already used by another client';
  if(!r.ok)E[k+'p']=r.m;o[k]={n,e,c:f(k+'c'),p:f(k+'p'),e164:r.e}}
 const ks=Object.keys(E);if(ks.length){ks.forEach(id=>{const el=$('#'+id);if(!el)return;el.classList.add('bad');el.setAttribute('aria-invalid','true');(el.closest('.ph')||el).insertAdjacentHTML('afterend','<div class="fe" role="alert">'+esc(E[id])+'</div>')});const fe=$('#'+ks[0]);if(fe)fe.focus();return toast('Please fix the highlighted fields',1)}
 const epoch=workspaceEpoch,oldLocal=S.legacy;clientBusy=true;const btn=$('button[onclick="C.save()"]');if(btn)btn.disabled=true;
 try{
  const data=await clientRequest(o.id?'client-update':'client-create',{id:o.id,client:o});
  if(oldLocal&&S.user?.role==="admin"){
   // Keep the previous local record for reference; remap this browser's demo associations.
   for(const k of ['audios','acts','reqs'])for(const item of D[k]||[])if(item.org===oldLocal.id)item.org=data.client.id;
   legacyOrgs=legacyOrgs.filter(x=>x.id!==oldLocal.id);save();
  }
  changedClients();
  if(epoch!==workspaceEpoch||!workspaceReady)return;
  const i=D.orgs.findIndex(x=>x.id===data.client.id);if(i<0)D.orgs.push(data.client);else D.orgs[i]=data.client;
  S.dirty=0;S.legacy=null;S.E=data.client.id;toast('Client saved to database');
  if(demoAllowed('list-clients')||demoAllowed('delete-client')){S.section='list-clients';window.dispatchEvent(new CustomEvent('ccm:navigate',{detail:'list-clients'}))}
  else R();
 }catch(e){if(epoch===workspaceEpoch&&workspaceReady)toast(e.message||'Client could not be saved',1)}
 finally{clientBusy=false;if(btn?.isConnected)btn.disabled=false}
},

del(id){if(!demoAllowed("delete-client"))return toast("Access not assigned",1);id=id||f('dl');if(!id)return toast('Select an organization',1);M('Delete client?',`<p>Delete <b>${esc(on(id))}</b>? This cannot be undone.</p>${(()=>{const n=D.acts.filter(a=>a.org==id&&a.st=='active').length,m=D.audios.filter(a=>a.org==id).length;return`<p class="note">${n?n+' active activation(s) still exist. Deactivate them first if those numbers must stop playing. ':''}${m} audio file(s) will be removed. Activation history stays in reports.</p>`})()}<div class="row"><button class="dg" onclick="C.del2('${id}')">Delete</button><button onclick="X()">Cancel</button></div>`)},
async del2(id){if(clientBusy)return;if(!demoAllowed("delete-client"))return toast("Access not assigned",1);
 const epoch=workspaceEpoch;clientBusy=true;
 try{
  await clientRequest('client-delete',{id});changedClients();
  if(epoch!==workspaceEpoch||!workspaceReady)return;
  const name=on(id);D.gone=D.gone||{};D.gone[id]=name;D.audios.filter(a=>a.org==id).forEach(a=>idp('delete',a.id).catch(()=>{}));D.audios=D.audios.filter(a=>a.org!=id);D.orgs=D.orgs.filter(o=>o.id!=id);if(S.E==id)S.E=null;
  S.ros=S.ros.filter(x=>x!==id);S.gen=0;save();X();toast('Client deleted from database');R();
 }catch(e){if(epoch===workspaceEpoch&&workspaceReady)toast(e.message||'Client could not be deleted',1)}
 finally{clientBusy=false}
},

reportChanged(){S.ros=[...document.querySelectorAll('#ccm-engine [data-report-org]:checked')].map(el=>el.dataset.reportOrg);S.rf=f('report-from');S.rto=f('report-to');S.rt=f('report-type')||'act';S.gen=0;const count=$('#report-count');if(count)count.textContent=S.ros.length+' selected';$('#rt').innerHTML=repT()},
selectOrgs(all){document.querySelectorAll('#ccm-engine [data-report-org]').forEach(el=>{el.checked=all});C.reportChanged()},
gen(){C.reportChanged();if(!selectedOrgs().length)return toast('Select at least one organization',1);if(!validRange())return toast('Choose a valid From and To date range',1);S.gen=Date.now();$('#rt').innerHTML=repT()},
csv(){if(!S.gen)return;const rows=[['RBT Client Management report'],['Report type',S.rt==='deact'?'Deactivations':'Activations'],['From',S.rf],['To',S.rto],['Generated',fmt(S.gen)]];for(const o of selectedOrgs()){rows.push([], ...reportFields(o),['Mobile','Tones','Audios','Last event'],...rep(o.id).map(x=>[localNum(x.num),x.n,[...new Set(x.au)].join('; '),fmt(x.ts)]),['Total active tones (current)',activeTotal(o.id)]);}rows.push([],['Overall active tones (current)',activeTotal()],['This is a computer-generated report.']);DLF('report-'+S.rf+'-to-'+S.rto+'.csv',rows.map(r=>r.map(CQ).join(',')).join('\n'))},
share(){const orgs=selectedOrgs(),r=orgs.flatMap(o=>rep(o.id)),t='RBT Client Management report\nOrganizations: '+orgs.map(o=>o.co).join(', ')+'\nPeriod: '+period()+'\nMobile records: '+r.length+'\nTotal tones in period: '+r.reduce((a,x)=>a+x.n,0)+'\nTotal active tones (current): '+activeTotal()+'\nThis is a computer-generated report.\nGenerated: '+fmt(S.gen||Date.now());if(navigator.share){navigator.share({title:'RBT Client Management report',text:t}).catch(()=>{});return}
 M('Share report',`<p class="sm mu">Copy the summary or send it by email. A public share link needs the backend, which is not connected yet.</p><textarea id="shr" rows="6" readonly>${esc(t)}</textarea><div class="row" style="margin-top:12px"><button class="pr" onclick="navigator.clipboard.writeText($('#shr').value).then(()=>toast('Copied'),()=>toast('Copy failed',1))">Copy</button><a style="display:inline-block;padding:8px 14px;border:1px solid #c9cdd6;border-radius:4px;text-decoration:none;color:#111" href="mailto:?subject=${encodeURIComponent('RBT Client Management report')}&body=${encodeURIComponent(t)}">Email</a><button onclick="X()">Close</button></div>`)},
print(){try{window.print()}catch(e){}toast('Choose Save as PDF in the browser print dialog.')}};
/* ---- activation / deactivation ---- */
const act=n=>D.acts.filter(a=>a.num==n&&(a.st=='active'||a.st=='pending'));
const pk=a=>`<div class="pk">${(a.pk.length?a.pk:Array(30).fill(.3)).map(v=>`<i style="height:${Math.max(3,v*24)}px"></i>`).join('')}</div>`;
function parseNums(txt,def){const seen=new Set(),rows=[];let dup=0;txt.split(/[\n,;\t]+/).map(s=>s.trim()).filter(Boolean).forEach((s,i)=>{if(i==0&&/^(mobile|number|msisdn|phone)/i.test(s))return;const r=pn(s,def);if(r.ok){if(seen.has(r.e)){dup++;return}seen.add(r.e)}rows.push({raw:s,...r})});S.dup=dup;return rows}
const ptab=(rows,extra)=>`<div class="ts"><table><tr><th>Input</th><th>E.164</th><th>Status</th><th>Reason</th></tr>${rows.slice(0,50).map(r=>`<tr><td>${esc(r.raw)}</td><td>${r.e||'—'}</td><td><span class="tag t-${r.s}">${r.s}</span></td><td>${esc(r.m||'')}</td></tr>`).join('')||'<tr><td colspan=4 class="mu">Nothing yet.</td></tr>'}</table></div>${rows.length>50?`<p class="sm mu">Showing the first 50 of ${rows.length} rows. All rows are processed.</p>`:''}`;
const numIn=(m,ok)=>`<div class="tabs"><button class="${m=='single'?'on':''}" onclick="S.${ok}='single';S.${ok=='mode'?'rows':'drows'}=[];R()">Single</button><button class="${m=='bulk'?'on':''}" onclick="S.${ok}='bulk';S.${ok=='mode'?'rows':'drows'}=[];R()">Bulk</button></div><br>`+(m=='single'?`<label class="sm">Mobile number <span class="rq">*</span></label><div class="ph" style="max-width:480px">${ph('n',S.cc||'IN',S.np||'')}</div>`:`<div class="row"><input type="file" id="nf" accept=".csv,.txt" style="max-width:300px" onchange="U.file(this.files[0])"><button onclick="U.sample()">Sample file</button></div><p class="sm mu">Mobile numbers <span class="rq">*</span> – upload a file above or paste here (one per line, keep + country code):</p><textarea id="nt" rows="3" placeholder="+919876543210&#10;+254712345678&#10;00233201234567">${esc(S.nt||'')}</textarea><div class="row"><span class="sm">Default country for numbers without +</span><div style="width:112px">${cpick('nc',S.cc||'IN')}</div></div>`);
const pvH=()=>S.rows.length?`<p class="sm">${S.rows.filter(r=>r.s=='eligible').length} eligible · ${S.rows.filter(r=>r.s=='rejected').length} rejected · ${S.dup} duplicates removed</p>`+(S.rows.some(r=>r.s=='rejected')?'<button class="noprint" onclick="U.rejnow()">Download rejected</button>':'')+ptab(S.rows):'';
const actV=()=>{const st=['Upload the RBT Audio file','Mobile numbers','Review & submit'],h=`<h2>Activate</h2><div class="steps">${st.map((s,i)=>`<div class="${S.step==i+1?'on':''}">${i+1}. ${s}</div>`).join('')}</div>`;
 if(S.step==1){const au=D.audios.filter(a=>a.org==S.org);return h+`<label class="sm">Organization <span class="rq">*</span></label>${osel('ao',S.org,"S.org=this.value;S.sel=[];R()")}<br><br>${S.org?`<h3>Select audio <span class="rq">*</span></h3><div id="al">${au.map(a=>`<label class="au"><input type="checkbox" ${S.sel.includes(a.id)?'checked':''} onchange="U.tog('${a.id}')"><span class="an">${esc(a.name)}<small>WAV · ${a.size?(a.size/1048576).toFixed(2)+' MB':'size unavailable'}${a.inf?' · '+(a.inf.sr/1000)+' kHz · '+(a.inf.ch==1?'mono':a.inf.ch+' ch')+' · '+a.inf.bits+'-bit'+(a.inf.dur?' · '+Math.floor(a.inf.dur/60)+':'+String(Math.round(a.inf.dur%60)).padStart(2,'0'):''):''}${a.ts?' · Uploaded '+fmt(a.ts):''}</small></span>${pk(a)}<button type="button" ${a.demo?'disabled title="No audio file stored"':''} onclick="U.play('${a.id}',this);event.preventDefault()" aria-label="Play or pause audio">${IPLAY}</button><button type="button" onclick="U.ren('${a.id}');event.preventDefault()">Rename</button><button type="button" onclick="U.adel('${a.id}');event.preventDefault()">Delete</button></label>`).join('')||'<p class="mu">No audios yet for this organization.</p>'}</div><div class="drop rbt-upload" id="dz" ondragover="event.preventDefault();this.classList.add('ov')" ondragleave="this.classList.remove('ov')" ondrop="event.preventDefault();this.classList.remove('ov');U.up(event.dataTransfer.files)"><h3>Upload the RBT Audio file</h3><p>WAV format (.wav) only · Maximum 25 MB per file</p><label class="rbt-upload-button"><span>Choose WAV files</span><input type="file" multiple accept=".wav,audio/wav,audio/x-wav" aria-label="Upload the RBT Audio file" onchange="U.up(this.files)"></label><p class="sm mu">Or drag and drop WAV files here</p><div id="up"></div></div><br><button class="pr" onclick="U.s1()">Submit Audio →</button>`:'<p class="mu">Select an organization to see its audios.</p>'}`}
 if(S.step==2)return h+numIn(S.mode,'mode')+`<div class="row" style="margin:10px 0"><button onclick="U.check()">Validate numbers</button></div><div id="pv">${pvH()}</div><br><div class="row"><button onclick="S.step=1;R()">← Back</button><button class="pr" onclick="U.s2()">Submit Mobile Numbers →</button></div>`;
 const el=S.rows.filter(r=>r.s=='eligible');if(S.step==3)return h+`<div class="ts"><table><tr><th>Organization</th><td>${esc(on(S.org))}</td></tr><tr><th>Audios</th><td>${S.sel.map(i=>esc(D.audios.find(a=>a.id==i)?.name)).join('<br>')}</td></tr><tr><th>Eligible numbers</th><td>${el.length}: ${el.slice(0,6).map(r=>r.e).join(', ')}${el.length>6?'…':''}</td></tr><tr><th>Rejected</th><td>${S.rows.length-el.length}</td></tr><tr><th>Activations to create</th><td>${el.length*S.sel.length}</td></tr></table></div><p class="note warn" style="margin-top:12px"><b>Activation would take 24 to 72 hours.</b></p><div class="row"><button onclick="S.step=2;R()">← Back</button><button class="pr" onclick="U.submit()">Submit Activation</button></div>`;
 return h+`<h3>Request submitted</h3><p>Request reference: <b>${S.ref}</b></p><button class="pr" onclick="S.step=1;S.sel=[];S.rows=[];R()">New request</button>`};
const HR=()=>{const h=$('#hist');if(h)h.outerHTML=hist()};
const hist=()=>{const r=D.reqs.slice().sort((a,b)=>b.ts-a.ts).filter(x=>(!S.hs||x.st==S.hs)&&(!S.hd||new Date(x.ts).toLocaleDateString('en-CA')==S.hd)),pg=Math.max(1,Math.ceil(r.length/8));S.hp=Math.min(S.hp,pg-1);
 return`<div id="hist"><h3 style="margin-top:22px">Request history</h3><div class="row noprint" style="margin-bottom:8px"><select style="width:auto" aria-label="Status filter" onchange="S.hs=this.value;S.hp=0;HR()"><option value="">All statuses</option>${['pending','processing','completed','failed','cancelled'].map(x=>`<option ${S.hs==x?'selected':''}>${x}</option>`).join('')}</select><input type="date" style="width:auto" aria-label="Date filter" value="${S.hd}" onchange="S.hd=this.value;S.hp=0;HR()">${S.hs||S.hd?'<button onclick="S.hs=\'\';S.hd=\'\';HR()">Clear</button>':''}</div><div class="ts"><table><tr><th>Reference</th><th>Type</th><th>Organization</th><th>Items</th><th>Status</th><th>Created</th><th>Updated</th></tr>${r.slice(S.hp*8,S.hp*8+8).map(x=>`<tr style="cursor:pointer" tabindex="0" onclick="U.rd('${x.ref}')" onkeydown="if(event.key=='Enter')U.rd('${x.ref}')"><td>${x.ref}</td><td>${x.type}</td><td>${esc(on(x.org))}</td><td>${x.n}</td><td><span class="tag t-${x.st}">${x.st}</span></td><td>${fmt(x.ts)}</td><td>${fmt(x.upd||x.ts)}</td></tr>`).join('')||'<tr><td colspan=7 class="mu">No requests match.</td></tr>'}</table></div><div class="row" style="margin-top:8px"><button ${S.hp<1?'disabled':''} onclick="S.hp--;HR()">Prev</button><span class="sm">Page ${S.hp+1}/${pg} · ${r.length} requests</span><button ${S.hp>=pg-1?'disabled':''} onclick="S.hp++;HR()">Next</button></div></div>`};
const U={
rd(ref){const r=D.reqs.find(x=>x.ref==ref);if(!r)return;M('Request '+r.ref,`<p class="sm mu">${r.type} · ${esc(on(r.org))}</p><div class="ts"><table><tr><th>Status</th><td><span class="tag t-${r.st}">${r.st}</span></td></tr><tr><th>Created</th><td>${fmt(r.ts)}</td></tr><tr><th>Updated</th><td>${fmt(r.upd||r.ts)}</td></tr><tr><th>Audios</th><td>${(r.au||['—']).map(esc).join('<br>')}</td></tr><tr><th>Numbers</th><td>${esc((r.nums||[]).join(', ')||r.n+' item(s)')}</td></tr></table></div>${(r.hist||[]).length?'<h3 style="margin-top:12px">Status history</h3>'+r.hist.map(h=>`<div class="sm">${fmt(h.t)} · ${h.st}</div>`).join(''):''}<div class="row" style="margin-top:14px">${r.rej&&r.rej.length?`<button onclick="U.rejcsv('${r.ref}')">Download rejected</button>`:''}${r.st=='pending'&&r.type=='Activate'?`<button class="dg" onclick="U.cancel('${r.ref}')">Cancel request</button>`:''}<button onclick="C.print()">Print</button><button onclick="X()">Close</button></div>`)},
cancel(ref){const r=D.reqs.find(x=>x.ref==ref);D.acts=D.acts.filter(a=>a.ref!=ref);LG('Cancelled request '+ref);r.st='cancelled';r.upd=Date.now();(r.hist=r.hist||[]).push({st:'cancelled',t:r.upd});save();X();toast('Request cancelled. Slots released.');R()},
rejcsv(ref){const r=D.reqs.find(x=>x.ref==ref);DLF('rejected-'+ref+'.csv','Input,Reason,Processed\n'+r.rej.map(x=>[x[0],x[1]||'',fmt(r.ts)].map(CQ).join(',')).join('\n'))},
rejnow(){DLF('rejected-numbers.csv','Input,Reason,Processed\n'+S.rows.filter(r=>r.s=='rejected').map(x=>[x.raw,x.m||'',fmt(Date.now())].map(CQ).join(',')).join('\n'))},
ren(id){const a=D.audios.find(x=>x.id==id);M('Rename audio',`<input id="rn" value="${esc(a.name)}" aria-label="Audio name"><div class="row" style="margin-top:12px"><button class="pr" onclick="U.ren2('${id}')">Save</button><button onclick="X()">Cancel</button></div>`)},
ren2(id){const a=D.audios.find(x=>x.id==id);let n=f('rn').trim();if(!n)return toast('Name is required',1);if(!/\.wav$/i.test(n))n+='.wav';if(D.audios.some(x=>x.id!=id&&x.org==a.org&&x.name.toLowerCase()==n.toLowerCase()))return toast('An audio with this name already exists',1);D.acts.forEach(x=>{if(x.aid==id)x.an=n});a.name=n;a.upd=Date.now();LG('Renamed audio '+n);save();X();R()},
adel(id){const a=D.audios.find(x=>x.id==id);if(D.acts.some(x=>x.aid==id&&x.st=='active'))return toast('This audio has active activations. Deactivate them first.',1);M('Delete audio?',`<p>Delete <b>${esc(a.name)}</b>? Past activation records stay in reports.</p><div class="row"><button class="dg" onclick="U.adel2('${id}')">Delete</button><button onclick="X()">Cancel</button></div>`)},
adel2(id){LG('Deleted audio');D.audios=D.audios.filter(x=>x.id!=id);S.sel=S.sel.filter(x=>x!=id);idp('delete',id).catch(()=>{});save();X();toast('Audio deleted');R()},
tog(id){S.sel=S.sel.includes(id)?S.sel.filter(x=>x!=id):[...S.sel,id]},
async play(id,btn){try{if(U.au&&U.id==id&&!U.au.paused){U.au.pause();return}const b=await idp('get',id);if(!b)return toast('No audio file stored',1);if(U.au)U.au.pause();U.id=id;const a=U.au=new Audio(URL.createObjectURL(b)),bars=[...btn.closest('.au').querySelectorAll('.pk i')];btn.innerHTML=IPAUSE;a.ontimeupdate=()=>{const r=a.currentTime/(a.duration||1);bars.forEach((e,i)=>e.classList.toggle('p',i/bars.length<r))};a.onpause=a.onended=()=>{btn.innerHTML=IPLAY};a.play()}catch(e){toast('Playback failed',1)}},
async up(fl){const box=$('#up');for(const fi of fl){const id='u'+uid(),row=document.createElement('div');row.innerHTML=`<p class="sm">${esc(fi.name)}<div class="bar"><b style="width:5%"></b></div></p>`;box.append(row);const b=row.querySelector('b');
  if(!/\.wav$/i.test(fi.name)||fi.size>25e6||fi.size<100){row.innerHTML=`<p class="sm t-failed">${esc(fi.name)}: only .wav up to 25 MB accepted</p>`;continue}
  try{b.style.width='40%';const buf=await fi.arrayBuffer();const dv=new DataView(buf.byteLength>=44?buf:new ArrayBuffer(44)),tg=o=>String.fromCharCode(dv.getUint8(o),dv.getUint8(o+1),dv.getUint8(o+2),dv.getUint8(o+3));if(buf.byteLength<44||tg(0)!='RIFF'||tg(8)!='WAVE')throw new Error('Not a valid WAV file');const inf={ch:dv.getUint16(22,true),sr:dv.getUint32(24,true),bits:dv.getUint16(34,true)};let pk=[];try{const ac=new (window.AudioContext||window.webkitAudioContext)(),d=await ac.decodeAudioData(buf.slice(0)),ch=d.getChannelData(0),n=30,s=Math.floor(ch.length/n);pk=Array.from({length:n},(_,i)=>{let m=0;for(let j=i*s;j<(i+1)*s;j+=50)m=Math.max(m,Math.abs(ch[j]));return +m.toFixed(2)});inf.dur=d.duration;ac.close()}catch(e){throw new Error('Not a decodable WAV')}
   b.style.width='80%';await idp('put',new Blob([buf],{type:'audio/wav'}),id);D.audios.push({id,org:S.org,name:fi.name,size:fi.size,pk,ts:Date.now(),inf});S.sel.push(id);LG('Uploaded audio '+fi.name);save();b.style.width='100%'}catch(e){row.innerHTML=`<p class="sm t-failed">${esc(fi.name)}: ${esc(e.message)}</p>`}}
 setTimeout(()=>{const keep=[...box.children].filter(c=>c.textContent.includes('only')||c.textContent.includes('Not')).map(c=>c.outerHTML).join('');R();$('#up')&&($('#up').innerHTML=keep)},500)},
s1(){if(!S.org)return toast('Select an organization',1);if(!S.sel.length)return toast('Select at least one audio',1);S.step=2;S.rows=[];R()},
file(fi){if(!fi)return;if(fi.size>2e6)return toast('File is too large (maximum 2 MB).',1);fi.text().then(t=>{$('#nt').value=t;toast(fi.name+' loaded')})},
sample(){const t='mobile\n+919876543210\n+254712345678\n+2348031234567\n00233201234567\n+919876543210\n12345';M('Sample bulk file',`<p class="sm mu">Save as sample.csv. Leading zeros and + signs are kept because files are read as text.</p><textarea rows="7" readonly>${t}</textarea><br><br><button onclick="X()">Close</button>`)},
raw(m){return m=='single'?(()=>{const r=pn(f('np'),f('nc'));return[{raw:f('np')||'',...r}]})():parseNums(f('nt'),f('nc')||'IN')},
check(){const rows=U.raw(S.mode);if(rows.length>5000)return toast('Bulk requests are limited to 5,000 numbers.',1);if(!rows.length||!rows[0].raw)return toast('Enter a number first',1);S.dup=S.dup||0;
 rows.forEach(r=>{if(!r.ok){r.s='rejected';return}const cur=act(r.e);if(S.sel.some(id=>cur.some(a=>a.aid==id))){r.s='rejected';r.m='Audio already active (duplicate)';return}r.s='eligible'});S.rows=rows;S.np=f('np');S.nt=f('nt');S.cc=f('nc');S.vs=U.sig();$('#pv').innerHTML=pvH()},
sig(){return S.mode+'|'+f('np')+'|'+f('nt')+'|'+f('nc')+'|'+S.sel.join()},
s2(){if(U.sig()!=S.vs)return toast('Numbers or audio selection changed. Validate again.',1);if(!S.rows.some(r=>r.s=='eligible'))return toast('Validate and keep at least one eligible number',1);S.step=3;R()},
submit(){const el=S.rows.filter(r=>r.s=='eligible'),ref='REQ-'+new Date().toISOString().slice(0,10).replace(/-/g,'')+'-'+uid().toUpperCase().slice(0,4);
 el.forEach(r=>S.sel.forEach(id=>D.acts.push({id:uid(),org:S.org,aid:id,an:D.audios.find(a=>a.id==id).name,num:r.e,st:'pending',ts:Date.now(),ref})));
 D.reqs.push({ref,type:'Activate',org:S.org,n:el.length*S.sel.length,st:'pending',ts:Date.now(),nums:el.map(r=>r.e),au:S.sel.map(i=>D.audios.find(a=>a.id==i)?.name),rej:S.rows.filter(r=>r.s=='rejected').map(r=>[r.raw,r.m]),hist:[{st:'pending',t:Date.now()}]});save();S.np=S.nt='';S.ref=ref;LG('Submitted activation '+ref);S.step=4;R();
 setTimeout(()=>U.set(ref,'processing'),4000);setTimeout(()=>U.set(ref,'completed'),9000)},
set(ref,st){const r=D.reqs.find(x=>x.ref==ref);if(r&&r.st!='cancelled'){r.st=st;r.upd=Date.now();(r.hist=r.hist||[]).push({st,t:r.upd});if(st=='completed')D.acts.forEach(a=>{if(a.ref==ref&&a.st=='pending')a.st='active'});if(st=='failed')D.acts=D.acts.filter(a=>a.ref!=ref);save();HR()}},
/* deactivation */
dret(){const rows=U.raw(S.dm);if(!S.org)return toast('Select organization',1);if(!rows.length||!rows[0].raw)return toast('Enter a number first',1);
 rows.forEach(r=>{if(!r.ok){r.s='rejected';return}const a=act(r.e).filter(x=>x.org==S.org&&x.st=='active');r.au=a;r.s=a.length?'eligible':'rejected';if(!a.length)r.m='No active audios for this organization'});S.np=f('np');S.nt=f('nt');S.cc=f('nc');S.drows=rows;S.dsel=[];S.dret=1;R()},
dtog(id){S.dsel=S.dsel.includes(id)?S.dsel.filter(x=>x!=id):[...S.dsel,id];R()},
dall(){const ids=[...new Set(S.drows.flatMap(r=>r.au||[]).map(a=>a.aid))];S.dsel=S.dsel.length==ids.length?[]:ids;R()},
dprev(){if(!S.dsel.length)return toast('Select at least one audio',1);const t=S.drows.flatMap(r=>(r.au||[]).filter(a=>S.dsel.includes(a.aid)));
 M('Confirm deactivation',`<p>${t.length} activation(s) across ${new Set(t.map(a=>a.num)).size} number(s) of <b>${esc(on(S.org))}</b> will be deactivated. Slots are released; history and audio files are kept.</p><div class="row"><button class="dg" onclick="U.dgo()">Confirm &amp; submit</button><button onclick="X()">Cancel</button></div>`)},
dgo(){const t=S.drows.flatMap(r=>(r.au||[]).filter(a=>S.dsel.includes(a.aid))),ref='DEACT-'+uid().toUpperCase().slice(0,5);LG('Submitted deactivation '+ref);D.reqs.push({ref,type:'Deactivate',org:S.org,n:t.length,st:'pending',ts:Date.now(),ids:t.map(a=>a.id),hist:[{st:'pending',t:Date.now()}]});save();setTimeout(()=>U.applyOff(ref),3500);X();S.drows=[];S.dsel=[];S.dret=0;S.np=S.nt='';toast('Submitted '+ref);R()},
applyOff(ref){const r=D.reqs.find(x=>x.ref==ref);if(!r||r.st=='completed'||r.st=='cancelled')return;(r.ids||[]).forEach(id=>{const x=D.acts.find(y=>y.id==id);if(x&&x.st=='active'){x.st='inactive';x.off=Date.now()}});U.set(ref,'completed')}};
const deV=()=>{const ids=[...new Set(S.drows.flatMap(r=>r.au||[]).map(a=>a.aid))];return`<h2>Deactivate</h2><label class="sm">Organization <span class="rq">*</span></label>${osel('ao',S.org,"S.org=this.value;S.drows=[];S.dsel=[];R()")}<br><br>${numIn(S.dm,'dm')}<button onclick="U.dret()">Retrieve active audios →</button>${S.drows.length?`<br><br>${ptab(S.drows.map(r=>({...r,m:r.m||(r.au?r.au.map(a=>a.an).join(', '):'')})))}<h3 style="margin-top:14px">Select audios to deactivate</h3>${ids.length?`<div class="row"><button onclick="U.dall()">${S.dsel.length==ids.length?'Clear':'Select all'}</button></div>${ids.map(i=>`<label class="au"><input type="checkbox" ${S.dsel.includes(i)?'checked':''} onchange="U.dtog('${i}')">${esc(D.audios.find(a=>a.id==i)?.name)}</label>`).join('')}<button class="dg" onclick="U.dprev()">Preview &amp; confirm →</button>`:'<p class="mu">Nothing to deactivate.</p>'}`:''}${hist()}`};
/* ---- shell ---- */
const popH=()=>{const n=D.reqs.slice().sort((a,b)=>b.ts-a.ts).slice(0,5);return`${S.bell?`<div class="pop"><p class="sm mu" style="padding:6px 12px;margin:0;display:flex;justify-content:space-between">Recent requests<a href="#" onclick="NT.all();return false">Mark all read</a></p>${n.map(r=>`<div class="sm nt${(D.read||[]).includes(r.ref+r.st)?'':' un'}" onclick="NT.open('${r.ref}')">${r.ref} · <span class="t-${r.st}">${r.st}</span> · ${fmt(r.upd||r.ts)}</div>`).join('')}</div>`:''}${S.pm?`<div class="pop"><div class="pi"><b>Workspace settings</b></div><button onclick="G.log()">Activity log</button><button onclick="G.data()">Data &amp; backup</button></div>`:''}`};
const TABS=['client','activate','deactivate'];
const GD=fn=>{if(S.dirty&&S.view=='app'&&S.tab=='client'){M('Discard unsaved changes?',`<p>Your changes to this client have not been saved.</p><div class="row"><button class="dg" id="gdy">Discard changes</button><button onclick="X()">Keep editing</button></div>`);$('#gdy').onclick=()=>{S.dirty=0;X();fn()}}else fn()};
document.addEventListener('input',e=>{if(e.target.closest&&e.target.closest('#cfa')&&!e.target.dataset.nd)S.dirty=1});
const Nav=t=>GD(()=>window.dispatchEvent(new CustomEvent('ccm:navigate',{detail:t})));

const Pp={t(k){S[k]=!S[k];S[k=='bell'?'pm':'bell']=0;Pp.draw()},draw(){const e=$('#pp');if(e)e.innerHTML=popH();Pp.badge()},badge(){const b=$('#bd'),u=D.reqs.filter(r=>!(D.read||[]).includes(r.ref+r.st)).length;if(b){b.textContent=u;b.hidden=!u}}};document.addEventListener('click',e=>{if((S.pm||S.bell)&&!e.target.closest('.pop,.hd button')){S.pm=S.bell=0;Pp.draw()}});
const appV=()=>{const un=D.reqs.filter(r=>!(D.read||[]).includes(r.ref+r.st)).length;return `<div class="app"><div class="hd"><span class="workspace-caption">Corporate operations</span><span class="row"><button id="thb" onclick="TH.t()" aria-label="Toggle dark mode">${ic((document.getElementById('ccm-engine')||{dataset:{}}).dataset.theme=='dark'?'sun':'moon')}</button><button onclick="Pp.t('bell')" aria-label="Notifications">${ic('bell')}<span class="bd" id="bd" ${un?'':'hidden'}>${un}</span></button><button onclick="Pp.t('pm')">Settings</button></span><div id="pp">${popH()}</div></div><div class="engine-content">${S.tab!='client'?'<p class="note">Live telecom integration is not connected. Requests are recorded in this browser only.</p>':''}${S.tab=='client'?clientV():S.tab=='activate'?actV()+(S.step==4||S.step==1?hist():''):deV()}</div></div>`};
const LG=a=>{(D.log=D.log||[]).unshift({t:Date.now(),u:(S.user&&S.user.email)||'-',a});D.log=D.log.slice(0,200);save()};
const NT={open(ref){const r=D.reqs.find(x=>x.ref==ref);D.read=D.read||[];if(r)D.read.push(r.ref+r.st);S.bell=0;save();Pp.draw();U.rd(ref)},all(){D.read=D.reqs.map(r=>r.ref+r.st);save();Pp.draw()}};
const TH={t(){const d=(document.getElementById('ccm-engine')||{dataset:{}}).dataset.theme=='dark'?'light':'dark';(document.getElementById('ccm-engine')||{dataset:{}}).dataset.theme=d;try{localStorage.setItem('ccm_theme',d)}catch(e){}(document.getElementById('ccm-engine')||document.createElement('div')).querySelectorAll('#thb,.thi').forEach(b=>b.innerHTML=ic(d=='dark'?'sun':'moon'));S.pm=0;Pp.draw()}};
const G={doc(t){M(t,'<p class="mu">This document has not been published yet. Your administrator will provide it before production use.</p><button onclick="X()">Close</button>')},
log(){S.pm=0;Pp.draw();M('Activity log',`<div class="ts" style="max-height:50vh;overflow:auto"><table><tr><th>Time</th><th>User</th><th>Action</th></tr>${(D.log||[]).map(l=>`<tr><td>${fmt(l.t)}</td><td>${esc(l.u)}</td><td>${esc(l.a)}</td></tr>`).join('')||'<tr><td colspan=3 class="mu">No activity recorded yet.</td></tr>'}</table></div><p class="sm mu">Stored in this browser only. Not tamper-proof.</p><button onclick="X()">Close</button>`)},
data(){S.pm=0;Pp.draw();M('Data & backup',`<p class="sm mu">Backups contain local demo audio records, activations, requests and activity logs. Cloud client records, audio files and account passwords are not included.</p><div class="row"><button class="pr" onclick="G.exp()">Export backup</button><label class="sm" style="margin:0">Import backup <input type="file" accept=".json" onchange="G.imp(this.files[0])"></label></div><hr style="border:0;border-top:1px solid var(--ln);margin:16px 0"><div class="row"><button class="dg" onclick="G.clr()">Clear all data…</button><button onclick="X()">Close</button></div>`)},
exp(){X();const {users,orgs,...d}=D;DLF('ccm-backup-'+new Date().toISOString().slice(0,10)+'.json',JSON.stringify(d,null,1))},
imp(fi){if(!fi)return;fi.text().then(t=>{try{const d=JSON.parse(t);if(!Array.isArray(d.acts))throw 0;Object.assign(D,{audios:d.audios||[],acts:d.acts,reqs:d.reqs||[],log:d.log||[],gone:d.gone||{},seeded:1});LG('Imported backup');save();X();R();toast('Backup imported')}catch(e){toast('Invalid backup file',1)}})},
clr(){X();M('Clear all data?',`<p>This removes local demo audios, activations and requests from this browser. Cloud clients and accounts are kept.</p><div class="row"><button class="dg" onclick="G.clr2()">Clear data</button><button onclick="X()">Cancel</button></div>`)},
clr2(){D.audios.forEach(a=>idp('delete',a.id).catch(()=>{}));Object.assign(D,{audios:[],acts:[],reqs:[],log:[],gone:{},seeded:1});save();X();R();toast('Data cleared')}
};
function R(){if(!workspaceReady)return;try{localStorage.setItem('ccm_prefs',JSON.stringify({ros:S.ros,rf:S.rf,rto:S.rto,rt:S.rt,hs:S.hs}))}catch(e){}const host=$('#app');if(!host)return;const y=scrollY;host.innerHTML=appV();if(S.section&&S.tab==='client'){host.querySelectorAll('details').forEach((d,i)=>{d.hidden=i!==['create-client','list-clients','reports'].indexOf(S.section);d.open=!d.hidden})}if(!demoAllowed('create-client'))host.querySelectorAll('.client-edit-btn').forEach(b=>b.remove());if(!demoAllowed('delete-client'))host.querySelectorAll('.client-delete-btn').forEach(b=>b.remove());if(S.user?.role!=='admin')host.querySelectorAll('.hd button:not(#thb)').forEach(b=>b.remove());scrollTo(0,y)}
try{(document.getElementById('ccm-engine')||{dataset:{}}).dataset.theme=localStorage.getItem('ccm_theme')||'light'}catch(e){}
try{const q=JSON.parse(localStorage.getItem('ccm_prefs'));if(q){Object.assign(S,q);if(!Array.isArray(S.ros))S.ros=[];if(!S.ros.length&&q.ro)S.ros=[q.ro]}}catch(e){}

D.reqs.forEach(r=>{if(r.type=='Deactivate'&&r.ids&&r.st=='pending')U.applyOff(r.ref)});D.reqs.forEach(r=>{if(!r.seed&&r.st!='completed'&&r.st!='cancelled'&&Date.now()-r.ts>1e4)U.set(r.ref,'completed')});R();

window.ccmWorkspace={
 async open(section){
  const epoch=++workspaceEpoch;
  workspaceReady=false;D.orgs=[];
  S.user=JSON.parse(sessionStorage.getItem('ccm_workspace_session')||'{}');
  const data=await clientRequest('clients-list',{section});
  if(epoch!==workspaceEpoch)return;
  D.orgs=data.clients;
  if(section==='create-client'&&!S.editFromList&&S.section!=='create-client')S.E=null;
  if(S.E&&!D.orgs.some(o=>o.id===S.E))S.E=null;
  S.legacy=null;S.editFromList=false;S.tab=['activate','deactivate'].includes(section)?section:'client';
  S.section=['create-client','list-clients','reports'].includes(section)?section:'';
  S.pm=S.bell=0;S.dirty=0;
  const host=document.getElementById('ccm-engine');if(host)host.dataset.theme=localStorage.getItem('ccm_theme')||'light';
  workspaceReady=true;R();
 },
 leave(){workspaceEpoch++;workspaceReady=false;D.orgs=[];S.legacy=null;if(U.au)U.au.pause();},
 confirm(fn){GD(fn)}
};
