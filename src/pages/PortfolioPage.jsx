import React, { useState } from 'react';
import { GlassCard } from '../components/GlassCard';
import { ArrowUpRight, CheckCircle2, Filter, Layers, ExternalLink, X } from 'lucide-react';

export const PortfolioPage = ({ setRoute }) => {
  const [filter, setFilter] = useState('All');
  const [activeModalProject, setActiveModalProject] = useState(null);

  // Sample concepts. Replace these with real client projects as you complete them.
  const projects = [
    {
        "id": 1,
        "title": "Online Store for a Fashion Boutique",
        "category": "Web Applications",
        "client": "Sample concept",
        "impact": "Sell online, 24 hours a day",
        "summary": "A shop with a product catalogue, shopping cart, orders sent straight to WhatsApp, and Mobile Money payment.",
        "fullDescription": "Many boutiques sell through WhatsApp status and Facebook, which makes it hard to show prices and track orders. This concept gives a shop its own online store that customers can browse on any phone.",
        "results": [
            "Product catalogue with photos and prices",
            "Order notifications by email and WhatsApp",
            "Mobile Money and card payment options",
            "Simple admin page to add and edit products"
        ],
        "tags": [
            "React",
            "Firebase",
            "Mobile Money"
        ]
    },
    {
        "id": 2,
        "title": "School Website and Parent Portal",
        "category": "Web Applications",
        "client": "Sample concept",
        "impact": "Information in one place",
        "summary": "A school website with news, admissions, a results portal for parents and a contact form.",
        "fullDescription": "Schools often share notices on paper or in WhatsApp groups. This concept puts announcements, admissions information and term results in one secure website parents can open on their phones.",
        "results": [
            "News and events section",
            "Online admission enquiry form",
            "Secure parent login for results",
            "Easy for staff to update"
        ],
        "tags": [
            "React",
            "Firebase Auth",
            "Firestore"
        ]
    },
    {
        "id": 3,
        "title": "Restaurant Menu and Table Booking App",
        "category": "Mobile Apps",
        "client": "Sample concept",
        "impact": "More bookings, fewer missed calls",
        "summary": "A mobile app where customers see the menu, book a table and order for pickup or delivery.",
        "fullDescription": "A restaurant can lose customers when the phone is busy. This concept lets guests view the menu and book or order themselves, with the owner notified instantly.",
        "results": [
            "Menu with photos and prices",
            "Table booking with confirmation",
            "Pickup and delivery orders",
            "Owner notifications"
        ],
        "tags": [
            "Flutter",
            "Firebase",
            "Push notifications"
        ]
    },
    {
        "id": 4,
        "title": "WhatsApp Order and Invoice Automation",
        "category": "AI & Automation",
        "client": "Sample concept",
        "impact": "Save hours of manual work",
        "summary": "Automatic replies, order tracking and invoices for businesses that sell mainly through WhatsApp.",
        "fullDescription": "Business owners spend hours answering the same questions and writing invoices by hand. This concept automates common replies and produces invoices and daily sales summaries.",
        "results": [
            "Automatic answers to common questions",
            "Orders recorded in a spreadsheet",
            "PDF invoices sent to customers",
            "Daily summary to the owner"
        ],
        "tags": [
            "Automation",
            "WhatsApp Business",
            "Google Sheets"
        ]
    },
    {
        "id": 5,
        "title": "Brand Identity for a Local Business",
        "category": "Branding",
        "client": "Sample concept",
        "impact": "Look professional everywhere",
        "summary": "Logo, colours, fonts and social media kit so a business looks consistent online and in print.",
        "fullDescription": "A consistent brand builds trust. This concept covers a logo, colour palette, business card, social media templates and a short guide so the brand looks the same everywhere.",
        "results": [
            "Logo in all needed formats",
            "Colour and font guide",
            "Social media post templates",
            "Business card and flyer design"
        ],
        "tags": [
            "Logo Design",
            "Brand Guide",
            "Social Kit"
        ]
    },
    {
        "id": 6,
        "title": "Clinic Appointment Booking Website",
        "category": "Web Applications",
        "client": "Sample concept",
        "impact": "Fewer queues, happier patients",
        "summary": "A clinic website where patients view services and request appointments online.",
        "fullDescription": "Long waiting lines and phone calls take up staff time. This concept lets patients request appointments online and lets the clinic confirm them by email or SMS.",
        "results": [
            "Services and opening hours",
            "Online appointment requests",
            "Confirmation emails",
            "Secure admin dashboard"
        ],
        "tags": [
            "React",
            "Firestore",
            "Email notifications"
        ]
    }
];

  const categories = ['All', 'Web Applications', 'Mobile Apps', 'AI & Automation', 'Branding'];

  const filteredProjects = filter === 'All'
    ? projects
    : projects.filter(p => p.category === filter);

  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      
      {/* Page Header */}
      <div className="max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-widest text-primary block mb-3">
          Sample Projects
        </span>
        <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
          What We Can Build For You.
        </h1>
        <p className="mt-6 text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
          These sample concepts show the kind of work we do for businesses in Cameroon and across Africa. Real client projects will be added here as we complete them.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl glass-nav w-fit">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              filter === cat
                ? 'bg-primary text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Project Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project) => (
          <GlassCard key={project.id} className="flex flex-col justify-between group">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {project.client}
                </span>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-accent/15 text-accent dark:text-accent-glow">
                  {project.impact}
                </span>
              </div>

              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-primary transition-colors">
                {project.title}
              </h3>

              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
                {project.summary}
              </p>
            </div>

            <div>
              <div className="flex flex-wrap gap-1.5 mb-6">
                {project.tags.map((t, idx) => (
                  <span key={idx} className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                    {t}
                  </span>
                ))}
              </div>

              <button
                onClick={() => setActiveModalProject(project)}
                className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/80 dark:hover:bg-slate-700/80 text-slate-800 dark:text-slate-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>Read Technical Blueprint</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Case Study Modal */}
      {activeModalProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="glass-card max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-3xl p-6 sm:p-10 shadow-2xl relative bg-white dark:bg-slate-900">
            <button
              onClick={() => setActiveModalProject(null)}
              className="absolute top-6 right-6 p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-xs font-bold uppercase tracking-wider text-accent block mb-2">
              {activeModalProject.category} • {activeModalProject.client}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-4">
              {activeModalProject.title}
            </h2>

            <div className="p-4 rounded-xl bg-primary/10 border border-primary/20 text-primary text-sm font-semibold mb-6">
              Goal: {activeModalProject.impact}
            </div>

            <div className="space-y-6 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-2">
                  The Architectural Challenge & Solution
                </h4>
                <p>{activeModalProject.fullDescription}</p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-2">
                  Measurable Results
                </h4>
                <ul className="space-y-2">
                  {activeModalProject.results.map((res, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{res}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-2">
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeModalProject.tags.map((t, idx) => (
                    <span key={idx} className="text-xs font-mono px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 font-semibold">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 dark:border-white/10 flex gap-3">
              <button
                onClick={() => {
                  setActiveModalProject(null);
                  setRoute('contact');
                }}
                className="flex-1 py-3 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-semibold text-center"
              >
                Inquire About Similar Architecture
              </button>
              <button
                onClick={() => setActiveModalProject(null)}
                className="px-6 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
