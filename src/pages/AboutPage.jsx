import React from 'react';
import { GlassCard } from '../components/GlassCard';
import { ArrowRight, MapPin, Clock, Wallet, MessageCircle } from 'lucide-react';
import { site } from '../config/site';

export const AboutPage = ({ setRoute }) => {
  const facts = [
    { icon: MapPin, label: 'Based in', value: 'Bamenda', sub: 'Cameroon' },
    { icon: Clock, label: 'We reply within', value: '24 hrs', sub: 'every request' },
    { icon: MessageCircle, label: 'Free calls', value: '8PM-1AM', sub: 'any day, WAT' },
    { icon: Wallet, label: 'Prices in', value: 'FCFA', sub: 'Mobile Money OK' },
  ];

  const pillars = [
    { title: 'Built for our market', desc: 'We design for real conditions in Cameroon and Africa: phones first, light pages that load fast on mobile data, WhatsApp buttons, and payments your customers actually use.' },
    { title: 'Honest, fair pricing', desc: 'Clear prices in FCFA before work begins, paid in stages. No hidden fees, no surprise bills. You always know what you are paying for.' },
    { title: 'You stay in control', desc: 'The website is yours. We explain everything in plain language, train you to manage it, and stay available after launch.' },
    { title: 'Quality that lasts', desc: 'Modern, secure, fast websites and apps, built with care and tested on real phones, so your business looks professional from day one.' },
  ];

  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
      <div className="max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-widest text-primary block mb-3">About Us</span>
        <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">A Cameroonian agency helping African businesses grow online.</h1>
        <p className="mt-6 text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
          {site.name} is a digital agency based in {site.location}, founded by {site.owner}. We build websites, mobile apps, branding, automation and cloud solutions for businesses ready to grow, at prices that work for our market.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {facts.map(({ icon: Icon, label, value, sub }) => (
          <GlassCard key={label} className="text-center py-8">
            <Icon className="w-5 h-5 mx-auto mb-3 text-primary" aria-hidden="true" />
            <span className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider font-semibold block">{label}</span>
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-mono block my-1">{value}</span>
            <span className="text-xs text-slate-500 dark:text-slate-400">{sub}</span>
          </GlassCard>
        ))}
      </div>

      <div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-10">How We Work</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pillars.map((item, idx) => (
            <GlassCard key={item.title}>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">0{idx + 1}</div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{item.title}</h3>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed pl-11">{item.desc}</p>
            </GlassCard>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-10">Meet the Founder</h2>
        <GlassCard className="max-w-xl flex items-center gap-6">
          <div className="w-20 h-20 shrink-0 rounded-2xl bg-gradient-to-tr from-primary to-accent flex items-center justify-center text-white font-bold text-2xl shadow-md shadow-blue-500/20">AR</div>
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">{site.owner}</h3>
            <p className="text-xs font-semibold text-primary dark:text-accent mb-2">{site.ownerRole}</p>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">Founder of {site.name} in {site.location}. Every project is handled personally, from the first call to launch day.</p>
          </div>
        </GlassCard>
      </div>

      <GlassCard className="text-center py-12 bg-gradient-to-b from-primary/5 to-transparent">
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">Ready to talk about your project?</h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto mb-6">Book a free call any evening from 8:00 PM to 1:00 AM, or send us a message.</p>
        <button onClick={() => setRoute('contact')} className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-semibold text-xs shadow-md hover:bg-primary-hover transition-all">
          <span>Contact us</span><ArrowRight className="w-3.5 h-3.5" />
        </button>
      </GlassCard>
    </div>
  );
};
