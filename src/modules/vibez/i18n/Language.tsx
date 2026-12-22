import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { Globe } from 'lucide-react';
import french from './public-copy.json';
import arabic from './ar.json';
import portuguese from './pt.json';
import swahili from './sw.json';
import amharic from './am.json';
import afrikaans from './af.json';
import zulu from './zu.json';
import somali from './so.json';
import hausa from './ha.json';
import yoruba from './yo.json';
import igbo from './ig.json';
import lingala from './ln.json';
import pidgin from './pcm.json';
import newCopy from './solutions-copy.json';

const preferred = [
  ['en','English'], ['fr','Français'], ['ar','العربية (Arabic)'],
  ['pt','Português'], ['sw','Kiswahili'], ['am','አማርኛ (Amharic)'],
  ['af','Afrikaans'], ['zu','isiZulu'], ['so','Soomaali'],
  ['ha','Hausa'], ['yo','Yorùbá'], ['ig','Igbo'],
  ['ln','Lingála'], ['pcm','Nigerian Pidgin'],
] as const;
type Dictionary = Record<string,string>;
type Language = {code:string;name:string};
type LanguageState = {t:(text:string)=>string; lang:string; selected:string; select:(code:string)=>void; languages:Language[]; configured:boolean; available:Set<string>; status:string};
const localLanguages = preferred.map(([code,name])=>({code,name}));
const offline: Record<string,Dictionary> = {
  en:{}, fr:french, ar:arabic, pt:portuguese, sw:swahili,
  am:amharic, af:afrikaans, zu:zulu, so:somali, ha:hausa,
  yo:yoruba, ig:igbo, ln:lingala, pcm:pidgin,
};
const builtin = new Set(Object.keys(offline));
const Context = createContext<LanguageState>({
  t:s=>s, lang:'en', selected:'en', select:()=>{},
  languages:localLanguages, configured:true, available:builtin, status:'',
});
function getSaved(){
  try {
    const saved = localStorage.getItem('erbt_language') || 'en';
    return builtin.has(saved) ? saved : 'en';
  } catch { return 'en'; }
}
function save(code:string){
  try { localStorage.setItem('erbt_language',code); } catch {/* persistence is optional */}
}
export function ErbtLanguageProvider({children}:{children:ReactNode}){
  const [lang,setLang] = useState(getSaved);
  const dictionary = offline[lang];
  const select = (code:string) => {
    if (builtin.has(code)) setLang(code);
  };
  useEffect(()=>{
    save(lang);
    document.documentElement.lang=lang;
    document.title=dictionary['CRBT | Corporate Ring Back Tone Management System'] || 'CRBT | Corporate Ring Back Tone Management System';
    return () => { document.documentElement.lang='en'; };
  },[lang,dictionary]);
  const additions: Record<string, Dictionary> = newCopy;
  const t=(text:string)=>additions[lang]?.[text]??dictionary[text]??text;
  return <Context.Provider value={{t,lang,selected:lang,select,languages:localLanguages,configured:true,available:builtin,status:''}}>{children}</Context.Provider>;
}
export const useErbtLanguage=()=>useContext(Context);
export function LanguagePicker(){
  const {t,selected,select,languages}=useErbtLanguage();
  return <label className="erbt-language"><Globe size={17} aria-hidden="true"/><select value={selected} onChange={e=>select(e.target.value)} aria-label={t('Language')} title={t('Language')}>{languages.map(({code,name})=><option key={code} value={code}>{name}</option>)}</select></label>;
}
