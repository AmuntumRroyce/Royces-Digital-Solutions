import React from 'react';
import { ContactForm } from '../components/ContactForm';
import { BookCall } from '../components/BookCall';
import { site } from '../config/site';
import { GlassCard } from '../components/GlassCard';
import { Clock, ShieldCheck, Mail, MapPin, CheckCircle2, MessageCircle } from 'lucide-react';

export const ContactPage = () => {
  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      
      {/* Page Title */}
      <div className="max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-widest text-primary block mb-3">
          Get in Touch
        </span>
        <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
          Let’s Build Something Great Together.
        </h1>
        <p className="mt-4 text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
          Whether you run a shop, a school, a startup or a growing company, tell us what you need. Send a message or book a free call.
        </p>
      </div>

      {/* Dual Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Column: Direct Connection & Guarantees */}
        <div className="lg:col-span-5 space-y-6">
          <GlassCard className="p-6 sm:p-8 space-y-6">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              The Royce Direct Access Standard
            </h3>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-500 shrink-0 mt-0.5">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                    Reply Within 24 Hours
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    Every request is read personally by the founder, Amuntum Royce Afegnui, and answered within one day.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0 mt-0.5">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                    Your Ideas Stay Private
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    Your business ideas and information are kept confidential. We can sign a confidentiality agreement before we start if you ask.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center text-accent shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                    Clear Prices, No Surprises
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    You get a clear plan and a fixed price in FCFA before any work begins, and you can pay by Mobile Money in stages.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-200 dark:border-white/5 space-y-3 text-xs text-slate-600 dark:text-slate-400">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary" />
                <a href={`mailto:${site.infoEmail}`} className="hover:text-primary">{site.infoEmail}</a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                <span>{site.location}. Working with clients across Africa and worldwide.</span>
              </div>
            </div>
          </GlassCard>

          {site.whatsapp && (
            <a href={`https://wa.me/${site.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-emerald-500 text-white text-sm font-bold hover:opacity-90"><MessageCircle className="w-4 h-4" /> Chat on WhatsApp</a>
          )}

          <BookCall />
        </div>

        {/* Right Column: Lead Form Connected to Firebase */}
        <div className="lg:col-span-7">
          <ContactForm />
        </div>

      </div>

    </div>
  );
};
