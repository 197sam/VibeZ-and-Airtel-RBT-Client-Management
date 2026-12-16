
import React from 'react';
import { Link } from '../../routing';
import {
  footerLegalLinks,
  footerQuickLinks,
  footerSupportLinks,
} from '../../config/navigation';
import {
  getContactItems,
  siteConfig,
} from '../../config/siteConfig';
import { BrandMark } from '../brand/BrandMark';
import { Container } from '../ui/Container';

interface FooterProps {
  className?: string;
}

// Quick Links - Home and Contact Us only

const updatedFooterQuickLinks = footerQuickLinks.filter(
  (item) => item.to === '/' || item.to === '/contact'
);

/**
 * Four-column structured corporate footer
 * with operator contact details and legal links.
 */

export const Footer: React.FC<FooterProps> = ({
  className = '',
}) => {
  const currentYear = new Date().getFullYear();

  const contactItems = getContactItems();

  return (
    <footer
      className={`border-t border-[var(--color-border)] bg-[var(--color-dark)] text-white ${className}`}
    >
      <Container className="py-8 sm:py-10">

        <div className="ccm-footer-grid grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">

          {/* Column 1: Company Branding */}

          <div className="lg:col-span-4">

            <Link
              to="/"
              className="inline-flex items-center rounded-[var(--radius-xs)] focus-visible:outline-2"
            >
              <BrandMark variant="dark" />
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#CBD5DF]">
              {siteConfig.brand.description}
            </p>

          </div>

          {/* Column 2: Quick Links */}

          <div className="lg:col-span-2">

            <h2 className="text-xs font-semibold tracking-[0.12em] text-[#DCE4EC] uppercase">
              Quick Links
            </h2>

            <ul className="mt-4 space-y-1">

              {updatedFooterQuickLinks.map((item) => (

                <li key={item.to}>

                  <Link
                    to={item.to}
                    className="inline-flex min-h-[36px] items-center py-1 text-sm text-[#DCE4EC] transition-colors duration-150 hover:text-white"
                  >
                    {item.label}
                  </Link>

                </li>

              ))}

            </ul>

          </div>

          {/* Column 3: Support */}

          <div className="lg:col-span-3">

            <h2 className="text-xs font-semibold tracking-[0.12em] text-[#DCE4EC] uppercase">
              Support
            </h2>

            <ul className="mt-4 space-y-1">

              {footerSupportLinks.map((item) => (

                <li key={item.label}>

                  <Link
                    to={item.to}
                    className="inline-flex min-h-[36px] items-center py-1 text-sm text-[#DCE4EC] transition-colors duration-150 hover:text-white"
                  >
                    {item.label}
                  </Link>

                </li>

              ))}

            </ul>

          </div>

          {/* Column 4: Contact Information */}

          <div className="lg:col-span-3">

            <h2 className="text-xs font-semibold tracking-[0.12em] text-[#DCE4EC] uppercase">
              Contact Information
            </h2>

            <dl className="mt-4 space-y-3 text-sm">

              {contactItems.map((item) => (

                <div key={item.label}>

                  <dt className="text-[11px] font-medium tracking-[0.06em] text-[#DCE4EC] uppercase">
                    {item.label}
                  </dt>

                  <dd className="mt-0.5 text-[#DCE4EC]">

                    {item.hrefPrefix ? (

                      <a
                        href={`${item.hrefPrefix}${item.value}`}
                        className="transition-colors duration-150 hover:text-white"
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

      </Container>

      {/* Bottom Legal Bar */}

      <div className="border-t border-[#2A3B48]">

        <Container className="py-5">

          <div className="flex flex-col items-start justify-between gap-3 text-[13px] text-[#DCE4EC] sm:flex-row sm:items-center">

            <p>
              &copy; {currentYear}{' '}
              {siteConfig.legal.entityName}.
              All rights reserved.
            </p>

            <div className="flex flex-wrap items-center gap-6">

              {footerLegalLinks.map((item) => (

                <Link
                  key={item.to}
                  to={item.to}
                  className="transition-colors duration-150 hover:text-white"
                >
                  {item.label}
                </Link>

              ))}

            </div>

          </div>

        </Container>

      </div>

    </footer>
  );
};
