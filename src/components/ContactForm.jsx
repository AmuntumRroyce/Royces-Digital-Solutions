import React, { useState } from 'react';
import { api } from '../services/api';
import { SERVICES, BUDGETS, site } from '../config/site';
import { CheckCircle2, Loader2, Send, AlertCircle } from 'lucide-react';

const input = 'w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-primary';
const empty = { fullName: '', workEmail: '', phone: '', company: '', message: '', website: '' };

export const ContactForm = () => {
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(null);
  const [error, setError] = useState('');
  const [services, setServices] = useState([]);
  const [budget, setBudget] = useState('Not sure yet');
  const [form, setForm] = useState(empty);

  const toggle = (s) => setServices((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (services.length === 0) return setError('Please choose at least one service.');
    setLoading(true);
    try {
      setDone(await api.submitLead({ ...form, services, budget }));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <div className="glass-card rounded-2xl p-8 sm:p-12 text-center" role="status">
        <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-8 h-8 text-emerald-500" />
        </div>
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Message received. Thank you!</h3>
        <p className="mt-3 text-slate-600 dark:text-slate-400 text-sm max-w-md mx-auto leading-relaxed">
          Thank you, <span className="font-semibold text-primary">{form.fullName}</span>. I will read your request personally and reply within 24 hours.
          {done.emails?.confirmationSent ? ` A confirmation was sent to ${form.workEmail}.` : ''}
        </p>
        <button onClick={() => { setDone(null); setForm(empty); setServices([]); }} className="mt-8 px-6 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold hover:bg-slate-200 transition-colors">
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="glass-card rounded-2xl p-6 sm:p-10 shadow-2xl relative">
      <div className="mb-8 pb-4 border-b border-slate-200 dark:border-white/5">
        <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">Tell us about your project</h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Free consultation. No commitment. Reply within 24 hours.</p>
      </div>

      {/* Honeypot: hidden from people, bots fill it in */}
      <div className="hidden" aria-hidden="true"><label>Website<input tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} /></label></div>

      <fieldset className="mb-6">
        <legend className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">1. What do you need?</legend>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {SERVICES.map((srv) => (
            <button type="button" key={srv} aria-pressed={services.includes(srv)} onClick={() => toggle(srv)}
              className={`py-2 px-3 rounded-xl text-xs font-medium text-left border transition-all ${services.includes(srv) ? 'border-primary bg-primary text-white shadow-sm' : 'border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-white/20'}`}>
              {srv}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="mb-6">
        <legend className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">2. Your budget</legend>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {BUDGETS.map((tier) => (
            <button type="button" key={tier} aria-pressed={budget === tier} onClick={() => setBudget(tier)}
              className={`py-2.5 px-3 rounded-xl text-xs font-semibold text-center border transition-all ${budget === tier ? 'border-accent bg-accent/15 text-accent dark:text-accent-glow font-bold shadow-sm' : 'border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-white/20'}`}>
              {tier}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label htmlFor="cf-name" className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Your name *</label>
          <input id="cf-name" required minLength={2} autoComplete="name" className={input} value={form.fullName} onChange={set('fullName')} />
        </div>
        <div>
          <label htmlFor="cf-email" className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Email *</label>
          <input id="cf-email" required type="email" autoComplete="email" className={input} value={form.workEmail} onChange={set('workEmail')} />
        </div>
        <div>
          <label htmlFor="cf-phone" className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Phone / WhatsApp</label>
          <input id="cf-phone" type="tel" autoComplete="tel" placeholder="+237 ..." className={input} value={form.phone} onChange={set('phone')} />
        </div>
        <div>
          <label htmlFor="cf-company" className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">Business or project name</label>
          <input id="cf-company" autoComplete="organization" className={input} value={form.company} onChange={set('company')} />
        </div>
      </div>

      <div className="mb-6">
        <label htmlFor="cf-msg" className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">What would you like to build?</label>
        <textarea id="cf-msg" rows={4} className={input} placeholder="Tell us about your business, what you need, and when you would like to start." value={form.message} onChange={set('message')} />
      </div>

      {error && (
        <p role="alert" className="mb-4 flex items-start gap-2 rounded-xl bg-red-500/10 p-3 text-sm text-red-500"><AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />{error}</p>
      )}

      <button type="submit" disabled={loading} className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-primary to-accent hover:opacity-95 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25 transition-all disabled:opacity-50">
        {loading ? <><Loader2 className="w-4 h-4 animate-spin" /><span>Sending...</span></> : <><Send className="w-4 h-4" /><span>Send my request</span></>}
      </button>
      <p className="mt-3 text-center text-[11px] text-slate-500">Your details are only used to reply to you. Questions? Email {site.infoEmail}</p>
    </form>
  );
};
