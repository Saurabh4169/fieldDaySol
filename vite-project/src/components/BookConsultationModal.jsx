import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Calendar, Clock, User, Building, Mail, FileText, CheckCircle2, Sparkles, MapPin, ChevronRight, ShieldCheck } from 'lucide-react';
import { TEAM_MEMBERS, SERVICES_COMPANIES, SERVICES_COLLEGES, COMPANY_INFO } from '../data/mockData';

export default function BookConsultationModal() {
  const { isBookingOpen, setIsBookingOpen, bookingContext, addBooking, userPersona } = useApp();

  // Combine services for dropdown
  const allServices = [...SERVICES_COMPANIES, ...SERVICES_COLLEGES];
  const initialService = allServices.find(s => s.id === bookingContext.serviceId)?.title || "General Executive Project Consultation";
  const initialConsultant = TEAM_MEMBERS.find(t => t.id === bookingContext.consultantId)?.name || "Jacky Hood (CEO & Board Chair)";

  const [serviceName, setServiceName] = useState(initialService);
  const [consultant, setConsultant] = useState(initialConsultant);
  const [selectedDate, setSelectedDate] = useState("Dec 04, 2026");
  const [selectedTime, setSelectedTime] = useState("10:30 AM PST");
  const [fullName, setFullName] = useState(userPersona?.name || "");
  const [jobTitle, setJobTitle] = useState(userPersona?.title || "");
  const [company, setCompany] = useState(userPersona?.organization || "");
  const [email, setEmail] = useState("consult@fielddaysolutions.com");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isBookingOpen) return null;

  const dates = [
    { day: "Mon", date: "Dec 01", full: "Dec 01, 2026" },
    { day: "Tue", date: "Dec 02", full: "Dec 02, 2026" },
    { day: "Wed", date: "Dec 03", full: "Dec 03, 2026" },
    { day: "Thu", date: "Dec 04", full: "Dec 04, 2026" },
    { day: "Fri", date: "Dec 05", full: "Dec 05, 2026" }
  ];

  const times = [
    "09:30 AM PST",
    "10:30 AM PST",
    "01:00 PM PST",
    "02:30 PM PST",
    "04:00 PM PST"
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      addBooking({
        id: `b-${Date.now()}`,
        serviceName: serviceName,
        consultant: consultant,
        date: selectedDate,
        time: selectedTime,
        status: "Confirmed",
        zoomLink: "https://zoom.us/j/fds-" + Math.floor(100000 + Math.random() * 900000)
      });
      setIsSubmitting(false);
      setIsBookingOpen(false);
    }, 600);
  };

  return (
    /* 100% Full Page Mobile Container - No Outer Margins */
    <div className="absolute inset-0 z-50 flex flex-col bg-[#F7F5FA] dark:bg-[#0b1120] animate-in fade-in duration-200 overflow-hidden select-none">
      
      {/* --- WHOLE-PAGE GLASS SHINE & ATMOSPHERIC GLOW EFFECTS --- */}
      {/* 1. Ambient Colorful Glow Orbs behind the frosted glass */}
      <div className="absolute -top-20 -left-20 w-64 h-64 rounded-full bg-gradient-to-br from-purple-500/30 to-[#8B4C8C]/20 blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-24 w-72 h-72 rounded-full bg-gradient-to-br from-blue-500/25 to-[#1E5A9C]/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 left-1/4 w-60 h-60 rounded-full bg-gradient-to-tr from-pink-500/20 to-purple-500/20 blur-3xl pointer-events-none" />

      {/* 2. Full-Page Specular Glass Light Sheen (Top-to-Bottom Diagonal Glass Highlight) */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-white/10 to-transparent pointer-events-none z-10 opacity-70 dark:opacity-20" />
      
      {/* 3. Full-Page Dynamic Animated Glass Shine Wave Beam */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
        <div className="w-[200%] h-40 bg-gradient-to-b from-white/35 via-white/15 to-transparent -rotate-45 transform -translate-x-full animate-glass-shine opacity-80" />
      </div>

      {/* --- EDGE-TO-EDGE FROSTED GLASS HEADER --- */}
      <div className="relative px-4 py-3 bg-gradient-to-r from-[#8B4C8C]/95 via-[#5e387c]/95 to-[#1E5A9C]/95 backdrop-blur-xl text-white flex items-center justify-between shrink-0 shadow-md border-b border-white/20 z-20 overflow-hidden">
        {/* Header Glass Reflection */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/25 via-white/5 to-transparent pointer-events-none" />
        <div className="absolute -top-12 -right-8 w-32 h-32 bg-white/15 rounded-full blur-xl pointer-events-none" />

        <div className="flex items-center gap-2.5 relative z-10">
          <div className="w-8 h-8 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/40 shadow-[inset_0_1px_1px_rgba(255,255,255,0.7)] shrink-0">
            <Calendar className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="font-heading font-black text-sm leading-tight text-white drop-shadow-xs">
                Book Free Consultation
              </h3>
              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-400/25 text-emerald-200 border border-emerald-400/40">
                PMP & VP
              </span>
            </div>
            <p className="text-[10.5px] text-purple-100/90 leading-none mt-0.5">
              30-min strategy session with FieldDay senior consultants
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsBookingOpen(false)}
          className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 border border-white/30 text-white flex items-center justify-center transition-colors cursor-pointer relative z-10 shadow-xs"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* --- FORM BODY WITH FROSTED GLASS CARDS --- */}
      <form onSubmit={handleSubmit} className="relative flex-1 overflow-y-auto p-3.5 space-y-3.5 scrollbar-none z-20">
        
        {/* SECTION 1: DATE & TIME SLOT (FROSTED GLASS CARD) */}
        <div className="p-3.5 rounded-2xl glass-surface glass-glow-card space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-[11px] font-extrabold uppercase tracking-wider text-purple-900 dark:text-purple-200 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#8B4C8C] dark:text-purple-400" />
              <span>1. Select Date & Time Slot</span>
            </label>
            <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
              Pacific Time (PST)
            </span>
          </div>
          
          {/* 5-Column Date Pills with Glass Styling */}
          <div className="grid grid-cols-5 gap-1.5">
            {dates.map((d) => {
              const isSelected = selectedDate === d.full;
              return (
                <button
                  type="button"
                  key={d.full}
                  onClick={() => setSelectedDate(d.full)}
                  className={`py-2 px-1 rounded-xl text-center transition-all duration-200 relative overflow-hidden cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-br from-[#8B4C8C] to-[#1E5A9C] text-white shadow-[0_4px_14px_rgba(139,76,140,0.4),inset_0_1px_1px_rgba(255,255,255,0.6)] border border-white/40 font-bold scale-[1.02]'
                      : 'bg-white/90 dark:bg-slate-800/80 border border-purple-100/80 dark:border-slate-700/80 text-slate-700 dark:text-slate-200 hover:border-purple-300 shadow-2xs hover:bg-purple-50/50'
                  }`}
                >
                  {/* Subtle glass reflection on selected pill */}
                  {isSelected && (
                    <div className="absolute inset-0 bg-gradient-to-b from-white/30 to-transparent pointer-events-none" />
                  )}
                  <span className={`block text-[9.5px] uppercase font-semibold ${isSelected ? 'text-purple-100' : 'text-slate-400 dark:text-slate-400'}`}>
                    {d.day}
                  </span>
                  <span className="block text-xs font-black mt-0.5">
                    {d.date.split(' ')[1]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Time Slot Chips with Glass Styling */}
          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {times.map((t) => {
              const isSelected = selectedTime === t;
              return (
                <button
                  type="button"
                  key={t}
                  onClick={() => setSelectedTime(t)}
                  className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold transition-all duration-150 relative overflow-hidden cursor-pointer ${
                    isSelected
                      ? 'bg-purple-600 text-white shadow-[0_3px_10px_rgba(147,51,234,0.35),inset_0_1px_1px_rgba(255,255,255,0.4)] border border-white/30'
                      : 'bg-white/90 dark:bg-slate-800/80 border border-purple-100/80 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 hover:bg-purple-50/50 dark:hover:bg-slate-700'
                  }`}
                >
                  {t}
                </button>
              );
            })}
          </div>
        </div>

        {/* SECTION 2: SERVICE & CONSULTANT (FROSTED GLASS CARD) */}
        <div className="p-3.5 rounded-2xl glass-surface glass-glow-card space-y-3">
          <label className="text-[11px] font-extrabold uppercase tracking-wider text-purple-900 dark:text-purple-200 flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#1E5A9C] dark:text-blue-400" />
            <span>2. Consulting Focus & Advisor</span>
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <span className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 mb-1">
                SERVICE FOCUS
              </span>
              <select
                value={serviceName}
                onChange={(e) => setServiceName(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-white/90 dark:bg-slate-900/90 border border-purple-100/90 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 shadow-2xs font-medium cursor-pointer"
              >
                <option value="General Executive Project Consultation">General Executive Project Consultation</option>
                <optgroup label="For Companies (PMW Consultancy)">
                  {SERVICES_COMPANIES.map(s => (
                    <option key={s.id} value={s.title}>{s.title}</option>
                  ))}
                </optgroup>
                <optgroup label="For Colleges (Alliances & Internships)">
                  {SERVICES_COLLEGES.map(s => (
                    <option key={s.id} value={s.title}>{s.title}</option>
                  ))}
                </optgroup>
              </select>
            </div>

            <div>
              <span className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 mb-1">
                CONSULTANT OF CHOICE
              </span>
              <select
                value={consultant}
                onChange={(e) => setConsultant(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-white/90 dark:bg-slate-900/90 border border-purple-100/90 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 shadow-2xs font-medium cursor-pointer"
              >
                {TEAM_MEMBERS.map(t => (
                  <option key={t.id} value={`${t.name} (${t.role})`}>
                    {t.name} — {t.role}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* SECTION 3: CONTACT INFORMATION (FROSTED GLASS CARD) */}
        <div className="p-3.5 rounded-2xl glass-surface glass-glow-card space-y-2.5">
          <label className="text-[11px] font-extrabold uppercase tracking-wider text-purple-900 dark:text-purple-200 flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-[#8B4C8C] dark:text-purple-400" />
            <span>3. Your Contact Information</span>
          </label>

          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              required
              placeholder="Your Full Name *"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl bg-white/90 dark:bg-slate-900/90 border border-purple-100/90 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 shadow-2xs placeholder-slate-400"
            />
            <input
              type="text"
              placeholder="Title / Role"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl bg-white/90 dark:bg-slate-900/90 border border-purple-100/90 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 shadow-2xs placeholder-slate-400"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              placeholder="Company or College *"
              required
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl bg-white/90 dark:bg-slate-900/90 border border-purple-100/90 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 shadow-2xs placeholder-slate-400"
            />
            <input
              type="email"
              required
              placeholder="Work Email *"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-xl bg-white/90 dark:bg-slate-900/90 border border-purple-100/90 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 shadow-2xs placeholder-slate-400"
            />
          </div>

          <textarea
            rows={2}
            placeholder="Project goals or challenges to discuss? (optional)"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full px-3 py-2 text-xs rounded-xl bg-white/90 dark:bg-slate-900/90 border border-purple-100/90 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 shadow-2xs resize-none placeholder-slate-400"
          />
        </div>

        {/* SECTION 4: CALIFORNIA HEADQUARTERS & DIRECT CONTACT (FROSTED GLASS) */}
        <div className="p-3 rounded-2xl bg-gradient-to-r from-purple-500/10 via-white/70 to-blue-500/10 dark:from-purple-950/40 dark:via-slate-800/60 dark:to-blue-950/40 backdrop-blur-md border border-purple-200/70 dark:border-purple-800/60 flex items-center justify-between text-[11px] gap-2 shadow-2xs">
          <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
            <MapPin className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400 shrink-0" />
            <span className="font-semibold">{COMPANY_INFO.location}</span>
          </div>
          <div className="flex items-center gap-1.5 text-purple-700 dark:text-purple-300 font-bold">
            <Mail className="w-3.5 h-3.5 shrink-0" />
            <a href={`mailto:${COMPANY_INFO.primaryEmail}`} className="hover:underline">
              {COMPANY_INFO.primaryEmail}
            </a>
          </div>
        </div>

        {/* SECTION 5: GLASS SHINE SUBMIT BUTTON */}
        <div className="pt-1 pb-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="relative w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#8B4C8C] via-[#633974] to-[#1E5A9C] text-white font-heading font-extrabold text-xs tracking-wide shadow-[0_8px_25px_rgba(139,76,140,0.4),inset_0_1px_1px_rgba(255,255,255,0.4)] hover:shadow-purple-500/35 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 disabled:opacity-60 overflow-hidden border border-white/25 cursor-pointer"
          >
            {/* Animated internal glass shine beam */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 animate-glass-shine pointer-events-none" />

            {isSubmitting ? (
              <span className="relative z-10 flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                <span>Confirming Free Slot...</span>
              </span>
            ) : (
              <span className="relative z-10 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-200 animate-pulse" />
                <span>Confirm Free Consultation Slot</span>
              </span>
            )}
          </button>
        </div>

      </form>

    </div>
  );
}
