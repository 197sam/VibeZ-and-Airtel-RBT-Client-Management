import React from 'react';
import { Link } from '../../routing';
import { ArrowRight, BarChart3, Building2, Network, Radio } from 'lucide-react';

/**
 * Interactive orthogonal architecture topology connecting RBT Client Management Core
 * to the primary corporate telecom and RBT service domains.
 */
export const ServiceGatewayDiagram: React.FC = () => {
  const mobileNodes = [
    {
      title: 'Corporate Clients',
      to: '/services#client-administration',
      icon: <Building2 size={16} strokeWidth={1.75} className="text-[var(--color-primary)]" />,
    },
    {
      title: 'RBT Tone Activation',
      to: '/services#rbt-provisioning',
      icon: <Radio size={16} strokeWidth={1.75} className="text-[var(--color-primary)]" />,
    },
    {
      title: 'Telecom Line Routing',
      to: '/services#rbt-provisioning',
      icon: <Network size={16} strokeWidth={1.75} className="text-[var(--color-dark)]" />,
    },
    {
      title: 'Operational Reporting',
      to: '/services#operational-reporting',
      icon: <BarChart3 size={16} strokeWidth={1.75} className="text-[var(--color-primary)]" />,
    },
  ];

  return (
    <div className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white/85 p-6 backdrop-blur-sm sm:p-8">
      <div className="mb-6 flex flex-col justify-between gap-2 border-b border-[var(--color-border)] pb-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold tracking-[0.12em] text-[var(--color-primary)] uppercase">
            System Topology
          </p>
          <h2 className="mt-1 text-base font-semibold text-[var(--color-dark)]">
            RBT Client Management Core Service Gateway Architecture
          </h2>
        </div>
        <span className="text-xs text-[var(--color-text-muted)]">
          Select a node to inspect service scope
        </span>
      </div>

      {/* Desktop / Tablet Connected Node Topology */}
      <div className="relative mx-auto hidden h-[308px] max-w-[540px] sm:block">
        <svg
          viewBox="0 0 520 308"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <path d="M152 132 H228 V49 H288" stroke="#D9E0E6" strokeWidth="1.5" />
          <path d="M152 146 H296" stroke="#D9E0E6" strokeWidth="1.5" />
          <path d="M152 162 H246 V247 H276" stroke="#D9E0E6" strokeWidth="1.5" />
          <path d="M76 176 V224" stroke="#D9E0E6" strokeWidth="1.5" />
          <path d="M404 78 V117" stroke="#D9E0E6" strokeWidth="1.5" />
          <path d="M404 175 V218" stroke="#D9E0E6" strokeWidth="1.5" />

          <circle cx="228" cy="132" r="3.5" fill="#e40000" />
          <circle cx="288" cy="49" r="3" fill="#18252F" />
          <circle cx="296" cy="146" r="3" fill="#e40000" />
          <circle cx="246" cy="162" r="3.5" fill="#e40000" />
          <circle cx="276" cy="247" r="3" fill="#18252F" />
          <circle cx="76" cy="224" r="3" fill="#e40000" />
        </svg>

        {/* Left Hub Anchor */}
        <div className="absolute top-[116px] left-0 w-[152px] rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 shadow-[var(--shadow-xs)]">
          <p className="text-[10px] font-semibold tracking-[0.12em] text-[var(--color-primary)] uppercase">
            RBT Client Management Core
          </p>
          <p className="mt-1 text-xs font-semibold text-[var(--color-dark)]">
            Service Gateway
          </p>
        </div>

        <Link
          to="/services#client-administration"
          className="group absolute top-[20px] right-[16px] flex w-[216px] items-center gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 shadow-[var(--shadow-xs)] transition-all duration-150 hover:border-[var(--color-primary)] hover:shadow-[var(--shadow-sm)]"
        >
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-primary-subtle)] text-[var(--color-primary)]">
            <Building2 size={16} strokeWidth={1.75} aria-hidden="true" />
          </span>
          <span className="text-xs font-semibold text-[var(--color-dark)] group-hover:text-[var(--color-primary)]">
            Corporate Clients
          </span>
        </Link>

        <Link
          to="/services#rbt-provisioning"
          className="group absolute top-[117px] right-0 flex w-[224px] items-center gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 shadow-[var(--shadow-xs)] transition-all duration-150 hover:border-[var(--color-primary)] hover:shadow-[var(--shadow-sm)]"
        >
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-primary-subtle)] text-[var(--color-primary)]">
            <Radio size={16} strokeWidth={1.75} aria-hidden="true" />
          </span>
          <span className="text-xs font-semibold text-[var(--color-dark)] group-hover:text-[var(--color-primary)]">
            RBT Tone Activation
          </span>
        </Link>

        <Link
          to="/services#rbt-provisioning"
          className="group absolute top-[218px] right-[28px] flex w-[216px] items-center gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 shadow-[var(--shadow-xs)] transition-all duration-150 hover:border-[var(--color-primary)] hover:shadow-[var(--shadow-sm)]"
        >
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-background)] text-[var(--color-dark)]">
            <Network size={16} strokeWidth={1.75} aria-hidden="true" />
          </span>
          <span className="text-xs font-semibold text-[var(--color-dark)] group-hover:text-[var(--color-primary)]">
            Telecom Line Routing
          </span>
        </Link>

        <Link
          to="/services#operational-reporting"
          className="group absolute top-[224px] left-[20px] flex w-[204px] items-center gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3 shadow-[var(--shadow-xs)] transition-all duration-150 hover:border-[var(--color-primary)] hover:shadow-[var(--shadow-sm)]"
        >
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-primary-subtle)] text-[var(--color-primary)]">
            <BarChart3 size={16} strokeWidth={1.75} aria-hidden="true" />
          </span>
          <span className="text-xs font-semibold text-[var(--color-dark)] group-hover:text-[var(--color-primary)]">
            Operational Reporting
          </span>
        </Link>
      </div>

      {/* Mobile Compact Node Stack */}
      <div className="grid grid-cols-1 gap-3 sm:hidden">
        {mobileNodes.map((node) => (
          <Link
            key={node.title}
            to={node.to}
            className="flex items-center justify-between rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3.5 shadow-[var(--shadow-xs)]"
          >
            <span className="flex items-center gap-3">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-primary-subtle)]">
                {node.icon}
              </span>
              <span className="text-sm font-semibold text-[var(--color-dark)]">
                {node.title}
              </span>
            </span>
            <ArrowRight size={15} className="text-[var(--color-text-muted)]" aria-hidden="true" />
          </Link>
        ))}
      </div>
    </div>
  );
};
