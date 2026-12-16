export interface ContactInfoItem {
  label: string;
  value: string;
  hrefPrefix?: 'mailto:' | 'tel:';
}

export interface SiteConfig {
  brand: {
    shortName: string;
    fullName: string;
    tagline: string;
    description: string;
  };
  contact: {
    email: string;
    phone: string;
    address: string;
    businessHours: string;
  };
  legal: {
    entityName: string;
  };
}

/**
 * Centralized platform configuration.
 * Supports environment variable overrides (VITE_CONTACT_*) or direct configuration here.
 */
export const siteConfig: SiteConfig = {
  brand: {
    shortName: 'airtel',
    fullName: 'RBT Client Management',
    tagline: 'Enterprise Telecom & RBT Service Portal',
    description:
      'A centralized platform for corporate telecom account administration, Ring Back Tone (RBT) provisioning, and operational reporting.',
  },
  contact: {
    email: import.meta.env.VITE_CONTACT_EMAIL?.trim() ?? '',
    phone: import.meta.env.VITE_CONTACT_PHONE?.trim() ?? '',
    address: import.meta.env.VITE_CONTACT_ADDRESS?.trim() ?? '',
    businessHours: import.meta.env.VITE_CONTACT_HOURS?.trim() ?? '',
  },
  legal: {
    entityName: 'RBT Client Management',
  },
};

export const UNCONFIGURED_LABEL = 'Pending configuration';

export function getContactItems(): ContactInfoItem[] {
  const { email, phone, address, businessHours } = siteConfig.contact;

  return [
    {
      label: 'Email',
      value: email || UNCONFIGURED_LABEL,
      hrefPrefix: email ? 'mailto:' : undefined,
    },
    {
      label: 'Phone',
      value: phone || UNCONFIGURED_LABEL,
      hrefPrefix: phone ? 'tel:' : undefined,
    },
    {
      label: 'Office Address',
      value: address || UNCONFIGURED_LABEL,
    },
    {
      label: 'Business Hours',
      value: businessHours || UNCONFIGURED_LABEL,
    },
  ];
}
