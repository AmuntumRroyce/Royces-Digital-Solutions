/**
 * Every email the system sends. Edit the wording here.
 * Each template returns { subject, html, text }.
 */
import { business } from '../config/business.js';
import { escapeHtml as h } from '../utils.js';
import { formatWhen } from '../services/calendar.js';

const contactLine = () =>
  `Reply to this email${business.whatsapp ? ` or message us on WhatsApp: ${business.whatsapp}` : ''}.`;

function layout(heading, bodyHtml) {
  return `<!doctype html><html><body style="margin:0;background:#f1f5f9;font-family:Segoe UI,Arial,sans-serif;color:#0f172a">
<table width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px 12px">
<table width="560" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:16px;overflow:hidden">
<tr><td style="background:linear-gradient(135deg,#2563EB,#06B6D4);padding:24px 28px;color:#fff">
<div style="font-size:13px;opacity:.9">${business.name}</div><div style="font-size:22px;font-weight:700;margin-top:4px">${h(heading)}</div></td></tr>
<tr><td style="padding:28px;font-size:15px;line-height:1.6">${bodyHtml}</td></tr>
<tr><td style="padding:18px 28px;background:#f8fafc;font-size:12px;color:#64748b">
${business.name} &middot; ${business.location}<br>${business.owner}, Founder<br>${business.companyEmail}</td></tr>
</table></td></tr></table></body></html>`;
}

const box = (rows) =>
  `<table cellpadding="0" cellspacing="0" style="width:100%;background:#f8fafc;border-radius:12px;margin:16px 0"><tr><td style="padding:14px 18px">${rows
    .filter(([, v]) => v)
    .map(([k, v]) => `<div style="margin:4px 0"><span style="color:#64748b">${h(k)}:</span> <strong>${h(v)}</strong></div>`)
    .join('')}</td></tr></table>`;

const plainRows = (rows) => rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n');
const signoff = `\n\nBest regards,\n${business.owner}\n${business.name}, ${business.location}`;

/* ---------------- LEADS (project enquiries) ---------------- */

export function leadReceivedToUser(lead) {
  const first = lead.fullName.split(' ')[0];
  const rows = [['Services', lead.services.join(', ')], ['Budget', lead.budget]];
  return {
    subject: `We received your request, ${first}`,
    html: layout('Thank you, we got your message', `
      <p>Hello ${h(first)},</p>
      <p>Thank you for contacting <strong>${business.name}</strong>. Your project request has been received and I will review it personally.</p>
      ${box(rows)}
      <p><strong>What happens next:</strong></p>
      <ol style="padding-left:18px"><li>I read your request and prepare questions or ideas.</li><li>You get a reply within <strong>24 hours</strong> with next steps and a clear price.</li><li>If you prefer to talk, you can <a href="${business.siteUrl}">book a free call</a> any evening from 8:00 PM to 1:00 AM.</li></ol>
      <p>${contactLine()}</p><p>Best regards,<br><strong>${business.owner}</strong><br>${business.name}</p>`),
    text: `Hello ${first},\n\nThank you for contacting ${business.name}. Your project request has been received.\n\n${plainRows(rows)}\n\nNext: I review your request and reply within 24 hours with next steps and a clear price. You can also book a free call any evening from 8:00 PM to 1:00 AM (Cameroon time) on ${business.siteUrl}.\n\n${contactLine()}${signoff}`,
  };
}

export function leadAlertToCompany(lead) {
  const rows = [['Name', lead.fullName], ['Email', lead.workEmail], ['Phone/WhatsApp', lead.phone], ['Company', lead.company], ['Services', lead.services.join(', ')], ['Budget', lead.budget]];
  return {
    subject: `New project request: ${lead.fullName}`,
    html: layout('New project request', `${box(rows)}<p style="white-space:pre-wrap"><strong>Message:</strong><br>${h(lead.message || '(none)')}</p><p>Reply directly to this email to answer ${h(lead.fullName)}.</p>`),
    text: `New project request\n\n${plainRows(rows)}\n\nMessage:\n${lead.message || '(none)'}`,
  };
}

/* ---------------- CALL BOOKINGS ---------------- */

export function bookingConfirmedToUser(b) {
  const first = b.name.split(' ')[0];
  const when = formatWhen(b.startsAt);
  const method = b.contactMethod === 'whatsapp' ? `WhatsApp (${b.phone})` : b.contactMethod === 'phone' ? `Phone call (${b.phone})` : `Email (${b.email})`;
  const rows = [['Date and time', when], ['Length', '30 minutes'], ['Topic', b.topic], ['I will reach you by', method]];
  return {
    subject: `Your call is booked: ${when}`,
    html: layout('Your call is booked', `
      <p>Hello ${h(first)},</p>
      <p>Your free consultation call with <strong>${business.name}</strong> is confirmed.</p>
      ${box(rows)}
      <p>A calendar invite is attached: open it to add the call to your phone calendar with a 30-minute reminder.</p>
      <p><strong>Please note:</strong> times are in <strong>Cameroon time (WAT, UTC+1)</strong>. If you are in another country, check the time difference.</p>
      <p>To prepare, think about what your business needs and roughly what budget you have in mind. If you need to change or cancel, just reply to this email.</p>
      <p>Talk soon,<br><strong>${business.owner}</strong><br>${business.name}</p>`),
    text: `Hello ${first},\n\nYour free consultation call with ${business.name} is confirmed.\n\n${plainRows(rows)}\n\nTimes are in Cameroon time (WAT, UTC+1). A calendar invite is attached. To change or cancel, reply to this email.${signoff}`,
  };
}

export function bookingAlertToCompany(b) {
  const when = formatWhen(b.startsAt);
  const rows = [['When', when], ['Name', b.name], ['Email', b.email], ['Phone/WhatsApp', b.phone], ['Contact by', b.contactMethod], ['Topic', b.topic]];
  return {
    subject: `New call booked: ${b.name}, ${when}`,
    html: layout('New call booking', `${box(rows)}<p style="white-space:pre-wrap"><strong>Notes:</strong><br>${h(b.notes || '(none)')}</p><p>The calendar invite is attached. You can cancel this booking from the admin dashboard and the client is notified automatically.</p>`),
    text: `New call booking\n\n${plainRows(rows)}\n\nNotes:\n${b.notes || '(none)'}`,
  };
}

export function bookingStatusToUser(b, status) {
  const first = b.name.split(' ')[0];
  const when = formatWhen(b.startsAt);
  if (status === 'cancelled') {
    return {
      subject: `Your call on ${when} was cancelled`,
      html: layout('Your call was cancelled', `<p>Hello ${h(first)},</p><p>Your call scheduled for <strong>${h(when)}</strong> has been cancelled. I am sorry for any inconvenience.</p><p>You are welcome to <a href="${business.siteUrl}">book another time</a> any evening from 8:00 PM to 1:00 AM (Cameroon time), or reply to this email and we will find a time together.</p><p>${business.owner}<br>${business.name}</p>`),
      text: `Hello ${first},\n\nYour call scheduled for ${when} has been cancelled. I am sorry for any inconvenience.\n\nYou can book another time any evening from 8:00 PM to 1:00 AM (Cameroon time) at ${business.siteUrl}, or reply to this email and we will find a time together.${signoff}`,
    };
  }
  if (status === 'completed') {
    return {
      subject: `Thank you for speaking with us, ${first}`,
      html: layout('Thank you for the call', `<p>Hello ${h(first)},</p><p>It was a pleasure speaking with you. I will send a short summary and a price proposal shortly.</p><p>If you have any other questions, just reply to this email. And if you enjoyed working with us, we would really value a short review: <a href="${business.siteUrl}">${business.siteUrl}</a> (Reviews page).</p><p>${business.owner}<br>${business.name}</p>`),
      text: `Hello ${first},\n\nIt was a pleasure speaking with you. I will send a short summary and a price proposal shortly.\n\nIf you have questions, reply to this email. A short review on our website would also mean a lot to us: ${business.siteUrl}${signoff}`,
    };
  }
  return { // confirmed (re-confirmation after cancel -> restored)
    subject: `Your call is confirmed: ${when}`,
    html: layout('Your call is confirmed', `<p>Hello ${h(first)},</p><p>Your call is confirmed for <strong>${h(when)}</strong>. Talk soon!</p><p>${business.owner}<br>${business.name}</p>`),
    text: `Hello ${first},\n\nYour call is confirmed for ${when}. Talk soon!${signoff}`,
  };
}

/* ---------------- REVIEWS ---------------- */

export function reviewThanksToUser(r) {
  const first = r.name.split(' ')[0];
  return {
    subject: 'Thank you for your review',
    html: layout('Thank you for your review', `<p>Hello ${h(first)},</p><p>Thank you for taking the time to share your experience with <strong>${business.name}</strong>. Your review has been received and will appear on our website after a quick check.</p><p>Your feedback helps other businesses in Cameroon and across Africa choose with confidence, and helps us keep improving.</p><p>${business.owner}<br>${business.name}</p>`),
    text: `Hello ${first},\n\nThank you for sharing your experience with ${business.name}. Your review was received and will appear on our website after a quick check.${signoff}`,
  };
}

export function reviewAlertToCompany(r) {
  const rows = [['Name', r.name], ['Email', r.email], ['Role/Business', r.role], ['Rating', `${r.rating} / 5`]];
  return {
    subject: `New review (${r.rating}/5) from ${r.name}`,
    html: layout('New review to approve', `${box(rows)}<p style="white-space:pre-wrap"><strong>Review:</strong><br>${h(r.comment)}</p><p>Approve or reject it in the admin dashboard (Reviews section). It only appears on the website after you approve it.</p>`),
    text: `New review to approve\n\n${plainRows(rows)}\n\nReview:\n${r.comment}\n\nApprove it in the admin dashboard.`,
  };
}

export function reviewApprovedToUser(r) {
  const first = r.name.split(' ')[0];
  return {
    subject: 'Your review is now live',
    html: layout('Your review is live', `<p>Hello ${h(first)},</p><p>Your review is now published on our website. Thank you again for your kind words and support.</p><p>${business.owner}<br>${business.name}</p>`),
    text: `Hello ${first},\n\nYour review is now published on our website. Thank you again for your support.${signoff}`,
  };
}
