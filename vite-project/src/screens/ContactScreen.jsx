import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Mail, MapPin, Calendar, Send, CheckCircle2, MessageSquare, HelpCircle, Sparkles } from 'lucide-react';
import { COMPANY_INFO } from '../data/mockData';

function LinkedinIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" {...props}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9h2.79v8.37H6.46v-8.37M7.86 6.5a1.63 1.63 0 1 0 0 3.26 1.63 1.63 0 0 0 0-3.26z" />
    </svg>
  );
}

export default function ContactScreen() {
  const { openBooking, setCurrentScreen, setResourcesTab, showToast, triggerConfetti } = useApp();

  const [name, setName] = useState("");
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSent(true);
    triggerConfetti();
    showToast("Message dispatched to Howard and the FieldDay executive team!");
    setTimeout(() => {
      setIsSent(false);
      setName("");
      setTitle("");
      setCompany("");
      setEmail("");
      setMessage("");
    }, 3000);
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl gradient-brand text-white shadow-xl">
        <span className="text-xs font-bold uppercase tracking-widest text-purple-200">
          Get In Touch
        </span>
        <h1 className="font-heading font-black text-2xl sm:text-3xl lg:text-4xl text-white mt-1">
          FieldDay Will Get Back to You
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-purple-100 max-w-2xl leading-relaxed">
          Whether you need a dedicated project manager with backup, want to establish an internship pipeline, or explore WSC support, our leadership team is ready to connect.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        
        {/* Contact Information & Channels Card */}
        <div className="p-4 sm:p-6 rounded-3xl bg-white dark:bg-[#14307A]/80 border border-purple-100 dark:border-slate-800 shadow-sm space-y-4">
          <div>
            <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white">
              Contact Information
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Direct channels to our California headquarters.
            </p>
          </div>

          <div className="space-y-4">
            {/* Address */}
            <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <div className="p-2 rounded-xl bg-purple-100 dark:bg-purple-900/60 text-purple-600 dark:text-purple-300 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Address
                </span>
                <p className="font-heading font-semibold text-xs sm:text-sm text-slate-800 dark:text-white mt-0.5">
                  {COMPANY_INFO.location}
                </p>
                <p className="text-[11px] text-slate-500">Silicon Valley & Bay Area</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <div className="p-2 rounded-xl bg-blue-100 dark:bg-blue-900/60 text-blue-600 dark:text-blue-300 shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Email Us
                </span>
                <p className="font-heading font-semibold text-xs sm:text-sm text-purple-700 dark:text-purple-300 mt-0.5">
                  <a href={`mailto:${COMPANY_INFO.primaryEmail}`} className="hover:underline">
                    {COMPANY_INFO.primaryEmail}
                  </a>
                </p>
                <p className="text-[11px] text-slate-500">Fast 24-hr response SLA</p>
              </div>
            </div>

            {/* LinkedIn */}
            <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <div className="p-2 rounded-xl bg-indigo-100 dark:bg-indigo-900/60 text-indigo-600 dark:text-indigo-300 shrink-0">
                <LinkedinIcon className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Follow Us
                </span>
                <p className="font-heading font-semibold text-xs sm:text-sm text-indigo-700 dark:text-indigo-300 mt-0.5">
                  <a href={COMPANY_INFO.linkedin} target="_blank" rel="noreferrer" className="hover:underline">
                    LinkedIn / FieldDay Solutions
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Direct Consultation Trigger */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
            <button
              onClick={() => openBooking()}
              className="w-full py-3 px-4 rounded-xl gradient-brand text-white font-heading font-semibold text-xs shadow-md hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Direct Calendar Slot</span>
            </button>

            <button
              onClick={() => {
                setCurrentScreen('resources');
                setResourcesTab('wsc');
              }}
              className="w-full py-2.5 px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-purple-50 text-slate-700 dark:text-slate-300 text-xs font-heading font-semibold transition-all flex items-center justify-center gap-2"
            >
              <HelpCircle className="w-4 h-4 text-purple-600" />
              <span>FDS Support (FAQ & Q&A)</span>
            </button>
          </div>

        </div>

        {/* Contact & Message Form */}
        <div className="p-4 sm:p-6 rounded-3xl bg-white dark:bg-[#14307A]/80 border border-purple-100 dark:border-slate-800 shadow-sm">
          <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white mb-0.5">
            Send an Executive Inquiry
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
            Please fill out this form to connect with our senior partners.
          </p>

          {!isSent ? (
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid grid-cols-1 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-300 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="First and last name"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-300 mb-1.5">
                    Title / Expertise
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. VP Operations, PMP, Dean"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-300 mb-1.5">
                    Company Name / Institution
                  </label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Organization name"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-300 mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your.email@organization.com"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-300 mb-1.5">
                  Message *
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your project timeline, team needs, or questions..."
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                />
              </div>

              <button
                type="submit"
                className="py-3 px-8 rounded-xl gradient-brand text-white font-heading font-semibold text-xs tracking-wide shadow-md hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>SEND MESSAGE</span>
              </button>
            </form>
          ) : (
            <div className="py-12 text-center space-y-3">
              <div className="w-14 h-14 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h4 className="font-heading font-bold text-lg text-slate-900 dark:text-white">
                Message Received!
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                Howard and our team have been notified. We will review your inquiry and follow up within one business day.
              </p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
