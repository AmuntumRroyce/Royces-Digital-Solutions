import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { GlassCard } from '../components/GlassCard';
import { ArrowRight, Play, Sparkles, CheckCircle2, Cpu, Globe, Smartphone, Layers, ShieldCheck, Zap, TrendingUp, Star } from 'lucide-react';

export const HomePage = ({ setRoute }) => {
  const [topReview, setTopReview] = useState(null);
  useEffect(() => {
    api.getReviews().then((r) => setTopReview(r.sort((a, b) => b.rating - a.rating)[0] || null)).catch(() => {});
  }, []);

  const technologies = [
    { name: 'React 19 / Next.js', tag: 'Frontend', latency: 'Fast websites' },
    { name: 'Flutter & Swift', tag: 'Mobile', latency: 'Smooth apps' },
    { name: 'Node.js & Go', tag: 'Cloud API', latency: 'Reliable servers' },
    { name: 'Firebase & PostgreSQL', tag: 'Database', latency: 'Secure & reliable' },
    { name: 'PyTorch & Gemini AI', tag: 'AI & Automations', latency: 'Smart automation' },
    { name: 'Docker & Kubernetes', tag: 'DevOps', latency: 'Safe launches' },
  ];

  const featuredProjects = [
    {
        "title": "Online Store for a Fashion Boutique",
        "category": "Web Applications",
        "impact": "Sell online, 24 hours a day",
        "desc": "A shop with a product catalogue, shopping cart, orders sent straight to WhatsApp, and Mobile Money payment.",
        "tags": [
            "React",
            "Firebase",
            "Mobile Money"
        ]
    },
    {
        "title": "School Website and Parent Portal",
        "category": "Web Applications",
        "impact": "Information in one place",
        "desc": "A school website with news, admissions, a results portal for parents and a contact form.",
        "tags": [
            "React",
            "Firebase Auth",
            "Firestore"
        ]
    },
    {
        "title": "WhatsApp Order and Invoice Automation",
        "category": "AI & Automation",
        "impact": "Save hours of manual work",
        "desc": "Automatic replies, order tracking and invoices for businesses that sell mainly through WhatsApp.",
        "tags": [
            "Automation",
            "WhatsApp Business",
            "Google Sheets"
        ]
    }
];

  return (
    <div className="space-y-24 sm:space-y-32">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center justify-center pt-24 pb-12 overflow-hidden">
        {/* Ambient Gradient Glows */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[450px] bg-gradient-to-tr from-primary/20 via-accent/15 to-transparent blur-[140px] pointer-events-none rounded-full" />
        
        <div className="relative max-w-5xl mx-auto text-center px-4 sm:px-6">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100 dark:bg-slate-900/90 border border-slate-200 dark:border-white/10 backdrop-blur-md mb-8 shadow-sm">
            <span className="flex h-2 w-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-800 dark:text-slate-200">
              Digital Agency in Bamenda, Cameroon
            </span>
            <Sparkles className="w-3.5 h-3.5 text-primary dark:text-accent" />
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.08]">
            Turning Ideas Into Powerful{' '}
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Digital Solutions
            </span>
          </h1>

          {/* Subheadline */}
          <p className="mt-6 text-lg sm:text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
            Websites, Applications, Branding, Automation, and AI Solutions for Businesses Ready to Grow.
          </p>

          {/* Action Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => setRoute('contact')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-primary hover:bg-primary-hover text-white font-semibold text-base shadow-lg shadow-blue-600/30 hover:-translate-y-0.5 transition-all"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setRoute('portfolio')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-900/70 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 font-medium text-base border border-slate-200 dark:border-white/10 backdrop-blur-md transition-all"
            >
              <Play className="w-4 h-4 fill-current text-accent" />
              <span>Explore Portfolio</span>
            </button>
          </div>

          {/* Trust Badges */}
          <div className="mt-14 pt-8 border-t border-slate-200 dark:border-white/5 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-1.5">
              
              <span className="text-slate-800 dark:text-slate-200 font-semibold">Fair prices in FCFA</span>
              <span>pay by Mobile Money</span>
            </div>
            <span>•</span>
            <div>Free consultation call, 8 PM to 1 AM</div>
            <span>•</span>
            <div>Reply within 24 hours</div>
          </div>

        </div>
      </section>

      {/* 2. SERVICES BENTO GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-primary block mb-2">
              Capabilities & Offerings
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
              Crafted for Scalability, Speed & Impact
            </h2>
          </div>
          <button
            onClick={() => setRoute('services')}
            className="mt-4 md:mt-0 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-hover"
          >
            <span>View All 6 Core Services</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <GlassCard className="md:col-span-2 group">
            <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-6">
              <Globe className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
              Web & Cloud Applications
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
              Business websites, online stores, dashboards and custom web apps, built with modern tools to be fast and easy to use on any phone.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">Next.js 15</span>
              <span className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">TypeScript</span>
              <span className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">Firebase / Supabase</span>
            </div>
          </GlassCard>

          <GlassCard className="group">
            <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mb-6">
              <Smartphone className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
              Mobile App Development
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
              Fluid, 60fps native iOS and Android apps powered by Flutter and Swift with offline-first synchronization.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">Flutter</span>
              <span className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">Swift / Kotlin</span>
            </div>
          </GlassCard>

          <GlassCard className="group">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 mb-6">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
              Automation & AI Workflows
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
              Autonomous agents, CRM pipelines, and generative workflows that replace hundreds of repetitive manual hours.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">LangChain</span>
              <span className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">Gemini API</span>
            </div>
          </GlassCard>

          <GlassCard className="md:col-span-2 group">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-500 mb-6">
              <Layers className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
              Branding Systems & Cloud Architecture
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
              From seed-to-scale identity guidelines and design systems to multi-region Terraform cloud infrastructure with automatic scaling.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">Figma Tokens</span>
              <span className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">AWS / GCP</span>
              <span className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">Terraform</span>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* 3. FEATURED PROJECTS SPOTLIGHT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-accent block mb-2">
            Sample Projects
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
            Ideas We Can Build For Your Business
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project, idx) => (
            <GlassCard key={idx} className="flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {project.category}
                  </span>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-accent/15 text-accent dark:text-accent-glow">
                    {project.impact}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">
                  {project.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
                  {project.desc}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.tags.map((t, i) => (
                    <span key={i} className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400">
                      {t}
                    </span>
                  ))}
                </div>
                <button
                  onClick={() => setRoute('portfolio')}
                  className="w-full py-2.5 rounded-xl border border-slate-200 dark:border-white/10 hover:border-primary text-slate-800 dark:text-slate-200 text-xs font-semibold hover:text-primary transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>See what is included</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* 4. TECHNOLOGIES STRIP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <GlassCard className="text-center py-12">
          <span className="text-xs font-bold uppercase tracking-widest text-primary block mb-2">
            The Royce Engineering Stack
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mb-8">
            Engineered with Modern, Battle-Tested Frameworks
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {technologies.map((tech, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/5 text-left"
              >
                <span className="text-[10px] font-semibold uppercase text-accent block">
                  {tech.tag}
                </span>
                <span className="text-sm font-bold text-slate-900 dark:text-white block mt-1">
                  {tech.name}
                </span>
                <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 block mt-2">
                  {tech.latency}
                </span>
              </div>
            ))}
          </div>
        </GlassCard>
      </section>

      {/* 5. TESTIMONIALS CALLOUT */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <div className="w-14 h-14 rounded-2xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center mx-auto mb-6">
          <Star className="w-7 h-7 text-amber-400 fill-amber-400" />
        </div>
        {topReview ? (
          <>
            <blockquote className="text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white leading-snug">
              “{topReview.comment}”
            </blockquote>
            <div className="mt-6">
              <p className="font-bold text-slate-900 dark:text-white">{topReview.name}</p>
              {topReview.role && <p className="text-xs text-slate-500 dark:text-slate-400">{topReview.role}</p>}
            </div>
          </>
        ) : (
          <>
            <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white leading-snug">Worked with us? Tell others about it.</h2>
            <button onClick={() => setRoute('testimonials')} className="mt-6 px-6 py-3 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary-hover">Leave a review</button>
          </>
        )}
      </section>

      {/* 6. CALL TO ACTION */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
        <div className="relative rounded-3xl p-10 sm:p-16 overflow-hidden bg-gradient-to-r from-primary to-accent text-white text-center shadow-2xl">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight max-w-2xl mx-auto leading-tight">
            Ready to Grow Your Business Online?
          </h2>
          <p className="mt-4 text-white/90 text-base sm:text-lg max-w-xl mx-auto">
            Book a free call any evening from 8 PM to 1 AM, or send a message. You get a clear plan and price within 24 hours.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => setRoute('contact')}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-900 text-white font-bold text-sm shadow-xl hover:bg-slate-800 transition-all"
            >
              Request Free Consultation
            </button>
            <button
              onClick={() => setRoute('pricing')}
              className="w-full sm:w-auto px-7 py-4 rounded-xl bg-white/20 backdrop-blur-md text-white font-semibold text-sm hover:bg-white/30 transition-all border border-white/20"
            >
              See Pricing
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
