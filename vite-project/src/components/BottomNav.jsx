import React from 'react';
import { useApp } from '../context/AppContext';
import { Home, Briefcase, Sparkles, FolderKanban, User } from 'lucide-react';

export default function BottomNav() {
  const { currentScreen, setCurrentScreen } = useApp();

  return (
    <nav className="w-full px-2 py-0.5 flex items-end justify-around select-none relative">
      {/* 1. Home */}
      <button
        onClick={() => setCurrentScreen('home')}
        className="flex flex-col items-center justify-center flex-1 py-0.5 group transition-all cursor-pointer"
        aria-label="Home"
      >
        <Home 
          className={`w-[18px] h-[18px] transition-transform duration-150 ${
            currentScreen === 'home' 
              ? 'text-[#8B4C8C] dark:text-purple-400 scale-105' 
              : 'text-slate-400 dark:text-slate-400 group-hover:text-slate-600'
          }`} 
          strokeWidth={currentScreen === 'home' ? 2.5 : 1.8} 
        />
        <span
          className={`text-[9.5px] font-semibold mt-0.5 tracking-tight ${
            currentScreen === 'home'
              ? 'text-[#8B4C8C] dark:text-purple-400 font-bold'
              : 'text-slate-400 dark:text-slate-400'
          }`}
        >
          Home
        </span>
        {currentScreen === 'home' ? (
          <span className="w-1 h-1 rounded-full bg-[#8B4C8C] dark:bg-purple-400 mt-0.5 animate-in fade-in" />
        ) : (
          <span className="w-1 h-1 mt-0.5 opacity-0" />
        )}
      </button>

      {/* 2. Services (Briefcase icon - Professional Consulting) */}
      <button
        onClick={() => setCurrentScreen('services')}
        className="flex flex-col items-center justify-center flex-1 py-0.5 group transition-all cursor-pointer"
        aria-label="Services"
      >
        <Briefcase 
          className={`w-[18px] h-[18px] transition-transform duration-150 ${
            currentScreen === 'services' 
              ? 'text-[#8B4C8C] dark:text-purple-400 scale-105' 
              : 'text-slate-400 dark:text-slate-400 group-hover:text-slate-600'
          }`} 
          strokeWidth={currentScreen === 'services' ? 2.5 : 1.8} 
        />
        <span
          className={`text-[9.5px] font-semibold mt-0.5 tracking-tight ${
            currentScreen === 'services'
              ? 'text-[#8B4C8C] dark:text-purple-400 font-bold'
              : 'text-slate-400 dark:text-slate-400'
          }`}
        >
          Services
        </span>
        {currentScreen === 'services' ? (
          <span className="w-1 h-1 rounded-full bg-[#8B4C8C] dark:bg-purple-400 mt-0.5 animate-in fade-in" />
        ) : (
          <span className="w-1 h-1 mt-0.5 opacity-0" />
        )}
      </button>

      {/* 3. CENTER ELEVATED FLOATING BUTTON: Resources (PMW, WSC, Internships) */}
      <div className="flex flex-col items-center -mt-3.5 flex-1 relative z-10">
        <button
          onClick={() => setCurrentScreen('resources')}
          className="relative w-10.5 h-10.5 rounded-full gradient-brand p-0.5 shadow-[0_6px_16px_rgba(139,76,140,0.4)] hover:shadow-[0_8px_20px_rgba(139,76,140,0.55)] hover:scale-105 active:scale-95 transition-all duration-200 flex items-center justify-center border-2 border-white dark:border-slate-800 cursor-pointer"
          aria-label="FieldDay Resources"
          title="FieldDay Resources (PMW, WSC, Internships)"
        >
          {/* Inner glass reflection */}
          <div className="w-full h-full rounded-full flex items-center justify-center bg-gradient-to-br from-white/25 to-transparent">
            <Sparkles className="w-4.5 h-4.5 text-white" strokeWidth={2.4} />
          </div>
        </button>
        <span
          className={`text-[9.5px] font-semibold mt-0.5 tracking-tight ${
            currentScreen === 'resources'
              ? 'text-[#8B4C8C] dark:text-purple-400 font-bold'
              : 'text-slate-500 dark:text-slate-400'
          }`}
        >
          Resources
        </span>
        {currentScreen === 'resources' ? (
          <span className="w-1 h-1 rounded-full bg-[#8B4C8C] dark:bg-purple-400 mt-0.5 animate-in fade-in" />
        ) : (
          <span className="w-1 h-1 mt-0.5 opacity-0" />
        )}
      </div>

      {/* 4. Projects (Project Tracker & Milestones) */}
      <button
        onClick={() => setCurrentScreen('projects')}
        className="flex flex-col items-center justify-center flex-1 py-0.5 group transition-all cursor-pointer"
        aria-label="Projects Tracker"
      >
        <FolderKanban 
          className={`w-[18px] h-[18px] transition-transform duration-150 ${
            currentScreen === 'projects' 
              ? 'text-[#8B4C8C] dark:text-purple-400 scale-105' 
              : 'text-slate-400 dark:text-slate-400 group-hover:text-slate-600'
          }`} 
          strokeWidth={currentScreen === 'projects' ? 2.5 : 1.8} 
        />
        <span
          className={`text-[9.5px] font-semibold mt-0.5 tracking-tight ${
            currentScreen === 'projects'
              ? 'text-[#8B4C8C] dark:text-purple-400 font-bold'
              : 'text-slate-400 dark:text-slate-400'
          }`}
        >
          Projects
        </span>
        {currentScreen === 'projects' ? (
          <span className="w-1 h-1 rounded-full bg-[#8B4C8C] dark:bg-purple-400 mt-0.5 animate-in fade-in" />
        ) : (
          <span className="w-1 h-1 mt-0.5 opacity-0" />
        )}
      </button>

      {/* 5. Profile */}
      <button
        onClick={() => setCurrentScreen('profile')}
        className="flex flex-col items-center justify-center flex-1 py-0.5 group transition-all cursor-pointer"
        aria-label="Profile"
      >
        <User 
          className={`w-[18px] h-[18px] transition-transform duration-150 ${
            currentScreen === 'profile' 
              ? 'text-[#8B4C8C] dark:text-purple-400 scale-105' 
              : 'text-slate-400 dark:text-slate-400 group-hover:text-slate-600'
          }`} 
          strokeWidth={currentScreen === 'profile' ? 2.5 : 1.8} 
        />
        <span
          className={`text-[9.5px] font-semibold mt-0.5 tracking-tight ${
            currentScreen === 'profile'
              ? 'text-[#8B4C8C] dark:text-purple-400 font-bold'
              : 'text-slate-400 dark:text-slate-400'
          }`}
        >
          Profile
        </span>
        {currentScreen === 'profile' ? (
          <span className="w-1 h-1 rounded-full bg-[#8B4C8C] dark:bg-purple-400 mt-0.5 animate-in fade-in" />
        ) : (
          <span className="w-1 h-1 mt-0.5 opacity-0" />
        )}
      </button>
    </nav>
  );
}
