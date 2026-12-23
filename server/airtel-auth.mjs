const COOKIE = 'airtel_access_v1';
export const PERMISSIONS = ['create-client','list-clients','delete-client','activate','deactivate','reports'];
class HttpError extends Error { constructor(status,message){super(message);this.status=status;} }
const fail=(status,message)=>{throw new HttpError(status,message)};
function config(){
 const url=process.env.SUPABASE_URL?.replace(/\/$/,'');
 const anon=process.env.SUPABASE_ANON_KEY, service=process.env.SUPABASE_SERVICE_ROLE_KEY;
 const origin=process.env.APP_ORIGIN?.replace(/\/$/,'');
 if(!url||!anon||!service||!origin)fail(503,'Authentication has not been configured.');
 if(!url.startsWith('https://'))fail(503,'Invalid authentication configuration.');
 return {url,anon,service,origin};
}
function cookie(req){return req.headers.cookie?.split(';').map(s=>s.trim()).find(s=>s.startsWith(COOKIE+'='))?.slice(COOKIE.length+1)||''}
function setCookie(res,c,token='',age=0){
 res.setHeader('Set-Cookie',COOKIE+'='+token+'; Path=/api/airtel-auth; HttpOnly; SameSite=Strict; Max-Age='+age+(c.origin.startsWith('https://')?'; Secure':''));
}
async function sb(c,path,{method='GET',body,key=c.service,token=key,prefer}={}){
 const headers={apikey:key,Authorization:'Bearer '+token,Accept:'application/json'};
 if(body!==undefined)headers['Content-Type']='application/json';
 if(prefer)headers.Prefer=prefer;
 const response=await fetch(c.url+path,{method,headers,body:body===undefined?undefined:JSON.stringify(body),signal:AbortSignal.timeout(15000)});
 const data=await response.json().catch(()=>null);
 return {ok:response.ok,status:response.status,data};
}
const profilePath=id=>'/rest/v1/airtel_profiles?id=eq.'+encodeURIComponent(id);
const clean=p=>({id:p.id,name:p.name,email:p.email,role:p.role,enabled:p.enabled,permissions:p.role==='admin'?PERMISSIONS:p.permissions||[]});
const validId=id=>typeof id==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
function permissions(value){
 if(!Array.isArray(value)||value.some(v=>!PERMISSIONS.includes(v)))fail(400,'Invalid permissions.');
 return [...new Set(value)];
}
function password(value){if(typeof value!=='string'||value.length<12||value.length>72)fail(400,'Password must be 12–72 characters.');return value}
async function profile(c,id){
 const r=await sb(c,profilePath(id)+'&select=*');
 if(!r.ok)fail(503,'Unable to check account access.');
 return r.data?.[0];
}
async function authenticate(c,req){
 const token=cookie(req);
 if(!token)fail(401,'Please log in.');
 const u=await sb(c,'/auth/v1/user',{key:c.anon,token});
 if(!u.ok||!u.data?.id)fail(401,'Session expired. Please log in.');
 const p=await profile(c,u.data.id);
 if(!p||!p.enabled)fail(403,'This account does not have Airtel access.');
 return clean(p);
}
async function employee(c,id){
 if(!validId(id))fail(400,'Invalid account ID.');
 const p=await profile(c,id);
 if(!p||p.role!=='employee')fail(404,'Employee not found.');
 return p;
}
// Client CRUD is server-authorized. Public showcase selects only company names and approved logo thumbnails.
const can=(u,p)=>u.role==='admin'||u.permissions.includes(p);
const field=(v,label,max,optional=false)=>{
 if(typeof v!=='string'||v.trim().length>max||(!optional&&!v.trim()))fail(400,'Invalid '+label+'.');
 return v.trim();
};
function contact(v){
 if(!v||typeof v!=='object'||Array.isArray(v))fail(400,'Invalid contact.');
 const n=field(v.n,'contact name',160),e=field(v.e,'contact email',254).toLowerCase();
 const c=field(v.c,'country',2),p=field(v.p,'phone',40),e164=field(v.e164,'phone',16);
 if(!/^\S+@\S+\.\S+$/.test(e)||!/^[A-Z]{2}$/.test(c)||!/^\+[1-9]\d{6,14}$/.test(e164))fail(400,'Invalid contact email or phone.');
 return {n,e,c,p,e164};
}
// Small, browser-reencoded JPEG thumbnails only; never executable SVG or remote URLs.
const MAX_LOGO_LENGTH=20000;
function logoData(value){
 if(value===null)return null;
 if(typeof value!=='string'||value.length>MAX_LOGO_LENGTH||!/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(value))fail(400,'Invalid company logo. Upload a supported image.');
 const b64=value.slice('data:image/jpeg;base64,'.length);
 const bytes=Buffer.from(b64,'base64');
 if(bytes.length<10||bytes.toString('base64')!==b64||bytes[0]!==255||bytes[1]!==216||bytes[2]!==255||bytes.at(-2)!==255||bytes.at(-1)!==217)fail(400,'Invalid company logo image.');
 return value;
}
function clientData(v){
 if(!v||typeof v!=='object'||Array.isArray(v))fail(400,'Invalid client data.');
 const co=field(v.co,'company name',180),tf=field(v.tf,'tariff',160),bz=field(v.bz,'nature of business',3000,true);
 if(typeof v.amount!=='number'||!Number.isFinite(v.amount)||v.amount<0||v.amount>999999999999.99)fail(400,'Invalid amount.');
 if(typeof v.cur!=='string'||!/^[A-Z]{3}$/.test(v.cur)||!['Daily','Weekly','Monthly'].includes(v.validity)||!['Auto renewal','Pay per use'].includes(v.nature))fail(400,'Invalid tariff settings.');
 return {co,tf,bz,amount:v.amount,cur:v.cur,validity:v.validity,nature:v.nature,d:contact(v.d),pm:contact(v.pm),sp:contact(v.sp),uat:Date.now(),...(v.logo===undefined?{}:{logo:logoData(v.logo)})};
}
async function allClients(c,columns){
 const rows=[];
 for(let offset=0;;offset+=100){
  const r=await sb(c,'/rest/v1/airtel_clients?select='+columns+'&order=id.asc&limit=100&offset='+offset);
  if(!r.ok||!Array.isArray(r.data))fail(503,'Unable to load clients. Check that airtel-clients.sql has been run.');
  rows.push(...r.data);
  if(r.data.length<100)return rows;
 }
}
async function clientAction(c,user,body,res){
 if(body.action==='clients-list'){
  const section=body.section;
  if(!['client','create-client','list-clients','reports','activate','deactivate'].includes(section))fail(400,'Invalid section.');
  if(section==='client'?user.role!=='admin':!can(user,section)&&!(section==='list-clients'&&can(user,'delete-client')))fail(403,'Client access not assigned.');
  const columns=['activate','deactivate'].includes(section)?'id,co':'id,co,tf,amount,cur,validity,nature,bz,d,pm,sp,cat,uat'+(section==='reports'?'':',logo');
  const rows=await allClients(c,columns);
  return res.status(200).json({clients:rows});
 }
 if(body.action==='client-create'||body.action==='client-update'){
  if(!can(user,'create-client'))fail(403,'Client create/edit access required.');
  const row=clientData(body.client);
  const update=body.action==='client-update';
  if(update&&!validId(body.id))fail(400,'Invalid client ID.');
  const r=await sb(c,'/rest/v1/airtel_clients'+(update?'?id=eq.'+encodeURIComponent(body.id):''),{method:update?'PATCH':'POST',body:row,prefer:'return=representation'});
  if(r.status===409)fail(409,'A client with this name already exists.');
  if(!r.ok)fail(503,'Client could not be saved.');
  if(!r.data?.length)fail(404,'Client not found.');
  return res.status(update?200:201).json({client:r.data[0]});
 }
 if(body.action==='client-delete'){
  if(!can(user,'delete-client'))fail(403,'Client delete access required.');
  if(!validId(body.id))fail(400,'Invalid client ID.');
  const r=await sb(c,'/rest/v1/airtel_clients?id=eq.'+encodeURIComponent(body.id),{method:'DELETE',prefer:'return=representation'});
  if(!r.ok)fail(503,'Client could not be deleted.');
  if(!r.data?.length)fail(404,'Client not found.');
  return res.status(200).json({ok:true});
 }
 fail(400,'Invalid client action.');
}
export async function handleAuth(req,res){
 res.setHeader('Cache-Control','no-store');
 res.setHeader('Content-Type','application/json; charset=utf-8');
 try{
  if(req.method!=='POST')fail(405,'Use POST.');
  const c=config();
  if(req.headers.origin!==c.origin)fail(403,'Invalid request origin.');
  let body=req.body;
  if(typeof body==='string'){try{body=JSON.parse(body)}catch{fail(400,'Invalid JSON.')}}
  if(!body||typeof body!=='object'||Array.isArray(body))fail(400,'Invalid request.');
  const {action}=body;
  if(action==='client-names'){
   const rows=await allClients(c,'co');
   return res.status(200).json({names:rows.map(row=>row.co).filter(n=>typeof n==='string').sort((a,b)=>a.localeCompare(b))});
  }
  if(action==='client-showcase'){
   const rows=await allClients(c,'co,logo');
   const clients=rows.filter(row=>typeof row.co==='string').map(row=>({name:row.co,logo:row.logo||null})).sort((a,b)=>a.name.localeCompare(b.name));
   return res.status(200).json({clients});
  }
  if(action==='login'){
   const email=typeof body.email==='string'?body.email.trim().toLowerCase():'';
   if(!email||typeof body.password!=='string'||body.password.length>200)fail(400,'Enter email and password.');
   const r=await sb(c,'/auth/v1/token?grant_type=password',{method:'POST',key:c.anon,body:{email,password:body.password}});
   if(!r.ok||!r.data?.access_token||!r.data?.user?.id){if(r.status===429)fail(429,'Too many attempts. Try again later.');fail(401,'Incorrect email or password.')}
   const p=await profile(c,r.data.user.id);
   if(!p||!p.enabled)fail(403,'This account does not have Airtel access.');
   const age=Math.min(3600,Number(r.data.expires_in)||3600);
   setCookie(res,c,r.data.access_token,age);
   return res.status(200).json({user:clean(p)});
  }
  if(action==='logout'){
   setCookie(res,c);
   // Discard cookie even when the token is expired.
   return res.status(200).json({ok:true});
  }
  const user=await authenticate(c,req);
  if(['clients-list','client-create','client-update','client-delete'].includes(action))return await clientAction(c,user,body,res);
  if(action==='me')return res.status(200).json({user});
  if(action==='change-password'){
   const p=password(body.password);
   const check=await sb(c,'/auth/v1/token?grant_type=password',{method:'POST',key:c.anon,body:{email:user.email,password:body.currentPassword}});
   if(!check.ok||check.data?.user?.id!==user.id)fail(401,'Current password is incorrect.');
   const r=await sb(c,'/auth/v1/admin/users/'+user.id,{method:'PUT',body:{password:p}});
   if(!r.ok)fail(400,'Password change failed.');
   return res.status(200).json({ok:true});
  }
  if(user.role!=='admin')fail(403,'Administrator access required.');
  if(action==='list'){
   const r=await sb(c,'/rest/v1/airtel_profiles?role=eq.employee&select=*&order=name.asc');
   if(!r.ok)fail(503,'Unable to load employees.');
   return res.status(200).json({employees:r.data.map(clean)});
  }
  if(action==='create'){
   const name=typeof body.name==='string'?body.name.trim():'';
   const email=typeof body.email==='string'?body.email.trim().toLowerCase():'';
   if(!name||name.length>120||!/^\S+@\S+\.\S+$/.test(email)||email.length>254)fail(400,'Enter a valid name and email.');
   const p=password(body.password), perms=permissions(body.permissions);
   const r=await sb(c,'/auth/v1/admin/users',{method:'POST',body:{email,password:p,email_confirm:true}});
   if(!r.ok||!r.data?.id)fail(400,'Account could not be created. Check whether the email already exists.');
   const row={id:r.data.id,name,email,role:'employee',enabled:true,permissions:perms};
   const inserted=await sb(c,'/rest/v1/airtel_profiles',{method:'POST',body:row,prefer:'return=minimal'});
   if(!inserted.ok){await sb(c,'/auth/v1/admin/users/'+r.data.id,{method:'DELETE'});fail(503,'Profile could not be saved. Try again.')}
   return res.status(201).json({employee:clean(row)});
  }
  if(action==='update'){
   const p=await employee(c,body.id);
   if(typeof body.enabled!=='boolean')fail(400,'Invalid status.');
   const patch={enabled:body.enabled,permissions:permissions(body.permissions)};
   const r=await sb(c,profilePath(p.id)+'&role=eq.employee',{method:'PATCH',body:patch,prefer:'return=representation'});
   if(!r.ok||!r.data?.length)fail(503,'Unable to update employee.');
   return res.status(200).json({employee:clean(r.data[0])});
  }
  if(action==='reset'){
   const p=await employee(c,body.id);
   const r=await sb(c,'/auth/v1/admin/users/'+p.id,{method:'PUT',body:{password:password(body.password)}});
   if(!r.ok)fail(400,'Could not reset password.');
   return res.status(200).json({ok:true});
  }
  fail(400,'Invalid action.');
 }catch(e){
  return res.status(e instanceof HttpError?e.status:503).json({error:e instanceof HttpError?e.message:'Authentication service unavailable.'});
 }
}
