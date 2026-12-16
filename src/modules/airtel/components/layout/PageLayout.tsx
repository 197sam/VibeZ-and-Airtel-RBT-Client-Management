import React, { useEffect } from 'react';
import { Link, useLocation } from '../../routing';
import { usePageTitle } from '../../hooks/usePageTitle';
import { Footer } from './Footer';
import { Header } from './Header';

interface PageLayoutProps {
  title?: string;
  children: React.ReactNode;
}

/**
 * Primary page shell with a neutral corporate background, accessible landmarks,
 * and a shared header and footer across all routes.
 */
export const PageLayout: React.FC<PageLayoutProps> = ({ title, children }) => {
  const { pathname } = useLocation();
  usePageTitle(title);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const isHome = pathname === '/';
  const publicPages = ['/', '/about', '/services', '/contact'];
  const publicIndex = publicPages.indexOf(pathname);
  const labels = ['Home', 'About Us', 'Services', 'Contact Us'];

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-background)] text-[var(--color-text-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[var(--radius-sm)] focus:bg-[var(--color-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <Header />
      <div className="mx-auto w-full max-w-[1280px] px-5 pt-3"><a href="/" className="text-sm font-medium text-[#e40000] hover:underline">← Back to VibeZ</a></div>

      <main
        id="main-content"
        className="relative flex-1 min-w-0 bg-[var(--color-background)]"
      >
        <div className="relative z-10">{!isHome && !pathname.startsWith('/workspace') && <nav aria-label="Page navigation" className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3 px-5 pt-5 text-sm font-medium text-[#e40000]"><Link to={publicIndex>0?publicPages[publicIndex-1]:pathname==='/forgot-password'?'/login':'/'}>← {publicIndex>0?labels[publicIndex-1]:pathname==='/forgot-password'?'Login':'Home'}</Link>{publicIndex>=0&&publicIndex<publicPages.length-1?<Link to={publicPages[publicIndex+1]}>{labels[publicIndex+1]} →</Link>:publicIndex===3?<Link to="/login">Login →</Link>:null}</nav>}{children}</div>
      </main>

      <Footer className="relative z-10" />
    </div>
  );
};
