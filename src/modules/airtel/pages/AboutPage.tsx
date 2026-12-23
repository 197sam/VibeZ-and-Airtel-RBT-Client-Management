import { EMAIL_US } from '../config/navigation';
import React from 'react';
import { PageHeader } from '../components/layout/PageHeader';
import { PageLayout } from '../components/layout/PageLayout';
import { Button } from '../components/ui/Button';
import { Section } from '../components/ui/Section';

const principles = [
  {
    code: '01',
    title: 'Centralized Corporate Governance',
    description:
      'Designed around structured account ownership so telecom administrators can oversee corporate client records without fragmented tools.',
  },
  {
    code: '02',
    title: 'Consistent RBT Service Control',
    description:
      'Supports standardized Ring Back Tone (RBT) administration aligned with corporate branding and telecom carrier workflows.',
  },
  {
    code: '03',
    title: 'Audit-Ready Operational Clarity',
    description:
      'Built to provide clear visibility into account configurations, service states, and reporting records.',
  },
];

const audiences = [
  {
    title: 'Telecom Service Administrators',
    description:
      'Coordinate corporate client onboarding, account updates, and RBT provisioning across organizational subscriber groups.',
  },
  {
    title: 'Enterprise Account Representatives',
    description:
      'Maintain accurate business details, designated contacts, and authorized corporate caller tone assignments.',
  },
  {
    title: 'Operations & Reporting Teams',
    description:
      'Review service status summaries, monthly usage records, and historical configuration changes.',
  },
];

export const AboutPage: React.FC = () => {
  return (
    <PageLayout title="About Us">
      <PageHeader
        eyebrow="About RBT Client Management"
        title="About RBT Client Management"
        description="RBT Client Management is a dedicated web portal designed to streamline corporate telecom administration and Ring Back Tone (RBT) service operations."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
      />

      <Section surface="canvas">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-xl font-semibold tracking-[-0.015em] text-[var(--color-text-primary)]">
              Platform Purpose
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
              Organizations operating corporate telecom services require dependable tooling to
              register client accounts, coordinate RBT tone assignments, and maintain accurate
              service records. RBT Client Management provides a unified interface built specifically for these
              administrative workflows.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button to="/services" variant="primary" size="md">
                Explore Services
              </Button>
              <Button to={EMAIL_US} variant="secondary" size="md">
                Email Us
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-[var(--color-border)] rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white/88 backdrop-blur-sm">
              {principles.map((item) => (
                <div key={item.code} className="flex gap-5 p-6">
                  <span className="text-xs font-semibold tracking-[0.12em] text-[var(--color-primary)]">
                    {item.code}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-[var(--color-text-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section surface="white">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.12em] text-[var(--color-primary)] uppercase">
            Operational Scope
          </p>
          <h2 className="mt-2 text-xl font-semibold tracking-[-0.015em] text-[var(--color-text-primary)]">
            Who the Platform Serves
          </h2>
        </div>

        <div className="mt-6 grid grid-cols-1 divide-y divide-[var(--color-border)] rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white/88 backdrop-blur-sm md:grid-cols-3 md:divide-x md:divide-y-0">
          {audiences.map((audience) => (
            <div key={audience.title} className="p-6">
              <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">
                {audience.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                {audience.description}
              </p>
            </div>
          ))}
        </div>
      </Section>
    </PageLayout>
  );
};
