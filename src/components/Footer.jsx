import React from 'react';
import { ArrowUpRight, Github, Twitter, Linkedin, Heart, Shield } from 'lucide-react';

export const Footer = ({ setRoute }) => {
  return (
    <footer className="border-t border-slate-200/80 dark:border-white/5 bg-slate-50 dark:bg-slate-950/50 pt-16 pb-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-200 dark:border-white/5">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-accent flex items-center justify-center text-white font-bold text-sm">
                R
              </div>
              <span className="font-bold text-lg text-slate-900 dark:text-white">
                Royce Digital Solutions
              </span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-sm leading-relaxed">
              Websites, mobile apps, branding, automation and cloud solutions for businesses in Cameroon, across Africa and worldwide. Founded by Amuntum Royce Afegnui in Bamenda.
            </p>
            <div className="flex items-center gap-2 pt-2">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Based in Bamenda, Cameroon
              </span>
            </div>
          </div>

          {/* Column 1: Navigation */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-200 mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li><button onClick={() => setRoute('home')} className="hover:text-primary transition-colors">Home</button></li>
              <li><button onClick={() => setRoute('about')} className="hover:text-primary transition-colors">About Agency</button></li>
              <li><button onClick={() => setRoute('portfolio')} className="hover:text-primary transition-colors">Case Studies</button></li>
              <li><button onClick={() => setRoute('pricing')} className="hover:text-primary transition-colors">Pricing & ROI</button></li>
              <li><button onClick={() => setRoute('testimonials')} className="hover:text-primary transition-colors">Client Reviews</button></li>
            </ul>
          </div>

          {/* Column 2: Capabilities */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-200 mb-4">
              Capabilities
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li><button onClick={() => setRoute('services')} className="hover:text-primary transition-colors">Web Development</button></li>
              <li><button onClick={() => setRoute('services')} className="hover:text-primary transition-colors">Mobile Engineering</button></li>
              <li><button onClick={() => setRoute('services')} className="hover:text-primary transition-colors">Web Applications</button></li>
              <li><button onClick={() => setRoute('services')} className="hover:text-primary transition-colors">Branding Systems</button></li>
              <li><button onClick={() => setRoute('services')} className="hover:text-primary transition-colors">AI & Automations</button></li>
              <li><button onClick={() => setRoute('services')} className="hover:text-primary transition-colors">Cloud Architecture</button></li>
            </ul>
          </div>

          {/* Column 3: Contact & Global Presence */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-200 mb-4">
              Contact
            </h4>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-3">
              Bamenda, Cameroon
            </p>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Information and reviews:
              <br />
              <a href="mailto:amuntmroyce@gmail.com" className="text-slate-900 dark:text-white font-semibold hover:text-primary">
                amuntmroyce@gmail.com
              </a>
              <br />
              <span className="block mt-2">Bookings and company:</span>
              <a href="mailto:amuntumroyce@gmail.com" className="text-slate-900 dark:text-white font-semibold hover:text-primary">
                amuntumroyce@gmail.com
              </a>
            </p>
            <button
              onClick={() => setRoute('contact')}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-primary-hover"
            >
              <span>Book a Free Call</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

        {/* Bottom Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>© {new Date().getFullYear()} Royce Digital Solutions, owned by Amuntum Royce Afegnui. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button onClick={() => setRoute('admin')} className="hover:text-accent font-semibold transition-colors">
              Agency Admin Portal
            </button>
            <span className="hover:text-slate-700 dark:hover:text-slate-300 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-700 dark:hover:text-slate-300 cursor-pointer">Terms of Service</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
