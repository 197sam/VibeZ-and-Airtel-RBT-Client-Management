import React from 'react';
import { Link } from '../../routing';
import { ChevronRight } from 'lucide-react';
import { Container } from '../ui/Container';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs?: BreadcrumbItem[];
}

/**
 * Standardized transparent header band for secondary pages matching the homepage aesthetic.
 */
export const PageHeader: React.FC<PageHeaderProps> = ({
  eyebrow,
  title,
  description,
  breadcrumbs,
}) => {
  return (
    <section className="py-10 sm:py-12 lg:py-14">
      <Container>
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[var(--color-text-muted)]">
              {breadcrumbs.map((crumb, index) => {
                const isLast = index === breadcrumbs.length - 1;
                return (
                  <li key={crumb.label} className="inline-flex items-center gap-1.5">
                    {index > 0 && (
                      <ChevronRight size={13} strokeWidth={1.75} aria-hidden="true" />
                    )}
                    {crumb.to && !isLast ? (
                      <Link
                        to={crumb.to}
                        className="font-medium text-[var(--color-text-secondary)] transition-colors duration-150 hover:text-[var(--color-primary)]"
                      >
                        {crumb.label}
                      </Link>
                    ) : (
                      <span
                        aria-current={isLast ? 'page' : undefined}
                        className="font-medium text-[var(--color-primary)]"
                      >
                        {crumb.label}
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        )}

        <div className="max-w-3xl">
          {eyebrow && (
            <p className="text-xs font-semibold tracking-[0.14em] text-[var(--color-primary)] uppercase">
              {eyebrow}
            </p>
          )}
          <h1 className="mt-2 text-3xl font-bold tracking-[-0.025em] text-[var(--color-dark)] sm:text-4xl">
            {title}
          </h1>
          <div className="mt-3.5 h-[3px] w-12 bg-[var(--color-primary)]" aria-hidden="true" />
          {description && (
            <p className="mt-4 text-base leading-relaxed text-[var(--color-text-secondary)]">
              {description}
            </p>
          )}
        </div>
      </Container>
    </section>
  );
};
