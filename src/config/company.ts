export const COMPANY_CONFIG = {
  legalName: 'Dansco Building Construction Company Ltd',
  brandName: 'DANSCO',
  slogan: 'Strong Foundations. Lasting Structures.',
  establishedYear: '1999',
  establishedNote:
    'Established year listed in public business directory records; requires owner confirmation prior to official publication.',
  industry: 'Building construction and civil engineering',
  location: 'Madina, Adenta, Accra, Ghana',
  regionCountry: 'Greater Accra Region, Ghana',
  telephoneDisplay: '+233 54 711 6026',
  telephoneHref: 'tel:+233547116026',
  whatsappDisplay: '+233 55 261 9507',
  whatsappNumber: '233552619507',
  whatsappBaseUrl: 'https://wa.me/233552619507',
  directoryReferenceUrl:
    'https://www.ghanayello.com/company/58070/DANSCO_BUILDING_CONSTRUCTION_COMPANY_LTD',
  mapsAreaSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Madina+Adenta+Accra+Ghana',
  demoMode: true,
  reportedActivities: [
    'Residential houses',
    'Luxury mansions',
    'Office buildings',
  ],
  reportedAreas: [
    {
      name: 'Accra',
      region: 'Greater Accra Region',
      note: 'Metropolitan & suburban residential and office development zone listed in public profile.',
    },
    {
      name: 'Winneba',
      region: 'Central Region',
      note: 'Coastal residential and institutional building corridor referenced in public records.',
    },
    {
      name: 'Agona Swedru',
      region: 'Central Region',
      note: 'Regional residential and commercial town referenced in public records.',
    },
    {
      name: 'Greater Accra Region',
      region: 'Regional Scope',
      note: 'Includes Madina, Adenta, and surrounding Accra growth corridors.',
    },
    {
      name: 'Central Region',
      region: 'Regional Scope',
      note: 'Covers documented historical activity areas subject to current schedule confirmation.',
    },
  ],
  developerCredit: {
    name: 'NexaFlow Technologies',
    url: 'https://nexaflow-technologies.vercel.app/',
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `${COMPANY_CONFIG.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function isValidPhoneNumber(value: string): boolean {
  const cleaned = value.replace(/[\s\-().]/g, '');
  return /^\+?\d{9,15}$/.test(cleaned);
}

export function isValidEmailOptional(value: string): boolean {
  if (!value.trim()) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}
