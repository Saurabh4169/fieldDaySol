import React from 'react';
import { useApp } from '../context/AppContext';
import { MapPin, Mail, HelpCircle, ArrowUp, Calendar } from 'lucide-react';
import { COMPANY_INFO } from '../data/mockData';

function LinkedinIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" {...props}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9h2.79v8.37H6.46v-8.37M7.86 6.5a1.63 1.63 0 1 0 0 3.26 1.63 1.63 0 0 0 0-3.26z" />
    </svg>
  );
}

export default function Footer() {
  const { setCurrentScreen, setResourcesTab, openBooking } = useApp();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-[#14307A] text-white pt-8 pb-6 px-4 rounded-3xl mt-8 border-t border-purple-900/60 space-y-6">
      
      {/* Brand & Logo */}
      <div className="space-y-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl overflow-hidden border border-purple-400/40 bg-white p-0.5 shrink-0 shadow-sm">
            <img
              src={COMPANY_INFO.logoUrl}
              alt="FieldDay Logo"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <span className="font-heading font-extrabold text-sm tracking-tight text-white block">
              FieldDay Solutions
            </span>
            <span className="text-[10px] text-purple-200 font-medium">
              {COMPANY_INFO.tagline}
            </span>
          </div>
        </div>

        <p className="text-[11px] text-purple-100/80 leading-relaxed italic">
          "Using FieldDay’s solutions, companies can increase their customer satisfaction, loyalty, revenues and profits."
        </p>

        {/* Social / Contact pills */}
        <div className="flex items-center gap-2 pt-1">
          <a
            href={COMPANY_INFO.linkedin}
            target="_blank"
            rel="noreferrer"
            className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            aria-label="LinkedIn"
          >
            <LinkedinIcon className="w-3.5 h-3.5" />
          </a>
          <a
            href={`mailto:${COMPANY_INFO.primaryEmail}`}
            className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            aria-label="Email"
          >
            <Mail className="w-3.5 h-3.5" />
          </a>
          <button
            onClick={() => {
              setCurrentScreen('resources');
              setResourcesTab('wsc');
            }}
            className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[10px] font-semibold flex items-center gap-1 transition-colors"
          >
            <HelpCircle className="w-3 h-3 text-purple-300" />
            <span>FDS Support</span>
          </button>
        </div>
      </div>

      {/* Quick Nav Links 2-Column Grid */}
      <div className="grid grid-cols-2 gap-4 text-xs text-purple-100/90 pt-2 border-t border-purple-900/80">
        <div>
          <h4 className="font-heading font-bold text-[10px] uppercase tracking-wider text-purple-300 mb-2">
            Consulting
          </h4>
          <ul className="space-y-1.5 text-[11px]">
            <li>
              <button onClick={() => setCurrentScreen('services')} className="hover:text-white transition-colors text-left">
                Companies (PMWC)
              </button>
            </li>
            <li>
              <button onClick={() => setCurrentScreen('services')} className="hover:text-white transition-colors text-left">
                Colleges & Interns
              </button>
            </li>
            <li>
              <button onClick={() => setCurrentScreen('projects')} className="hover:text-white transition-colors text-left">
                Project Tracker
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-bold text-[10px] uppercase tracking-wider text-purple-300 mb-2">
            Initiatives
          </h4>
          <ul className="space-y-1.5 text-[11px]">
            <li>
              <button onClick={() => { setCurrentScreen('resources'); setResourcesTab('community'); }} className="hover:text-white transition-colors text-left">
                PMW Community
              </button>
            </li>
            <li>
              <button onClick={() => { setCurrentScreen('resources'); setResourcesTab('wsc'); }} className="hover:text-white transition-colors text-left">
                WSC Help Center
              </button>
            </li>
            <li>
              <button onClick={() => setCurrentScreen('team')} className="hover:text-white transition-colors text-left">
                10 Consultants
              </button>
            </li>
          </ul>
        </div>
      </div>

      {/* Address & Copyright */}
      <div className="pt-3 border-t border-purple-900/80 flex items-center justify-between text-[10px] text-purple-200/70">
        <span>California, USA • © 2026 FDS</span>
        <button
          onClick={scrollToTop}
          className="flex items-center gap-1 text-purple-300 hover:text-white transition-colors font-medium"
        >
          <span>Top</span>
          <ArrowUp className="w-3 h-3" />
        </button>
      </div>

    </footer>
  );
}
