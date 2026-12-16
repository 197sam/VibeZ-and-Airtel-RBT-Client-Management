export interface NavItem {
  label: string;
  to: string;
}

export const primaryNavItems: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Contact Us', to: '/contact' },
];

export const authNavItems: NavItem[] = [
  { label: 'Login', to: '/login' },
  { label: 'Sign Up', to: '/signup' },
];

export const footerQuickLinks: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Contact Us', to: '/contact' },
];

export const footerSupportLinks: NavItem[] = [
  { label: 'Help Centre', to: '/help' },
  { label: 'Frequently Asked Questions', to: '/faq' },
  { label: 'Contact Support', to: '/contact' },
];

export const footerLegalLinks: NavItem[] = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms & Conditions', to: '/terms-and-conditions' },
];
