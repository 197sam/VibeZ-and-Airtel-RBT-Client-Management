// Translates only allowlisted public ERBT website copy. Never accepts arbitrary text,
// client records, login credentials, audio files or account data.
import copy from '../src/modules/vibez/i18n/public-copy.json' with { type: 'json' };
const baseLanguages = [{code:'en',name:'English'},{code:'fr',name:'Français'}];
const cache = new Map();
const pending = new Map();
let languages, expires = 0, languagePromise;
const endpoint = 'https://translation.googleapis.com/language/translate/v2';
const TTL = 24*60*60*1000;
async function supported(key){
  if(languages && Date.now()<expires)return languages;
  if(!languagePromise)languagePromise=(async()=>{
    const url=new URL(endpoint+'/languages');
    url.searchParams.set('key',key);url.searchParams.set('target','en');
    const response=await fetch(url,{signal:AbortSignal.timeout(12000)});
    if(!response.ok)throw new Error('Language list unavailable');
    const data=await response.json();
    languages=data.data.languages.map(x=>({code:x.language,name:x.name||x.language}));
    expires=Date.now()+TTL;return languages;
  })().finally(()=>{languagePromise=undefined});
  return languagePromise;
}
async function translate(key,lang){
  const hit=cache.get(lang);
  if(hit&&Date.now()<hit.expires)return hit.value;
  if(pending.has(lang))return pending.get(lang);
  const work=(async()=>{
    const texts=Object.keys(copy), result={};
    for(let offset=0;offset<texts.length;offset+=40){
      const q=texts.slice(offset,offset+40);
      const response=await fetch(endpoint+'?key='+encodeURIComponent(key),{
        method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({q,source:'en',target:lang,format:'text'}),
        signal:AbortSignal.timeout(15000)
      });
      if(!response.ok)throw new Error('Translation unavailable');
      const data=await response.json(), translated=data.data?.translations;
      if(!Array.isArray(translated)||translated.length!==q.length)throw new Error('Incomplete translation');
      q.forEach((text,i)=>{const value=translated[i]?.translatedText;if(typeof value!=='string')throw new Error('Invalid translation');result[text]=value;});
    }
    if(cache.size>=128)cache.delete(cache.keys().next().value);
    cache.set(lang,{value:result,expires:Date.now()+TTL});
    return result;
  })().finally(()=>pending.delete(lang));
  pending.set(lang,work);return work;
}
export default async function handler(req,res){
  res.setHeader('Content-Type','application/json; charset=utf-8');
  res.setHeader('Cache-Control','no-store');
  if(req.method!=='GET')return res.status(405).json({error:'Method not allowed'});
  const key=process.env.GOOGLE_TRANSLATE_API_KEY;
  const lang=new URL(req.url,'http://localhost').searchParams.get('lang');
  try{
    if(!lang){
      if(!key)return res.status(200).json({configured:false,languages:baseLanguages});
      const list=await supported(key);
      res.setHeader('Cache-Control','public, s-maxage=86400, stale-while-revalidate=3600');
      return res.status(200).json({configured:true,languages:list});
    }
    if(lang==='en'||lang==='fr')return res.status(200).json({translations:lang==='fr'?copy:Object.fromEntries(Object.keys(copy).map(x=>[x,x]))});
    if(!key)return res.status(503).json({error:'Translation is not configured'});
    if(!/^[a-zA-Z]{2,3}(?:-[a-zA-Z0-9]{2,8}){0,3}$/.test(lang)||!(await supported(key)).some(x=>x.code===lang))return res.status(400).json({error:'Unsupported language'});
    const translations=await translate(key,lang);
    res.setHeader('Cache-Control','public, s-maxage=86400, stale-while-revalidate=3600');
    return res.status(200).json({translations});
  }catch{return res.status(502).json({error:'Translation service unavailable'});}
}
