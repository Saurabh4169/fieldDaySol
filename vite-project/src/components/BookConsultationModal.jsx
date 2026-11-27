import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Calendar, Clock, User, Building, Mail, FileText, CheckCircle2, Sparkles, MapPin } from 'lucide-react';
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
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-md p-3 animate-in fade-in duration-200">
      <div className="relative w-full h-full max-h-[96%] bg-white dark:bg-[#14307A] rounded-3xl shadow-2xl border border-purple-100 dark:border-slate-700 flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-[#8B4C8C] to-[#1E5A9C] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
              <Calendar className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-lg leading-tight text-white">
                Book Free Consultation
              </h3>
              <p className="text-xs text-purple-100">
                30-min strategy session with FieldDay senior consultants
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsBookingOpen(false)}
            className="p-1.5 rounded-full hover:bg-white/20 text-white/80 hover:text-white transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
          
          {/* Step 1: Select Date & Time */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-300 mb-2">
              1. Select Date & Time Slot
            </label>
            
            {/* Date Pills */}
            <div className="grid grid-cols-5 gap-2 mb-3">
              {dates.map((d) => (
                <button
                  type="button"
                  key={d.full}
                  onClick={() => setSelectedDate(d.full)}
                  className={`py-2 px-1 rounded-xl text-center border transition-all ${
                    selectedDate === d.full
                      ? 'gradient-brand text-white border-transparent shadow-md font-bold'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-purple-300'
                  }`}
                >
                  <span className="block text-[10px] uppercase font-semibold opacity-80">{d.day}</span>
                  <span className="block text-xs font-bold mt-0.5">{d.date.split(' ')[1]}</span>
                </button>
              ))}
            </div>

            {/* Time Slot Chips */}
            <div className="flex flex-wrap gap-2">
              {times.map((t) => (
                <button
                  type="button"
                  key={t}
                  onClick={() => setSelectedTime(t)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                    selectedTime === t
                      ? 'bg-purple-600 text-white border-purple-600 shadow-sm'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-purple-50 dark:hover:bg-slate-700'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Select Service & Consultant */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-300 mb-1.5">
                Service Focus
              </label>
              <select
                value={serviceName}
                onChange={(e) => setServiceName(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="General Executive Project Consultation">General Executive Project Consultation</option>
                <optgroup label="For Companies">
                  {SERVICES_COMPANIES.map(s => (
                    <option key={s.id} value={s.title}>{s.title}</option>
                  ))}
                </optgroup>
                <optgroup label="For Colleges">
                  {SERVICES_COLLEGES.map(s => (
                    <option key={s.id} value={s.title}>{s.title}</option>
                  ))}
                </optgroup>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-300 mb-1.5">
                Consultant of Choice
              </label>
              <select
                value={consultant}
                onChange={(e) => setConsultant(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                {TEAM_MEMBERS.map(t => (
                  <option key={t.id} value={`${t.name} (${t.role})`}>
                    {t.name} — {t.role}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Step 3: Contact Info */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-300 mb-2">
              2. Your Contact Information
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <input
                  type="text"
                  required
                  placeholder="Your Full Name *"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <div>
                <input
                  type="text"
                  placeholder="Title / Area of Expertise"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <div>
                <input
                  type="text"
                  placeholder="Company or College Name *"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <div>
                <input
                  type="email"
                  required
                  placeholder="Work Email Address *"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
            </div>

            <div className="mt-3">
              <textarea
                rows={3}
                placeholder="What challenges or project goals would you like to discuss? (optional)"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
              />
            </div>
          </div>

          {/* Direct Address & Email Info */}
          <div className="p-3.5 rounded-2xl bg-purple-50/70 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800/60 flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs gap-2">
            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
              <MapPin className="w-4 h-4 text-purple-600 dark:text-purple-400 shrink-0" />
              <span>{COMPANY_INFO.location}</span>
            </div>
            <div className="flex items-center gap-2 text-purple-700 dark:text-purple-300 font-semibold">
              <Mail className="w-4 h-4 shrink-0" />
              <a href={`mailto:${COMPANY_INFO.primaryEmail}`} className="hover:underline">
                {COMPANY_INFO.primaryEmail}
              </a>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 rounded-xl gradient-brand text-white font-heading font-semibold text-sm tracking-wide shadow-lg hover:shadow-purple-500/25 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {isSubmitting ? (
                <span>Confirming Booking...</span>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Confirm Free Consultation Slot</span>
                </>
              )}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
