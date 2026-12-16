
import React, { useState } from 'react';

import {
  Building2,
  Mail,
  Phone,
  MapPin,
  Clock,
  Globe,
  MessageCircle,
  Navigation,
  Send,
} from 'lucide-react';

import { PageLayout } from '../components/layout/PageLayout';
import { Container } from '../components/ui/Container';

import { siteConfig } from '../config/siteConfig';

const enquiryTypes = [
  'Corporate RBT Service Enquiry',
  'Tariff and Pricing',
  'Activation and Deactivation',
  'Billing and Subscription',
  'Technical Support',
  'Other Enquiries',
];

const initialForm = {
  fullName: '',
  companyName: '',
  email: '',
  phone: '',
  enquiryType: '',
  message: '',
};

export const ContactPage: React.FC = () => {

  const contact = siteConfig.contact;

  const [form, setForm] = useState(initialForm);

  const [status, setStatus] = useState('');

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement |
      HTMLSelectElement |
      HTMLTextAreaElement
    >
  ) => {

    const { name, value } = event.target;

    setForm(previous => ({
      ...previous,
      [name]: value,
    }));

    setStatus('');
  };

  // CONTACT INFORMATION

  const contactDetails = [
    {
      label: 'Contact Number',
      value: contact.phone,
      icon: Phone,
      href:
        !contact.isSample && contact.phone
          ? `tel:${contact.phone.replace(/\s/g, '')}`
          : '',
    },
    {
      label: 'Email Address',
      value: contact.email,
      icon: Mail,
      href:
        !contact.isSample && contact.email
          ? `mailto:${contact.email}`
          : '',
    },
    {
      label: 'WhatsApp',
      value: 'Chat with our support team',
      icon: MessageCircle,
      href:
        !contact.isSample && contact.whatsapp
          ? `https://wa.me/${contact.whatsapp.replace(/\D/g, '')}`
          : '',
    },
    {
      label: 'Official Website',
      value: 'Visit Airtel Website',
      icon: Globe,
      href:
        !contact.isSample && contact.website
          ? contact.website
          : '',
    },
    {
      label: 'Office Address',
      value: contact.address,
      icon: MapPin,
      href: contact.mapDirectionsUrl,
    },
    {
      label: 'Business Hours',
      value: contact.businessHours,
      icon: Clock,
      href: '',
    },
  ];

  // ENQUIRY SUBMISSION
  // Email application integration.
  // Backend submission can be connected later.

  const handleSubmit = (
    event: React.FormEvent<HTMLFormElement>
  ) => {

    event.preventDefault();

    if (contact.isSample || !contact.email) {

      setStatus(
        'Demo mode: Your enquiry form is valid. Live enquiry submission will be enabled after the official support email is configured.'
      );

      return;
    }

    const subject =
      `Corporate RBT Enquiry - ${form.enquiryType}`;

    const body = `
Full Name: ${form.fullName}
Company Name: ${form.companyName}
Email Address: ${form.email}
Contact Number: ${form.phone}
Enquiry Type: ${form.enquiryType}

Message:
${form.message}
    `.trim();

    window.location.href =
      `mailto:${contact.email}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;

    setStatus(
      'Your email application has been requested to open. Please send your enquiry from there.'
    );
  };

  const inputClass =
    'mt-1.5 min-h-[42px] w-full rounded-md ' +
    'border border-[#d9e0e6] bg-white px-3 py-2 ' +
    'text-sm text-[#18252f] outline-none ' +
    'focus:border-[#e40000] focus:ring-1 ' +
    'focus:ring-[#e40000]';

  const labelClass =
    'text-sm font-medium text-[#18252f]';

  return (

    <PageLayout title="Contact Us">

      <section className="ccm-section">

        <Container className="ccm-responsive-container">

          {/* PAGE HEADING */}

          <div className="ccm-section-heading">

            <h2>Contact Us</h2>

            <div
              className="ccm-title-line ccm-title-line-center"
              aria-hidden="true"
            />

            <p>
              Get in touch with our team for Corporate RBT
              assistance and business enquiries.
            </p>

          </div>

          {/* SAMPLE DATA NOTICE */}

          {contact.isSample && (

            <div className="mx-auto mt-5 max-w-6xl rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">

              Demonstration only. Contact information and
              office location are sample details.

            </div>

          )}

          {/* CONTACT AND ENQUIRY SECTIONS */}

          <div className="mx-auto mt-6 grid max-w-6xl items-start gap-6 lg:grid-cols-2">

            {/* LEFT SIDE - CONTACT INFORMATION */}

            <div className="rounded-lg border border-[#dfe3e8] bg-white p-5 sm:p-7">

              <div className="flex items-center gap-4 border-b border-[#e9ecef] pb-5">

                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-[#fff1f1] text-[#e40000]">

                  <Building2 size={28} />

                </div>

                <div>

                  <h2 className="text-xl font-semibold text-[#18252f]">

                    {contact.operator}

                  </h2>

                  <p className="mt-1 text-sm text-slate-600">

                    {contact.country}

                  </p>

                  <p className="mt-1 text-sm font-medium text-[#e40000]">

                    {contact.department}

                  </p>

                </div>

              </div>

              {/* CONTACT DETAILS */}

              <div className="mt-5 space-y-3">

                {contactDetails.map(detail => {

                  const Icon = detail.icon;

                  const external =
                    detail.href.startsWith('https://');

                  return (

                    <div
                      key={detail.label}
                      className="flex items-start gap-3 rounded-md border border-[#e9ecef] p-3.5"
                    >

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#fff1f1] text-[#e40000]">

                        <Icon size={20} aria-hidden="true" />

                      </div>

                      <div className="min-w-0">

                        <h3 className="text-sm font-semibold text-[#18252f]">

                          {detail.label}

                        </h3>

                        <div className="mt-1.5 break-words text-sm text-slate-600">

                          {detail.href ? (

                            <a
                              href={detail.href}
                              target={
                                external
                                  ? '_blank'
                                  : undefined
                              }
                              rel={
                                external
                                  ? 'noopener noreferrer'
                                  : undefined
                              }
                              className="font-medium text-[#e40000] hover:underline"
                            >

                              {detail.value}

                            </a>

                          ) : (

                            <span>

                              {detail.value || 'To be updated'}

                            </span>

                          )}

                        </div>

                      </div>

                    </div>

                  );
                })}

              </div>

            </div>

            {/* RIGHT SIDE - ENQUIRY FORM */}

            <div className="rounded-lg border border-[#dfe3e8] bg-white p-5 sm:p-7">

              <h2 className="text-xl font-semibold text-[#18252f]">

                Send us a message

              </h2>

              <p className="mt-2 text-sm text-slate-600">

                Complete the form below to contact our
                Corporate RBT support team.

              </p>

              <form
                onSubmit={handleSubmit}
                className="mt-5 space-y-4"
              >

                {/* FULL NAME */}

                <div>

                  <label
                    htmlFor="fullName"
                    className={labelClass}
                  >

                    Full Name
                    <span className="text-[#e40000]"> *</span>

                  </label>

                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    className={inputClass}
                    required
                  />

                </div>

                {/* COMPANY NAME */}

                <div>

                  <label
                    htmlFor="companyName"
                    className={labelClass}
                  >

                    Company Name
                    <span className="text-[#e40000]"> *</span>

                  </label>

                  <input
                    id="companyName"
                    name="companyName"
                    type="text"
                    value={form.companyName}
                    onChange={handleChange}
                    placeholder="Enter company name"
                    autoComplete="organization"
                    className={inputClass}
                    required
                  />

                </div>

                {/* EMAIL ADDRESS */}

                <div>

                  <label
                    htmlFor="email"
                    className={labelClass}
                  >

                    Email Address
                    <span className="text-[#e40000]"> *</span>

                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter your email address"
                    autoComplete="email"
                    className={inputClass}
                    required
                  />

                </div>

                {/* CONTACT NUMBER */}

                <div>

                  <label
                    htmlFor="phone"
                    className={labelClass}
                  >

                    Contact Number
                    <span className="text-[#e40000]"> *</span>

                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Enter number with country code"
                    autoComplete="tel"
                    className={inputClass}
                    required
                  />

                </div>

                {/* ENQUIRY TYPE */}

                <div>

                  <label
                    htmlFor="enquiryType"
                    className={labelClass}
                  >

                    Enquiry Type
                    <span className="text-[#e40000]"> *</span>

                  </label>

                  <select
                    id="enquiryType"
                    name="enquiryType"
                    value={form.enquiryType}
                    onChange={handleChange}
                    className={inputClass}
                    required
                  >

                    <option value="">
                      Select enquiry type
                    </option>

                    {enquiryTypes.map(type => (

                      <option key={type} value={type}>
                        {type}
                      </option>

                    ))}

                  </select>

                </div>

                {/* MESSAGE */}

                <div>

                  <label
                    htmlFor="message"
                    className={labelClass}
                  >

                    Your Message
                    <span className="text-[#e40000]"> *</span>

                  </label>

                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Describe your enquiry..."
                    rows={4}
                    className={`${inputClass} resize-y`}
                    required
                  />

                </div>

                {/* SUBMIT BUTTON */}

                <button
                  type="submit"
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#e40000] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#bd0000]"
                >

                  <Send size={17} />

                  Submit Enquiry

                </button>

                {status && (

                  <div
                    role="status"
                    className="rounded-md border border-[#d9e0e6] bg-[#f5f6f8] p-3 text-sm text-[#18252f]"
                  >

                    {status}

                  </div>

                )}

              </form>

            </div>

          </div>

          {/* OFFICE LOCATION MAP */}

          <div className="mx-auto mt-6 max-w-6xl overflow-hidden rounded-lg border border-[#dfe3e8] bg-white">

            <div className="p-5 sm:p-6">

              <h2 className="text-xl font-semibold text-[#18252f]">

                Our Office Location

              </h2>

              <p className="mt-2 text-sm text-slate-600">

                {contact.isSample
                  ? 'Sample city location — official office location will be updated.'
                  : 'Find our office and get directions.'}

              </p>

            </div>

            {/* INTERACTIVE GOOGLE MAP */}

            <iframe
              title={
                contact.isSample
                  ? 'Sample map of Brazzaville'
                  : 'Airtel Office Location'
              }
              src={contact.mapEmbedUrl}
              width="100%"
              height="350"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />

            {/* ADDRESS AND DIRECTIONS */}

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#e9ecef] p-5">

              <div className="flex items-center gap-3">

                <MapPin
                  size={22}
                  className="shrink-0 text-[#e40000]"
                />

                <div>

                  <p className="text-sm font-semibold text-[#18252f]">

                    {contact.isSample
                      ? 'Sample Location'
                      : 'Office Address'}

                  </p>

                  <p className="mt-1 text-sm text-slate-600">

                    {contact.address}

                  </p>

                </div>

              </div>

              <a
                href={contact.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-[#e40000] px-4 py-2.5 text-sm font-medium text-[#e40000] transition-colors hover:bg-[#fff1f1]"
              >

                <Navigation size={16} />

                Get Directions

              </a>

            </div>

          </div>

        </Container>

      </section>

    </PageLayout>

  );
};
