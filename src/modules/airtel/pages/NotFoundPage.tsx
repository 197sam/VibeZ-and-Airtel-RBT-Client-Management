import React from 'react';
import { useLocation } from '../routing';
import { PageLayout } from '../components/layout/PageLayout';
import { Button } from '../components/ui/Button';
import { Section } from '../components/ui/Section';

export const NotFoundPage: React.FC = () => {
  const { pathname } = useLocation();

  return (
    <PageLayout title="Page Not Found">
      <Section surface="canvas">
        <div className="mx-auto max-w-xl rounded-[var(--radius-md)] border border-[var(--color-border)] border-t-2 border-t-[var(--color-primary)] bg-white/88 p-8 shadow-[var(--shadow-xs)] backdrop-blur-sm sm:p-10">
          <p className="text-xs font-semibold tracking-[0.14em] text-[var(--color-primary)] uppercase">
            Error 404
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-[var(--color-text-primary)] sm:text-3xl">
            Page Not Found
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
            The requested route{' '}
            <code className="border border-[var(--color-border)] bg-[var(--color-background)] px-1.5 py-0.5 text-xs text-[var(--color-text-primary)]">
              {pathname}
            </code>{' '}
            could not be located or may have been moved. Return to the main portal or use the
            support links below.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button to="/" variant="primary" size="md">
              Return to Home
            </Button>
            <Button to="/services" variant="secondary" size="md">
              Services
            </Button>
            <Button to="/help" variant="secondary" size="md">
              Help Centre
            </Button>
          </div>
        </div>
      </Section>
    </PageLayout>
  );
};
