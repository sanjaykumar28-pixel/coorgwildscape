/**
 * CENTRALIZED BUSINESS CONFIGURATION
 * ---------------------------------------------------------------------------
 * Replace all placeholder values below with verified business details
 * before deploying to production.
 */
export const BUSINESS_CONFIG = {
  brandName: 'Coorg Wildscape',
  shortMark: 'COORG WILDSCAPE',
  tagline: 'The Wild Side of Kodagu',
  // Format: country code + digits only (no +, spaces, or dashes) for wa.me links
  whatsappNumber: '919480634150',
  phoneNumber: '+919480634150',
  phoneDisplay: '+91 94806 34150',
  email: 'pushparaj.ka24n4005@gmail.com',
  instagram: 'https://instagram.com/coorgwildscape', // PLACEHOLDER: Replace with official Instagram URL
  instagramHandle: '@coorgwildscape',
  locationLabel: 'Madikeri, Kodagu, Karnataka 571201',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Madikeri+Kodagu+Karnataka',
  operatingHours: 'Daily · 6:00 AM – 8:30 PM IST',
  copyrightYear: new Date().getFullYear(),
} as const;
