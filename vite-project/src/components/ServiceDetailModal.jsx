import React from 'react';
import { useApp } from '../context/AppContext';
import { X, CheckCircle2, Clock, Tag, ArrowRight, Sparkles, Shield, Users, Heart } from 'lucide-react';

export default function ServiceDetailModal() {
  const { selectedService, setSelectedService, openBooking, savedServices, toggleSaveService } = useApp();

  if (!selectedService) return null;

  const isSaved = selectedService && savedServices?.some(s => s.id === selectedService.id);

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-md p-3 animate-in fade-in duration-200">
      <div className="relative w-full h-full max-h-[96%] bg-white dark:bg-[#14307A] rounded-3xl shadow-2xl border border-purple-100 dark:border-slate-700 flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="px-5 py-4 bg-gradient-to-r from-[#8B4C8C] to-[#1E5A9C] text-white flex items-center justify-between">
          <div className="pr-3 flex-1 min-w-0">
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-md">
              {selectedService.category}
            </span>
            <h3 className="font-heading font-bold text-base leading-snug text-white mt-1 truncate">
              {selectedService.title}
            </h3>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              onClick={() => toggleSaveService(selectedService)}
              className="p-1.5 rounded-full hover:bg-white/20 text-white/90 hover:text-white transition-colors"
              title={isSaved ? "Saved to your list" : "Save this service"}
              aria-label="Save service"
            >
              <Heart className={`w-4.5 h-4.5 ${isSaved ? 'text-rose-300 fill-rose-300' : ''}`} />
            </button>
            <button
              onClick={() => setSelectedService(null)}
              className="p-1.5 rounded-full hover:bg-white/20 text-white/80 hover:text-white transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          
          {/* Metadata badges */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 dark:bg-purple-900/50 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
              <Clock className="w-3.5 h-3.5" />
              Duration: {selectedService.duration}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
              {selectedService.badge}
            </span>
          </div>

          {/* Description */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-300 mb-2">
              Overview & Approach
            </h4>
            <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
              {selectedService.fullDescription}
            </p>
          </div>

          {/* Deliverables */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-300 mb-2.5">
              Key Deliverables & Outcomes
            </h4>
            <div className="space-y-2 bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-100 dark:border-slate-700/60">
              {selectedService.deliverables?.map((d, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0 mt-0.5" />
                  <span className="font-medium leading-relaxed">{d}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Ideal Audience */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-300 mb-1.5">
              Ideal For
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed italic bg-purple-50/50 dark:bg-purple-950/30 p-3 rounded-xl border border-purple-100 dark:border-purple-900/50">
              {selectedService.idealFor}
            </p>
          </div>

        </div>

        {/* Footer CTA */}
        <div className="p-4 px-6 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 flex items-center justify-between gap-4">
          <button
            onClick={() => setSelectedService(null)}
            className="text-xs font-semibold text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
          >
            Cancel
          </button>

          <button
            onClick={() => {
              const svcId = selectedService.id;
              setSelectedService(null);
              openBooking(svcId);
            }}
            className="px-6 py-3 rounded-xl gradient-brand text-white font-heading font-semibold text-xs tracking-wide shadow-md hover:shadow-purple-500/25 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>Request This Service</span>
          </button>
        </div>

      </div>
    </div>
  );
}
