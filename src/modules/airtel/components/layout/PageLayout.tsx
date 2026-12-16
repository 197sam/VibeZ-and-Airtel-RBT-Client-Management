
import React, { useEffect } from 'react';
import { Link, useLocation } from '../../routing';
import { usePageTitle } from '../../hooks/usePageTitle';
import { primaryNavItems } from '../../config/navigation';
import { Footer } from './Footer';
import { Header } from './Header';

interface PageLayoutProps {
  title?: string;
  children: React.ReactNode;
}

/**
 * Primary page shell with shared header,
 * footer and updated public page navigation.
 */

export const PageLayout: React.FC<PageLayoutProps> = ({
  title,
  children,
}) => {
  const { pathname } = useLocation();

  usePageTitle(title);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // Updated public navigation

  const publicPages = primaryNavItems.filter(
    (item) => item.to === '/' || item.to === '/contact'
  );

  const publicIndex = publicPages.findIndex(
    (item) => item.to === pathname
  );

  const isHome = pathname === '/';

  const isWorkspace = pathname.startsWith('/workspace');

  const previousPage =
    publicIndex > 0
      ? publicPages[publicIndex - 1]
      : pathname === '/forgot-password'
        ? { label: 'Login', to: '/login' }
        : { label: 'Home', to: '/' };

  const nextPage =
    publicIndex >= 0 &&
    publicIndex < publicPages.length - 1
      ? publicPages[publicIndex + 1]
      : pathname === '/contact'
        ? { label: 'Login', to: '/login' }
        : null;

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-background)] text-[var(--color-text-primary)]">

      {/* Accessibility */}

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[var(--radius-sm)] focus:bg-[var(--color-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      {/* Existing Header */}

      <Header />

      {/* Back to VibeZ */}

      <div className="mx-auto w-full max-w-[1280px] px-5 pt-3">

        <a
          href="/"
          className="text-sm font-medium text-[#e40000] hover:underline"
        >
          ← Back to VibeZ
        </a>

      </div>

      {/* Main Content */}

      <main
        id="main-content"
        className="relative flex-1 min-w-0 bg-[var(--color-background)]"
      >

        <div className="relative z-10">

          {/* Updated Previous and Next Navigation */}

          {!isHome && !isWorkspace && (

            <nav
              aria-label="Page navigation"
              className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3 px-5 pt-5 text-sm font-medium text-[#e40000]"
            >

              {/* Previous Page */}

              <Link to={previousPage.to}>

                ← {previousPage.label}

              </Link>

              {/* Next Page */}

              {nextPage && (

                <Link to={nextPage.to}>

                  {nextPage.label} →

                </Link>

              )}

            </nav>

          )}

          {/* Existing Page Content */}

          {children}

        </div>

      </main>

      {/* Existing Footer */}

      <Footer className="relative z-10" />

    </div>
  );
};
