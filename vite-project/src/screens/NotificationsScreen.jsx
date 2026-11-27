import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Check, 
  Briefcase, 
  Calendar, 
  MessageSquare, 
  FileText, 
  Bell, 
  GraduationCap, 
  CheckCircle2, 
  Trash2 
} from 'lucide-react';

export default function NotificationsScreen() {
  const { 
    setCurrentScreen, 
    notifications, 
    markAllNotificationsRead, 
    markNotificationRead,
    showToast 
  } = useApp();

  const [activeFilter, setActiveFilter] = useState('all'); // 'all' | 'engagements' | 'consultations' | 'updates'

  const [notificationList, setNotificationList] = useState([
    {
      id: "n-1",
      section: "today",
      category: "engagements",
      title: "Project Milestone Approved",
      time: "2h ago",
      snippet: "RightWave PMO W06 report has been reviewed and signed off by Jacky Hood.",
      unread: true,
      icon: Briefcase,
      iconColor: "text-blue-600 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60"
    },
    {
      id: "n-2",
      section: "today",
      category: "consultations",
      title: "Hearing Strategy Dry-Run Tomorrow",
      time: "4h ago",
      snippet: "Consultation with Jacky Hood confirmed for tomorrow at 10:00 AM PST via video conference.",
      unread: true,
      icon: Calendar,
      iconColor: "text-emerald-600 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60"
    },
    {
      id: "n-3",
      section: "yesterday",
      category: "consultations",
      title: "Message from Consultant",
      time: "Yesterday",
      snippet: "Adekunle Babasola: 'LeadSquared college intake workflow has been configured for the upcoming cohort.'",
      unread: true,
      icon: MessageSquare,
      iconColor: "text-purple-600 dark:text-purple-300 bg-purple-50 dark:bg-purple-950/60"
    },
    {
      id: "n-4",
      section: "yesterday",
      category: "engagements",
      title: "New Document Uploaded",
      time: "Yesterday",
      snippet: "FieldDay PMO team uploaded WBS_Risk_Registry_v2.pdf to your active workspace.",
      unread: false,
      icon: FileText,
      iconColor: "text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800"
    },
    {
      id: "n-5",
      section: "earlier",
      category: "updates",
      title: "PMW Global Webinar Alert",
      time: "3d ago",
      snippet: "Judith Bragg hosts 'The 4-Month PM Leadership Window' tomorrow at 11 AM PST.",
      unread: false,
      icon: Bell,
      iconColor: "text-amber-600 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60"
    },
    {
      id: "n-6",
      section: "earlier",
      category: "updates",
      title: "New Collegiate Applicant",
      time: "4d ago",
      snippet: "Foothill student Maya Patel applied for the Agile Project Coordinator Job-Share cohort.",
      unread: false,
      icon: GraduationCap,
      iconColor: "text-indigo-600 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60"
    }
  ]);

  const handleMarkAllRead = () => {
    setNotificationList(prev => prev.map(n => ({ ...n, unread: false })));
    markAllNotificationsRead();
    showToast("All notifications marked as read ✓");
  };

  const handleToggleRead = (id) => {
    setNotificationList(prev => prev.map(n => n.id === id ? { ...n, unread: false } : n));
    markNotificationRead(id);
  };

  const filteredList = notificationList.filter(n => {
    if (activeFilter === 'all') return true;
    return n.category === activeFilter;
  });

  const unreadCount = filteredList.filter(n => n.unread).length;

  const todayList = filteredList.filter(n => n.section === 'today');
  const yesterdayList = filteredList.filter(n => n.section === 'yesterday');
  const earlierList = filteredList.filter(n => n.section === 'earlier');

  return (
    <div className="space-y-3.5 pb-6 animate-in fade-in duration-200">
      
      {/* 1. TOP HEADER (Clean mobile header, no back button) */}
      <div className="flex items-center justify-between pt-1 pb-1">
        <div className="flex items-center gap-2">
          <h1 className="font-heading font-black text-base text-slate-900 dark:text-white">
            Notifications
          </h1>
          {unreadCount > 0 && (
            <span className="px-2 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-bold">
              {unreadCount} new
            </span>
          )}
        </div>

        {notificationList.some(n => n.unread) && (
          <button
            onClick={handleMarkAllRead}
            className="flex items-center gap-1 text-xs font-bold text-[#8B4C8C] dark:text-purple-400 hover:underline"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Mark all read</span>
          </button>
        )}
      </div>

      {/* 2. FILTER PILLS (Matching reference Image 4 top bar) */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none -mx-4 px-4">
        {[
          { id: 'all', label: 'All' },
          { id: 'engagements', label: 'Engagements' },
          { id: 'consultations', label: 'Consultations' },
          { id: 'updates', label: 'Updates' }
        ].map((pill) => {
          const isActive = activeFilter === pill.id;
          return (
            <button
              key={pill.id}
              onClick={() => setActiveFilter(pill.id)}
              className={`shrink-0 px-4 py-1.5 rounded-full text-xs font-bold tracking-tight transition-all ${
                isActive
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-xs'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-100 dark:border-slate-700 hover:bg-slate-50'
              }`}
            >
              {pill.label}
            </button>
          );
        })}
      </div>

      {/* 3. INBOX HEADER & MARK ALL READ (Matching reference Image 4) */}
      <div className="flex items-center justify-between pt-1 text-xs">
        <span className="font-bold text-slate-500 uppercase tracking-wider text-[11px]">
          INBOX ({unreadCount})
        </span>

        <button
          onClick={handleMarkAllRead}
          className="flex items-center gap-1 text-[11px] font-bold text-[#8B4C8C] dark:text-purple-400 hover:text-purple-700 transition-colors bg-purple-50 dark:bg-purple-950/60 px-2.5 py-1 rounded-xl"
        >
          <Check className="w-3.5 h-3.5" />
          <span>Mark all read</span>
        </button>
      </div>

      {/* 4. CHRONOLOGICAL NOTIFICATION LIST */}
      <div className="space-y-4 pt-1">
        
        {/* Section: TODAY */}
        {todayList.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wider px-1">
              <span>TODAY</span>
              <span className="text-[9px] text-slate-400/80 font-mono">TAP TO READ</span>
            </div>

            <div className="space-y-2">
              {todayList.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.id}
                    onClick={() => handleToggleRead(item.id)}
                    className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 relative ${
                      item.unread
                        ? 'bg-white dark:bg-slate-800/95 border-purple-200/80 dark:border-purple-800/60 shadow-xs'
                        : 'bg-slate-50/70 dark:bg-slate-800/40 border-slate-200/50 dark:border-slate-800 text-slate-500'
                    }`}
                  >
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${item.iconColor}`}>
                      <Icon className="w-4 h-4" />
                    </div>

                    <div className="flex-1 min-w-0 pr-4">
                      <div className="flex items-center justify-between">
                        <h4 className={`font-heading text-xs truncate ${item.unread ? 'font-bold text-slate-900 dark:text-white' : 'font-medium text-slate-600 dark:text-slate-300'}`}>
                          {item.title}
                        </h4>
                        <span className="text-[10px] text-slate-400 shrink-0 ml-2">{item.time}</span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                        {item.snippet}
                      </p>
                    </div>

                    {/* Unread Indicator Dot */}
                    {item.unread && (
                      <span className="w-2 h-2 rounded-full bg-slate-900 dark:bg-purple-400 shrink-0 self-center" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Section: YESTERDAY */}
        {yesterdayList.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wider px-1">
              <span>YESTERDAY</span>
              <span className="text-[9px] text-slate-400/80 font-mono">TAP TO READ</span>
            </div>

            <div className="space-y-2">
              {yesterdayList.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.id}
                    onClick={() => handleToggleRead(item.id)}
                    className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 relative ${
                      item.unread
                        ? 'bg-white dark:bg-slate-800/95 border-purple-200/80 dark:border-purple-800/60 shadow-xs'
                        : 'bg-slate-50/70 dark:bg-slate-800/40 border-slate-200/50 dark:border-slate-800 text-slate-500'
                    }`}
                  >
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${item.iconColor}`}>
                      <Icon className="w-4 h-4" />
                    </div>

                    <div className="flex-1 min-w-0 pr-4">
                      <div className="flex items-center justify-between">
                        <h4 className={`font-heading text-xs truncate ${item.unread ? 'font-bold text-slate-900 dark:text-white' : 'font-medium text-slate-600 dark:text-slate-300'}`}>
                          {item.title}
                        </h4>
                        <span className="text-[10px] text-slate-400 shrink-0 ml-2">{item.time}</span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                        {item.snippet}
                      </p>
                    </div>

                    {/* Unread Indicator Dot */}
                    {item.unread && (
                      <span className="w-2 h-2 rounded-full bg-slate-900 dark:bg-purple-400 shrink-0 self-center" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Section: EARLIER */}
        {earlierList.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-wider px-1">
              <span>EARLIER</span>
              <span className="text-[9px] text-slate-400/80 font-mono">ARCHIVED</span>
            </div>

            <div className="space-y-2">
              {earlierList.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.id}
                    onClick={() => handleToggleRead(item.id)}
                    className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 relative ${
                      item.unread
                        ? 'bg-white dark:bg-slate-800/95 border-purple-200/80 dark:border-purple-800/60 shadow-xs'
                        : 'bg-slate-50/70 dark:bg-slate-800/40 border-slate-200/50 dark:border-slate-800 text-slate-500'
                    }`}
                  >
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${item.iconColor}`}>
                      <Icon className="w-4 h-4" />
                    </div>

                    <div className="flex-1 min-w-0 pr-4">
                      <div className="flex items-center justify-between">
                        <h4 className={`font-heading text-xs truncate ${item.unread ? 'font-bold text-slate-900 dark:text-white' : 'font-medium text-slate-600 dark:text-slate-300'}`}>
                          {item.title}
                        </h4>
                        <span className="text-[10px] text-slate-400 shrink-0 ml-2">{item.time}</span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                        {item.snippet}
                      </p>
                    </div>

                    {/* Unread Indicator Dot */}
                    {item.unread && (
                      <span className="w-2 h-2 rounded-full bg-slate-900 dark:bg-purple-400 shrink-0 self-center" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
