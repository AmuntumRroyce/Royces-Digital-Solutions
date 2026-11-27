import * as store from '../services/store.js';
import { sendMail } from '../services/mailer.js';
import { business, booking } from '../config/business.js';
import { clean, EMAIL_RE } from '../utils.js';
import { isValidDate, isBookable, slotStart, slotEnd, buildIcs, todayInCameroon } from '../services/calendar.js';
import { bookingConfirmedToUser, bookingAlertToCompany, bookingStatusToUser } from '../emails/templates.js';

const METHODS = ['whatsapp', 'phone', 'email'];

/** GET /api/bookings/availability?date=YYYY-MM-DD  (public) */
export const getAvailability = async (req, res) => {
  const date = String(req.query.date || '');
  const base = { today: todayInCameroon(), timezone: booking.timezone, maxDaysAhead: booking.maxDaysAhead, hours: '8:00 PM - 1:00 AM' };
  if (!date) return res.json({ ...base, slots: [] });
  if (!isValidDate(date)) return res.status(400).json({ error: 'Invalid date.' });
  const taken = new Set((await store.findBookingsByDate(date)).map((b) => b.time));
  const slots = booking.slots.map((time) => ({ time, available: !taken.has(time) && isBookable(date, time).ok }));
  res.json({ ...base, date, slots });
};

/** POST /api/bookings  (public) */
export const createBooking = async (req, res) => {
  try {
    const b = req.body || {};
    if (b.website) return res.status(201).json({ success: true }); // honeypot

    const data = {
      name: clean(b.name, 100),
      email: clean(b.email, 200).toLowerCase(),
      phone: clean(b.phone, 30),
      contactMethod: METHODS.includes(b.contactMethod) ? b.contactMethod : 'whatsapp',
      topic: clean(b.topic, 150) || 'General consultation',
      notes: clean(b.notes, 1000),
      sessionDate: clean(b.sessionDate, 10),
      time: clean(b.time, 5),
    };

    const errors = [];
    if (data.name.length < 2) errors.push('Please enter your full name.');
    if (!EMAIL_RE.test(data.email)) errors.push('Please enter a valid email address.');
    if (data.contactMethod !== 'email' && data.phone.length < 7) errors.push('Please enter a phone or WhatsApp number (with country code).');
    const slot = isBookable(data.sessionDate, data.time);
    if (!slot.ok) errors.push(slot.reason);
    if (errors.length) return res.status(400).json({ success: false, error: 'Validation Error', details: errors });

    const startsAt = slotStart(data.sessionDate, data.time).toISOString();
    const endsAt = slotEnd(data.sessionDate, data.time).toISOString();
    const saved = await store.reserveSlot(data.sessionDate, data.time, { ...data, startsAt, endsAt, status: 'confirmed' });
    if (!saved) return res.status(409).json({ success: false, error: 'Sorry, that time was just taken. Please choose another slot.' });

    console.log(`[Booking] ${saved.id} ${data.name} @ ${startsAt}`);

    const ics = { filename: 'royce-digital-call.ics', content: buildIcs(saved), contentType: 'text/calendar; charset=utf-8; method=PUBLISH' };
    const [toUser, toCompany] = await Promise.all([
      sendMail({ to: data.email, attachments: [ics], ...bookingConfirmedToUser(saved) }),
      sendMail({ to: business.companyEmail, replyTo: data.email, attachments: [ics], ...bookingAlertToCompany(saved) }),
    ]);

    res.status(201).json({
      success: true,
      booking: { id: saved.id, startsAt, time: data.time, sessionDate: data.sessionDate },
      emails: { confirmationSent: toUser.sent, companyNotified: toCompany.sent },
    });
  } catch (error) {
    console.error('createBooking failed:', error);
    res.status(500).json({ success: false, error: 'We could not book your call. Please try again.' });
  }
};

/** GET /api/admin/bookings  (admin) */
export const listBookings = async (req, res) => res.json(await store.list('bookings', { limit: 500 }));

/** PATCH /api/admin/bookings/:id  { status: 'cancelled' | 'completed' }  (admin) */
export const updateBookingStatus = async (req, res) => {
  const { status } = req.body || {};
  if (!['cancelled', 'completed'].includes(status)) return res.status(400).json({ error: 'Status must be cancelled or completed.' });
  const current = await store.get('bookings', req.params.id);
  if (!current) return res.status(404).json({ error: 'Booking not found.' });
  if (current.status !== 'confirmed') return res.status(409).json({ error: `This booking is already ${current.status}.` });

  const updated = await store.update('bookings', req.params.id, { status });
  if (status === 'cancelled') await store.releaseSlot(current.sessionDate, current.time);
  const mail = await sendMail({ to: current.email, ...bookingStatusToUser(updated, status) });
  res.json({ ...updated, emailSent: mail.sent });
};
