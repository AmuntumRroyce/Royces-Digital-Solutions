import { Lead, LEAD_STATUSES } from '../models/Lead.js';
import * as store from '../services/store.js';
import { sendMail } from '../services/mailer.js';
import { business } from '../config/business.js';
import { leadReceivedToUser, leadAlertToCompany } from '../emails/templates.js';

/** POST /api/leads  (public) */
export const createLead = async (req, res) => {
  try {
    if (req.body?.website) return res.status(201).json({ success: true }); // honeypot: bots get a fake success
    const lead = new Lead(req.body);
    const v = lead.validate();
    if (!v.isValid) return res.status(400).json({ success: false, error: 'Validation Error', details: v.errors });

    const saved = await store.create('leads', lead.toFirestore());
    console.log(`[Lead] ${saved.id} ${lead.fullName}`);

    const [toUser, toCompany] = await Promise.all([
      sendMail({ to: lead.workEmail, ...leadReceivedToUser(lead) }),
      sendMail({ to: business.companyEmail, replyTo: lead.workEmail, ...leadAlertToCompany(lead) }),
    ]);

    return res.status(201).json({
      success: true,
      leadId: saved.id,
      message: 'Request received.',
      emails: { confirmationSent: toUser.sent, companyNotified: toCompany.sent },
    });
  } catch (error) {
    console.error('createLead failed:', error);
    return res.status(500).json({ success: false, error: 'We could not save your request. Please try again.' });
  }
};

/** GET /api/leads and GET /api/admin/leads  (admin) */
export const getAllLeads = async (req, res) => {
  try {
    res.json(await store.list('leads', { limit: 500 }));
  } catch (error) {
    console.error('getAllLeads failed:', error);
    res.status(500).json({ error: 'Failed to fetch leads' });
  }
};

/** PATCH /api/admin/leads/:id  { status }  (admin) */
export const updateLeadStatus = async (req, res) => {
  const { status } = req.body || {};
  if (!LEAD_STATUSES.includes(status)) return res.status(400).json({ error: 'Invalid status.' });
  const updated = await store.update('leads', req.params.id, { status });
  if (!updated) return res.status(404).json({ error: 'Lead not found.' });
  res.json(updated);
};
