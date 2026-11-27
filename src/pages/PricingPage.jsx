import React, { useState } from 'react';
import { GlassCard } from '../components/GlassCard';
import { Check, ArrowRight, Calculator, Smartphone } from 'lucide-react';
import { formatXAF, approxUSD } from '../config/site';

/**
 * Prices are in FCFA (XAF). They are starting points for the Cameroon and African market:
 * the final price is confirmed after a free consultation. Edit the numbers below any time.
 */
const PLANS = [
  {
    name: 'Starter Website',
    tagline: 'For small businesses, shops, churches, schools and freelancers who need to be found online.',
    installments: 75000, full: 70000, from: false, period: 'one-time',
    features: ['Up to 3 pages (Home, About, Contact)', 'Looks great on phones', 'WhatsApp and call buttons', 'Contact form that emails you', 'Basic Google search setup', 'Ready in about 1 week'],
    cta: 'Get a Starter Website',
  },
  {
    name: 'Business Website',
    tagline: 'For growing businesses that want a professional online presence and regular updates.',
    installments: 200000, full: 180000, from: false, period: 'one-time', highlight: true, badge: 'Most Popular',
    features: ['Up to 8 pages with photo gallery', 'Blog or news section', 'Online booking or enquiry forms', 'Google Search and Google Maps setup', 'Easy admin to edit your content', '30 days free support after launch'],
    cta: 'Get a Business Website',
  },
  {
    name: 'Custom App or Platform',
    tagline: 'Online shops, web apps, mobile apps, school or clinic systems, and automation.',
    installments: 450000, full: 400000, from: true, period: 'depending on features',
    features: ['Web app, mobile app or online store', 'User accounts and admin dashboard', 'Mobile Money and card payment options', 'Automation: WhatsApp, email, reports', 'Free planning call and clear quote', 'Training for you and your team'],
    cta: 'Request a Quote',
  },
];

const PLATFORM = { web: ['Business website', 200000, '2 to 3 weeks'], store: ['Online store (shop + payments)', 350000, '3 to 5 weeks'], webapp: ['Web application', 450000, '4 to 8 weeks'], mobile: ['Mobile app (Android and iOS)', 650000, '6 to 10 weeks'] };
const DESIGN = { template: ['Clean ready-made design, your colours', 0], custom: ['Fully custom design', 60000] };
const EXTRAS = { none: ['No extras', 0], logo: ['Logo and brand colours', 40000], payments: ['Mobile Money / online payments', 100000], automation: ['Automation (WhatsApp, email, reports)', 120000] };

const FAQS = [
  { q: 'How do I pay?', a: 'You pay in stages, usually 50% to start and 50% when the work is finished and you are happy. We accept MTN Mobile Money, Orange Money and bank transfer in Cameroon, and international transfer for clients abroad. Paying in full gets a discount.' },
  { q: 'Are hosting and the domain name included?', a: 'The price covers design and development. A domain name (about 8,000 to 15,000 FCFA per year) and hosting are paid to the provider, usually 15,000 to 50,000 FCFA per year depending on the project. We help you choose and set everything up in your name.' },
  { q: 'Who owns the website?', a: 'You do. After final payment, the website, the design files and the content belong to you.' },
  { q: 'How long does it take?', a: 'A Starter Website takes about a week. A Business Website takes two to three weeks. Apps take longer, and you get a clear timeline before we start.' },
  { q: 'Can you help after the website is live?', a: 'Yes. Every package includes free support after launch. After that we offer simple monthly plans for updates, backups and security, starting from 10,000 FCFA per month.' },
  { q: 'I am outside Cameroon. Can we work together?', a: 'Absolutely. We work with clients across Africa and worldwide, with calls on WhatsApp or video. Prices in dollars are shown as approximate, and we agree the final amount before starting.' },
];

export const PricingPage = ({ setRoute }) => {
  const [payment, setPayment] = useState('full'); // 'full' | 'installments'
  const [platform, setPlatform] = useState('web');
  const [design, setDesign] = useState('template');
  const [extra, setExtra] = useState('none');

  const estimate = PLATFORM[platform][1] + DESIGN[design][1] + EXTRAS[extra][1];
  const discounted = Math.round((estimate * 0.9) / 1000) * 1000;

  const select = 'w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-white/10 text-xs font-medium text-slate-900 dark:text-white';

  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-widest text-primary block mb-3">Fair, Clear Pricing</span>
        <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">Professional work at prices that make sense.</h1>
        <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">Prices in FCFA, built for businesses in Cameroon and across Africa. No hidden fees, and you pay in stages.</p>

        <div className="mt-8 inline-flex items-center p-1.5 rounded-2xl glass-nav" role="group" aria-label="Payment option">
          {[['full', 'Pay in full (save about 10%)'], ['installments', 'Pay in 2 or 3 stages']].map(([k, label]) => (
            <button key={k} aria-pressed={payment === k} onClick={() => setPayment(k)} className={`px-5 py-2 rounded-xl text-xs font-semibold transition-all ${payment === k ? 'bg-primary text-white shadow-sm' : 'text-slate-600 dark:text-slate-400'}`}>{label}</button>
          ))}
        </div>
        <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-slate-500"><Smartphone className="w-3.5 h-3.5" /> MTN Mobile Money, Orange Money and bank transfer accepted</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        {PLANS.map((plan) => {
          const price = payment === 'full' ? plan.full : plan.installments;
          return (
            <GlassCard key={plan.name} glow={plan.highlight} className={`flex flex-col justify-between relative ${plan.highlight ? 'ring-2 ring-accent' : ''}`}>
              {plan.badge && <div className="absolute top-0 right-8 -translate-y-1/2 px-3 py-1 rounded-full bg-gradient-to-r from-primary to-accent text-white text-[10px] font-extrabold uppercase tracking-widest shadow-md">{plan.badge}</div>}
              <div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{plan.name}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">{plan.tagline}</p>
                <div className="mb-6 pb-6 border-b border-slate-200 dark:border-white/5">
                  {plan.from && <span className="text-xs text-slate-500 block">from</span>}
                  <span className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-mono">{formatXAF(price)}</span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 block mt-1">{plan.period} ({approxUSD(price)})</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => <li key={f} className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300"><Check className="w-4 h-4 text-accent shrink-0 mt-0.5" /><span>{f}</span></li>)}
                </ul>
              </div>
              <button onClick={() => setRoute('contact')} className={`w-full py-3.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all ${plan.highlight ? 'bg-primary hover:bg-primary-hover text-white shadow-lg shadow-blue-500/25' : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-800 dark:text-slate-200'}`}>
                <span>{plan.cta}</span><ArrowRight className="w-3.5 h-3.5" />
              </button>
            </GlassCard>
          );
        })}
      </div>

      <GlassCard className="max-w-4xl mx-auto p-8 sm:p-12">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent"><Calculator className="w-5 h-5" /></div>
          <div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Quick Price Estimator</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Choose what you need to see a rough price. We confirm the exact amount after a free call.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div><label htmlFor="est-platform" className="block text-xs font-bold uppercase text-slate-500 mb-2">What are you building?</label>
            <select id="est-platform" value={platform} onChange={(e) => setPlatform(e.target.value)} className={select}>{Object.entries(PLATFORM).map(([k, v]) => <option key={k} value={k}>{v[0]}</option>)}</select></div>
          <div><label htmlFor="est-design" className="block text-xs font-bold uppercase text-slate-500 mb-2">Design</label>
            <select id="est-design" value={design} onChange={(e) => setDesign(e.target.value)} className={select}>{Object.entries(DESIGN).map(([k, v]) => <option key={k} value={k}>{v[0]}</option>)}</select></div>
          <div><label htmlFor="est-extra" className="block text-xs font-bold uppercase text-slate-500 mb-2">Extras</label>
            <select id="est-extra" value={extra} onChange={(e) => setExtra(e.target.value)} className={select}>{Object.entries(EXTRAS).map(([k, v]) => <option key={k} value={k}>{v[0]}</option>)}</select></div>
        </div>

        <div className="p-6 rounded-2xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-xs uppercase font-semibold text-slate-500 block">Estimated price</span>
            <span className="text-3xl font-extrabold font-mono text-primary">~{formatXAF(estimate)}</span>
            <span className="text-xs text-slate-500 block mt-0.5">{approxUSD(estimate)} &middot; {formatXAF(discounted)} if paid in full &middot; about {PLATFORM[platform][2]}</span>
          </div>
          <button onClick={() => setRoute('contact')} className="w-full sm:w-auto px-6 py-3 rounded-xl bg-primary text-white text-xs font-semibold hover:bg-primary-hover shadow-md transition-all">Get my exact quote</button>
        </div>
        <p className="mt-3 text-[11px] text-slate-500">This is an estimate, not a final quote. Hosting and domain are paid separately.</p>
      </GlassCard>

      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white text-center mb-8">Common Questions</h2>
        <div className="space-y-4">
          {FAQS.map((f) => (
            <GlassCard key={f.q} className="p-6"><h4 className="text-sm font-bold text-slate-900 dark:text-white mb-2">{f.q}</h4><p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{f.a}</p></GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
};
