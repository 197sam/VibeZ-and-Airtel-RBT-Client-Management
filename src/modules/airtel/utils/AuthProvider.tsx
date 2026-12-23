import {createContext,useContext,useEffect,useState,type ReactNode} from 'react';
import {useLocation} from '../routing';
import {authRequest,AuthError,login as requestLogin,SESSION,type User} from './localAuth';
type Auth={user:User|null;ready:boolean;error:string;login:(email:string,password:string)=>Promise<void>;logout:()=>Promise<void>};
const Context=createContext<Auth|null>(null);
export function AuthProvider({children}:{children:ReactNode}){
 const {pathname}=useLocation();
 const [state,setState]=useState<{path:string;user:User|null;error:string}>({path:'',user:null,error:''});
 const [revision,setRevision]=useState(0);
 function store(user:User|null){try{if(user)sessionStorage.setItem(SESSION,JSON.stringify(user));else sessionStorage.removeItem(SESSION);}catch{/* Display metadata only. */}}
 useEffect(()=>{
  let cancelled=false;
  const refresh=async()=>{
   try{const {user}=await authRequest<{user:User}>('me');if(!cancelled){store(user);setState({path:pathname,user,error:''});}}
   catch(e){if(!cancelled){store(null);setState({path:pathname,user:null,error:e instanceof AuthError&&[401,403].includes(e.status)?'':e instanceof Error?e.message:'Authentication unavailable.'});}}
  };
  void refresh();
  const timer=window.setInterval(refresh,45000);
  window.addEventListener('focus',refresh);
  return()=>{cancelled=true;clearInterval(timer);window.removeEventListener('focus',refresh);};
 },[pathname,revision]);
 const login=async(email:string,password:string)=>{const {user}=await requestLogin(email,password);store(user);setState({path:pathname,user,error:''});setRevision(v=>v+1);};
 const logout=async()=>{await authRequest('logout');store(null);setState({path:pathname,user:null,error:''});setRevision(v=>v+1);};
 return <Context.Provider value={{user:state.user,ready:state.path===pathname,error:state.error,login,logout}}>{children}</Context.Provider>;
}
export function useAirtelAuth(){const auth=useContext(Context);if(!auth)throw new Error('Missing Airtel auth provider');return auth;}
