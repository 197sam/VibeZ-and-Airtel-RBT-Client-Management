import { EMAIL_US } from '../config/navigation';
import React from 'react';
import { Link } from '../routing';
import { PageHeader } from '../components/layout/PageHeader';
import { PageLayout } from '../components/layout/PageLayout';
import { Section } from '../components/ui/Section';

const policySections = [
  {
    title: '1. Scope of Policy',
    body: 'This Privacy Policy outlines how RBT Client Management handles organizational and administrator information submitted through the platform.',
  },
  {
    title: '2. Information Collected',
    body: 'Information processed within the portal is limited to authorized corporate contact details, organization identifiers, and service configuration records required for telecom and RBT administration.',
  },
  {
    title: '3. Purpose of Processing',
    body: 'Collected information is used strictly to administer corporate client accounts, coordinate Ring Back Tone (RBT) services, provide operational reporting, and respond to support requests.',
  },
  {
    title: '4. Access Control & Security',
    body: 'Access to corporate records is restricted to authorized personnel subject to organizational governance standards and role-based portal controls.',
  },
  {
    title: '5. Data Retention',
    body: 'Corporate account and service configuration records are retained only as required for operational continuity, auditing, and applicable regulatory obligations.',
  },
  {
    title: '6. Privacy Inquiries',
    body: 'Organizations or authorized representatives seeking clarification regarding data handling practices may contact the platform administrator by email.',
  },
];

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <PageLayout title="Privacy Policy">
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        description="Foundational privacy framework governing corporate client and administrator data within RBT Client Management."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]}
      />

      <Section surface="canvas">
        <div className="mx-auto max-w-3xl">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--color-text-muted)]">
            <span>Document Scope: Baseline Portal Framework</span>
            <Link
              to="/terms-and-conditions"
              className="font-medium text-[var(--color-primary)] hover:underline"
            >
              Read Terms &amp; Conditions
            </Link>
          </div>

          <div className="divide-y divide-[var(--color-border)] rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white/88 shadow-[var(--shadow-xs)] backdrop-blur-sm">
            {policySections.map((section) => (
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
            For privacy-related questions, please select{' '}
            <Link to={EMAIL_US} className="font-medium text-[var(--color-primary)] hover:underline">
              Email Us
            </Link>.
          </p>
        </div>
      </Section>
    </PageLayout>
  );
};
