// Local development only. Replace with server-side authentication before deployment.
const KEY = 'ccm_local_accounts_v1';
export const SESSION = 'ccm_workspace_session';
type Account = {name: string; email: string; salt: string; verifier: string};
function accounts(): Account[] { return JSON.parse(localStorage.getItem(KEY) || '[]'); }
async function verifier(password: string, salt: string) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({name:'PBKDF2', salt:new TextEncoder().encode(salt), iterations:310000, hash:'SHA-256'},key,256);
  return Array.from(new Uint8Array(bits), b=>b.toString(16).padStart(2,'0')).join('');
}
export async function register(name: string, email: string, password: string) {
  email=email.trim().toLowerCase(); const all=accounts();
  if(all.some(a=>a.email===email)) throw new Error('An account already exists for this email.');
  const salt=crypto.randomUUID(); const hash=await verifier(password,salt);
  localStorage.setItem(KEY,JSON.stringify([...all,{name,email,salt,verifier:hash}]));
}
export async function login(email: string,password: string) {
  const account=accounts().find(a=>a.email===email.trim().toLowerCase());
  if(!account || await verifier(password,account.salt)!==account.verifier) throw new Error('Incorrect email or password.');
  sessionStorage.setItem(SESSION,JSON.stringify({name:account.name,email:account.email}));
}
