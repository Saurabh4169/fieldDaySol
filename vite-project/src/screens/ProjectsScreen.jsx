import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  FolderKanban, 
  MapPin, 
  ArrowRight, 
  Activity, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  FileText, 
  Download, 
  DollarSign, 
  Calendar, 
  MessageSquare, 
  ShieldCheck, 
  UserCheck 
} from 'lucide-react';
import { MOCK_PROJECTS } from '../data/mockData';

export default function ProjectsScreen() {
  const { setIsHealthQuizOpen, showToast, openBooking, setSelectedTeamMember } = useApp();
  const [selectedFilter, setSelectedFilter] = useState('all'); // 'all' | 'Corporate' | 'Higher-Ed' | 'Turnaround' | 'tracker'
  const [activeProject, setActiveProject] = useState(MOCK_PROJECTS[0]);
  const [showDetailModal, setShowDetailModal] = useState(false);

  const caseStudies = [
    {
      id: "cs-1",
      badge: "Enterprise PMO",
      year: "2024",
      title: "RightWave Inc. - Global SaaS PMO Optimization",
      category: "Corporate",
      location: "San Jose, CA",
      metric: "4 Months • On Track",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&auto=format&fit=crop&q=80",
      desc: "Deployed interim senior project manager with backup co-pilot to establish unified Agile sprint cycles across North American and offshore teams.",
      lead: "Jacky Hood, CEO & Board Chair"
    },
    {
      id: "cs-2",
      badge: "Collegiate Alliances",
      year: "2023",
      title: "Foothill-DeAnza District - Occupational Training Institute",
      category: "Higher-Ed",
      location: "Los Altos Hills, CA",
      metric: "Job-Share • Verified",
      image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&auto=format&fit=crop&q=80",
      desc: "Architected structured part-time internship cohorts, employer sponsorship MOUs, and LeadSquared automated onboarding workflows for college students.",
      lead: "Adekunle Babasola, Director of Strategy"
    },
    {
      id: "cs-3",
      badge: "Turnaround Rescue",
      year: "2023",
      title: "Credibility Nation - Multi-Author Digital Publishing",
      category: "Turnaround",
      location: "Silicon Valley, CA",
      metric: "6 Weeks • Rescued",
      image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&auto=format&fit=crop&q=80",
      desc: "72-hour diagnostic intervention rescued an at-risk digital publishing platform facing severe scope creep, resetting deliverables and launching on target.",
      lead: "Pablo Chu, Corporate Treasurer & VP Product"
    },
    {
      id: "cs-4",
      badge: "PM Coaching",
      year: "2024",
      title: "MentorCloud - Agile Framework Implementation",
      category: "Corporate",
      location: "San Jose, CA",
      metric: "8 Weeks • Scaled",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&auto=format&fit=crop&q=80",
      desc: "Hands-on mentoring for internal tech teams to transition from ad-hoc task tracking to predictable two-week sprint cadences with executive visibility.",
      lead: "Sumati Natarajan, Director of Engineering"
    }
  ];

  const filterPills = [
    { id: 'all', label: 'All' },
    { id: 'Corporate', label: 'Corporate PMO' },
    { id: 'Higher-Ed', label: 'Higher-Ed' },
    { id: 'Turnaround', label: 'Turnaround' },
    { id: 'tracker', label: 'Active Client Tracker' }
  ];

  const filteredStudies = caseStudies.filter(cs => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'tracker') return true;
    return cs.category === selectedFilter;
  });

  return (
    <div className="space-y-4 pb-6 animate-in fade-in duration-300">
      
      {/* 1. Header (SolarDepot style: Subtitle + Title + Count) */}
      <div className="flex items-start justify-between pt-1">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#8B4C8C] dark:text-purple-400 block">
            CASE STUDIES
          </span>
          <h1 className="font-heading font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white leading-tight">
            Project Portfolio
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Verified enterprise deliveries and collegiate alliances.
          </p>
        </div>

        {/* Project Health Quiz CTA */}
        <button
          onClick={() => setIsHealthQuizOpen(true)}
          className="p-2 rounded-2xl bg-white dark:bg-slate-800 border border-purple-100 dark:border-slate-700 text-[#8B4C8C] dark:text-purple-400 shadow-xs hover:bg-purple-50 transition-colors flex items-center gap-1.5"
          title="Run Project Health Quiz"
        >
          <Activity className="w-4 h-4 text-emerald-500" />
          <span className="text-[10px] font-bold hidden sm:inline">Health Quiz</span>
        </button>
      </div>

      {/* 2. Filter Pills */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none -mx-4 px-4">
        {filterPills.map((pill) => {
          const isActive = selectedFilter === pill.id;
          return (
            <button
              key={pill.id}
              onClick={() => setSelectedFilter(pill.id)}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-tight transition-all ${
                isActive
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-xs'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-purple-50 dark:border-slate-700 hover:bg-purple-50'
              }`}
            >
              {pill.label}
            </button>
          );
        })}
      </div>

      {/* 3. Conditional View: Active Tracker or Case Studies */}
      {selectedFilter === 'tracker' ? (
        /* LIVE CLIENT PROJECT TRACKER VIEW */
        <div className="space-y-4 pt-1">
          {/* Active Engagement Selector */}
          <div className="grid grid-cols-2 gap-2">
            {MOCK_PROJECTS.map((p) => {
              const isSelected = p.id === activeProject.id;
              return (
                <button
                  key={p.id}
                  onClick={() => setActiveProject(p)}
                  className={`p-2.5 rounded-2xl text-left border transition-all ${
                    isSelected
                      ? 'border-[#8B4C8C] bg-purple-50/60 dark:bg-purple-950/40 shadow-xs'
                      : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 hover:border-purple-200'
                  }`}
                >
                  <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md inline-block mb-1 ${
                    p.status === 'On Track' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300' : 'bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-300'
                  }`}>
                    {p.status}
                  </span>
                  <h4 className="font-heading font-bold text-xs text-slate-900 dark:text-white truncate">
                    {p.name}
                  </h4>
                  <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full mt-2 overflow-hidden">
                    <div 
                      className="gradient-brand h-full rounded-full transition-all duration-500" 
                      style={{ width: `${p.progress}%` }} 
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Engagement Card Detail */}
          <div className="p-4 rounded-3xl bg-white dark:bg-slate-800/90 border border-purple-100/70 dark:border-slate-700 shadow-sm space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-mono text-purple-600 font-bold uppercase">
                  {activeProject.id.toUpperCase()} • {activeProject.client}
                </span>
                <h3 className="font-heading font-black text-base text-slate-900 dark:text-white mt-0.5 leading-snug">
                  {activeProject.name}
                </h3>
              </div>
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                activeProject.status === 'On Track' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
              }`}>
                {activeProject.status}
              </span>
            </div>

            {/* Progress Bar & Milestone Timeline */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-600 dark:text-slate-300">Completion</span>
                <span className="font-bold text-[#8B4C8C]">{activeProject.progress}%</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-700 h-2.5 rounded-full overflow-hidden">
                <div 
                  className="gradient-brand h-full rounded-full" 
                  style={{ width: `${activeProject.progress}%` }} 
                />
              </div>
            </div>

            {/* Assigned Consultant & Backup */}
            <div className="p-3 rounded-2xl bg-purple-50/50 dark:bg-slate-700/50 border border-purple-100 dark:border-slate-600 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl overflow-hidden border border-purple-200 shrink-0">
                  <img
                    src={activeProject.consultant.avatar}
                    alt={activeProject.consultant.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h5 className="font-heading font-bold text-xs text-slate-900 dark:text-white">
                    {activeProject.consultant.name}
                  </h5>
                  <p className="text-[10px] text-slate-500">
                    Lead Consultant • {activeProject.consultant.title}
                  </p>
                </div>
              </div>

              <button
                onClick={() => showToast(`Opening message channel with ${activeProject.consultant.name}`)}
                className="p-2 rounded-xl bg-white dark:bg-slate-800 text-[#8B4C8C] shadow-xs hover:scale-105 transition-transform"
                title="Message Lead"
              >
                <MessageSquare className="w-4 h-4" />
              </button>
            </div>

            {/* Deliverables List */}
            <div className="space-y-2">
              <h5 className="font-heading font-bold text-xs text-slate-900 dark:text-white">
                Milestones & Deliverables
              </h5>
              <div className="space-y-1.5">
                {activeProject.milestones.map((m, idx) => (
                  <div key={idx} className="flex items-center justify-between text-xs py-1 border-b border-slate-100 dark:border-slate-700/50">
                    <span className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className={`w-3.5 h-3.5 ${m.completed ? 'text-emerald-500' : 'text-slate-300'}`} />
                      <span>{m.title}</span>
                    </span>
                    <span className="text-[10px] text-slate-400">{m.date}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      ) : (
        /* CASE STUDIES LIST VIEW (Matching SolarDepot Image 7) */
        <div className="space-y-4 pt-1">
          {filteredStudies.map((cs) => (
            <div
              key={cs.id}
              onClick={() => {
                showToast(`Viewing Case Study: ${cs.title}`);
              }}
              className="group rounded-3xl overflow-hidden bg-white dark:bg-slate-800/90 border border-purple-50 dark:border-slate-700/60 shadow-xs hover:shadow-md transition-all cursor-pointer"
            >
              {/* Photo Banner with Badges */}
              <div className="relative h-44 w-full overflow-hidden">
                <img
                  src={cs.image}
                  alt={cs.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                
                {/* Badges */}
                <div className="absolute top-3 left-3 flex items-center gap-1.5">
                  <span className="px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-md text-white text-[10px] font-bold">
                    {cs.badge}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-black/40 backdrop-blur-md text-white text-[10px] font-bold">
                    {cs.year}
                  </span>
                </div>

                {/* Title */}
                <div className="absolute bottom-3 left-3 right-3">
                  <h3 className="font-heading font-black text-sm sm:text-base text-white leading-tight">
                    {cs.title}
                  </h3>
                </div>
              </div>

              {/* Bottom Body */}
              <div className="p-3.5 space-y-2">
                <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                  {cs.desc}
                </p>

                <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-100 dark:border-slate-700/60">
                  <span className="flex items-center gap-1 text-slate-500 dark:text-slate-400 text-[11px]">
                    <MapPin className="w-3.5 h-3.5 text-[#8B4C8C]" />
                    <span>{cs.location}</span>
                  </span>
                  <span className="font-bold text-slate-800 dark:text-slate-200 text-xs">
                    {cs.metric}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-1 text-xs">
                  <span className="text-[11px] font-semibold text-slate-400">
                    Verified Engagement
                  </span>
                  <span className="font-bold text-[#8B4C8C] dark:text-purple-400 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                    <span>Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Mini Quiz CTA Banner at bottom */}
      <div className="rounded-3xl p-4 bg-purple-50 dark:bg-purple-950/50 border border-purple-100 dark:border-purple-900/50 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl gradient-brand text-white flex items-center justify-center shrink-0 shadow-xs">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-heading font-bold text-xs text-slate-900 dark:text-white leading-tight">
              Project Health Check
            </h4>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
              2-minute quiz generates instant risk score & advice.
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsHealthQuizOpen(true)}
          className="px-3 py-1.5 rounded-xl gradient-brand text-white font-heading font-bold text-xs hover:scale-105 active:scale-95 transition-all shrink-0"
        >
          Start Quiz
        </button>
      </div>

    </div>
  );
}
