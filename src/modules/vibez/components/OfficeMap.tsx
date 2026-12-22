import { useState } from 'react';
import { MapPin } from 'lucide-react';
import { useErbtLanguage } from '../i18n/Language';
import { indiaCompanies, africaCompanies } from '../data/enterprise';
import africaMap from '../assets/vibez/crbt-office-map.png';
import indiaMap from '../assets/vibez/crbt-india-map.png';
import countryCopy from './office-map-copy.json';
import './office-map.css';

type Location = {
  code: string;
  country: string;
  longitude: number;
  latitude: number;
  companies?: string[];
  operators?: string[];
};

// Geographic representative points, not office addresses.
// Operators are from the supplied portfolio, including services not yet launched.
const locations: Location[] = [
  { code:'IN', country:'India', longitude:79, latitude:22, companies:indiaCompanies },
  { code:'KE', country:'Kenya', longitude:37.9, latitude:0.3, companies:[africaCompanies[0]], operators:['Safaricom'] },
  { code:'GH', country:'Ghana', longitude:-1.2, latitude:7.8, companies:[africaCompanies[1]], operators:['MTN','PPL Net','Telecel'] },
  { code:'NG', country:'Nigeria', longitude:8, latitude:9.5, companies:[africaCompanies[2]], operators:['MTN'] },
  { code:'TZ', country:'Tanzania', longitude:34.9, latitude:-6.5, companies:[africaCompanies[3]] },
  { code:'CM', country:'Cameroon', longitude:12.7, latitude:5.5, operators:['MTN'] },
  { code:'TD', country:'Chad', longitude:18.7, latitude:15.5, operators:['Moov Africa'] },
  { code:'CD', country:'Democratic Republic of Congo', longitude:23.6, latitude:-3, operators:['Airtel'] },
  { code:'ET', country:'Ethiopia', longitude:39.7, latitude:8.5, operators:['Safaricom'] },
  { code:'NE', country:'Niger', longitude:9, latitude:17, operators:['Moov Africa'] },
  { code:'CG', country:'Republic of Congo', longitude:15.6, latitude:-0.7, operators:['Airtel','MTN'] },
  { code:'RW', country:'Rwanda', longitude:29.9, latitude:-1.9, operators:['MTN'] },
  { code:'SL', country:'Sierra Leone', longitude:-11.8, latitude:8.5, operators:['Africell','Sierratel'] },
];

type Copy = { note:string; group:string; markets:string; operator:string; countries:Record<string,string> };
const copies:Record<string,Copy> = countryCopy;
// Label positions are independent of the pin anchor so geographic coordinates stay accurate.
const labelPositions:Record<string,string> = {
  IN:'right', KE:'right', GH:'below-left', NG:'above-left', TZ:'below-right',
  CM:'right', TD:'above-right', CD:'below', ET:'right', NE:'above-left',
  CG:'left', RW:'above', SL:'left',
};

const regions = [
  { name:'Africa', image:africaMap, bounds:[-25,56,-37,38], width:1053,height:975, locations:locations.filter(location=>location.code!=='IN') },
  { name:'India', image:indiaMap, bounds:[65,98,5,37], width:528,height:512, locations:locations.filter(location=>location.code==='IN') },
];

export function OfficeMap() {
  const { lang, t } = useErbtLanguage();
  const [active,setActive] = useState('KE');
  const selected = locations.find(location=>location.code===active) || locations[0];
  const copy = copies[lang] || copies.en;
  const countryName = (location:Location) => copy.countries[location.code] || t(location.country);

  const choose = (code:string) => {
    setActive(code);
    if (window.matchMedia('(max-width: 1050px)').matches) {
      requestAnimationFrame(()=>document.getElementById('crbt-map-companies')?.scrollIntoView({block:'nearest',behavior:'auto'}));
    }
  };

  const mapPanel = (region:typeof regions[number]) => {
    const [left,right,bottom,top] = region.bounds;
    return (
      <div className="crbt-geo-panel" key={region.name}>
        <h3>{t(region.name)}</h3>
        <div className="crbt-geo-scroll"><div className={'crbt-geo-stage'+(region.name==='Africa'?' crbt-africa-stage':'')} dir="ltr">
          <img src={region.image} alt="" width={region.width} height={region.height} loading="lazy"/>
          {region.locations.map(location=>(
            <button type="button" key={location.code}
              className={'crbt-geo-marker label-'+labelPositions[location.code]+(location.companies?' is-group':' is-market')+(active===location.code?' is-selected':'')}
              style={{left:((location.longitude-left)/(right-left)*100)+'%',top:((top-location.latitude)/(top-bottom)*100)+'%'}}
              aria-label={countryName(location)} title={countryName(location)} aria-pressed={active===location.code}
              aria-controls="crbt-map-companies" onClick={()=>choose(location.code)}>
              <MapPin className="crbt-pin-icon" size={25} strokeWidth={1.9} aria-hidden="true"/>
              <span className="crbt-pin-name" dir="auto">{countryName(location)}</span>
            </button>
          ))}
        </div></div>
      </div>
    );
  };

  return (
    <div className="crbt-office-map">
      <p className="crbt-map-note" dir="auto">{copy.note}</p>
      <div className="crbt-geo-shell">
        <div className="crbt-map-legend">
          <span><i className="crbt-map-swatch is-group"/>{copy.group}</span>
          <span><i className="crbt-map-swatch is-market"/>{copy.markets}</span>
        </div>
        <div className="crbt-geo-grid">
          {mapPanel(regions[0])}
          <div className="crbt-geo-side">
            {mapPanel(regions[1])}
            <section className="crbt-map-companies" id="crbt-map-companies" aria-live="polite">
              <h3><MapPin size={20} aria-hidden="true"/>{countryName(selected)}</h3>
              {selected.companies && <><h4>{copy.group}</h4><ul>{selected.companies.map(name=><li key={name} dir="auto">{name}</li>)}</ul></>}
              {selected.operators && <><h4>{copy.operator}</h4><ul>{selected.operators.map(name=><li key={name} dir="auto">{name}</li>)}</ul></>}
            </section>
          </div>
        </div>
        <p className="crbt-map-credit" dir="auto">{t('Map data: Natural Earth (1:110m)')}</p>
        <div className="crbt-map-country-list">
          {locations.map(location=>(
            <button type="button" key={location.code} aria-pressed={active===location.code}
              className={'crbt-map-country'+(active===location.code?' is-selected':'')}
              aria-controls="crbt-map-companies" onClick={()=>choose(location.code)}>
              <span className={'crbt-map-swatch'+(location.companies?' is-group':' is-market')} aria-hidden="true"/>
              <span dir="auto">{countryName(location)}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
