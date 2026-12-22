import { useState, type FormEvent } from 'react';
import { Send } from 'lucide-react';
import { SiteLayout } from '../components/vibez-site';
import { useErbtLanguage } from '../i18n/Language';
import './contact.css';

const email = (import.meta.env.VITE_ERBT_CONTACT_EMAIL || 'info@krishil7.com').trim();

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
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (!email) {
      setStatus('Your enquiry is ready. Message delivery will be enabled when the official contact email is configured.');
      return;
    }
    const body = ['Full Name', 'Company Name', 'Email Address', 'Contact Number', 'Enquiry Type', 'Your Message']
      .map(label => label + ': ' + String(data.get(label) || '')).join('\n');
    window.location.href = 'mailto:' + email + '?subject=' + encodeURIComponent('ERBT enquiry: ' + data.get('Enquiry Type')) + '&body=' + encodeURIComponent(body);
    setStatus('Your email draft is ready. Please send it from your email application.');
  }
  return (
    <SiteLayout active="contact">
      <div className="site-container directory-page erbt-contact-page">
        <div className="page-heading">
          <h1 id="contact-form-title">{t('Contact Us')}</h1>
        </div>
        <section className="erbt-contact-card erbt-contact-form-card" aria-labelledby="contact-form-title">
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
              <p className="erbt-contact-description">{t(email ? 'This form opens an email draft for you to send.' : 'Online enquiry delivery is not yet configured.')}</p>
              <button type="submit" className="erbt-contact-action"><Send size={17} aria-hidden="true" />{t('Submit Enquiry')}</button>
              {status && <p className="erbt-contact-status" role="status">{t(status)}</p>}
            </div>
          </form>
        </section>
      </div>
    </SiteLayout>
  );
}
