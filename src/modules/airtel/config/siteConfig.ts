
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
    operator: string;
    country: string;
    department: string;
    email: string;
    phone: string;
    whatsapp: string;
    website: string;
    address: string;
    businessHours: string;
    mapEmbedUrl: string;
    mapDirectionsUrl: string;
    isSample: boolean;
  };

  legal: {
    entityName: string;
  };
}

export const siteConfig: SiteConfig = {

  brand: {
    shortName: 'airtel',
    fullName: 'RBT Client Management',
    tagline: 'RBT Corporate Management System',

    description:
      'A centralized corporate Ring Back Tone (RBT) management platform that enables businesses to deliver branded caller tunes, manage corporate RBT services, enhance customer engagement, and access operational reports.',
  },

  // SAMPLE CONTACT INFORMATION
  // Replace these details with official information later.

  contact: {
    operator: 'Airtel',

    country: 'Congo-Brazzaville',

    department: 'Corporate RBT Support',

    email:
      import.meta.env.VITE_CONTACT_EMAIL?.trim() ||
      'support@airtel.example',

    phone:
      import.meta.env.VITE_CONTACT_PHONE?.trim() ||
      '+242 XX XXX XXXX',

    whatsapp:
      import.meta.env.VITE_CONTACT_WHATSAPP?.trim() || '',

    website:
      import.meta.env.VITE_CONTACT_WEBSITE?.trim() || '',

    address:
      import.meta.env.VITE_CONTACT_ADDRESS?.trim() ||
      'Brazzaville, Republic of the Congo',

    businessHours:
      import.meta.env.VITE_CONTACT_HOURS?.trim() ||
      'Monday – Friday, 9:00 AM – 5:00 PM',

    mapEmbedUrl:
      import.meta.env.VITE_CONTACT_MAP_EMBED?.trim() ||
      'https://maps.google.com/maps?q=Brazzaville%2C%20Republic%20of%20the%20Congo&t=&z=13&ie=UTF8&iwloc=&output=embed',

    mapDirectionsUrl:
      import.meta.env.VITE_CONTACT_MAP_DIRECTIONS?.trim() ||
      'https://www.google.com/maps/dir/?api=1&destination=Brazzaville%2C%20Republic%20of%20the%20Congo',

    isSample:
      import.meta.env.VITE_CONTACT_IS_SAMPLE !== 'false',
  },

  legal: {
    entityName: 'RBT Client Management',
  },
};

export const UNCONFIGURED_LABEL = 'To be updated';

export function getContactItems(): ContactInfoItem[] {

  const {
    email,
    phone,
    address,
    businessHours,
    isSample,
  } = siteConfig.contact;

  return [
    {
      label: 'Email',
      value: email || UNCONFIGURED_LABEL,
      hrefPrefix:
        email && !isSample ? 'mailto:' : undefined,
    },
    {
      label: 'Phone',
      value: phone || UNCONFIGURED_LABEL,
      hrefPrefix:
        phone && !isSample ? 'tel:' : undefined,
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
