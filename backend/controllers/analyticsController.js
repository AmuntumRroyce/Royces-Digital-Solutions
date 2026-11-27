import * as store from '../services/store.js';

/** GET /api/admin/stats - live numbers from the database (no fake data) */
export const getDashboardStats = async (req, res) => {
  try {
    const [leads, bookings, reviews] = await Promise.all([
      store.list('leads', { limit: 1000 }), store.list('bookings', { limit: 1000 }), store.list('reviews', { limit: 1000 }),
    ]);
    const now = Date.now();
    const weekAgo = now - 7 * 86400000;
    const approved = reviews.filter((r) => r.status === 'approved');
    res.json({
      totalLeads: leads.length,
      newLeads: leads.filter((l) => l.status === 'new').length,
      leadsThisWeek: leads.filter((l) => Date.parse(l.createdAt) >= weekAgo).length,
      wonProjects: leads.filter((l) => l.status === 'won').length,
      upcomingCalls: bookings.filter((b) => b.status === 'confirmed' && Date.parse(b.startsAt) > now).length,
      pendingReviews: reviews.filter((r) => r.status === 'pending').length,
      averageRating: approved.length ? +(approved.reduce((s, r) => s + r.rating, 0) / approved.length).toFixed(1) : null,
      approvedReviews: approved.length,
    });
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    res.status(500).json({ error: 'Failed to load dashboard numbers' });
  }
};
