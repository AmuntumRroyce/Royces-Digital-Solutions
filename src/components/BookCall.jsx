import React, { useEffect, useMemo, useState } from 'react';
import { api } from '../services/api';
import { site, SERVICES } from '../config/site';
import { Calendar, CheckCircle2, Clock, Loader2, AlertCircle } from 'lucide-react';

const input = 'w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-primary';
const DAYS_SHOWN = 14;

const addDays = (iso, n) => {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};
const dayLabel = (iso) => {
  const d = new Date(`${iso}T12:00:00Z`);
  return { wd: d.toLocaleDateString('en-GB', { weekday: 'short', timeZone: 'UTC' }), dm: d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' }) };
};
const timeLabel = (t) => {
  const [h, m] = t.split(':').map(Number);
  const ap = h >= 12 && h < 24 && h !== 0 ? 'PM' : 'AM';
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${ap}`;
};

export const BookCall = () => {
  const [today, setToday] = useState(null);
  const [date, setDate] = useState(null);
  const [slots, setSlots] = useState([]);
  const [time, setTime] = useState('');
  const [loadingSlots, setLoadingSlots] = useState(true);
  const [form, setForm] = useState({ name: '', email: '', phone: '', contactMethod: 'whatsapp', topic: SERVICES[0], notes: '', website: '' });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(null);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const days = useMemo(() => (today ? Array.from({ length: DAYS_SHOWN }, (_, i) => addDays(today, i)) : []), [today]);

  const loadSlots = async (d) => {
    setLoadingSlots(true); setTime('');
    try {
      const r = await api.getAvailability(d);
      setSlots(r.slots);
      if (!d) { setToday(r.today); setDate(r.today); }
    } catch (e) { setError(e.message); setSlots([]); }
    finally { setLoadingSlots(false); }
  };

  useEffect(() => { loadSlots(null); }, []);
  useEffect(() => { if (date && today) loadSlots(date); }, [date]); // eslint-disable-line

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (!time) return setError('Please choose a time slot.');
    setSubmitting(true);
    try {
      const r = await api.bookCall({ ...form, sessionDate: date, time });
      setDone(r);
    } catch (err) {
      setError(err.message);
      if (err.status === 409) loadSlots(date); // slot just taken: refresh
    } finally { setSubmitting(false); }
  };

  if (done) {
    const when = new Date(done.booking.startsAt).toLocaleString('en-GB', { timeZone: 'Africa/Douala', weekday: 'long', day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit' });
    return (
      <div className="glass-card rounded-2xl p-8 text-center" role="status">
        <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-slate-900 dark:text-white">Your call is booked</h3>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400"><strong>{when}</strong> (Cameroon time)</p>
        <p className="mt-3 text-xs text-slate-500 leading-relaxed">
          {done.emails?.confirmationSent
            ? `A confirmation with a calendar invite was sent to ${form.email}. Please check your spam folder if you do not see it.`
            : 'Your booking is saved. If you do not receive a confirmation email shortly, please contact us directly.'}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="glass-card rounded-2xl p-6 sm:p-8 space-y-5">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent shrink-0"><Calendar className="w-5 h-5" /></div>
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Book a free 30-minute call</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5"><Clock className="w-3 h-3" /> Any day, {site.callHours}</p>
        </div>
      </div>

      <div className="hidden" aria-hidden="true"><label>Website<input tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} /></label></div>

      <div>
        <span className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">1. Choose a day</span>
        <div className="flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Choose a day">
          {days.map((d) => { const l = dayLabel(d); return (
            <button type="button" key={d} aria-pressed={date === d} onClick={() => setDate(d)}
              className={`shrink-0 w-16 py-2 rounded-xl border text-center transition-all ${date === d ? 'border-primary bg-primary text-white' : 'border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-slate-300'}`}>
              <span className="block text-[10px] uppercase">{l.wd}</span><span className="block text-sm font-bold">{l.dm}</span>
            </button>); })}
        </div>
      </div>

      <div>
        <span className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">2. Choose a time (Cameroon time)</span>
        {loadingSlots ? <p className="text-xs text-slate-500 flex items-center gap-2"><Loader2 className="w-3.5 h-3.5 animate-spin" /> Loading times...</p> : (
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2" role="group" aria-label="Choose a time">
            {slots.map((s) => (
              <button type="button" key={s.time} disabled={!s.available} aria-pressed={time === s.time} onClick={() => setTime(s.time)}
                className={`py-2 rounded-xl border text-xs font-semibold transition-all ${!s.available ? 'opacity-40 line-through cursor-not-allowed border-slate-200 dark:border-white/10' : time === s.time ? 'border-accent bg-accent/15 text-accent' : 'border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-slate-300'}`}>
                {timeLabel(s.time)}
              </button>))}
          </div>
        )}
        <p className="mt-2 text-[11px] text-slate-500">12:00 AM and 12:30 AM slots happen just after midnight at the end of the evening you chose.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div><label htmlFor="bk-name" className="block text-xs font-medium mb-1">Your name *</label><input id="bk-name" required minLength={2} autoComplete="name" className={input} value={form.name} onChange={set('name')} /></div>
        <div><label htmlFor="bk-email" className="block text-xs font-medium mb-1">Email * (we send your confirmation here)</label><input id="bk-email" required type="email" autoComplete="email" className={input} value={form.email} onChange={set('email')} /></div>
        <div><label htmlFor="bk-phone" className="block text-xs font-medium mb-1">Phone / WhatsApp {form.contactMethod !== 'email' && '*'}</label><input id="bk-phone" type="tel" required={form.contactMethod !== 'email'} autoComplete="tel" placeholder="+237 ..." className={input} value={form.phone} onChange={set('phone')} /></div>
        <div><label htmlFor="bk-method" className="block text-xs font-medium mb-1">How should I call you?</label>
          <select id="bk-method" className={input} value={form.contactMethod} onChange={set('contactMethod')}><option value="whatsapp">WhatsApp call</option><option value="phone">Phone call</option><option value="email">Email me a link</option></select></div>
        <div className="sm:col-span-2"><label htmlFor="bk-topic" className="block text-xs font-medium mb-1">What is the call about?</label>
          <select id="bk-topic" className={input} value={form.topic} onChange={set('topic')}>{SERVICES.map((s) => <option key={s}>{s}</option>)}<option>Something else</option></select></div>
        <div className="sm:col-span-2"><label htmlFor="bk-notes" className="block text-xs font-medium mb-1">Anything I should know? (optional)</label><textarea id="bk-notes" rows={2} className={input} value={form.notes} onChange={set('notes')} /></div>
      </div>

      {error && <p role="alert" className="flex items-start gap-2 rounded-xl bg-red-500/10 p-3 text-sm text-red-500"><AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />{error}</p>}

      <button type="submit" disabled={submitting} className="w-full py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-bold hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2">
        {submitting ? <><Loader2 className="w-4 h-4 animate-spin" /> Booking...</> : 'Confirm my call'}
      </button>
    </form>
  );
};
