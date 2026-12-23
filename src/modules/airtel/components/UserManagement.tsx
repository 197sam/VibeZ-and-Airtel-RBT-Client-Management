import {useEffect,useState,type FormEvent} from 'react';
import {UserRoundPlus,ShieldCheck,KeyRound} from 'lucide-react';
import {authRequest,PERMISSION_ITEMS,type User,type Permission} from '../utils/localAuth';
const field='w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-[#e40000] focus:outline-none';
const primary='inline-flex items-center justify-center gap-2 rounded-md bg-[#e40000] px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50';
const secondary='rounded-md border border-slate-300 px-3 py-2 text-sm font-medium hover:bg-slate-50 disabled:opacity-50';
function PermissionPicker({value,onChange}:{value:Permission[];onChange:(v:Permission[])=>void}){
 return <fieldset className="grid gap-2 sm:grid-cols-2"><legend className="mb-3 text-sm font-semibold">Feature Permissions</legend>{PERMISSION_ITEMS.map(([id,label])=><label key={id} className="flex items-center gap-2 rounded-md border border-slate-200 p-3 text-sm"><input type="checkbox" className="accent-[#e40000]" checked={value.includes(id)} onChange={e=>onChange(e.target.checked?[...value,id]:value.filter(p=>p!==id))}/>{label}</label>)}<p className="sm:col-span-2 text-xs text-slate-500">Delete permission includes access to the client list.</p></fieldset>;
}
export function UserManagement(){
 const [employees,setEmployees]=useState<User[]>([]);
 const [name,setName]=useState(''),[email,setEmail]=useState(''),[password,setPassword]=useState('');
 const [permissions,setPermissions]=useState<Permission[]>([]);
 const [edit,setEdit]=useState<User|null>(null),[reset,setReset]=useState<User|null>(null),[newPassword,setNewPassword]=useState('');
 const [busy,setBusy]=useState(false),[error,setError]=useState(''),[message,setMessage]=useState('');
 const load=async()=>setEmployees((await authRequest<{employees:User[]}>('list')).employees);
 useEffect(()=>{void load().catch(e=>setError(e.message));},[]);
 async function run(fn:()=>Promise<void>){setBusy(true);setError('');setMessage('');try{await fn();}catch(e){setError(e instanceof Error?e.message:'Request failed.');}finally{setBusy(false);}}
 const create=(e:FormEvent)=>{e.preventDefault();void run(async()=>{const {employee}=await authRequest<{employee:User}>('create',{name,email,password,permissions});setEmployees(prev=>[...prev,employee]);setName('');setEmail('');setPassword('');setPermissions([]);setMessage('Employee created. Share the temporary credentials privately.');});};
 return <div className="space-y-5">
  <section className="rounded-lg border border-slate-200 bg-white p-5 sm:p-6">
   <div className="mb-5 flex items-center gap-3"><UserRoundPlus size={25} className="text-[#e40000]"/><h2 className="text-lg font-semibold">Create Employee Account</h2></div>
   <form onSubmit={create} className="space-y-4">
    <div className="grid gap-4 sm:grid-cols-2">
     <label className="space-y-2 text-sm font-medium">Full Name *<input className={field} value={name} onChange={e=>setName(e.target.value)} required maxLength={120}/></label>
     <label className="space-y-2 text-sm font-medium">Email Address *<input className={field} type="email" value={email} onChange={e=>setEmail(e.target.value)} required/></label>
     <label className="space-y-2 text-sm font-medium">Temporary Password *<input className={field} type="password" value={password} onChange={e=>setPassword(e.target.value)} autoComplete="new-password" minLength={12} maxLength={72} required/><span className="block text-xs font-normal text-slate-500">At least 12 characters. Share privately.</span></label>
     <div className="space-y-2 text-sm font-medium">Role<div className={field+' bg-slate-50'}>Employee</div></div>
    </div>
    <PermissionPicker value={permissions} onChange={setPermissions}/>
    <button className={primary} disabled={busy} type="submit">Create Employee</button>
   </form>
  </section>
  {error&&<p role="alert" className="rounded-md bg-red-50 p-3 text-sm text-red-800">{error}</p>}
  {message&&<p role="status" className="rounded-md bg-green-50 p-3 text-sm text-green-800">{message}</p>}
  <section className="rounded-lg border border-slate-200 bg-white p-5 sm:p-6">
   <div className="mb-4 flex items-center justify-between gap-2"><h2 className="text-lg font-semibold">Employees ({employees.length})</h2><button className={secondary} disabled={busy} onClick={()=>void run(load)}>Refresh</button></div>
   {!employees.length?<p className="text-sm text-slate-500">No employee accounts yet.</p>:<div className="space-y-3">{employees.map(u=><article key={u.id} className="rounded-md border border-slate-200 p-4"><div className="flex flex-wrap items-start justify-between gap-3"><div className="min-w-0"><h3 className="font-semibold break-words">{u.name}</h3><p className="break-all text-sm text-slate-600">{u.email}</p><p className="mt-2 text-xs text-slate-600">{u.enabled?'Enabled':'Disabled'} · {u.permissions.length} permissions</p></div><div className="flex flex-wrap gap-2"><button type="button" className={secondary} onClick={()=>{setEdit({...u});setReset(null);}}><ShieldCheck size={15} className="inline mr-1"/>Access</button><button type="button" className={secondary} onClick={()=>{setReset(u);setEdit(null);setNewPassword('');}}><KeyRound size={15} className="inline mr-1"/>Reset Password</button></div></div></article>)}</div>}
   {edit&&<form className="mt-5 space-y-4 border-t border-slate-200 pt-5" onSubmit={e=>{e.preventDefault();void run(async()=>{const {employee}=await authRequest<{employee:User}>('update',{id:edit.id,enabled:edit.enabled,permissions:edit.permissions});setEmployees(prev=>prev.map(u=>u.id===employee.id?employee:u));setEdit(null);setMessage('Access permissions saved.');});}}><h3 className="font-semibold">Manage access — {edit.name}</h3><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={edit.enabled} onChange={e=>setEdit({...edit,enabled:e.target.checked})}/>Account enabled</label><PermissionPicker value={edit.permissions} onChange={v=>setEdit({...edit,permissions:v})}/><div className="flex gap-2"><button className={primary} disabled={busy}>Save Access</button><button type="button" className={secondary} onClick={()=>setEdit(null)}>Cancel</button></div></form>}
   {reset&&<form className="mt-5 space-y-3 border-t border-slate-200 pt-5" onSubmit={e=>{e.preventDefault();void run(async()=>{await authRequest('reset',{id:reset.id,password:newPassword});setReset(null);setNewPassword('');setMessage('Password reset successfully.');});}}><h3 className="font-semibold">Reset password — {reset.name}</h3><input aria-label="New password" className={field} type="password" autoComplete="new-password" value={newPassword} onChange={e=>setNewPassword(e.target.value)} minLength={12} maxLength={72} required/><div className="flex gap-2"><button className={primary} disabled={busy}>Reset password</button><button type="button" className={secondary} onClick={()=>{setReset(null);setNewPassword('');}}>Cancel</button></div></form>}
  </section>
 </div>
}
