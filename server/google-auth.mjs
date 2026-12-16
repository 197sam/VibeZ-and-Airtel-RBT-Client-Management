// Optional local development OAuth bridge. Never expose the client secret to Vite.
import http from 'node:http';
import { randomBytes, createHash } from 'node:crypto';
const id=process.env.GOOGLE_CLIENT_ID, secret=process.env.GOOGLE_CLIENT_SECRET;
const origin=process.env.APP_ORIGIN||'http://localhost:5173';
const redirect=origin+'/api/auth/google/callback';
if(!id||!secret) throw new Error('Set GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET in .env');
const pending=new Map(), ready=new Map(), rand=()=>randomBytes(32).toString('base64url');
const cookie=(name,value,age=300)=>`${name}=${value}; HttpOnly; SameSite=Lax; Path=/api/auth/google; Max-Age=${age}${origin.startsWith('https:')?'; Secure':''}`;
const getCookie=(req,name)=>req.headers.cookie?.split(';').map(s=>s.trim()).find(s=>s.startsWith(name+'='))?.slice(name.length+1);
const move=(res,to,cookies=[])=>{res.writeHead(302,{'Location':to,'Cache-Control':'no-store','Set-Cookie':cookies});res.end();};
const json=(res,status,value,cookies=[])=>{res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store','Set-Cookie':cookies});res.end(JSON.stringify(value));};
setInterval(()=>{for(const map of [pending,ready])for(const [k,v] of map)if(v.expires<Date.now())map.delete(k);},60_000).unref();
http.createServer(async(req,res)=>{
 const url=new URL(req.url,'http://localhost');
 try{
  if(req.method==='GET'&&url.pathname==='/api/auth/google'){
   const state=rand(), verifier=rand();pending.set(state,{verifier,expires:Date.now()+300_000});
   const params=new URLSearchParams({client_id:id,redirect_uri:redirect,response_type:'code',scope:'openid email profile',state,code_challenge:createHash('sha256').update(verifier).digest('base64url'),code_challenge_method:'S256',prompt:'select_account'});
   return move(res,'https://accounts.google.com/o/oauth2/v2/auth?'+params,[cookie('rbt_oauth_state',state)]);
  }
  if(req.method==='GET'&&url.pathname==='/api/auth/google/callback'){
   const state=url.searchParams.get('state'), entry=pending.get(state);
   if(!entry||entry.expires<Date.now()||state!==getCookie(req,'rbt_oauth_state')||!url.searchParams.get('code'))throw new Error('Invalid or expired OAuth request');
   pending.delete(state);
   const response=await fetch('https://oauth2.googleapis.com/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({code:url.searchParams.get('code'),client_id:id,client_secret:secret,redirect_uri:redirect,grant_type:'authorization_code',code_verifier:entry.verifier})});
   if(!response.ok)throw new Error('Google token exchange failed');const token=await response.json();
   const userResponse=await fetch('https://openidconnect.googleapis.com/v1/userinfo',{headers:{Authorization:'Bearer '+token.access_token}});
   if(!userResponse.ok)throw new Error('Google profile request failed');const user=await userResponse.json();
   if(!user.sub||!user.email||user.email_verified!==true)throw new Error('Verified Google email required');
   const ticket=rand();ready.set(ticket,{name:user.name||user.email,email:user.email,expires:Date.now()+120_000});
   return move(res,origin+'/airtel/google-callback',[cookie('rbt_oauth_state','',0),cookie('rbt_oauth_ticket',ticket,120)]);
  }
  if(req.method==='POST'&&url.pathname==='/api/auth/google/session'){
   if(req.headers.origin!==origin)return json(res,403,{error:'Invalid origin'});
   const ticket=getCookie(req,'rbt_oauth_ticket'), user=ready.get(ticket);ready.delete(ticket);
   if(!user||user.expires<Date.now())return json(res,401,{error:'Google session expired'});
   return json(res,200,{name:user.name,email:user.email},[cookie('rbt_oauth_ticket','',0)]);
  }
  return json(res,404,{error:'Not found'});
 }catch(e){console.error('OAuth:',e.message);if(url.pathname.endsWith('/session'))return json(res,500,{error:'Google authentication failed'});return move(res,origin+'/airtel/login?google_error=1',[cookie('rbt_oauth_state','',0),cookie('rbt_oauth_ticket','',0)]);}
}).listen(8787,'127.0.0.1',()=>console.log('Google OAuth bridge ready on port 8787'));
