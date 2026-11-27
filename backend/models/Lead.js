/**
 * Lead (project enquiry) model and validation.
 */
import { clean, EMAIL_RE } from '../utils.js';

export const SERVICES = ['Website Development', 'Mobile Apps', 'Web Applications', 'Branding & Logo Design', 'Automation', 'Cloud Solutions'];
export const BUDGETS = ['Under 100,000 FCFA', '100,000 - 300,000 FCFA', '300,000 - 800,000 FCFA', '800,000+ FCFA', 'Not sure yet'];
export const LEAD_STATUSES = ['new', 'contacted', 'proposal_sent', 'in_progress', 'won', 'lost'];

export class Lead {
  constructor(body = {}) {
    this.fullName = clean(body.fullName, 100);
    this.workEmail = clean(body.workEmail, 200).toLowerCase();
    this.phone = clean(body.phone, 30);
    this.company = clean(body.company, 120) || '';
    this.services = (Array.isArray(body.services) ? body.services : [body.services]).filter((s) => SERVICES.includes(s));
    this.budget = BUDGETS.includes(body.budget) ? body.budget : 'Not sure yet';
    this.message = clean(body.message, 3000);
    this.status = 'new'; // clients can never set their own status
  }

  validate() {
    const errors = [];
    if (this.fullName.length < 2) errors.push('Please enter your full name.');
    if (!EMAIL_RE.test(this.workEmail)) errors.push('Please enter a valid email address.');
    if (this.services.length === 0) errors.push('Please select at least one service.');
    return { isValid: errors.length === 0, errors };
  }

  toFirestore() {
    const { fullName, workEmail, phone, company, services, budget, message, status } = this;
    return { fullName, workEmail, phone, company, services, budget, message, status };
  }
}
