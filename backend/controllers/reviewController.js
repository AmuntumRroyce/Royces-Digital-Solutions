import * as store from '../services/store.js';
import { sendMail } from '../services/mailer.js';
import { business } from '../config/business.js';
import { clean, EMAIL_RE } from '../utils.js';
import { reviewThanksToUser, reviewAlertToCompany, reviewApprovedToUser } from '../emails/templates.js';

/** POST /api/reviews  (public) - saved as 'pending' until the owner approves it */
export const createReview = async (req, res) => {
  try {
    const b = req.body || {};
    if (b.website) return res.status(201).json({ success: true }); // honeypot
    const review = {
      name: clean(b.name, 100),
      email: clean(b.email, 200).toLowerCase(),
      role: clean(b.role, 120),
      rating: Math.round(Number(b.rating)),
      comment: clean(b.comment, 1000),
      status: 'pending',
    };
    const errors = [];
    if (review.name.length < 2) errors.push('Please enter your name.');
    if (!EMAIL_RE.test(review.email)) errors.push('Please enter a valid email address.');
    if (!(review.rating >= 1 && review.rating <= 5)) errors.push('Please choose a rating from 1 to 5 stars.');
    if (review.comment.length < 10) errors.push('Please write at least a short sentence (10 characters).');
    if (b.consent !== true) errors.push('Please agree that we may publish your review.');
    if (errors.length) return res.status(400).json({ success: false, error: 'Validation Error', details: errors });

    const saved = await store.create('reviews', review);
    const [toUser, toCompany] = await Promise.all([
      sendMail({ to: review.email, ...reviewThanksToUser(review) }),
      sendMail({ to: business.reviewsEmail, replyTo: review.email, ...reviewAlertToCompany(review) }),
    ]);
    res.status(201).json({ success: true, reviewId: saved.id, emails: { confirmationSent: toUser.sent, companyNotified: toCompany.sent } });
  } catch (error) {
    console.error('createReview failed:', error);
    res.status(500).json({ success: false, error: 'We could not save your review. Please try again.' });
  }
};

/** GET /api/reviews  (public) - approved reviews only, without email addresses */
export const listPublicReviews = async (req, res) => {
  const rows = await store.list('reviews', { limit: 200 });
  res.json(rows.filter((r) => r.status === 'approved').map(({ id, name, role, rating, comment, createdAt }) => ({ id, name, role, rating, comment, createdAt })));
};

/** GET /api/admin/reviews  (admin) */
export const listReviews = async (req, res) => res.json(await store.list('reviews', { limit: 500 }));

/** PATCH /api/admin/reviews/:id  { status: 'approved' | 'rejected' }  (admin) */
export const updateReviewStatus = async (req, res) => {
  const { status } = req.body || {};
  if (!['approved', 'rejected'].includes(status)) return res.status(400).json({ error: 'Status must be approved or rejected.' });
  const current = await store.get('reviews', req.params.id);
  if (!current) return res.status(404).json({ error: 'Review not found.' });
  const updated = await store.update('reviews', req.params.id, { status });
  let emailSent = false;
  if (status === 'approved' && current.status !== 'approved') emailSent = (await sendMail({ to: current.email, ...reviewApprovedToUser(updated) })).sent;
  res.json({ ...updated, emailSent });
};
