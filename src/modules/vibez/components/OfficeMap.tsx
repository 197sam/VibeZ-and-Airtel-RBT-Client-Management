import { useState } from 'react';
import { MapPin } from 'lucide-react';
import { useErbtLanguage } from '../i18n/Language';
import { indiaCompanies, africaCompanies } from '../data/enterprise';
import mapImage from '../assets/vibez/crbt-office-map.png';
import './office-map.css';

// Country-level representative points, not verified street-address coordinates.
const offices = [
  { code: 'IN', country: 'India', longitude: 79, latitude: 22, companies: indiaCompanies },
  { code: 'KE', country: 'Kenya', longitude: 37.9, latitude: 0.3, companies: [africaCompanies[0]] },
  { code: 'GH', country: 'Ghana', longitude: -1.2, latitude: 7.8, companies: [africaCompanies[1]] },
  { code: 'NG', country: 'Nigeria', longitude: 8, latitude: 9.5, companies: [africaCompanies[2]] },
  { code: 'TZ', country: 'Tanzania', longitude: 34.9, latitude: -6.5, companies: [africaCompanies[3]] },
];

const notes: Record<string,string> = {
  en: 'Select a country to view its group companies. Pins indicate countries, not exact office addresses.',
  fr: 'Sélectionnez un pays pour voir les sociétés du groupe. Les repères indiquent les pays, et non les adresses exactes des bureaux.',
  ar: 'اختر بلداً لعرض شركات المجموعة فيه. تشير العلامات إلى البلدان، وليس إلى العناوين الدقيقة للمكاتب.',
  pt: 'Selecione um país para ver as empresas do grupo. Os marcadores indicam países, não endereços exatos dos escritórios.',
  sw: 'Chagua nchi ili kuona kampuni za kundi. Alama zinaonyesha nchi, si anwani kamili za ofisi.',
  am: 'የቡድኑን ኩባንያዎች ለማየት አገር ይምረጡ። ምልክቶቹ አገራትን እንጂ የቢሮዎችን ትክክለኛ አድራሻ አያመለክቱም።',
  af: 'Kies ’n land om die groep se maatskappye te sien. Merkers dui lande aan, nie presiese kantooradresse nie.',
  zu: 'Khetha izwe ukuze ubone izinkampani zeqembu. Izimpawu zibonisa amazwe, hhayi amakheli aqondile amahhovisi.',
  so: 'Dooro waddan si aad u aragto shirkadaha kooxda. Calaamaduhu waxay muujinayaan waddamada, ee ma aha cinwaannada saxda ah ee xafiisyada.',
  ha: 'Zaɓi ƙasa don ganin kamfanonin rukunin. Alamomin suna nuna ƙasashe, ba ainihin adireshin ofisoshi ba.',
  yo: 'Yan orílẹ̀-èdè kan láti wo àwọn ilé-iṣẹ́ ẹgbẹ́. Àwọn àmì ń tọ́ka sí orílẹ̀-èdè, kì í ṣe àdírẹ́sì ọ́fíìsì gan-an.',
  ig: 'Họrọ obodo ka ị hụ ụlọ ọrụ ndị otu ahụ. Akara ndị ahụ na-egosi obodo, ọ bụghị adreesị ụlọ ọrụ kpọmkwem.',
  ln: 'Poná ekólo mpo na komona bakompanyi ya lisangá. Bilembo ezali kolakisa bikólo, kasi ezali te baadrɛsi ya babiro.',
  pcm: 'Choose country to see the group companies. The pins show countries, no be the exact office address.',
};

export function OfficeMap() {
  const { lang, t } = useErbtLanguage();
  const [active, setActive] = useState(0);
  const selected = offices[active];
  const countryName = (office: typeof selected) => {
    try { return new Intl.DisplayNames([lang], { type: 'region' }).of(office.code) || t(office.country); }
    catch { return t(office.country); }
  };

  return (
    <div className="crbt-office-map">
      <p className="crbt-map-note">{notes[lang] || notes.en}</p>
      <div className="crbt-map-layout">
        <div className="crbt-map-visual">
          <div className="crbt-map-stage" dir="ltr">
            <img src={mapImage} alt="" width={1512} height={972} loading="lazy" />
            {offices.map((office, index) => (
              <button
                key={office.code}
                className={'crbt-map-pin' + (index === active ? ' is-selected' : '')}
                style={{ left: ((office.longitude + 23) / 126 * 100) + '%', top: ((42 - office.latitude) / 81 * 100) + '%' }}
                type="button"
                title={countryName(office)}
                aria-label={countryName(office)}
                aria-pressed={index === active}
                aria-controls="crbt-map-companies"
                onClick={() => setActive(index)}
              >{index + 1}</button>
            ))}
          </div>
          <p className="crbt-map-credit" dir="ltr">Map data: Natural Earth (1:110m)</p>
        </div>
        <div className="crbt-map-sidebar">
          <div className="crbt-map-country-list">
            {offices.map((office, index) => (
              <button type="button" key={office.code} aria-pressed={index === active}
                className={'crbt-map-country' + (index === active ? ' is-selected' : '')}
                aria-controls="crbt-map-companies" onClick={() => setActive(index)}>
                <span className="crbt-map-index">{index + 1}</span>
                <span>{countryName(office)}</span>
              </button>
            ))}
          </div>
          <section className="crbt-map-companies" id="crbt-map-companies" aria-live="polite">
            <h3><MapPin size={20} aria-hidden="true" />{countryName(selected)}</h3>
            <ul>{selected.companies.map(name => <li key={name} dir="auto">{name}</li>)}</ul>
          </section>
        </div>
      </div>
    </div>
  );
}
