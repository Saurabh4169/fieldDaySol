import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  X, 
  CheckCircle2, 
  Clock, 
  ArrowRight, 
  Sparkles, 
  Shield, 
  ShieldCheck, 
  Heart 
} from 'lucide-react';

export default function ServiceDetailModal() {
  const { selectedService, setSelectedService, openBooking, savedServices, toggleSaveService } = useApp();

  if (!selectedService) return null;

  const isSaved = selectedService && savedServices?.some(s => s.id === selectedService.id);

  return (
    <div className="absolute inset-0 z-50 flex flex-col bg-[#F7F5FA] dark:bg-[#0f172a] animate-in fade-in duration-200 overflow-hidden">
      
      {/* 1. HERO MEDIA HEADER WITH REAL SERVICE IMAGE */}
      <div className="relative h-44 sm:h-48 w-full shrink-0 bg-slate-900 overflow-hidden">
        <img
          src={selectedService.image}
          alt={selectedService.title}
          className="w-full h-full object-cover filter brightness-[0.88]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-black/30" />

        {/* Floating Category Badge */}
        <div className="absolute top-3.5 left-4">
          <span className="px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md border border-white/20 text-white text-[10px] font-extrabold uppercase tracking-wider shadow-sm">
            {selectedService.category}
          </span>
        </div>

        {/* Floating Action Buttons: Save Heart + Close */}
        <div className="absolute top-3.5 right-4 flex items-center gap-2">
          <button
            onClick={() => toggleSaveService(selectedService)}
            className="w-8 h-8 rounded-full bg-white/95 text-slate-900 flex items-center justify-center shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer"
            title={isSaved ? "Saved" : "Save this service"}
            aria-label="Save service"
          >
            <Heart className={`w-4 h-4 ${isSaved ? 'text-rose-500 fill-rose-500' : 'text-slate-800'}`} />
          </button>

          <button
            onClick={() => setSelectedService(null)}
            className="w-8 h-8 rounded-full bg-slate-900/80 text-white flex items-center justify-center backdrop-blur-md border border-white/20 shadow-md hover:bg-slate-900 transition-all cursor-pointer"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Service Title & Code Tag */}
        <div className="absolute bottom-3 left-4 right-4">
          <div className="flex items-center gap-2 text-[10px] font-mono text-purple-200 mb-1">
            <span className="font-bold">{selectedService.code}</span>
            <span>•</span>
            <span>{selectedService.metric}</span>
          </div>
          <h2 className="font-heading font-black text-base sm:text-lg text-white leading-tight drop-shadow-sm">
            {selectedService.title}
          </h2>
        </div>
      </div>

      {/* 2. INNER SCROLLABLE CONTENT BODY */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3.5 scrollbar-none">
        
        {/* 3 Metric Highlight Pills */}
        <div className="grid grid-cols-3 gap-2">
          <div className="p-2.5 rounded-2xl bg-white dark:bg-slate-800/90 border border-purple-100/70 dark:border-slate-700 text-center shadow-xs">
            <Clock className="w-4 h-4 text-[#8B4C8C] dark:text-purple-400 mx-auto mb-1" />
            <span className="block text-[9px] font-bold text-slate-400 uppercase">Duration</span>
            <span className="font-heading font-black text-[11px] text-slate-800 dark:text-white leading-none">
              {selectedService.duration}
            </span>
          </div>

          <div className="p-2.5 rounded-2xl bg-white dark:bg-slate-800/90 border border-purple-100/70 dark:border-slate-700 text-center shadow-xs">
            <ShieldCheck className="w-4 h-4 text-blue-600 dark:text-blue-400 mx-auto mb-1" />
            <span className="block text-[9px] font-bold text-slate-400 uppercase">Coverage</span>
            <span className="font-heading font-black text-[11px] text-slate-800 dark:text-white leading-none">
              PMP + Backup
            </span>
          </div>

          <div className="p-2.5 rounded-2xl bg-white dark:bg-slate-800/90 border border-purple-100/70 dark:border-slate-700 text-center shadow-xs">
            <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mx-auto mb-1" />
            <span className="block text-[9px] font-bold text-slate-400 uppercase">Tier</span>
            <span className="font-heading font-black text-[11px] text-slate-800 dark:text-white leading-none">
              {selectedService.badge}
            </span>
          </div>
        </div>

        {/* FieldDay Proprietary Backup PM Callout Card */}
        <div className="p-3.5 rounded-2xl bg-gradient-to-r from-purple-100/70 via-pink-50/50 to-blue-50/60 dark:from-purple-950/40 dark:via-purple-900/20 dark:to-blue-950/40 border border-purple-200/80 dark:border-purple-800/60 flex items-start gap-3">
          <div className="w-8 h-8 rounded-xl bg-[#8B4C8C] text-white flex items-center justify-center shrink-0 shadow-xs mt-0.5">
            <Shield className="w-4 h-4" />
          </div>
          <div className="space-y-0.5">
            <h4 className="font-heading font-extrabold text-xs text-slate-900 dark:text-white">
              Guaranteed Backup Consultant Included
            </h4>
            <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
              Every PM engagement includes a designated secondary consultant briefed on your architecture. Vacations, illness, or emergency surges never pause delivery.
            </p>
          </div>
        </div>

        {/* Overview & Approach */}
        <div className="space-y-1.5">
          <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500 px-1">
            Overview & Methodology
          </h4>
          <div className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed bg-white dark:bg-slate-800/90 p-3.5 rounded-2xl border border-purple-100/70 dark:border-slate-700 shadow-xs">
            {selectedService.fullDescription}
          </div>
        </div>

        {/* Deliverables & Outcomes */}
        <div className="space-y-1.5">
          <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500 px-1">
            Key Deliverables & Governance
          </h4>
          <div className="space-y-2 bg-white dark:bg-slate-800/90 p-3.5 rounded-2xl border border-purple-100/70 dark:border-slate-700 shadow-xs">
            {selectedService.deliverables?.map((d, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-[#8B4C8C] dark:text-purple-400 shrink-0 mt-0.5" />
                <span className="font-semibold leading-relaxed">{d}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Target Profile ("Ideal For") */}
        <div className="space-y-1.5 pb-2">
          <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500 px-1">
            Ideal For
          </h4>
          <div className="p-3 rounded-2xl bg-white dark:bg-slate-800/70 border border-purple-100/70 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 italic leading-relaxed shadow-xs">
            {selectedService.idealFor}
          </div>
        </div>

      </div>

      {/* 3. PINNED BOTTOM ACTION DOCK */}
      <div className="p-3 px-4 border-t border-purple-100 dark:border-slate-800 bg-white/95 dark:bg-[#0f172a]/95 backdrop-blur-md flex items-center gap-3 shrink-0">
        <button
          onClick={() => setSelectedService(null)}
          className="py-2.5 px-3.5 rounded-xl text-xs font-bold text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 transition-colors"
        >
          Cancel
        </button>

        <button
          onClick={() => {
            const svcId = selectedService.id;
            setSelectedService(null);
            openBooking(svcId);
          }}
          className="flex-1 py-3 px-4 rounded-xl gradient-brand text-white font-heading font-extrabold text-xs tracking-wide shadow-md hover:shadow-purple-500/25 hover:scale-[1.01] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          <span>Request This Service Now</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

    </div>
  );
}
