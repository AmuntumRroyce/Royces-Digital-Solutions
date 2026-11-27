import React, { useEffect, useState, useCallback } from 'react';
import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';
import { GlassCard } from '../components/GlassCard';
import { api } from '../services/api';
import { auth, firebaseConfigured } from '../services/firebase';
import { Users, CalendarClock, Star, Trophy, RefreshCw, LogOut, Loader2, AlertCircle, Check, X, Mail, Phone } from 'lucide-react';

const LEAD_STATUSES = [['new', 'New'], ['contacted', 'Contacted'], ['proposal_sent', 'Proposal sent'], ['in_progress', 'In progress'], ['won', 'Won'], ['lost', 'Lost']];
const input = 'w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary';
const when = (iso) => new Date(iso).toLocaleString('en-GB', { timeZone: 'Africa/Douala', weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
const pill = { confirmed: 'bg-emerald-500/15 text-emerald-500', cancelled: 'bg-red-500/15 text-red-500', completed: 'bg-slate-500/15 text-slate-500', pending: 'bg-amber-500/15 text-amber-500', approved: 'bg-emerald-500/15 text-emerald-500', rejected: 'bg-red-500/15 text-red-500' };

function Login({ error }) {
  const [email, setEmail] = useState(''); const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false); const [err, setErr] = useState(error || '');
  const submit = async (e) => {
    e.preventDefault(); setBusy(true); setErr('');
    try { await signInWithEmailAndPassword(auth, email, password); }
    catch { setErr('Incorrect email or password.'); }
    finally { setBusy(false); }
  };
  return (
    <div className="pt-32 pb-20 px-4 flex justify-center">
      <form onSubmit={submit} className="glass-card rounded-2xl p-8 w-full max-w-sm space-y-4">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Admin sign in</h1>
        <div><label htmlFor="ad-email" className="block text-xs font-medium mb-1.5">Email</label><input id="ad-email" type="email" required autoComplete="username" className={input} value={email} onChange={(e) => setEmail(e.target.value)} /></div>
        <div><label htmlFor="ad-pass" className="block text-xs font-medium mb-1.5">Password</label><input id="ad-pass" type="password" required autoComplete="current-password" className={input} value={password} onChange={(e) => setPassword(e.target.value)} /></div>
        {err && <p role="alert" className="flex gap-2 rounded-xl bg-red-500/10 p-3 text-sm text-red-500"><AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />{err}</p>}
        <button disabled={busy} className="w-full py-3 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary-hover disabled:opacity-50 flex items-center justify-center gap-2">{busy ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Sign in'}</button>
      </form>
    </div>
  );
}

function Dashboard({ onSignOut }) {
  const [stats, setStats] = useState(null);
  const [leads, setLeads] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [open, setOpen] = useState(null);
  const [busyId, setBusyId] = useState(null);
  const [mailTest, setMailTest] = useState(null);
  const [mailBusy, setMailBusy] = useState(false);
  const runMailTest = async () => {
    setMailBusy(true); setMailTest(null);
    try { setMailTest(await api.testEmail()); } catch (e) { setMailTest({ failed: e.message }); } finally { setMailBusy(false); }
  };

  const load = useCallback(async () => {
    setLoading(true); setError('');
    try {
      const [s, l, b, r] = await Promise.all([api.getAdminStats(), api.getLeads(), api.getBookings(), api.getAdminReviews()]);
      setStats(s); setLeads(l); setBookings(b); setReviews(r);
    } catch (e) { setError(e.message); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { load(); }, [load]);

  const act = async (id, fn) => {
    setBusyId(id); setError('');
    try { await fn(); await load(); } catch (e) { setError(e.message); } finally { setBusyId(null); }
  };

  const upcoming = bookings.filter((b) => b.status === 'confirmed').sort((a, b) => a.startsAt.localeCompare(b.startsAt));
  const pastCalls = bookings.filter((b) => b.status !== 'confirmed');
  const kpis = stats && [
    { label: 'New leads', value: stats.newLeads, sub: `${stats.totalLeads} total, ${stats.leadsThisWeek} this week`, icon: Users, color: 'text-primary' },
    { label: 'Upcoming calls', value: stats.upcomingCalls, sub: 'booked and confirmed', icon: CalendarClock, color: 'text-accent' },
    { label: 'Reviews to approve', value: stats.pendingReviews, sub: stats.averageRating ? `${stats.averageRating} average rating` : 'no approved reviews yet', icon: Star, color: 'text-amber-500' },
    { label: 'Projects won', value: stats.wonProjects, sub: 'leads marked Won', icon: Trophy, color: 'text-emerald-500' },
  ];

  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-white/5">
        <div>
          <span className="text-xs font-mono uppercase text-slate-500 tracking-wider">Royce Digital Solutions</span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">Admin Dashboard</h1>
        </div>
        <div className="flex gap-3">
          <button onClick={runMailTest} disabled={mailBusy} className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-semibold flex items-center gap-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-50">{mailBusy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Mail className="w-3.5 h-3.5" />} Send test email</button>
          <button onClick={load} className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-semibold flex items-center gap-1.5 hover:bg-slate-100 dark:hover:bg-slate-800"><RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} /> Refresh</button>
          {onSignOut && <button onClick={onSignOut} className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-semibold flex items-center gap-1.5 hover:bg-slate-100 dark:hover:bg-slate-800"><LogOut className="w-3.5 h-3.5" /> Sign out</button>}
        </div>
      </div>

      {!firebaseConfigured && <p className="rounded-xl bg-amber-500/10 p-3 text-xs text-amber-600 dark:text-amber-400">Dev mode: Firebase is not configured, so sign-in is skipped and data is stored in memory only. Add your Firebase keys to .env before going live.</p>}
      {mailTest && (
        <div role="status" className="rounded-xl border border-slate-200 dark:border-white/10 p-4 text-xs space-y-1">
          <p className="font-bold text-slate-900 dark:text-white">Email test result</p>
          {mailTest.failed ? <p className="text-red-500">{mailTest.failed}</p> : mailTest.results.map((r) => (
            <p key={r.to} className={r.sent ? 'text-emerald-600' : 'text-red-500'}>{r.sent ? 'Sent to ' : 'FAILED for '}{r.to}{r.error ? `: ${r.error}` : ''}</p>
          ))}
        </div>
      )}
      {error && <p role="alert" className="flex gap-2 rounded-xl bg-red-500/10 p-3 text-sm text-red-500"><AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />{error}</p>}

      {kpis && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {kpis.map(({ label, value, sub, icon: Icon, color }) => (
            <GlassCard key={label} className="p-6">
              <div className="flex items-center justify-between text-slate-500 mb-2"><span className="text-xs font-bold uppercase tracking-wider">{label}</span><Icon className={`w-4 h-4 ${color}`} /></div>
              <div className="text-3xl font-extrabold font-mono text-slate-900 dark:text-white">{value}</div>
              <div className="text-[11px] text-slate-500 mt-2">{sub}</div>
            </GlassCard>
          ))}
        </div>
      )}

      {/* CALLS */}
      <GlassCard className="p-6 sm:p-8">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Booked calls</h2>
        <p className="text-xs text-slate-500 mb-5">Times are Cameroon time. Cancelling frees the slot and emails the client automatically.</p>
        {upcoming.length === 0 ? <p className="text-sm text-slate-500">No upcoming calls.</p> : (
          <ul className="divide-y divide-slate-200 dark:divide-white/5">
            {upcoming.map((b) => (
              <li key={b.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">{when(b.startsAt)} <span className="font-normal text-slate-500">· {b.name}</span></p>
                  <p className="text-xs text-slate-500 flex flex-wrap gap-x-4 gap-y-1 mt-1">
                    <a href={`mailto:${b.email}`} className="flex items-center gap-1 hover:text-primary"><Mail className="w-3 h-3" />{b.email}</a>
                    {b.phone && <a href={`tel:${b.phone}`} className="flex items-center gap-1 hover:text-primary"><Phone className="w-3 h-3" />{b.phone} ({b.contactMethod})</a>}
                    <span>Topic: {b.topic}</span>
                  </p>
                  {b.notes && <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">“{b.notes}”</p>}
                </div>
                <div className="flex gap-2 shrink-0">
                  <button disabled={busyId === b.id} onClick={() => act(b.id, () => api.setBookingStatus(b.id, 'completed'))} className="px-3 py-1.5 rounded-lg bg-emerald-500/15 text-emerald-600 text-xs font-semibold flex items-center gap-1 disabled:opacity-50"><Check className="w-3.5 h-3.5" /> Done</button>
                  <button disabled={busyId === b.id} onClick={() => window.confirm(`Cancel the call with ${b.name}? They will be emailed.`) && act(b.id, () => api.setBookingStatus(b.id, 'cancelled'))} className="px-3 py-1.5 rounded-lg bg-red-500/15 text-red-500 text-xs font-semibold flex items-center gap-1 disabled:opacity-50"><X className="w-3.5 h-3.5" /> Cancel</button>
                </div>
              </li>
            ))}
          </ul>
        )}
        {pastCalls.length > 0 && <p className="text-[11px] text-slate-500 mt-4">{pastCalls.length} completed or cancelled call(s) not shown.</p>}
      </GlassCard>

      {/* LEADS */}
      <GlassCard className="p-6 sm:p-8">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-5">Project requests</h2>
        {leads.length === 0 ? <p className="text-sm text-slate-500">No requests yet. They appear here when someone uses the contact form.</p> : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead><tr className="border-b border-slate-200 dark:border-white/10 text-slate-400 font-semibold uppercase tracking-wider"><th className="pb-3 pl-2">Contact</th><th className="pb-3">Needs</th><th className="pb-3">Budget</th><th className="pb-3">Received</th><th className="pb-3 pr-2">Status</th></tr></thead>
              <tbody className="divide-y divide-slate-200 dark:divide-white/5">
                {leads.map((l) => (
                  <React.Fragment key={l.id}>
                    <tr className="hover:bg-slate-50 dark:hover:bg-slate-800/40 cursor-pointer" onClick={() => setOpen(open === l.id ? null : l.id)}>
                      <td className="py-4 pl-2"><span className="font-bold text-slate-900 dark:text-white block">{l.fullName}</span><span className="text-slate-500">{l.workEmail}</span>{l.phone && <span className="text-slate-500 block">{l.phone}</span>}</td>
                      <td className="py-4 pr-3 max-w-[14rem]">{(l.services || []).join(', ')}</td>
                      <td className="py-4 font-mono text-accent">{l.budget}</td>
                      <td className="py-4 text-slate-500">{when(l.createdAt)}</td>
                      <td className="py-4 pr-2" onClick={(e) => e.stopPropagation()}>
                        <select aria-label={`Status for ${l.fullName}`} value={l.status} disabled={busyId === l.id} onChange={(e) => act(l.id, () => api.setLeadStatus(l.id, e.target.value))} className="rounded-lg border border-slate-200 dark:border-white/10 bg-transparent px-2 py-1.5 text-xs">
                          {LEAD_STATUSES.map(([v, label]) => <option key={v} value={v}>{label}</option>)}
                        </select>
                      </td>
                    </tr>
                    {open === l.id && <tr><td colSpan={5} className="pb-4 pl-2 pr-2 text-slate-600 dark:text-slate-300 whitespace-pre-wrap">{l.company && <strong>{l.company}: </strong>}{l.message || 'No message.'}</td></tr>}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </GlassCard>

      {/* REVIEWS */}
      <GlassCard className="p-6 sm:p-8">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Reviews</h2>
        <p className="text-xs text-slate-500 mb-5">A review only appears on the website after you approve it. Approving emails the reviewer.</p>
        {reviews.length === 0 ? <p className="text-sm text-slate-500">No reviews yet.</p> : (
          <ul className="divide-y divide-slate-200 dark:divide-white/5">
            {reviews.map((r) => (
              <li key={r.id} className="py-4 flex flex-col sm:flex-row justify-between gap-3">
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">{r.name} <span className="font-normal text-slate-500">· {'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</span> <span className={`ml-2 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${pill[r.status]}`}>{r.status}</span></p>
                  <p className="text-xs text-slate-500">{r.email}{r.role && ` · ${r.role}`}</p>
                  <p className="text-sm text-slate-700 dark:text-slate-300 mt-1">“{r.comment}”</p>
                </div>
                <div className="flex gap-2 shrink-0 self-start">
                  {r.status !== 'approved' && <button disabled={busyId === r.id} onClick={() => act(r.id, () => api.setReviewStatus(r.id, 'approved'))} className="px-3 py-1.5 rounded-lg bg-emerald-500/15 text-emerald-600 text-xs font-semibold flex items-center gap-1 disabled:opacity-50"><Check className="w-3.5 h-3.5" /> Approve</button>}
                  {r.status !== 'rejected' && <button disabled={busyId === r.id} onClick={() => act(r.id, () => api.setReviewStatus(r.id, 'rejected'))} className="px-3 py-1.5 rounded-lg bg-red-500/15 text-red-500 text-xs font-semibold flex items-center gap-1 disabled:opacity-50"><X className="w-3.5 h-3.5" /> {r.status === 'approved' ? 'Unpublish' : 'Reject'}</button>}
                </div>
              </li>
            ))}
          </ul>
        )}
      </GlassCard>
    </div>
  );
}

export const AdminDashboardPage = () => {
  const [user, setUser] = useState(undefined); // undefined = checking

  useEffect(() => {
    if (!firebaseConfigured) { setUser(null); return undefined; }
    return onAuthStateChanged(auth, (u) => setUser(u));
  }, []);

  if (!firebaseConfigured) return <Dashboard />;
  if (user === undefined) return <div className="pt-40 flex justify-center"><Loader2 className="w-6 h-6 animate-spin text-primary" /></div>;
  if (!user) return <Login />;
  return <Dashboard onSignOut={() => signOut(auth)} />;
};
