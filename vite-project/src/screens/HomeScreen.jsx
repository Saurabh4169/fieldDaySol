import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  SunMedium, 
  ArrowRight, 
  Calendar, 
  Briefcase,
  Activity,
  Scale, 
  Heart, 
  Download, 
  MessageSquare, 
  Zap, 
  Layers, 
  MapPin, 
  ShieldCheck, 
  Rocket, 
  ShieldAlert, 
  GraduationCap, 
  Cpu, 
  CheckCircle2, 
  FolderKanban,
  Users2,
  Phone,
  Clock,
  Award
} from 'lucide-react';
import { 
  COMPANY_INFO, 
  INITIATIVES, 
  SERVICES_COMPANIES, 
  SERVICES_COLLEGES, 
  PROJECT_ENGAGEMENTS 
} from '../data/mockData';

export default function HomeScreen() {
  const { 
    userPersona, 
    openBooking, 
    setIsHealthQuizOpen, 
    setCurrentScreen, 
    setServicesTab, 
    setSelectedService, 
    savedServices, 
    toggleSaveService,
    showToast
  } = useApp();

  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  // Featured Hero Carousel Slides (Matching Reference Image Layout with AI HD Images)
  const heroSlides = [
    {
      id: "hero-1",
      badge: "Featured",
      service: SERVICES_COMPANIES[0], // Full & Part-Time PMs with Backup
      title: "Full & Part-Time PMs with Backup",
      pillBadge: "PMP Certified",
      subtitle: "Silicon Valley, CA • Accelerate Projects. Empower People.",
      image: "/images/fieldday_solutions_team_hero.jpg", // AI HD consulting team photograph
      meta: [
        { icon: MapPin, text: "California" },
        { icon: Briefcase, text: "1-4 Mos" },
        { icon: ShieldCheck, text: "PMP Backup" },
        { icon: Award, text: "10+ PMs" }
      ]
    },
    {
      id: "hero-2",
      badge: "High Impact",
      service: SERVICES_COMPANIES[2], // Turnaround of Struggling Projects
      title: "Turnaround of Struggling Projects",
      pillBadge: "72-Hr SLA",
      subtitle: "San Francisco Bay Area • Rapid PMO Diagnostic & Rescue",
      image: "/images/fieldday-hero-ai.jpg", // AI HD executive tech center
      meta: [
        { icon: Rocket, text: "Rapid Rescue" },
        { icon: Clock, text: "72-Hr SLA" },
        { icon: ShieldAlert, text: "Cost Recovery" },
        { icon: CheckCircle2, text: "100% Rate" }
      ]
    },
    {
      id: "hero-3",
      badge: "Strategic",
      service: SERVICES_COMPANIES[1], // Comprehensive Project Kickoffs
      title: "Comprehensive Project Kickoffs",
      pillBadge: "Charter Locked",
      subtitle: "Silicon Valley, CA • Governance, WBS & Stakeholder Matrix",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1000&auto=format&fit=crop&q=80",
      meta: [
        { icon: Calendar, text: "2-3 Wks" },
        { icon: Layers, text: "WBS Charter" },
        { icon: Users2, text: "Governance" },
        { icon: ShieldCheck, text: "Risk Matrix" }
      ]
    }
  ];

  const currentSlide = heroSlides[currentSlideIndex];
  const isSaved = currentSlide.service && savedServices?.some(s => s.id === currentSlide.service.id);

  // Quick action shortcut cards (Authentic FieldDay Consulting Actions)
  const quickActions = [
    {
      id: 'services',
      label: 'PM Services',
      icon: Briefcase,
      bg: 'bg-purple-50 dark:bg-purple-950/60 text-[#8B4C8C] dark:text-purple-300 border-purple-100 dark:border-purple-900/60',
      action: () => setCurrentScreen('services')
    },
    {
      id: 'kickoffs',
      label: 'Kickoffs',
      icon: Rocket,
      bg: 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-300 border-blue-100 dark:border-blue-900/60',
      action: () => {
        const s = SERVICES_COMPANIES.find(c => c.id === 'comp-2');
        if (s) setSelectedService(s);
      }
    },
    {
      id: 'turnaround',
      label: 'Turnaround',
      icon: ShieldAlert,
      bg: 'bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-300 border-rose-100 dark:border-rose-900/60',
      action: () => {
        const s = SERVICES_COMPANIES.find(c => c.id === 'comp-3');
        if (s) setSelectedService(s);
      }
    },
    {
      id: 'consult',
      label: 'Free Consult',
      icon: Calendar,
      bg: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-300 border-emerald-100 dark:border-emerald-900/60',
      action: () => openBooking()
    }
  ];

  // 4 Featured Services for 2-column grid
  const featuredServices = [
    SERVICES_COMPANIES[0], // Full & Part-Time PMs with Backup
    SERVICES_COMPANIES[1], // Comprehensive Project Kickoffs
    SERVICES_COMPANIES[2], // Turnaround of Struggling Projects
    SERVICES_COLLEGES[0]   // Vetted Collegiate Interns
  ];

  return (
    <div className="space-y-4 pb-6 pt-1 animate-in fade-in duration-300">
      
      {/* 2. HERO BANNER CARD (AI HD Image, No Heavy Overlay, Clean Mobile Structure) */}
      <div className="space-y-1.5">
        <div className="relative overflow-hidden rounded-[22px] bg-slate-900 text-white shadow-[0_12px_28px_rgba(20,48,122,0.18)] border border-slate-200/40 dark:border-white/10 p-3.5 sm:p-4 flex flex-col justify-between min-h-[225px]">
          
          {/* AI HD Image - Crisp, Bright, No Heavy Dark Muddy Overlay */}
          <div className="absolute inset-0 z-0">
            <img
              src={currentSlide.image}
              alt={currentSlide.title}
              className="w-full h-full object-cover transition-all duration-700"
            />
            {/* Subtle natural bottom gradient for crystal clear text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/40 to-transparent pointer-events-none" />
          </div>

          {/* Top Row: "Featured" Pill on Left, Circular White Heart Button on Right */}
          <div className="relative z-10 flex items-center justify-between">
            <span className="px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/20 text-white text-[10px] font-extrabold tracking-tight shadow-sm">
              {currentSlide.badge}
            </span>

            <button
              onClick={() => toggleSaveService(currentSlide.service)}
              className="w-8 h-8 rounded-full bg-white/95 text-slate-900 flex items-center justify-center shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer"
              title={isSaved ? "Saved" : "Save this service"}
              aria-label="Save service"
            >
              <Heart className={`w-3.5 h-3.5 ${isSaved ? 'text-rose-500 fill-rose-500' : 'text-slate-800'}`} />
            </button>
          </div>

          {/* Bottom Content Cluster: Title + Badge, Subtitle, Metadata Strip, Dual Action Buttons */}
          <div className="relative z-10 space-y-2 pt-6">
            
            {/* Title & Pill Badge Row (No cutoff ellipsis) */}
            <div>
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-heading font-black text-sm sm:text-base text-white leading-tight drop-shadow-sm flex-1 min-w-0">
                  {currentSlide.title}
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-purple-500/30 backdrop-blur-md border border-purple-300/40 text-purple-100 text-[10px] font-bold shrink-0">
                  {currentSlide.pillBadge}
                </span>
              </div>
              <p className="text-[11px] text-slate-200/90 font-medium truncate mt-0.5 drop-shadow-xs">
                {currentSlide.subtitle}
              </p>
            </div>

            {/* Metadata Icon Strip Row (All 4 chips fully visible without cutoff) */}
            <div className="flex items-center justify-between gap-1 py-0.5 text-[10px] text-slate-200 font-semibold drop-shadow-xs">
              {currentSlide.meta.map((m, idx) => {
                const MIcon = m.icon;
                return (
                  <div key={idx} className="flex items-center gap-1 shrink-0">
                    <MIcon className="w-3 h-3 text-purple-300" />
                    <span>{m.text}</span>
                  </div>
                );
              })}
            </div>

            {/* Action Buttons Row: White Primary Button & Dark Translucent "Call" Button */}
            <div className="flex items-center gap-2 pt-0.5">
              <button
                onClick={() => openBooking(currentSlide.service?.id || 'comp-1')}
                className="flex-1 py-2.5 px-3.5 rounded-full bg-white text-slate-950 font-heading font-extrabold text-[11px] sm:text-xs flex items-center justify-center gap-1.5 shadow-md hover:bg-slate-100 active:scale-[0.98] transition-all cursor-pointer"
              >
                <span>Request Free Quote</span>
                <ArrowRight className="w-3 h-3 text-slate-950" />
              </button>

              <button
                onClick={() => {
                  window.open('tel:+14085550199');
                  showToast("Connecting to FieldDay Advisory: (408) 555-0199");
                }}
                className="py-2.5 px-4 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/25 text-white font-heading font-bold text-[11px] sm:text-xs flex items-center justify-center gap-1.5 active:scale-[0.98] transition-all shrink-0 cursor-pointer shadow-xs"
                title="Call Advisory Hotline"
              >
                <Phone className="w-3 h-3 text-white" />
                <span>Call</span>
              </button>
            </div>

          </div>

        </div>

        {/* Carousel Pagination Dots (Matching reference image bottom: — • •) */}
        <div className="flex items-center justify-center gap-1.5 pt-0.5">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlideIndex(idx)}
              className={`transition-all duration-300 rounded-full cursor-pointer ${
                currentSlideIndex === idx
                  ? 'w-5 h-1.5 bg-[#8B4C8C] dark:bg-white shadow-xs'
                  : 'w-1.5 h-1.5 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400'
              }`}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* 3. QUICK ACTION SHORTCUTS (Compact height) */}
      <div className="grid grid-cols-4 gap-2">
        {quickActions.map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.id}
              onClick={action.action}
              className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-white dark:bg-slate-800/90 border border-purple-50 dark:border-slate-700/60 shadow-xs hover:shadow-md transition-all group relative"
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center border ${action.bg} transition-transform group-hover:scale-105 relative`}>
                <Icon className="w-4 h-4" strokeWidth={2.2} />
                {action.badge && (
                  <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-rose-500 text-white text-[8px] font-black rounded-full flex items-center justify-center shadow-xs">
                    {action.badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-semibold text-slate-700 dark:text-slate-200 mt-1 tracking-tight truncate w-full text-center">
                {action.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* 4. 2-COLUMN GRID (Featured Services) */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#8B4C8C] dark:text-purple-400 block">
              FEATURED ENGAGEMENTS
            </span>
            <h3 className="font-heading font-extrabold text-base text-slate-900 dark:text-white leading-tight">
              Featured Services
            </h3>
          </div>
          <button
            onClick={() => setCurrentScreen('services')}
            className="text-xs font-bold text-[#8B4C8C] dark:text-purple-400 hover:text-purple-700 transition-colors flex items-center gap-0.5"
          >
            <span>All Services</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {/* 2-Column Grid matching SolarDepot */}
        <div className="grid grid-cols-2 gap-3">
          {featuredServices.map((svc) => {
            const isSaved = savedServices && savedServices.some(s => s.id === svc.id);
            return (
              <div
                key={svc.id}
                onClick={() => setSelectedService(svc)}
                className="rounded-2xl overflow-hidden bg-white dark:bg-slate-800/90 border border-purple-50 dark:border-slate-700/60 shadow-xs hover:shadow-md transition-all group flex flex-col justify-between cursor-pointer"
              >
                {/* Photo with floating Compare & Heart buttons */}
                <div className="relative h-28 w-full overflow-hidden bg-slate-100 dark:bg-slate-700">
                  <img
                    src={svc.image}
                    alt={svc.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                  {/* Floating Action Buttons */}
                  <div className="absolute top-2 right-2 flex items-center gap-1.5">
                    {/* Compare */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setCurrentScreen('services');
                      }}
                      className="w-6 h-6 rounded-full bg-white/90 backdrop-blur-md text-slate-600 hover:text-purple-600 flex items-center justify-center shadow-xs transition-colors"
                      title="Compare"
                    >
                      <Scale className="w-3 h-3" />
                    </button>

                    {/* Heart / Favorite */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSaveService(svc);
                      }}
                      className={`w-6 h-6 rounded-full backdrop-blur-md flex items-center justify-center shadow-xs transition-colors ${
                        isSaved 
                          ? 'bg-rose-500 text-white' 
                          : 'bg-white/90 text-slate-400 hover:text-rose-500'
                      }`}
                      title={isSaved ? "Saved" : "Save"}
                    >
                      <Heart className={`w-3 h-3 ${isSaved ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="p-3 space-y-1.5 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Monospace Code + Duration Metric */}
                    <div className="flex items-center justify-between text-[10px] font-mono font-bold">
                      <span className="text-[#8B4C8C] dark:text-purple-400">
                        {svc.code || 'FDS-PM'}
                      </span>
                      <span className="text-slate-600 dark:text-slate-300">
                        {svc.metric || 'Flexible'}
                      </span>
                    </div>

                    {/* Title */}
                    <h4 className="font-heading font-bold text-xs text-slate-900 dark:text-white line-clamp-2 mt-1 leading-snug">
                      {svc.title}
                    </h4>
                  </div>

                  {/* Category + Details link */}
                  <div className="flex items-center justify-between pt-1 border-t border-slate-100 dark:border-slate-700/60 text-[10px]">
                    <span className="text-slate-400 dark:text-slate-500 truncate max-w-[70px]">
                      {svc.category}
                    </span>
                    <span className="font-bold text-[#8B4C8C] dark:text-purple-400 flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
                      <span>Details</span>
                      <ArrowRight className="w-2.5 h-2.5" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 6. STRATEGIC INITIATIVES (PMW, PMWC, WSC) */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#8B4C8C] dark:text-purple-400 block">
              CORE INITIATIVES
            </span>
            <h3 className="font-heading font-extrabold text-base text-slate-900 dark:text-white leading-tight">
              Strategic Solutions
            </h3>
          </div>
          <button
            onClick={() => setCurrentScreen('resources')}
            className="text-xs font-bold text-[#8B4C8C] dark:text-purple-400 hover:text-purple-700 transition-colors flex items-center gap-0.5"
          >
            <span>Explore All</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {/* Stacked Architecture Cards */}
        <div className="space-y-3">
          {/* Card 1: PMW Consultancy */}
          <div
            onClick={() => {
              setServicesTab('companies');
              setCurrentScreen('services');
            }}
            className="group rounded-3xl overflow-hidden bg-white dark:bg-slate-800/90 border border-purple-50 dark:border-slate-700/60 shadow-xs hover:shadow-md transition-all cursor-pointer"
          >
            <div className="relative h-36 w-full overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&auto=format&fit=crop&q=80"
                alt="PMW Consultancy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
              <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-white text-[9px] font-bold">
                Consulting Services
              </div>
              <div className="absolute bottom-2.5 left-3 right-3">
                <h4 className="font-heading font-black text-sm text-white leading-tight">
                  PMW Consultancy & Advisory
                </h4>
              </div>
            </div>
            <div className="p-3 flex items-center justify-between text-xs">
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                Senior-led PMs & triage turnaround
              </span>
              <span className="font-bold text-[#8B4C8C] dark:text-purple-400 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                <span>Explore Initiative</span>
                <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </div>

          {/* Card 2: Web Support Center */}
          <div
            onClick={() => {
              setCurrentScreen('resources');
            }}
            className="group rounded-3xl overflow-hidden bg-white dark:bg-slate-800/90 border border-purple-50 dark:border-slate-700/60 shadow-xs hover:shadow-md transition-all cursor-pointer"
          >
            <div className="relative h-36 w-full overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1556745757-8d76bdb6984b?w=800&auto=format&fit=crop&q=80"
                alt="Web Support Center"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
              <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-white text-[9px] font-bold">
                Support Platform
              </div>
              <div className="absolute bottom-2.5 left-3 right-3">
                <h4 className="font-heading font-black text-sm text-white leading-tight">
                  Web Support Center (WSC)
                </h4>
              </div>
            </div>
            <div className="p-3 flex items-center justify-between text-xs">
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                24x7x365 branded self-service platform
              </span>
              <span className="font-bold text-[#8B4C8C] dark:text-purple-400 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                <span>Explore Initiative</span>
                <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 7. CASE STUDIES (CASE STUDIES / Client Outcomes) */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#8B4C8C] dark:text-purple-400 block">
              CASE STUDIES
            </span>
            <h3 className="font-heading font-extrabold text-base text-slate-900 dark:text-white leading-tight">
              Client Outcomes
            </h3>
          </div>
          <button
            onClick={() => setCurrentScreen('projects')}
            className="text-xs font-bold text-[#8B4C8C] dark:text-purple-400 hover:text-purple-700 transition-colors flex items-center gap-0.5"
          >
            <span>View All</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {/* Case Study Card matching SolarDepot */}
        <div
          onClick={() => setCurrentScreen('projects')}
          className="group rounded-3xl overflow-hidden bg-white dark:bg-slate-800/90 border border-purple-50 dark:border-slate-700/60 shadow-xs hover:shadow-md transition-all cursor-pointer"
        >
          <div className="relative h-40 w-full overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&auto=format&fit=crop&q=80"
              alt="Commercial PMO Scale"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
            
            {/* Badges */}
            <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
              <span className="px-2 py-0.5 rounded-md bg-white/20 backdrop-blur-md text-white text-[9px] font-bold">
                Enterprise
              </span>
              <span className="px-2 py-0.5 rounded-md bg-black/40 backdrop-blur-md text-white text-[9px] font-bold">
                2024
              </span>
            </div>

            <div className="absolute bottom-2.5 left-3 right-3">
              <h4 className="font-heading font-black text-sm text-white leading-tight">
                RightWave Inc. - Global SaaS PMO Optimization
              </h4>
            </div>
          </div>

          <div className="p-3 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-1 text-slate-500 dark:text-slate-400 text-[11px]">
                <MapPin className="w-3 h-3 text-[#8B4C8C]" />
                <span>San Jose, CA</span>
              </span>
              <span className="font-bold text-slate-800 dark:text-slate-200 text-xs">
                4 Months • On Track
              </span>
            </div>

            <div className="flex items-center justify-between pt-1 border-t border-slate-100 dark:border-slate-700/60 text-xs">
              <span className="text-[11px] font-semibold text-slate-400">
                Verified Engagement
              </span>
              <span className="font-bold text-[#8B4C8C] dark:text-purple-400 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                <span>Case Study</span>
                <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 8. DARK BOTTOM CTA CARD (NEED DEDICATED PM LEADERSHIP? Request a Custom Scope / Book Call) */}
      <div className="rounded-3xl p-5 bg-[#14307A] text-white shadow-xl space-y-3">
        <span className="text-[10px] font-bold tracking-wider uppercase text-purple-200">
          NEED DEDICATED PM LEADERSHIP?
        </span>
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="font-heading font-black text-base text-white leading-snug">
              Request a Custom Scope
            </h3>
            <p className="text-[11px] text-purple-100/80 leading-tight mt-1">
              Enterprise proposals and PM matching prepared within 24 hours.
            </p>
          </div>
          <button
            onClick={() => openBooking()}
            className="py-2.5 px-4 rounded-xl gradient-brand text-white font-heading font-bold text-xs tracking-wide shadow-md hover:scale-105 active:scale-95 transition-all shrink-0"
          >
            Book Call
          </button>
        </div>
      </div>

    </div>
  );
}
