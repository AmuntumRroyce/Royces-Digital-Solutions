/**
 * Call-booking time helpers. All times are Cameroon time (WAT, UTC+1).
 */
import { booking, business } from '../config/business.js';

const pad = (n) => String(n).padStart(2, '0');

export const isValidDate = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(`${s}T00:00:00Z`));

export function addDays(dateStr, days) {
  const d = new Date(`${dateStr}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
}

/** Slots 00:00 and 00:30 belong to the evening before: they happen after midnight. */
export function slotStart(sessionDate, time) {
  const afterMidnight = time < '08:00';
  const date = afterMidnight ? addDays(sessionDate, 1) : sessionDate;
  return new Date(`${date}T${time}:00${booking.utcOffset}`);
}

export function slotEnd(sessionDate, time) {
  return new Date(slotStart(sessionDate, time).getTime() + booking.slotMinutes * 60000);
}

/** Today's date in Cameroon, as YYYY-MM-DD. */
export function todayInCameroon() {
  return new Date().toLocaleDateString('en-CA', { timeZone: booking.timezone });
}

export function isBookable(sessionDate, time) {
  if (!isValidDate(sessionDate) || !booking.slots.includes(time)) return { ok: false, reason: 'Choose a time between 8:00 PM and 1:00 AM.' };
  const start = slotStart(sessionDate, time).getTime();
  if (start < Date.now() + booking.minLeadMinutes * 60000) return { ok: false, reason: 'That time has passed or is too soon. Please pick a later slot.' };
  const latest = Date.now() + booking.maxDaysAhead * 86400000;
  if (start > latest) return { ok: false, reason: `You can book up to ${booking.maxDaysAhead} days ahead.` };
  return { ok: true };
}

export function formatWhen(date) {
  const d = new Date(date);
  const tz = booking.timezone;
  const day = d.toLocaleDateString('en-GB', { timeZone: tz, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const time = d.toLocaleTimeString('en-US', { timeZone: tz, hour: 'numeric', minute: '2-digit' });
  const hour = Number(d.toLocaleTimeString('en-GB', { timeZone: tz, hour: '2-digit', hourCycle: 'h23' }).slice(0, 2));
  // After-midnight slots: say which evening they belong to, so nobody shows up a day late.
  let night = '';
  if (hour < 8) {
    const prev = new Date(d.getTime() - 12 * 3600000);
    night = ` (that is the night of ${prev.toLocaleDateString('en-GB', { timeZone: tz, weekday: 'long', day: 'numeric', month: 'long' })})`;
  }
  return `${day}, ${time}${night} (Cameroon time, WAT)`;
}

const icsDate = (d) => new Date(d).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
const icsEscape = (s = '') => String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');

/** Calendar invite (.ics) that opens in Google Calendar, Apple Calendar, Outlook. */
export function buildIcs(b) {
  const start = new Date(b.startsAt);
  const end = new Date(b.endsAt);
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', `PRODID:-//${business.name}//Booking//EN`, 'METHOD:PUBLISH', 'BEGIN:VEVENT',
    `UID:${b.id}@royce-digital-solutions`,
    `DTSTAMP:${icsDate(new Date())}`, `DTSTART:${icsDate(start)}`, `DTEND:${icsDate(end)}`,
    `SUMMARY:${icsEscape(`Call with ${business.name}`)}`,
    `DESCRIPTION:${icsEscape(`Free consultation call with ${b.name}. Topic: ${b.topic || 'General'}. We will contact you on ${b.contactMethod === 'whatsapp' ? 'WhatsApp' : 'the phone number/email you gave'}.`)}`,
    'STATUS:CONFIRMED', 'BEGIN:VALARM', 'TRIGGER:-PT30M', 'ACTION:DISPLAY', 'DESCRIPTION:Call starts in 30 minutes', 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n');
}
