import express from 'express';
import { requireAdmin } from '../middleware/authMiddleware.js';
import { getDashboardStats } from '../controllers/analyticsController.js';
import { getAllLeads, updateLeadStatus } from '../controllers/leadController.js';
import { listBookings, updateBookingStatus } from '../controllers/bookingController.js';
import { listReviews, updateReviewStatus } from '../controllers/reviewController.js';
import { sendMail, emailEnabled } from '../services/mailer.js';
import { business } from '../config/business.js';

const router = express.Router();
router.use(requireAdmin); // every /api/admin/* route needs a verified admin

router.get('/stats', getDashboardStats);
router.get('/leads', getAllLeads);
router.patch('/leads/:id', updateLeadStatus);
router.get('/bookings', listBookings);
router.patch('/bookings/:id', updateBookingStatus);
router.get('/reviews', listReviews);
router.patch('/reviews/:id', updateReviewStatus);

// Sends a real test email from the DEPLOYED server and reports exactly what happened per address.
router.post('/test-email', async (req, res) => {
  const results = [];
  for (const to of new Set([business.companyEmail, business.reviewsEmail])) {
    const r = await sendMail({
      to,
      subject: 'Royce Digital Solutions: email test',
      text: 'If you can read this, automatic email sending works on your live site.',
      html: '<p>If you can read this, <strong>automatic email sending works</strong> on your live site.</p>',
    });
    results.push({ to, sent: r.sent, error: r.error || (r.dev ? 'Email is not configured (GMAIL_USER / GMAIL_APP_PASSWORD missing)' : undefined) });
  }
  res.json({ configured: emailEnabled, results });
});

export default router;
