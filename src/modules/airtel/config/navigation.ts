
export interface NavItem {
  label: string;
  to: string;
}

// Primary Navigation
// Home and Contact Us only

export const primaryNavItems: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Contact Us', to: '/contact' },
];

// Authentication Navigation

export const authNavItems: NavItem[] = [
  { label: 'Login', to: '/login' },
  { label: 'Sign Up', to: '/signup' },
];

// Footer Quick Links

export const footerQuickLinks: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Contact Us', to: '/contact' },
];

// Footer Support Links

export const footerSupportLinks: NavItem[] = [
  { label: 'Help Centre', to: '/help' },
  { label: 'Frequently Asked Questions', to: '/faq' },
  { label: 'Contact Support', to: '/contact' },
];

// Footer Legal Links

export const footerLegalLinks: NavItem[] = [
  { label: 'Privacy Policy', to: '/privacy-policy' },
  { label: 'Terms & Conditions', to: '/terms-and-conditions' },
];
