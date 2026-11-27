/**
 * Tiny data layer: Firestore when configured, in-memory otherwise.
 * Same API either way so controllers never care.
 */
import { db, firebaseEnabled } from '../config/firebaseAdmin.js';

const mem = { leads: new Map(), bookings: new Map(), reviews: new Map() };
let counter = 1000;
const now = () => new Date().toISOString();

export async function create(col, data) {
  const doc = { ...data, createdAt: now(), updatedAt: now() };
  if (firebaseEnabled) {
    const ref = await db.collection(col).add(doc);
    return { id: ref.id, ...doc };
  }
  const id = `${col.slice(0, 2).toUpperCase()}-${++counter}`;
  mem[col].set(id, doc);
  return { id, ...doc };
}

export async function list(col, { limit = 200 } = {}) {
  let rows;
  if (firebaseEnabled) {
    const snap = await db.collection(col).orderBy('createdAt', 'desc').limit(limit).get();
    rows = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  } else {
    rows = [...mem[col].entries()].map(([id, d]) => ({ id, ...d }));
    rows.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  }
  return rows.slice(0, limit);
}

export async function get(col, id) {
  if (firebaseEnabled) {
    const snap = await db.collection(col).doc(id).get();
    return snap.exists ? { id: snap.id, ...snap.data() } : null;
  }
  const d = mem[col].get(id);
  return d ? { id, ...d } : null;
}

export async function update(col, id, patch) {
  const next = { ...patch, updatedAt: now() };
  if (firebaseEnabled) {
    const ref = db.collection(col).doc(id);
    const snap = await ref.get();
    if (!snap.exists) return null;
    await ref.update(next);
    return { id, ...snap.data(), ...next };
  }
  const cur = mem[col].get(id);
  if (!cur) return null;
  const merged = { ...cur, ...next };
  mem[col].set(id, merged);
  return { id, ...merged };
}

/** Non-cancelled bookings for one evening (used to show which slots are taken). */
export async function findBookingsByDate(sessionDate) {
  if (firebaseEnabled) {
    const snap = await db.collection('bookings').where('sessionDate', '==', sessionDate).get();
    return snap.docs.map((d) => ({ id: d.id, ...d.data() })).filter((b) => b.status !== 'cancelled');
  }
  return [...mem.bookings.entries()]
    .map(([id, d]) => ({ id, ...d }))
    .filter((b) => b.sessionDate === sessionDate && b.status !== 'cancelled');
}

/**
 * Reserve a slot so two visitors can't book the same time.
 * Firestore: transaction on a deterministic slot document. Memory: single-threaded check.
 * Returns the booking, or null if the slot was just taken.
 */
export async function reserveSlot(sessionDate, time, bookingData) {
  if (firebaseEnabled) {
    const slotRef = db.collection('booking_slots').doc(`${sessionDate}_${time.replace(':', '')}`);
    const bookingRef = db.collection('bookings').doc();
    const doc = { ...bookingData, createdAt: now(), updatedAt: now() };
    const ok = await db.runTransaction(async (tx) => {
      const slot = await tx.get(slotRef);
      if (slot.exists && slot.data().active) return false;
      tx.set(slotRef, { active: true, bookingId: bookingRef.id });
      tx.set(bookingRef, doc);
      return true;
    });
    return ok ? { id: bookingRef.id, ...doc } : null;
  }
  const taken = (await findBookingsByDate(sessionDate)).some((b) => b.time === time);
  return taken ? null : create('bookings', bookingData);
}

/** Free a slot again (when a booking is cancelled). */
export async function releaseSlot(sessionDate, time) {
  if (!firebaseEnabled) return;
  await db.collection('booking_slots').doc(`${sessionDate}_${time.replace(':', '')}`).set({ active: false });
}
