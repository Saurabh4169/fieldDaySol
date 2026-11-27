import React from 'react';
import { useApp } from '../context/AppContext';
import { Search, Bell } from 'lucide-react';
import { COMPANY_INFO } from '../data/mockData';

export default function Header() {
  const {
    setCurrentScreen,
    setIsSearchOpen,
    setIsNotificationsOpen,
    unreadCount,
    userPersona
  } = useApp();

  return (
    <header className="w-full px-4 py-2 flex items-center justify-between border-b border-purple-100/70 dark:border-slate-800/80 bg-white/95 dark:bg-[#0f172a]/95 backdrop-blur-md z-20 shrink-0">
      
      {/* Brand Logo (Compact clean height) */}
      <div 
        onClick={() => setCurrentScreen('home')} 
        className="flex items-center cursor-pointer select-none group"
        role="button"
        tabIndex={0}
      >
        <img 
          src={COMPANY_INFO.logoUrl} 
          alt="FieldDay Solutions" 
          className="h-[18px] sm:h-[19px] w-auto object-contain max-w-[95px] select-none"
        />
      </div>

      {/* Right Icons: Search, Notifications Bell, User Persona Avatar */}
      <div className="flex items-center gap-1.5">
        
        {/* Search */}
        <button
          onClick={() => setIsSearchOpen(true)}
          className="p-1.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-purple-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          aria-label="Search"
          title="Search"
        >
          <Search className="w-4 h-4 text-slate-700 dark:text-slate-200" />
        </button>

        {/* Notifications with unread badge */}
        <button
          onClick={() => setCurrentScreen('notifications')}
          className="relative p-1.5 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-purple-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          aria-label="Notifications"
          title="Notifications"
        >
          <Bell className="w-4 h-4 text-slate-700 dark:text-slate-200" />
          {unreadCount > 0 && (
            <span className="absolute top-0.5 right-0.5 w-3.5 h-3.5 bg-rose-500 text-white text-[8px] font-black rounded-full flex items-center justify-center shadow-xs">
              {unreadCount}
            </span>
          )}
        </button>

        {/* User Persona Avatar Circle */}
        <button
          onClick={() => setCurrentScreen('profile')}
          className="w-7 h-7 rounded-xl overflow-hidden border border-purple-200 dark:border-purple-800 shadow-xs ml-0.5 shrink-0 cursor-pointer hover:scale-105 active:scale-95 transition-all"
          title={`${userPersona.name} (${userPersona.type})`}
        >
          <img
            src={userPersona.avatar}
            alt={userPersona.name}
            className="w-full h-full object-cover"
          />
        </button>

      </div>
    </header>
  );
}
