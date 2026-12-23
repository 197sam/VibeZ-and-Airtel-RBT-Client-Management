import { EMAIL_US } from '../config/navigation';
import React from 'react';
import { Link } from '../routing';
import { PageHeader } from '../components/layout/PageHeader';
import { PageLayout } from '../components/layout/PageLayout';
import { Section } from '../components/ui/Section';

const termsSections = [
  {
    title: '1. Platform Usage',
    body: 'Access to the RBT Client Management portal is restricted to authorized corporate representatives for legitimate telecom account and RBT service administration.',
  },
  {
    title: '2. Account Responsibility',
    body: 'Organizations and their designated administrators are responsible for maintaining accurate account information and safeguarding portal access credentials.',
  },
  {
    title: '3. Service Administration',
    body: 'Ring Back Tone (RBT) provisioning and corporate client configurations are subject to applicable telecom carrier policies and organizational service agreements.',
  },
  {
    title: '4. Acceptable Use',
    body: 'Users shall not attempt unauthorized access, interfere with portal operations, or submit unverified subscriber modifications outside approved corporate scope.',
  },
  {
    title: '5. Service Availability',
    body: 'Portal features are maintained in alignment with scheduled operational updates and carrier integration standards.',
  },
  {
    title: '6. Policy Updates',
    body: 'These Terms & Conditions establish the foundational portal governance framework and may be updated as platform capabilities and operational requirements evolve.',
  },
];

export const TermsPage: React.FC = () => {
  return (
    <PageLayout title="Terms & Conditions">
      <PageHeader
        eyebrow="Legal"
        title="Terms & Conditions"
        description="Foundational terms governing authorized use of the RBT Client Management platform."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Terms & Conditions' }]}
      />

      <Section surface="canvas">
        <div className="mx-auto max-w-3xl">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--color-text-muted)]">
            <span>Document Scope: Baseline Portal Framework</span>
            <Link
              to="/privacy-policy"
              className="font-medium text-[var(--color-primary)] hover:underline"
            >
              Read Privacy Policy
            </Link>
          </div>

          <div className="divide-y divide-[var(--color-border)] rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white/88 shadow-[var(--shadow-xs)] backdrop-blur-sm">
            {termsSections.map((section) => (
              <article key={section.title} className="p-6 sm:p-7">
                <h2 className="text-base font-semibold text-[var(--color-text-primary)]">
                  {section.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  {section.body}
                </p>
              </article>
            ))}
          </div>

          <p className="mt-6 text-sm text-[var(--color-text-secondary)]">
            For questions regarding these terms, select{' '}
            <Link to={EMAIL_US} className="font-medium text-[var(--color-primary)] hover:underline">
              Email Us
            </Link>.
          </p>
        </div>
      </Section>
    </PageLayout>
  );
};
