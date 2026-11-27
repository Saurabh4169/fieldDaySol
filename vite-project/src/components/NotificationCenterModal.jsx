import React from 'react';
import { useApp } from '../context/AppContext';
import { X, Bell, CheckCircle2, Calendar, FolderKanban, Sparkles } from 'lucide-react';

export default function NotificationCenterModal() {
  const { isNotificationsOpen, setIsNotificationsOpen, notifications, markAllNotificationsRead } = useApp();

  if (!isNotificationsOpen) return null;

  const getIcon = (type) => {
    switch (type) {
      case 'project': return FolderKanban;
      case 'event': return Calendar;
      case 'booking': return Sparkles;
      default: return Bell;
    }
  };

  return (
    <div className="absolute inset-0 z-50 flex items-start justify-center p-3 pt-12 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-sm bg-white dark:bg-[#14307A] rounded-3xl shadow-2xl border border-purple-100 dark:border-slate-700 flex flex-col max-h-[85%] overflow-hidden">
        
        {/* Header */}
        <div className="p-4 px-5 border-b border-purple-100 dark:border-slate-700/80 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-purple-600 dark:text-purple-400" />
            <h3 className="font-heading font-bold text-sm text-slate-900 dark:text-white">
              Notifications
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={markAllNotificationsRead}
              className="text-[11px] font-semibold text-purple-600 dark:text-purple-300 hover:underline"
            >
              Mark all read
            </button>
            <button
              onClick={() => setIsNotificationsOpen(false)}
              className="p-1 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Notifications List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
          {notifications.map((n) => {
            const Icon = getIcon(n.type);
            return (
              <div
                key={n.id}
                className={`p-3 rounded-2xl border transition-all text-left flex items-start gap-3 ${
                  n.read
                    ? 'bg-slate-50/70 dark:bg-slate-800/40 border-slate-100 dark:border-slate-800'
                    : 'bg-purple-50/50 dark:bg-purple-950/40 border-purple-200 dark:border-purple-800'
                }`}
              >
                <div className="w-8 h-8 rounded-xl bg-purple-100 dark:bg-purple-900/50 text-purple-600 dark:text-purple-300 flex items-center justify-center shrink-0 mt-0.5">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="font-heading font-semibold text-xs text-slate-800 dark:text-white truncate">
                      {n.title}
                    </p>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 shrink-0 ml-1">
                      {n.time}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
                    {n.message}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
