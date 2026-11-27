import React, { useState } from 'react';
import { useApp, PERSONAS } from '../context/AppContext';
import { 
  CheckCircle2, 
  Camera, 
  Edit3, 
  Building2, 
  Mail, 
  Phone, 
  Heart, 
  Scale, 
  MessageSquare, 
  Download, 
  Bell, 
  Headphones, 
  Settings, 
  ChevronRight, 
  RotateCcw, 
  Plus, 
  ArrowRight, 
  FileText, 
  Bookmark, 
  Calendar, 
  Sparkles,
  User
} from 'lucide-react';
import { MOCK_DOWNLOADS, MOCK_ENQUIRIES } from '../data/mockData';

export default function ProfileScreen() {
  const { 
    userPersona, 
    setCurrentScreen,
    openBooking, 
    savedServices, 
    toggleSaveService, 
    setSelectedService, 
    showToast, 
    triggerConfetti,
    profileTab,
    setProfileTab
  } = useApp();

  const [activeTab, setActiveTab] = useState(profileTab || 'account');

  React.useEffect(() => {
    if (profileTab) {
      setActiveTab(profileTab);
    }
  }, [profileTab]);
  const [isEditing, setIsEditing] = useState(false);
  const [userName, setUserName] = useState(userPersona.name);
  const [userTitle, setUserTitle] = useState(userPersona.title);
  const [userOrg, setUserOrg] = useState(userPersona.organization);
  const [docSearch, setDocSearch] = useState('');

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setIsEditing(false);
    triggerConfetti();
    showToast("Profile updated successfully!");
  };

  const handleResetSession = () => {
    localStorage.clear();
    showToast("Demo session reset to defaults.");
    setTimeout(() => {
      window.location.reload();
    }, 500);
  };

  const tabs = [
    { id: 'account', label: 'Account' },
    { id: 'saved', label: `Saved (${savedServices?.length || 0})` },
    { id: 'enquiries', label: `Quotes (${MOCK_ENQUIRIES.length})` },
    { id: 'downloads', label: 'Downloads' }
  ];

  return (
    <div className="space-y-3.5 pb-6 animate-in fade-in duration-200">
      
      {/* 1. TOP SEGMENTED TABS (No Back Button - Clean Flipkart/Amazon style) */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none -mx-4 px-4 pt-1">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                setProfileTab(tab.id);
              }}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-tight transition-all ${
                isActive
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-xs'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-100 dark:border-slate-700 hover:bg-slate-50'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* ─────────────────────────────────────────────────────────────
          TAB 1: ACCOUNT OVERVIEW
         ───────────────────────────────────────────────────────────── */}
      {activeTab === 'account' && (
        <div className="space-y-4 animate-in fade-in duration-200">
          
          {/* User Card */}
          <div className="p-4 sm:p-5 rounded-3xl bg-white dark:bg-slate-800/90 border border-purple-100/70 dark:border-slate-700 shadow-xs space-y-3">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-13 h-13 rounded-2xl overflow-hidden ring-2 ring-purple-200 dark:ring-purple-800 shadow-xs bg-slate-900 flex items-center justify-center">
                    {userPersona.avatar ? (
                      <img
                        src={userPersona.avatar}
                        alt={userName}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="font-heading font-black text-white text-lg">{userName.charAt(0)}</span>
                    )}
                  </div>
                  <button 
                    onClick={() => setIsEditing(true)}
                    className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#8B4C8C] text-white flex items-center justify-center shadow-xs"
                    title="Change Photo"
                  >
                    <Camera className="w-2.5 h-2.5" />
                  </button>
                </div>

                <div>
                  <div className="flex items-center gap-1.5">
                    <h2 className="font-heading font-extrabold text-base text-slate-900 dark:text-white leading-tight">
                      {userName}
                    </h2>
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 fill-emerald-100 dark:fill-emerald-950" />
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {userTitle}
                  </p>
                  <div className="mt-1 inline-block px-2 py-0.5 rounded-md bg-purple-50 dark:bg-purple-950/60 border border-purple-200 dark:border-purple-800 text-[10px] font-bold text-[#8B4C8C] dark:text-purple-300">
                    Verified Enterprise Partner
                  </div>
                </div>
              </div>

              <button
                onClick={() => setIsEditing(!isEditing)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 transition-colors"
                title="Edit Profile"
              >
                <Edit3 className="w-4 h-4" />
              </button>
            </div>

            {/* Contact Rows */}
            <div className="pt-2 border-t border-slate-100 dark:border-slate-700/60 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
              <div className="flex items-center gap-2">
                <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span className="truncate">{userOrg}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span className="truncate">sarah.lin@fielddaysolutions.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span>+1 (555) 382-9011</span>
              </div>
            </div>

            {/* Edit Drawer */}
            {isEditing && (
              <form onSubmit={handleSaveProfile} className="pt-3 border-t border-purple-100 dark:border-slate-700 space-y-2">
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Name</label>
                  <input 
                    type="text" 
                    value={userName} 
                    onChange={e => setUserName(e.target.value)}
                    className="w-full text-xs p-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 mt-0.5"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Title</label>
                  <input 
                    type="text" 
                    value={userTitle} 
                    onChange={e => setUserTitle(e.target.value)}
                    className="w-full text-xs p-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 mt-0.5"
                  />
                </div>
                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="submit"
                    className="flex-1 py-1.5 px-3 rounded-xl gradient-brand text-white font-bold text-xs"
                  >
                    Save Changes
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="py-1.5 px-3 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-200 text-xs font-semibold"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Activity Section */}
          <div className="space-y-1.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 px-1">
              ACTIVITY & WORKSPACE
            </span>

            <div className="rounded-3xl bg-white dark:bg-slate-800/90 border border-purple-100/70 dark:border-slate-700 shadow-xs divide-y divide-slate-100 dark:divide-slate-700/60 overflow-hidden">
              {/* Saved Services Row */}
              <button
                onClick={() => {
                  setActiveTab('saved');
                  setProfileTab('saved');
                }}
                className="w-full p-3.5 flex items-center justify-between text-left hover:bg-slate-50 dark:hover:bg-slate-750 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-500 flex items-center justify-center">
                    <Heart className="w-4 h-4" />
                  </div>
                  <span className="font-heading font-semibold text-xs text-slate-800 dark:text-slate-200">
                    Saved Services
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[#8B4C8C]">
                    {savedServices ? savedServices.length : 0}
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>

              {/* My Enquiries & Quotes Row */}
              <button
                onClick={() => setActiveTab('enquiries')}
                className="w-full p-3.5 flex items-center justify-between text-left hover:bg-slate-50 dark:hover:bg-slate-750 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 flex items-center justify-center">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <span className="font-heading font-semibold text-xs text-slate-800 dark:text-slate-200">
                    My Enquiries & Quotes
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[#8B4C8C]">
                    {MOCK_ENQUIRIES.length}
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>

              {/* Technical Downloads Row */}
              <button
                onClick={() => setActiveTab('downloads')}
                className="w-full p-3.5 flex items-center justify-between text-left hover:bg-slate-50 dark:hover:bg-slate-750 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center">
                    <Download className="w-4 h-4" />
                  </div>
                  <span className="font-heading font-semibold text-xs text-slate-800 dark:text-slate-200">
                    Technical Downloads
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[#8B4C8C]">
                    {MOCK_DOWNLOADS.length}
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            </div>
          </div>

          {/* Preferences Section */}
          <div className="space-y-1.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 px-1">
              PREFERENCES & SUPPORT
            </span>

            <div className="rounded-3xl bg-white dark:bg-slate-800/90 border border-purple-100/70 dark:border-slate-700 shadow-xs divide-y divide-slate-100 dark:divide-slate-700/60 overflow-hidden">
              <button
                onClick={() => setCurrentScreen('notifications')}
                className="w-full p-3.5 flex items-center justify-between text-left hover:bg-slate-50 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center">
                    <Bell className="w-4 h-4" />
                  </div>
                  <span className="font-heading font-semibold text-xs text-slate-800 dark:text-slate-200">
                    Notifications Inbox
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-rose-500" />
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>

              <button
                onClick={() => setCurrentScreen('resources')}
                className="w-full p-3.5 flex items-center justify-between text-left hover:bg-slate-50 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center">
                    <Headphones className="w-4 h-4" />
                  </div>
                  <span className="font-heading font-semibold text-xs text-slate-800 dark:text-slate-200">
                    WSC 24x7 Help Desk
                  </span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>

          {/* Reset Button */}
          <div className="pt-1">
            <button
              onClick={handleResetSession}
              className="w-full py-2.5 px-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-600 font-heading font-bold text-xs hover:bg-rose-100 transition-all flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Demo Session</span>
            </button>
          </div>

        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          TAB 2: SAVED SERVICES (Saved items shown here immediately)
         ───────────────────────────────────────────────────────────── */}
      {activeTab === 'saved' && (
        <div className="space-y-3 animate-in fade-in duration-200">
          <div className="flex items-center justify-between px-1">
            <h3 className="font-heading font-bold text-xs text-slate-500 uppercase tracking-wider">
              Saved Consulting Services ({savedServices?.length || 0})
            </h3>
            <button
              onClick={() => setCurrentScreen('services')}
              className="text-xs font-bold text-[#8B4C8C] hover:underline"
            >
              + Browse More
            </button>
          </div>

          {savedServices && savedServices.length > 0 ? (
            <div className="space-y-3">
              {savedServices.map((svc) => (
                <div
                  key={svc.id}
                  onClick={() => setSelectedService(svc)}
                  className="p-3.5 rounded-2xl bg-white dark:bg-slate-800/90 border border-purple-50 dark:border-slate-700 shadow-xs hover:shadow-md transition-all flex items-center gap-3 cursor-pointer group"
                >
                  <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-slate-100 relative">
                    <img
                      src={svc.image}
                      alt={svc.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                    <span className="absolute bottom-1 left-1 px-1 py-0.5 rounded text-[8px] font-mono font-bold bg-black/60 text-white">
                      {svc.code}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-[#8B4C8C] uppercase">
                        {svc.category}
                      </span>
                      <span className="text-[10px] font-mono text-slate-400">
                        {svc.metric}
                      </span>
                    </div>

                    <h4 className="font-heading font-bold text-xs text-slate-900 dark:text-white truncate">
                      {svc.title}
                    </h4>

                    <div className="flex items-center justify-between pt-1">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedService(svc);
                        }}
                        className="text-[10px] font-bold text-[#8B4C8C] flex items-center gap-0.5"
                      >
                        <span>View Scope</span>
                        <ArrowRight className="w-2.5 h-2.5" />
                      </button>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleSaveService(svc);
                        }}
                        className="p-1 text-rose-500 hover:text-rose-700 transition-colors"
                        title="Remove from saved"
                      >
                        <Heart className="w-3.5 h-3.5 fill-current" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 px-4 space-y-3 rounded-3xl bg-white dark:bg-slate-800/80 border border-slate-100 dark:border-slate-800">
              <Bookmark className="w-8 h-8 text-[#8B4C8C] mx-auto" />
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Your Saved List is Empty
              </p>
              <button
                onClick={() => setCurrentScreen('services')}
                className="py-2 px-4 rounded-xl gradient-brand text-white font-bold text-xs"
              >
                Explore Services
              </button>
            </div>
          )}
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          TAB 3: MY ENQUIRIES & QUOTES
         ───────────────────────────────────────────────────────────── */}
      {activeTab === 'enquiries' && (
        <div className="space-y-3 animate-in fade-in duration-200">
          <button
            onClick={() => openBooking()}
            className="w-full py-2.5 px-4 rounded-xl gradient-brand text-white font-heading font-bold text-xs flex items-center justify-center gap-1.5 shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>Book New Consultation</span>
          </button>

          <div className="space-y-3">
            {MOCK_ENQUIRIES.map((enq) => (
              <div 
                key={enq.id}
                className="p-4 rounded-3xl bg-white dark:bg-slate-800/90 border border-purple-50 dark:border-slate-700 shadow-xs space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold text-[#8B4C8C] dark:text-purple-400 bg-purple-50 dark:bg-purple-950/60 px-2 py-0.5 rounded-md">
                    {enq.ref}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                    {enq.status}
                  </span>
                </div>

                <div>
                  <h4 className="font-heading font-bold text-xs text-slate-900 dark:text-white leading-snug">
                    {enq.title}
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    {enq.category}
                  </p>
                </div>

                <div className="p-2.5 rounded-2xl bg-purple-50/50 dark:bg-slate-700/40 border border-purple-100/60 dark:border-slate-700 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <img
                      src={enq.consultantAvatar}
                      alt={enq.assignedConsultant}
                      className="w-7 h-7 rounded-lg object-cover shrink-0"
                    />
                    <div>
                      <span className="font-bold text-slate-800 dark:text-slate-200 block text-[11px]">
                        {enq.assignedConsultant}
                      </span>
                      <span className="text-[9px] text-slate-400">
                        {enq.consultantRole}
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500">{enq.date}</span>
                </div>

                <div className="flex items-center justify-between pt-1 border-t border-slate-100 dark:border-slate-700/60 text-xs">
                  <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                    {enq.amount}
                  </span>
                  <button
                    onClick={() => showToast(`Proposal document opened for ${enq.ref}`)}
                    className="font-bold text-[#8B4C8C] dark:text-purple-400 flex items-center gap-1 text-[11px]"
                  >
                    <span>View Proposal</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          TAB 4: TECHNICAL DOWNLOADS
         ───────────────────────────────────────────────────────────── */}
      {activeTab === 'downloads' && (
        <div className="space-y-3 animate-in fade-in duration-200">
          <div className="relative">
            <input
              type="text"
              placeholder="Search playbooks & frameworks..."
              value={docSearch}
              onChange={(e) => setDocSearch(e.target.value)}
              className="w-full text-xs py-2 px-3 pl-8 rounded-xl bg-white dark:bg-slate-800 border border-purple-100 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-purple-400 shadow-xs"
            />
            <Download className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
          </div>

          <div className="space-y-3 pt-1">
            {MOCK_DOWNLOADS.filter(d => d.title.toLowerCase().includes(docSearch.toLowerCase())).map((doc) => (
              <div
                key={doc.id}
                className="p-4 rounded-3xl bg-white dark:bg-slate-800/90 border border-purple-50 dark:border-slate-700 shadow-xs space-y-2.5"
              >
                <div className="flex items-center justify-between text-[10px]">
                  <span className="font-bold px-2 py-0.5 rounded-md bg-purple-50 dark:bg-purple-950/60 text-[#8B4C8C] dark:text-purple-300">
                    {doc.version}
                  </span>
                  <span className="font-mono text-slate-400">{doc.size}</span>
                </div>

                <div>
                  <h4 className="font-heading font-bold text-xs text-slate-900 dark:text-white leading-snug">
                    {doc.title}
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed mt-1">
                    {doc.desc}
                  </p>
                </div>

                <button
                  onClick={() => {
                    triggerConfetti();
                    showToast(`Downloaded verified document: ${doc.title}`);
                  }}
                  className="w-full py-2 px-3 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-[#8B4C8C] dark:text-purple-300 font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-purple-100 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF Whitepaper</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
