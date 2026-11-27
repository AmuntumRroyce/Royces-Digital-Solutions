// Usage:  npm run test:email
// Sends a real test email to both company addresses so you can confirm Gmail works.
import dotenv from 'dotenv';
dotenv.config();
import { sendMail, emailEnabled } from '../services/mailer.js';
import { business } from '../config/business.js';

if (!emailEnabled) console.log('GMAIL_USER / GMAIL_APP_PASSWORD not set: the email below is only printed.');
for (const to of new Set([business.companyEmail, business.reviewsEmail])) {
  const r = await sendMail({ to, subject: 'Royce Digital Solutions: email test', text: 'If you can read this, email sending works.', html: '<p>If you can read this, <strong>email sending works</strong>.</p>' });
  console.log(to, r.sent ? '✅ sent' : r.dev ? '(printed)' : `❌ ${r.error}`);
}
process.exit(0);
