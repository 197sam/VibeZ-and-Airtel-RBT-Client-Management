import React, { useState } from 'react';
import { PageHeader } from '../components/layout/PageHeader';
import { PageLayout } from '../components/layout/PageLayout';
import { Button } from '../components/ui/Button';
import { FormField, SelectField } from '../components/ui/FormField';
import { Section } from '../components/ui/Section';
import { getContactItems } from '../config/siteConfig';
import { isValidEmail } from '../utils/validation';

interface ContactFormState {
  fullName: string;
  organization: string;
  email: string;
  category: string;
  subject: string;
  message: string;
}

type ContactFormErrors = Partial<Record<keyof ContactFormState, string>>;

const initialFormState: ContactFormState = {
  fullName: '',
  organization: '',
  email: '',
  category: 'general',
  subject: '',
  message: '',
};

const inquiryCategories = [
  { value: 'general', label: 'General Inquiry' },
  { value: 'onboarding', label: 'Corporate Account Onboarding' },
  { value: 'rbt-service', label: 'RBT Service Administration' },
  { value: 'support', label: 'Portal Support' },
];

export const ContactPage: React.FC = () => {
  const contactItems = getContactItems();
  const [formState, setFormState] = useState<ContactFormState>(initialFormState);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    if (submittedNotice) setSubmittedNotice(false);
  };

  const validate = (): ContactFormErrors => {
    const nextErrors: ContactFormErrors = {};
    if (!formState.fullName.trim()) {
      nextErrors.fullName = 'Full name is required.';
    }
    if (!formState.email.trim()) {
      nextErrors.email = 'Work email is required.';
    } else if (!isValidEmail(formState.email)) {
      nextErrors.email = 'Enter a valid corporate email address.';
    }
    if (!formState.subject.trim()) {
      nextErrors.subject = 'Subject is required.';
    }
    if (!formState.message.trim()) {
      nextErrors.message = 'Please enter your inquiry details.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedNotice(false);
      return;
    }

    setErrors({});
    setSubmittedNotice(true);
    setFormState(initialFormState);
  };

  return (
    <PageLayout title="Contact Us">
      <PageHeader
        eyebrow="Contact"
        title="Contact Us"
        description="Get in touch regarding corporate telecom client management, onboarding inquiries, or portal support."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]}
      />

      <Section surface="canvas">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Configurable Contact Information Panel */}
          <div className="lg:col-span-5">
            <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white/88 p-6 shadow-[var(--shadow-xs)] backdrop-blur-sm sm:p-7">
              <h2 className="text-base font-semibold tracking-[-0.01em] text-[var(--color-text-primary)]">
                Contact Information
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                Direct communication channels for corporate account and support inquiries.
              </p>

              <dl className="mt-6 divide-y divide-[var(--color-border)] border-t border-[var(--color-border)]">
                {contactItems.map((item) => (
                  <div key={item.label} className="py-3.5">
                    <dt className="text-[11px] font-semibold tracking-[0.1em] text-[var(--color-text-muted)] uppercase">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[var(--color-text-primary)]">
                      {item.hrefPrefix ? (
                        <a
                          href={`${item.hrefPrefix}${item.value}`}
                          className="text-[var(--color-primary)] hover:underline"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <span>{item.value}</span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white/88 p-6 shadow-[var(--shadow-xs)] backdrop-blur-sm sm:p-8">
              <h2 className="text-base font-semibold tracking-[-0.01em] text-[var(--color-text-primary)]">
                Send an Inquiry
              </h2>
              <p className="mt-1.5 text-sm text-[var(--color-text-secondary)]">
                Complete the fields below to prepare a corporate inquiry.
              </p>

              {submittedNotice && (
                <div
                  role="status"
                  className="mt-5 border border-[var(--color-primary)] bg-[var(--color-primary-subtle)] px-4 py-3 text-sm text-[var(--color-text-primary)]"
                >
                  Inquiry details validated. Message submission will be enabled once backend
                  messaging services are integrated.
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <FormField
                    id="fullName"
                    label="Full Name"
                    value={formState.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    autoComplete="name"
                    error={errors.fullName}
                  />
                  <FormField
                    id="organization"
                    label="Organization"
                    value={formState.organization}
                    onChange={handleChange}
                    placeholder="Company or entity name"
                    autoComplete="organization"
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <FormField
                    id="email"
                    label="Work Email"
                    type="email"
                    value={formState.email}
                    onChange={handleChange}
                    placeholder="name@company.com"
                    required
                    autoComplete="email"
                    error={errors.email}
                  />
                  <SelectField
                    id="category"
                    label="Inquiry Category"
                    value={formState.category}
                    onChange={handleChange}
                    options={inquiryCategories}
                    required
                  />
                </div>

                <FormField
                  id="subject"
                  label="Subject"
                  value={formState.subject}
                  onChange={handleChange}
                  placeholder="Inquiry topic"
                  required
                  error={errors.subject}
                />

                <FormField
                  id="message"
                  label="Message"
                  value={formState.message}
                  onChange={handleChange}
                  placeholder="Describe your corporate telecom or RBT inquiry"
                  required
                  multiline
                  rows={4}
                  error={errors.message}
                />

                <div className="flex justify-end pt-1">
                  <Button type="submit" variant="primary" size="md">
                    Submit Inquiry
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </Section>
    </PageLayout>
  );
};
