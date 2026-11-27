import React, { useEffect, useState } from 'react';
import { GlassCard } from '../components/GlassCard';
import { Star, Quote, Loader2, CheckCircle2, AlertCircle, MessageSquarePlus } from 'lucide-react';
import { api } from '../services/api';
import { site } from '../config/site';

const input = 'w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-primary';
const empty = { name: '', email: '', role: '', rating: 5, comment: '', consent: false, website: '' };

export const TestimonialsPage = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [form, setForm] = useState(empty);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    api.getReviews().then(setReviews).catch((e) => setLoadError(e.message)).finally(() => setLoading(false));
  }, []);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError(''); setSubmitting(true);
    try { await api.submitReview({ ...form, rating: Number(form.rating) }); setSent(true); }
    catch (err) { setError(err.message); }
    finally { setSubmitting(false); }
  };

  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      <div className="max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-widest text-primary block mb-3">Client Reviews</span>
        <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">What our clients say.</h1>
        <p className="mt-6 text-lg text-slate-600 dark:text-slate-400 leading-relaxed">Real reviews from people we have worked with. Worked with us? Please share your experience below.</p>
      </div>

      {loading ? (
        <p className="flex items-center gap-2 text-sm text-slate-500"><Loader2 className="w-4 h-4 animate-spin" /> Loading reviews...</p>
      ) : loadError ? (
        <p role="alert" className="text-sm text-red-500">{loadError}</p>
      ) : reviews.length === 0 ? (
        <GlassCard className="text-center py-12"><Quote className="w-8 h-8 mx-auto text-primary/50 mb-3" /><p className="font-semibold text-slate-900 dark:text-white">No reviews published yet</p><p className="text-sm text-slate-500 mt-1">Be the first to share your experience.</p></GlassCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <GlassCard key={r.id} className="flex flex-col">
              <div className="flex gap-0.5 mb-4" role="img" aria-label={`${r.rating} out of 5 stars`}>
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className={`w-4 h-4 ${i < r.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300 dark:text-slate-700'}`} />)}
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed flex-1">“{r.comment}”</p>
              <div className="mt-5 pt-4 border-t border-slate-200 dark:border-white/5">
                <p className="text-sm font-bold text-slate-900 dark:text-white">{r.name}</p>
                {r.role && <p className="text-xs text-slate-500">{r.role}</p>}
              </div>
            </GlassCard>
          ))}
        </div>
      )}

      <div className="max-w-2xl mx-auto w-full">
        {sent ? (
          <GlassCard className="text-center py-10" role="status">
            <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Thank you for your review!</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">We sent a thank-you email to {form.email}. Your review will appear here after a quick check.</p>
          </GlassCard>
        ) : (
          <form onSubmit={submit} className="glass-card rounded-2xl p-6 sm:p-10 space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <MessageSquarePlus className="w-6 h-6 text-primary" />
              <div><h2 className="text-xl font-bold text-slate-900 dark:text-white">Leave a review</h2><p className="text-xs text-slate-500">Takes one minute. Sent to {site.infoEmail}</p></div>
            </div>
            <div className="hidden" aria-hidden="true"><label>Website<input tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} /></label></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div><label htmlFor="rv-name" className="block text-xs font-medium mb-1.5">Your name *</label><input id="rv-name" required minLength={2} className={input} value={form.name} onChange={set('name')} /></div>
              <div><label htmlFor="rv-email" className="block text-xs font-medium mb-1.5">Email * (not shown publicly)</label><input id="rv-email" required type="email" className={input} value={form.email} onChange={set('email')} /></div>
            </div>
            <div><label htmlFor="rv-role" className="block text-xs font-medium mb-1.5">Your business or role (optional)</label><input id="rv-role" className={input} value={form.role} onChange={set('role')} /></div>
            <div>
              <span className="block text-xs font-medium mb-1.5">Your rating *</span>
              <div className="flex gap-1" role="radiogroup" aria-label="Rating">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button type="button" key={n} role="radio" aria-checked={Number(form.rating) === n} aria-label={`${n} star${n > 1 ? 's' : ''}`} onClick={() => setForm({ ...form, rating: n })}>
                    <Star className={`w-8 h-8 transition-colors ${n <= Number(form.rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-300 dark:text-slate-700'}`} />
                  </button>))}
              </div>
            </div>
            <div><label htmlFor="rv-comment" className="block text-xs font-medium mb-1.5">Your review *</label><textarea id="rv-comment" required minLength={10} rows={4} className={input} placeholder="What did you build with us and how was the experience?" value={form.comment} onChange={set('comment')} /></div>
            <label className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400"><input type="checkbox" required className="mt-0.5" checked={form.consent} onChange={(e) => setForm({ ...form, consent: e.target.checked })} /> I agree that my name and review may be published on this website.</label>
            {error && <p role="alert" className="flex items-start gap-2 rounded-xl bg-red-500/10 p-3 text-sm text-red-500"><AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />{error}</p>}
            <button type="submit" disabled={submitting} className="w-full py-3 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary-hover disabled:opacity-50 flex items-center justify-center gap-2">
              {submitting ? <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</> : 'Submit my review'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
