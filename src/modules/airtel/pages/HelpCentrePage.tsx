import React from 'react';
import { Link } from '../routing';
import { ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/layout/PageHeader';
import { PageLayout } from '../components/layout/PageLayout';
import { Section } from '../components/ui/Section';

const helpTopics = [
  {
    title: 'Account & Portal Access',
    description:
      'Guidance on corporate administrator registration, credential management, and password recovery.',
    to: '/faq',
    linkLabel: 'View access questions',
  },
  {
    title: 'Corporate Client & RBT Services',
    description:
      'Reference overview covering corporate client record administration and RBT service provisioning.',
    to: '/services',
    linkLabel: 'Explore platform services',
  },
  {
    title: 'Direct Support Inquiries',
    description:
      'Submit an operational or onboarding inquiry through the platform contact page.',
    to: '/contact',
    linkLabel: 'Contact support',
  },
];

const quickDirectory = [
  { label: 'Login to Portal', to: '/login' },
  { label: 'Create Corporate Account', to: '/signup' },
  { label: 'Reset Password', to: '/forgot-password' },
  { label: 'Frequently Asked Questions', to: '/faq' },
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms & Conditions', to: '/terms-and-conditions' },
];

export const HelpCentrePage: React.FC = () => {
  return (
    <PageLayout title="Help Centre">
      <PageHeader
        eyebrow="Support"
        title="Help Centre"
        description="Structured support resources for RBT Client Management administrators and authorized personnel."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Help Centre' }]}
      />

      <Section surface="canvas">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {helpTopics.map((topic) => (
            <div
              key={topic.title}
              className="flex flex-col justify-between rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white/88 p-6 shadow-[var(--shadow-xs)] backdrop-blur-sm"
            >
              <div>
                <h2 className="text-base font-semibold text-[var(--color-text-primary)]">
                  {topic.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  {topic.description}
                </p>
              </div>
              <div className="mt-6 border-t border-[var(--color-border)] pt-4">
                <Link
                  to={topic.to}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-primary)] hover:underline"
                >
                  <span>{topic.linkLabel}</span>
                  <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Portal Reference Directory */}
        <div className="mt-10 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white/88 p-6 shadow-[var(--shadow-xs)] backdrop-blur-sm sm:p-7">
          <h2 className="text-sm font-semibold tracking-[0.06em] text-[var(--color-text-primary)] uppercase">
            Quick Navigation Directory
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {quickDirectory.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="flex min-h-[44px] items-center justify-between rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-white/75 px-4 py-2.5 text-sm font-medium text-[var(--color-text-primary)] transition-colors duration-150 hover:border-[var(--color-primary)] hover:bg-[var(--color-primary-subtle)] hover:text-[var(--color-primary)]"
              >
                <span>{item.label}</span>
                <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </Section>
    </PageLayout>
  );
};
