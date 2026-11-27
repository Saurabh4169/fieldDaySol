import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Users2, 
  GraduationCap, 
  Mail, 
  Calendar, 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  Award,
  ExternalLink 
} from 'lucide-react';
import { TEAM_MEMBERS } from '../data/mockData';

export default function TeamScreen() {
  const { setSelectedTeamMember, openBooking } = useApp();

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl gradient-brand text-white shadow-xl">
        <span className="text-xs font-bold uppercase tracking-widest text-purple-200">
          Executive Leadership & Advisory Board
        </span>
        <h1 className="font-heading font-black text-2xl sm:text-3xl lg:text-4xl text-white mt-1">
          Our Team of 10 Consultants
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-purple-100 max-w-2xl leading-relaxed">
          Thinkers, leaders, and seasoned practitioners bringing deep domain expertise in telecommunications, avionics, higher education, SaaS, finance, and corporate strategy to every client engagement.
        </p>
      </div>

      {/* Team Cards Mobile Grid */}
      <div className="grid grid-cols-1 gap-3">
        {TEAM_MEMBERS.map((member) => (
          <div
            key={member.id}
            onClick={() => setSelectedTeamMember(member)}
            className="p-4 sm:p-5 rounded-3xl bg-white dark:bg-[#14307A]/80 border border-purple-100 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all cursor-pointer flex flex-col justify-between group"
          >
            <div>
              {/* Image & Basic Info */}
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-purple-200 dark:border-purple-800 shadow-sm shrink-0 bg-slate-800 group-hover:scale-105 transition-transform">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors truncate">
                    {member.name}
                  </h3>
                  <p className="text-xs font-semibold text-purple-600 dark:text-purple-300 line-clamp-2 mt-0.5">
                    {member.role}
                  </p>
                </div>
              </div>

              {/* Degrees Pill */}
              <div className="mt-4 flex items-center gap-1.5 p-2 px-3 rounded-xl bg-purple-50/70 dark:bg-purple-950/40 text-[11px] font-semibold text-purple-800 dark:text-purple-300 border border-purple-100 dark:border-purple-900/60">
                <GraduationCap className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{member.degrees}</span>
              </div>

              {/* Short Bio */}
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-3 leading-relaxed line-clamp-3">
                {member.shortBio}
              </p>

              {/* Tags */}
              <div className="mt-4 flex flex-wrap gap-1">
                {member.tags.slice(0, 3).map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-[11px] font-semibold text-purple-700 dark:text-purple-300 group-hover:underline">
                View Full Bio
              </span>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  openBooking(null, member.id);
                }}
                className="px-3.5 py-1.5 rounded-xl gradient-brand text-white text-xs font-heading font-semibold shadow-sm hover:scale-105 active:scale-95 transition-all flex items-center gap-1.5"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book Meeting</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Advisory Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-purple-400">
            FieldDay Founders & Board
          </span>
          <h3 className="font-heading font-bold text-lg text-white mt-0.5">
            Decades of Silicon Valley Governance
          </h3>
          <p className="text-xs text-slate-300 mt-1 max-w-xl">
            Co-founded in 2004 by Phil Maresca, Jacky Hood, and fellow telecommunication innovators, FieldDay brings seasoned executive perspective to high-stakes delivery.
          </p>
        </div>

        <button
          onClick={() => openBooking()}
          className="px-5 py-3 rounded-xl gradient-brand text-white font-heading font-semibold text-xs tracking-wide shadow-md hover:scale-105 active:scale-95 transition-all shrink-0"
        >
          Schedule Executive Briefing
        </button>
      </div>

    </div>
  );
}
