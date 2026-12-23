import {test} from 'node:test';
import assert from 'node:assert/strict';
import {handleAuth} from '../server/airtel-auth.mjs';
const admin={id:'11111111-1111-1111-1111-111111111111',name:'Admin',email:'admin@example.test',enabled:true,role:'admin',permissions:[]};
const employee={id:'22222222-2222-2222-2222-222222222222',name:'Employee',email:'employee@example.test',enabled:true,role:'employee',permissions:['reports']};
const id='33333333-3333-3333-3333-333333333333';
const contact={n:'Test Contact',e:'person@example.test',c:'US',p:'2025550100',e164:'+12025550100'};
const client={co:'Test Company',tf:'Monthly plan',amount:100,cur:'XAF',validity:'Monthly',nature:'Auto renewal',bz:'Test',d:contact,pm:contact,sp:contact};
Object.assign(process.env,{SUPABASE_URL:'https://example.supabase.co',SUPABASE_ANON_KEY:'anon',SUPABASE_SERVICE_ROLE_KEY:'service',APP_ORIGIN:'https://example.test'});
const response=(data,status=200)=>new Response(JSON.stringify(data),{status});
let rows=[],calls=[];
globalThis.fetch=async(url,opts)=>{
 calls.push({url,opts});
 const u=new URL(url),body=opts.body?JSON.parse(opts.body):{};
 if(u.pathname==='/auth/v1/user')return response({id:opts.headers.Authorization.endsWith('employee')?employee.id:admin.id});
 if(u.pathname==='/rest/v1/airtel_profiles')return response([u.searchParams.get('id')==='eq.'+employee.id?employee:admin]);
 if(u.pathname==='/rest/v1/airtel_clients'){
  if(opts.method==='POST'){const row={...body,id,cat:Date.now()};rows.push(row);return response([row],201)}
  if(opts.method==='PATCH'){const row=rows.find(x=>'eq.'+x.id===u.searchParams.get('id'));if(!row)return response([]);Object.assign(row,body);return response([row])}
  if(opts.method==='DELETE'){const row=rows.find(x=>'eq.'+x.id===u.searchParams.get('id'));if(!row)return response([]);rows=rows.filter(x=>x!==row);return response([row])}
  const select=u.searchParams.get('select');return response(rows.map(x=>Object.fromEntries(select.split(',').map(k=>[k,x[k]]))));
 }
 throw new Error('Unexpected mock');
};
async function request(action,data={},token=''){
 const req={method:'POST',headers:{origin:'https://example.test',cookie:token?'airtel_access_v1='+token:''},body:{action,...data}};
 const result={status:0,body:null};
 await handleAuth(req,{setHeader(){},status(s){result.status=s;return this},json(body){result.body=body}});
 return result;
}
test('client creation, list, rename, delete, public names-only',async()=>{
 const create=await request('client-create',{client},'admin');assert.equal(create.status,201);
 assert.equal(rows.length,1);assert.equal(rows[0].d.e,contact.e);
 const list=await request('clients-list',{section:'list-clients'},'admin');assert.equal(list.body.clients[0].co,client.co);
 const pub=await request('client-names');assert.deepEqual(pub.body,{names:['Test Company']});assert.ok(!JSON.stringify(pub.body).includes(contact.e));
 assert.equal(new URL(calls.at(-1).url).searchParams.get('select'),'co');
 const edit=await request('client-update',{id,client:{...client,co:'Updated Company'}},'admin');assert.equal(edit.status,200);
 assert.deepEqual((await request('client-names')).body,{names:['Updated Company']});
 assert.equal((await request('client-delete',{id},'admin')).status,200);
 assert.deepEqual((await request('client-names')).body,{names:[]});
});
test('no session and employees without permission cannot read/write records',async()=>{
 assert.equal((await request('clients-list',{section:'list-clients'})).status,401);
 for(const [action,body] of [['clients-list',{section:'list-clients'}],['client-create',{client}],['client-update',{id,client}],['client-delete',{id}]])assert.equal((await request(action,body,'employee')).status,403);
 assert.equal((await request('clients-list',{section:'reports'},'employee')).status,200);
 employee.enabled=false;assert.equal((await request('clients-list',{section:'reports'},'employee')).status,403);employee.enabled=true;
});
test('invalid client data rejected and activation access returns names/ids only',async()=>{
 assert.equal((await request('client-create',{client:{...client,amount:-1}},'admin')).status,400);
 assert.equal((await request('client-create',{client},'admin')).status,201);
 employee.permissions=['activate'];
 const r=await request('clients-list',{section:'activate'},'employee');
 assert.deepEqual(r.body.clients,[{id,co:client.co}]);
 assert.equal((await request('clients-list',{section:'reports'},'employee')).status,403);
});

test('approved client logo is saved, published without contact details, retained on edit and removable', async()=>{
 const tinyJpeg='data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCAAIAAgDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD3+iiigD//2Q==';
 rows=[];
 assert.equal((await request('client-create',{client:{...client,logo:tinyJpeg}},'admin')).status,201);
 assert.equal(rows[0].logo,tinyJpeg);
 assert.deepEqual((await request('client-showcase')).body,{clients:[{name:client.co,logo:tinyJpeg}]});
 assert.equal(new URL(calls.at(-1).url).searchParams.get('select'),'co,logo');
 assert.equal((await request('client-update',{id,client:{...client,co:'Renamed Company'}},'admin')).status,200);
 assert.equal(rows[0].logo,tinyJpeg);
 assert.equal((await request('client-update',{id,client:{...client,logo:null}},'admin')).status,200);
 assert.equal(rows[0].logo,null);
 assert.deepEqual((await request('client-showcase')).body,{clients:[{name:client.co,logo:null}]});
});
test('invalid or oversized logo rejected; unauthorized client changes blocked', async()=>{
 for (const logo of ['https://example.test/logo.jpg','data:image/svg+xml;base64,PHN2Zz4=','data:image/jpeg;base64,AAAA','data:image/jpeg;base64,'+'A'.repeat(20000)])
  assert.equal((await request('client-create',{client:{...client,logo}},'admin')).status,400);
 assert.equal((await request('client-update',{id,client:{...client,logo:null}},'employee')).status,403);
});
