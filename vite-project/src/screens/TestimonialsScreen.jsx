import React from 'react';
import { useApp } from '../context/AppContext';
import { Quote, Star, CheckCircle2, ShieldCheck, Building2, GraduationCap, Calendar, ArrowRight } from 'lucide-react';
import { TESTIMONIALS } from '../data/mockData';

export default function TestimonialsScreen() {
  const { openBooking } = useApp();

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl gradient-brand text-white shadow-xl">
        <span className="text-xs font-bold uppercase tracking-widest text-purple-200">
          Client & Partner Trust
        </span>
        <h1 className="font-heading font-black text-2xl sm:text-3xl lg:text-4xl text-white mt-1">
          Executive Testimonials
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-purple-100 max-w-2xl leading-relaxed">
          Read authentic endorsements from enterprise CEOs, educational leaders, and startup founders who have leveraged FieldDay PMWC consultants and academic alliance programs.
        </p>
      </div>

      {/* Grid of Testimonials (Mobile 1-Column) */}
      <div className="grid grid-cols-1 gap-3">
        {TESTIMONIALS.map((t) => (
          <div
            key={t.id}
            className="p-4 sm:p-5 rounded-3xl bg-white dark:bg-[#14307A]/80 border border-purple-100 dark:border-slate-800 shadow-sm flex flex-col justify-between relative group hover:border-purple-300 dark:hover:border-purple-600 transition-all"
          >
            <Quote className="w-12 h-12 text-purple-100 dark:text-purple-900/40 absolute top-6 right-6 pointer-events-none" />

            <div>
              {/* Star Rating & Domain */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-700 dark:bg-purple-900/60 dark:text-purple-300">
                  {t.highlight}
                </span>
              </div>

              {/* Real Quote */}
              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 italic leading-relaxed font-normal">
                "{t.quote}"
              </p>
            </div>

            {/* Client Info Footer */}
            <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-purple-200 dark:border-purple-800 shadow-sm shrink-0 bg-slate-100">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm text-slate-900 dark:text-white">
                    {t.name}
                  </h4>
                  <p className="text-xs text-purple-600 dark:text-purple-300 font-semibold">
                    {t.title}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {t.company}
                  </p>
                </div>
              </div>

              <div className="hidden sm:flex items-center gap-1 text-[11px] text-emerald-600 font-semibold">
                <CheckCircle2 className="w-4 h-4" />
                <span>Verified</span>
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* CTA Footer */}
      <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
        <div>
          <h3 className="font-heading font-bold text-lg text-white">
            Partner with FieldDay Solutions Today
          </h3>
          <p className="text-xs text-slate-300 mt-1 max-w-xl">
            Join RightWave, MentorCloud, Foothill-DeAnza, and over 2,000 PMW professionals benefiting from our solutions.
          </p>
        </div>

        <button
          onClick={() => openBooking()}
          className="px-6 py-3.5 rounded-2xl gradient-brand text-white font-heading font-semibold text-xs tracking-wide shadow-md hover:scale-105 active:scale-95 transition-all shrink-0 flex items-center gap-2"
        >
          <Calendar className="w-4 h-4" />
          <span>Book Free Strategy Session</span>
        </button>
      </div>

    </div>
  );
}
