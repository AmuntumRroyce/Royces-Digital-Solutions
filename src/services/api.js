/**
 * Client for the Express backend (/api/*).
 * No fake fallbacks: if the server is unreachable we say so, so nobody believes a message was sent when it was not.
 */
import { auth } from './firebase';

const API_BASE = import.meta.env.VITE_API_URL || '/api';

async function request(path, { method = 'GET', body, admin = false } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (admin && auth?.currentUser) headers.Authorization = `Bearer ${await auth.currentUser.getIdToken()}`;
  let res;
  try {
    res = await fetch(`${API_BASE}${path}`, { method, headers, body: body ? JSON.stringify(body) : undefined });
  } catch {
    throw new Error('Cannot reach the server. Please check your internet connection and try again.');
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.details?.join(' ') || data.error || 'Something went wrong. Please try again.');
    err.status = res.status;
    throw err;
  }
  return data;
}

export const api = {
  // Public
  submitLead: (lead) => request('/leads', { method: 'POST', body: lead }),
  getAvailability: (date) => request(`/bookings/availability${date ? `?date=${date}` : ''}`),
  bookCall: (booking) => request('/bookings', { method: 'POST', body: booking }),
  submitReview: (review) => request('/reviews', { method: 'POST', body: review }),
  getReviews: () => request('/reviews'),

  // Admin (needs a signed-in admin)
  testEmail: () => request('/admin/test-email', { method: 'POST', admin: true }),
  getAdminStats: () => request('/admin/stats', { admin: true }),
  getLeads: () => request('/admin/leads', { admin: true }),
  setLeadStatus: (id, status) => request(`/admin/leads/${id}`, { method: 'PATCH', body: { status }, admin: true }),
  getBookings: () => request('/admin/bookings', { admin: true }),
  setBookingStatus: (id, status) => request(`/admin/bookings/${id}`, { method: 'PATCH', body: { status }, admin: true }),
  getAdminReviews: () => request('/admin/reviews', { admin: true }),
  setReviewStatus: (id, status) => request(`/admin/reviews/${id}`, { method: 'PATCH', body: { status }, admin: true }),
};
