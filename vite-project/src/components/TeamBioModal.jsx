import React from 'react';
import { useApp } from '../context/AppContext';
import { X, GraduationCap, Award, Mail, Calendar, Sparkles, CheckCircle2 } from 'lucide-react';

export default function TeamBioModal() {
  const { selectedTeamMember, setSelectedTeamMember, openBooking } = useApp();

  if (!selectedTeamMember) return null;

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-md p-3 animate-in fade-in duration-200">
      <div className="relative w-full h-full max-h-[96%] bg-white dark:bg-[#14307A] rounded-3xl shadow-2xl border border-purple-100 dark:border-slate-700 flex flex-col overflow-hidden">
        
        {/* Cover / Header */}
        <div className="relative p-6 pb-5 bg-gradient-to-br from-[#8B4C8C] via-[#1E5A9C] to-[#14307A] text-white">
          <button
            onClick={() => setSelectedTeamMember(null)}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-start gap-4">
            <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-white/40 shadow-lg bg-slate-800 shrink-0">
              <img 
                src={selectedTeamMember.image} 
                alt={selectedTeamMember.name} 
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-md text-purple-100">
                FieldDay Leadership
              </span>
              <h3 className="font-heading font-bold text-xl text-white mt-1">
                {selectedTeamMember.name}
              </h3>
              <p className="text-xs text-purple-100 font-medium mt-0.5">
                {selectedTeamMember.role}
              </p>
              
              <div className="flex items-center gap-2 mt-2 text-[11px] text-purple-200">
                <Mail className="w-3.5 h-3.5" />
                <span>{selectedTeamMember.email}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          
          {/* Education & Credentials */}
          <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-purple-50/70 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800/60">
            <div className="p-2 rounded-xl bg-purple-600 text-white shrink-0 mt-0.5">
              <GraduationCap className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-[11px] font-bold uppercase tracking-wider text-purple-700 dark:text-purple-300">
                Credentials & Degrees
              </h4>
              <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 mt-0.5">
                {selectedTeamMember.degrees}
              </p>
            </div>
          </div>

          {/* Full Bio */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-300 mb-2">
              Background & Domain Expertise
            </h4>
            <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
              {selectedTeamMember.fullBio}
            </p>
          </div>

          {/* Expertise Tags */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-300 mb-2">
              Specialized Areas
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {selectedTeamMember.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Footer CTA */}
        <div className="p-4 px-6 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 flex items-center justify-between gap-4">
          <button
            onClick={() => setSelectedTeamMember(null)}
            className="text-xs font-semibold text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
          >
            Close
          </button>

          <button
            onClick={() => {
              const tmId = selectedTeamMember.id;
              setSelectedTeamMember(null);
              openBooking(null, tmId);
            }}
            className="px-6 py-3 rounded-xl gradient-brand text-white font-heading font-semibold text-xs tracking-wide shadow-md hover:shadow-purple-500/25 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2"
          >
            <Calendar className="w-4 h-4" />
            <span>Book Meeting with {selectedTeamMember.name.split(' ')[0]}</span>
          </button>
        </div>

      </div>
    </div>
  );
}
