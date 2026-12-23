import { EMAIL_US } from '../config/navigation';
import React from 'react';
import { BarChart3, Building2, Radio } from 'lucide-react';
import { PageHeader } from '../components/layout/PageHeader';
import { PageLayout } from '../components/layout/PageLayout';
import { ServiceGatewayDiagram } from '../components/sections/ServiceGatewayDiagram';
import { Button } from '../components/ui/Button';
import { Section } from '../components/ui/Section';
import { SESSION } from '../utils/localAuth';

const serviceAreas = [
  {
    id: 'client-administration',
    code: 'SERVICE 01',
    title: 'Corporate Client Administration',
    description:
      'Structured onboarding and maintenance of corporate telecom accounts, authorized representatives, and organization-level service parameters.',
    points: [
      'Organization profile and contact registry',
      'Role-aligned administrative access',
      'Consistent account lifecycle records',
    ],
    intendedRole: 'Corporate Account Administrators',
    icon: <Building2 size={18} strokeWidth={1.75} className="text-[var(--color-primary)]" />,
  },
  {
    id: 'rbt-provisioning',
    code: 'SERVICE 02',
    title: 'RBT Service Provisioning',
    description:
      'Coordinated management of corporate Ring Back Tone (RBT) configurations across designated enterprise telecom numbers.',
    points: [
      'Structured RBT activation and deactivation workflows',
      'Standardized corporate audio tone assignment',
      'Service status tracking per subscriber line',
    ],
    intendedRole: 'Telecom Service Coordinators',
    icon: <Radio size={18} strokeWidth={1.75} className="text-[var(--color-primary)]" />,
  },
  {
    id: 'operational-reporting',
    code: 'SERVICE 03',
    title: 'Operational Reporting',
    description:
      'Clear, traceable reporting of service configurations, activation history, and corporate account summaries for internal governance.',
    points: [
      'Consolidated service activity summaries',
      'Account-level configuration visibility',
      'Structured records for administrative review',
    ],
    intendedRole: 'Operations & Compliance Oversight',
    icon: <BarChart3 size={18} strokeWidth={1.75} className="text-[var(--color-primary)]" />,
  },
];

export const ServicesPage: React.FC = () => {
  const signedIn = !!sessionStorage.getItem(SESSION);
  return (
    <PageLayout title="Services">
      <PageHeader
        eyebrow="Platform Services"
        title="Corporate Telecom & RBT Services"
        description="An overview of the core service areas supported by the RBT Client Management platform."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
      />

      <Section surface="canvas">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {serviceAreas.map((service) => (
            <article
              key={service.code}
              id={service.id}
              className="scroll-mt-24 flex flex-col justify-between rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white/88 p-6 shadow-[var(--shadow-xs)] backdrop-blur-sm transition-all duration-150 hover:border-[var(--color-primary)] hover:bg-white sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-4">
                  <span className="text-[11px] font-semibold tracking-[0.12em] text-[var(--color-primary)] uppercase">
                    {service.code}
                  </span>
                  <span aria-hidden="true">{service.icon}</span>
                </div>
                <h2 className="mt-5 text-lg font-semibold tracking-[-0.01em] text-[var(--color-text-primary)]">
                  {service.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  {service.description}
                </p>
                <ul className="mt-5 space-y-2 border-t border-[var(--color-border)] pt-4">
                  {service.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-[13px] text-[var(--color-text-secondary)]"
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[var(--color-primary)]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        {/* RBT Client Management Core Service Gateway Topology */}
        <div className="mt-10">
          <ServiceGatewayDiagram />
        </div>

        {/* Service Domain Reference Matrix */}
        <div className="mt-10 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white/88 backdrop-blur-sm">
          <div className="border-b border-[var(--color-border)] px-6 py-4">
            <h2 className="text-sm font-semibold tracking-[0.04em] text-[var(--color-text-primary)] uppercase">
              Service Domain Summary
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border)] bg-white/60 text-xs font-semibold tracking-[0.06em] text-[var(--color-text-muted)] uppercase">
                  <th className="px-6 py-3.5">Code</th>
                  <th className="px-6 py-3.5">Service Domain</th>
                  <th className="px-6 py-3.5">Primary Focus</th>
                  <th className="px-6 py-3.5">Intended Role</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {serviceAreas.map((service) => (
                  <tr key={service.id} className="hover:bg-white/70">
                    <td className="px-6 py-4 text-xs font-semibold text-[var(--color-primary)] whitespace-nowrap">
                      {service.code}
                    </td>
                    <td className="px-6 py-4 font-medium text-[var(--color-text-primary)]">
                      {service.title}
                    </td>
                    <td className="px-6 py-4 text-[var(--color-text-secondary)]">
                      {service.points[0]}
                    </td>
                    <td className="px-6 py-4 text-[var(--color-text-secondary)] whitespace-nowrap">
                      {service.intendedRole}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white/88 p-6 backdrop-blur-sm sm:flex-row sm:items-center">
          <div>
            <h2 className="text-base font-semibold text-[var(--color-text-primary)]">
              Need assistance with corporate service onboarding?
            </h2>
            <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
              Email our support team or log in with your assigned credentials.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button to={EMAIL_US} variant="secondary" size="md">
              Email Us
            </Button>
            <Button
  to={signedIn ? "/workspace" : "/login"}
  variant="primary"
  size="md"
>
  {signedIn ? "Open Workspace" : "Get Started"}
</Button>
          </div>
        </div>
      </Section>
    </PageLayout>
  );
};
