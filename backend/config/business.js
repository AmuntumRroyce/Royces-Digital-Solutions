/**
 * Business settings. Edit here (or via .env) - nothing else needs changing.
 */
export const business = {
  name: 'Royce Digital Solutions',
  owner: 'Amuntum Royce Afegnui',
  location: 'Bamenda, Cameroon',
  // Where NEW BOOKINGS, LEADS and REVIEW alerts are sent (the company inbox).
  companyEmail: process.env.COMPANY_EMAIL || 'amuntumroyce@gmail.com',
  // Where REVIEWS and general information requests go.
  reviewsEmail: process.env.REVIEWS_EMAIL || 'amuntmroyce@gmail.com',
  siteUrl: process.env.CLIENT_URL || 'http://localhost:3000',
  whatsapp: process.env.WHATSAPP_NUMBER || '', // e.g. +237XXXXXXXXX (optional)
};

/**
 * Call booking rules.
 * Calls can be booked any day, from 8:00 PM to 1:00 AM Cameroon time (WAT, UTC+1, no daylight saving).
 * Slots are 30 minutes: 20:00, 20:30, ... 00:30 (the last call ends at 01:00).
 * A booking belongs to the EVENING of its date: the 00:00 and 00:30 slots of "Friday"
 * happen just after midnight, early on Saturday.
 */
export const booking = {
  timezone: 'Africa/Douala',
  utcOffset: '+01:00',
  slotMinutes: 30,
  slots: ['20:00', '20:30', '21:00', '21:30', '22:00', '22:30', '23:00', '23:30', '00:00', '00:30'],
  maxDaysAhead: 30,
  minLeadMinutes: 60, // can't book a call starting within the next hour
};
