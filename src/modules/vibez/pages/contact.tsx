import { useState, type FormEvent } from 'react';
import { Building2, Mail, Phone, MessageCircle, Globe, MapPin, Clock3, UserRound, Send, ExternalLink } from 'lucide-react';
import { SiteLayout } from '../components/vibez-site';
import { useErbtLanguage } from '../i18n/Language';
import './contact.css';

const env = import.meta.env;
const contact = {
  name: (env.VITE_ERBT_CONTACT_NAME || '').trim(),
  email: (env.VITE_ERBT_CONTACT_EMAIL || 'info@krishil7.com').trim(),
  phone: (env.VITE_ERBT_CONTACT_PHONE || '+91 98663 15414').trim(),
  whatsapp: (env.VITE_ERBT_CONTACT_WHATSAPP || '').replace(/\D/g, ''),
  website: (env.VITE_ERBT_CONTACT_WEBSITE || 'https://krishil7.com/').trim(),
  address: (env.VITE_ERBT_CONTACT_ADDRESS || '').trim(),
  hours: (env.VITE_ERBT_CONTACT_HOURS || '').trim(),
};
const publishedOfficeArea = 'Punjagutta, Hyderabad – 500082, Telangana, India';
const address = contact.address || publishedOfficeArea;
const mapQuery = encodeURIComponent(address);
const directions = 'https://www.google.com/maps/dir/?api=1&destination=' + mapQuery;

const categories = [
  'Enterprise RBT Service Enquiry',
  'Telecom Operator Partnership',
  'Tariff and Pricing',
  'Corporate Client Onboarding',
  'Technical Support',
  'Other Enquiries',
];

export function ErbtContactPage() {
  const { t } = useErbtLanguage();
  const [status, setStatus] = useState('');
  const details = [
    { label: 'Name', value: contact.name, icon: UserRound, href: '' },
    { label: 'Contact Number', value: contact.phone, icon: Phone, href: contact.phone ? 'tel:' + contact.phone.replace(/[^\d+]/g, '') : '' },
    { label: 'Email Address', value: contact.email, icon: Mail, href: contact.email ? 'mailto:' + contact.email : '' },
    { label: 'WhatsApp', value: contact.whatsapp ? t('Chat with our support team') : '', icon: MessageCircle, href: contact.whatsapp ? 'https://wa.me/' + contact.whatsapp : '' },
    { label: 'Official Website', value: /^https?:\/\//i.test(contact.website) ? contact.website.replace(/^https?:\/\//i, '').replace(/\/$/, '') : '', icon: Globe, href: /^https?:\/\//i.test(contact.website) ? contact.website : '' },
    { label: 'Office Address', value: address, icon: MapPin, href: directions },
    { label: 'Business Hours', value: contact.hours, icon: Clock3, href: '' },
  ];
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (!contact.email) {
      setStatus('Your enquiry is ready. Message delivery will be enabled when the official contact email is configured.');
      return;
    }
    const body = [
      ...['Full Name', 'Company Name', 'Email Address', 'Contact Number', 'Enquiry Type', 'Your Message'].map(label => label + ': ' + String(data.get(label) || '')),
    ].join('\n');
    window.location.href = 'mailto:' + contact.email + '?subject=' + encodeURIComponent('ERBT enquiry: ' + data.get('Enquiry Type')) + '&body=' + encodeURIComponent(body);
    setStatus('Your email draft is ready. Please send it from your email application.');
  }
  return (
    <SiteLayout active="contact">
      <div className="site-container directory-page erbt-contact-page">
        <div className="page-heading">
          <h1>{t('Contact Us')}</h1>
          <p className="page-heading__description">{t('Get in touch with our team for enterprise RBT solutions, business enquiries and technical assistance.')}</p>
        </div>
        <div className="erbt-contact-columns">
          <section className="erbt-contact-card">
            <header className="erbt-contact-card-heading">
              <span className="erbt-contact-icon"><Building2 size={27} aria-hidden="true" /></span>
              <div><h2>Krishil7 Communication &amp; Services</h2><p>{t('Enterprise RBT Support')}</p></div>
            </header>
            <dl className="erbt-contact-details">
              {details.map(({label,value,icon:Icon,href}) => (
                <div className="erbt-contact-detail" key={label}>
                  <span className="erbt-detail-icon"><Icon size={20} aria-hidden="true" /></span>
                  <div>
                    <dt>{t(label)}</dt>
                    <dd>{href ? <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}>{value}</a> : value || t('To be updated')}</dd>
                    {label === 'Office Address' && !contact.address && <small>{t('Office area — exact location to be confirmed')}</small>}
                  </div>
                </div>
              ))}
            </dl>
          </section>
          <section className="erbt-contact-card">
            <h2 className="erbt-contact-heading">{t('Send us a message')}</h2>
            <p className="erbt-contact-description">{t('Complete the form below to contact our enterprise RBT team.')}</p>
            <form className="erbt-enquiry-form" onSubmit={submit} onChange={() => setStatus('')}>
              {[
                ['Full Name','text','name'],
                ['Company Name','text','organization'],
                ['Email Address','email','email'],
                ['Contact Number','tel','tel'],
              ].map(([label,type,autoComplete]) => (
                <label key={label}>{t(label)} <span aria-hidden="true">*</span>
                  <input name={label} type={type} required autoComplete={autoComplete} maxLength={180} />
                </label>
              ))}
              <label className="erbt-form-full">{t('Enquiry Type')} <span aria-hidden="true">*</span>
                <select required name="Enquiry Type" defaultValue=""><option value="" disabled>{t('Select enquiry type')}</option>{categories.map(category => <option key={category} value={category}>{t(category)}</option>)}</select>
              </label>
              <label className="erbt-form-full">{t('Your Message')} <span aria-hidden="true">*</span>
                <textarea name="Your Message" required rows={5} maxLength={3000} />
              </label>
              <div className="erbt-form-full">
                <p className="erbt-contact-description">{t(contact.email ? 'This form opens an email draft for you to send.' : 'Online enquiry delivery is not yet configured.')}</p>
                <button type="submit" className="erbt-contact-action"><Send size={17} aria-hidden="true" />{t('Submit Enquiry')}</button>
                {status && <p className="erbt-contact-status" role="status">{t(status)}</p>}
              </div>
            </form>
          </section>
        </div>
        <section className="erbt-contact-card erbt-office-card">
          <h2 className="erbt-contact-heading">{t('Our Office Location')}</h2>
          {!contact.address && <p className="erbt-contact-description">{t('Map shows the published office area. Exact office location is to be confirmed.')}</p>}
          <iframe title={t('Our Office Location')} src={'https://maps.google.com/maps?q=' + mapQuery + '&output=embed'} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          <div className="erbt-office-bottom">
            <div><MapPin size={21} aria-hidden="true" /><span><strong>{t(contact.address ? 'Office Address' : 'Office area')}</strong><br />{address}</span></div>
            <a href={directions} target="_blank" rel="noopener noreferrer" className="erbt-contact-action">{t('Get Directions')} <ExternalLink size={15} aria-hidden="true" /></a>
          </div>
        </section>
      </div>
    </SiteLayout>
  );
}
