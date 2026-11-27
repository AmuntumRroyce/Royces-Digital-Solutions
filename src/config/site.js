/**
 * Public business details used across the site. Edit here once.
 */
export const site = {
  name: 'Royce Digital Solutions',
  owner: 'Amuntum Royce Afegnui',
  ownerRole: 'Founder & Lead Developer',
  location: 'Bamenda, Cameroon',
  infoEmail: 'amuntmroyce@gmail.com',   // reviews and general information
  companyEmail: 'amuntumroyce@gmail.com', // bookings and company mail
  whatsapp: import.meta.env.VITE_WHATSAPP_NUMBER || '', // e.g. +237XXXXXXXXX
  callHours: '8:00 PM - 1:00 AM (Cameroon time)',
};

// 1 USD is roughly 600 FCFA (XAF). Update when the rate changes. Used only for the "about $X" hint.
export const XAF_PER_USD = 600;
export const formatXAF = (n) => `${Math.round(n).toLocaleString('en-US')} FCFA`;
export const approxUSD = (n) => `about $${Math.round(n / XAF_PER_USD).toLocaleString('en-US')}`;

export const SERVICES = ['Website Development', 'Mobile Apps', 'Web Applications', 'Branding & Logo Design', 'Automation', 'Cloud Solutions'];
export const BUDGETS = ['Under 100,000 FCFA', '100,000 - 300,000 FCFA', '300,000 - 800,000 FCFA', '800,000+ FCFA', 'Not sure yet'];
