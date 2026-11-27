/**
 * Email sending via Gmail (Nodemailer).
 * Needs GMAIL_USER (the company Gmail) and GMAIL_APP_PASSWORD (a Google "App Password", NOT the normal password).
 * Without them, emails are printed to the server console so you can test everything locally.
 * Email failures never break a booking/lead/review: they are logged and reported as sent:false.
 */
import nodemailer from 'nodemailer';
import { business } from '../config/business.js';

let transporter = null;
const configured = Boolean(process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD);

if (configured) {
  transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD },
  });
} else {
  console.warn('⚠️  Email not configured (GMAIL_USER / GMAIL_APP_PASSWORD). Emails will be printed to this console.');
}

export const emailEnabled = configured;

/** @param {{to:string|string[], subject:string, html:string, text:string, attachments?:any[], replyTo?:string}} mail */
export async function sendMail({ to, subject, html, text, attachments, replyTo }) {
  const message = {
    from: `"${business.name}" <${process.env.GMAIL_USER || business.companyEmail}>`,
    to, subject, html, text, attachments,
    replyTo: replyTo || business.companyEmail,
  };
  if (!transporter) {
    console.log(`\n📧 [DEV EMAIL] To: ${Array.isArray(to) ? to.join(', ') : to}\n   Subject: ${subject}\n   ${text.split('\n').join('\n   ')}\n`);
    return { sent: false, dev: true };
  }
  try {
    await transporter.sendMail(message);
    return { sent: true };
  } catch (err) {
    console.error(`Email to ${to} failed:`, err.message);
    return { sent: false, error: err.message };
  }
}
