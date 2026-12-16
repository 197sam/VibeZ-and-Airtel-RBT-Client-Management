import { useEffect } from 'react';
import { siteConfig } from '../config/siteConfig';

/**
 * Sets the browser document title consistently for each route.
 */
export function usePageTitle(pageTitle?: string): void {
  useEffect(() => {
    if (pageTitle) {
      document.title = `${pageTitle} | ${siteConfig.brand.fullName} (${siteConfig.brand.shortName})`;
    } else {
      document.title = `${siteConfig.brand.fullName} | ${siteConfig.brand.shortName}`;
    }
  }, [pageTitle]);
}
