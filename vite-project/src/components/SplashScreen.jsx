import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ChevronRight, ArrowRight, CheckCircle2, ShieldCheck, Users, Headphones } from 'lucide-react';
import { COMPANY_INFO } from '../data/mockData';

export default function SplashScreen() {
  const { completeOnboarding, triggerConfetti } = useApp();
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      step: "01",
      tagline: "ACCELERATE PROJECTS",
      title: "Expert Project Managers On Demand",
      subtitle: "Full & Part-Time PMs with Guaranteed Backup",
      description: "Never let critical deadlines slip. PMW Consultancy delivers credentialed project leaders for up to 4 months with built-in backup coverage, rapid kickoffs, and turnaround interventions.",
      icon: ShieldCheck,
      gradient: "from-purple-600 via-indigo-600 to-blue-700",
      accentBg: "bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300",
      highlights: [
        "Seasoned PMP & Agile specialists",
        "Designated secondary backup consultant",
        "72-hour diagnostic turnaround capability"
      ]
    },
    {
      step: "02",
      tagline: "EMPOWER PEOPLE",
      title: "Internships & College Partnerships",
      subtitle: "Bridging Academic Talent with Industry Needs",
      description: "Empower the next generation while solving administrative shortages. We provide vetted community college interns for job-share roles powered by the LeadSquared platform.",
      icon: Users,
      gradient: "from-blue-600 via-indigo-600 to-purple-700",
      accentBg: "bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300",
      highlights: [
        "Job-share administrative student roles",
        "Consulting for US & Canada colleges",
        "LeadSquared platform integration"
      ]
    },
    {
      step: "03",
      tagline: "SUPPORT MADE SIMPLE",
      title: "24x7x365 Web Support Center",
      subtitle: "Eliminate Endless Phone Queues",
      description: "Your customers deserve instant, accurate web-based support. WSC centralized knowledge platform reduces repetitive telephone calls by up to 68% with low-cost self-service tools.",
      icon: Headphones,
      gradient: "from-[#14307A] via-purple-700 to-[#1E5A9C]",
      accentBg: "bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300",
      highlights: [
        "Instant self-service FAQ knowledge base",
        "Cuts support phone call load drastically",
        "Continuous 24x7x365 coverage"
      ]
    }
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(prev => prev + 1);
    } else {
      triggerConfetti();
      completeOnboarding();
    }
  };

  const slide = slides[currentSlide];
  const IconComponent = slide.icon;

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-md p-3 animate-in fade-in duration-300">
      <div className="relative w-full h-full max-h-[96%] bg-white dark:bg-[#14307A] rounded-3xl shadow-2xl overflow-hidden border border-purple-100 dark:border-slate-800 flex flex-col">
        
        {/* Top Header bar with Logo */}
        <div className="px-6 pt-6 pb-2 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl overflow-hidden border border-purple-200 dark:border-purple-800 shadow-sm bg-white p-0.5">
              <img 
                src={COMPANY_INFO.logoUrl} 
                alt="FieldDay Solutions Logo" 
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="font-heading font-bold text-base leading-tight text-slate-900 dark:text-white">
                FieldDay Solutions
              </h2>
              <p className="text-[11px] text-purple-600 dark:text-purple-300 font-semibold tracking-wide">
                {COMPANY_INFO.tagline}
              </p>
            </div>
          </div>
          
          <button
            onClick={() => {
              triggerConfetti();
              completeOnboarding();
            }}
            className="text-xs font-semibold text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors px-2 py-1"
          >
            Skip
          </button>
        </div>

        {/* Hero Visual Area with Gradient */}
        <div className="relative px-6 py-6 overflow-hidden">
          <div className={`w-full rounded-2xl p-6 bg-gradient-to-br ${slide.gradient} text-white shadow-xl relative overflow-hidden transition-all duration-300`}>
            {/* Background Decorative Rings */}
            <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-white/10 blur-xl pointer-events-none" />
            <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-purple-500/20 blur-lg pointer-events-none" />
            
            <div className="relative z-10 flex items-start justify-between">
              <span className="text-xs font-mono font-bold tracking-wider px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-md">
                STEP {slide.step} OF 03
              </span>
              <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-md flex items-center justify-center border border-white/25 shadow-inner">
                <IconComponent className="w-6 h-6 text-white" />
              </div>
            </div>

            <div className="mt-6 relative z-10">
              <span className="text-[11px] font-bold tracking-widest text-purple-200 uppercase">
                {slide.tagline}
              </span>
              <h3 className="font-heading font-bold text-2xl text-white mt-1 leading-snug">
                {slide.title}
              </h3>
              <p className="text-xs text-purple-100 font-medium mt-1">
                {slide.subtitle}
              </p>
            </div>
          </div>
        </div>

        {/* Slide Body Description */}
        <div className="px-6 flex-1 overflow-y-auto">
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {slide.description}
          </p>

          {/* Highlights checklist */}
          <div className="mt-4 space-y-2">
            {slide.highlights.map((h, i) => (
              <div key={i} className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-200 font-medium">
                <CheckCircle2 className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0" />
                <span>{h}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer with Dots & Action Buttons */}
        <div className="p-6 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-4">
          
          {/* Pagination Dots */}
          <div className="flex items-center gap-2">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentSlide === idx 
                    ? 'w-7 gradient-brand' 
                    : 'w-2 bg-slate-200 dark:bg-slate-700'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          {/* Navigation Action Buttons */}
          <div className="flex items-center gap-2">
            {currentSlide > 0 && (
              <button
                onClick={() => setCurrentSlide(prev => prev - 1)}
                className="px-3 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
              >
                Back
              </button>
            )}

            <button
              onClick={nextSlide}
              className="px-5 py-2.5 rounded-xl gradient-brand text-white font-heading font-semibold text-xs tracking-wide shadow-md hover:shadow-purple-500/25 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2"
            >
              {currentSlide === slides.length - 1 ? (
                <>
                  <span>Get Started</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              ) : (
                <>
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
