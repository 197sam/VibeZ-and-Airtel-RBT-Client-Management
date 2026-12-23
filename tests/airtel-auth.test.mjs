import {test} from 'node:test';
import assert from 'node:assert/strict';
import {handleAuth} from '../server/airtel-auth.mjs';
const admin={id:'11111111-1111-1111-1111-111111111111',name:'Admin',email:'admin@example.test',enabled:true,role:'admin',permissions:[]};
const emp={id:'22222222-2222-2222-2222-222222222222',name:'Employee',email:'employee@example.test',enabled:true,role:'employee',permissions:['reports']};
Object.assign(process.env,{SUPABASE_URL:'https://example.supabase.co',SUPABASE_ANON_KEY:'mock-anon',SUPABASE_SERVICE_ROLE_KEY:'mock-service',APP_ORIGIN:'https://example.test'});
const response=(data,status=200)=>new Response(JSON.stringify(data),{status});
let calls=[];
globalThis.fetch=async(url,opts)=>{
 calls.push({url,opts});
 const u=new URL(url),body=opts.body?JSON.parse(opts.body):{};
 if(u.pathname==='/auth/v1/token')return response({access_token:'admin-token',expires_in:3600,user:{id:admin.id}});
 if(u.pathname==='/auth/v1/user')return response({id:opts.headers.Authorization.endsWith('employee-token')?emp.id:admin.id});
 if(u.pathname==='/auth/v1/admin/users'&&opts.method==='POST')return response({id:emp.id},201);
 if(u.pathname==='/rest/v1/airtel_profiles'){
  if(opts.method==='POST')return new Response(null,{status:201});
  if(opts.method==='PATCH')return response([{...emp,...body}]);
  return response(u.searchParams.get('role')==='eq.employee'?[emp]:[u.searchParams.get('id')==='eq.'+emp.id?emp:admin]);
 }
 throw new Error('Unexpected mock request');
};
async function invoke(action,data={},token='',origin='https://example.test'){
 const req={method:'POST',headers:{origin,cookie:token?'airtel_access_v1='+token:''},body:{action,...data}};
 const result={statusCode:0,headers:{},body:null};
 await handleAuth(req,{setHeader(k,v){result.headers[k]=v},status(code){result.statusCode=code;return this},json(body){result.body=body;}});
 return result;
}
test('login issues HttpOnly secure cookie and never returns access token',async()=>{
 const r=await invoke('login',{email:admin.email,password:'example-password'});
 assert.equal(r.statusCode,200);assert.match(r.headers['Set-Cookie'],/HttpOnly/);assert.match(r.headers['Set-Cookie'],/Secure/);assert.equal(r.body.user.role,'admin');assert.ok(!JSON.stringify(r.body).includes('admin-token'));
});
test('missing session and foreign origin rejected',async()=>{
 assert.equal((await invoke('list')).statusCode,401);
 assert.equal((await invoke('list',{},'admin-token','https://evil.test')).statusCode,403);
});
test('employees cannot list or create accounts or alter access',async()=>{
 for(const action of ['list','create','update','reset'])assert.equal((await invoke(action,{},'employee-token')).statusCode,403);
});
test('disabled employee cannot read session',async()=>{
 emp.enabled=false;assert.equal((await invoke('me',{},'employee-token')).statusCode,403);emp.enabled=true;
});
test('admin may create an employee, but caller cannot assign admin role',async()=>{
 const r=await invoke('create',{name:'New',email:'new@example.test',password:'password-1234',role:'admin',permissions:['reports']},'admin-token');
 assert.equal(r.statusCode,201);assert.equal(r.body.employee.role,'employee');
 const insert=calls.findLast(c=>c.opts.method==='POST'&&c.url.includes('airtel_profiles'));
 assert.equal(JSON.parse(insert.opts.body).role,'employee');
});
test('cannot edit an administrator or assign arbitrary permissions',async()=>{
 assert.equal((await invoke('update',{id:admin.id,enabled:false,permissions:[]},'admin-token')).statusCode,404);
 assert.equal((await invoke('update',{id:emp.id,enabled:true,permissions:['admin']},'admin-token')).statusCode,400);
});
test('admin can update employee permissions',async()=>{
 const r=await invoke('update',{id:emp.id,enabled:true,permissions:['activate']},'admin-token');
 assert.equal(r.statusCode,200);assert.deepEqual(r.body.employee.permissions,['activate']);
});
