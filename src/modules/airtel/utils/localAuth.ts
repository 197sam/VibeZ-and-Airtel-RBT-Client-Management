// Session storage contains display metadata only; the server uses an HttpOnly cookie.
export const SESSION='ccm_workspace_session';
export const PERMISSION_ITEMS=[
 ['create-client','Create / Edit RBT Client'],
 ['list-clients','View List of Clients'],
 ['delete-client','Delete Clients'],
 ['activate','Activate RBT'],
 ['deactivate','Deactivate RBT'],
 ['reports','Generate Reports'],
] as const;
export type Permission=typeof PERMISSION_ITEMS[number][0];
export type User={id:string;name:string;email:string;role:'admin'|'employee';enabled:boolean;permissions:Permission[]};
export class AuthError extends Error { constructor(public status:number,message:string){super(message);} }
export async function authRequest<T>(action:string, data:Record<string,unknown>={}):Promise<T>{
 const r=await fetch('/api/airtel-auth',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,...data})});
 const result=await r.json().catch(()=>null);
 if(!r.ok||!result)throw new AuthError(r.status,result?.error||'Authentication is unavailable. Check the server configuration.');
 return result as T;
}
export const login=(email:string,password:string)=>authRequest<{user:User}>('login',{email,password});
export function allowed(user:User|null,section?:string){
 if(!user?.enabled)return false;
 if(!section||section==='settings')return true;
 if(section==='users')return user.role==='admin';
 if(user.role==='admin')return true;
 if(section==='client')return false;
 if(section==='list-clients'&&user.permissions.includes('delete-client'))return true;
 if(section==='manage-rbt')return user.permissions.includes('activate')||user.permissions.includes('deactivate');
 return user.permissions.includes(section as Permission);
}
