import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  UsersRound,
  Headphones,
  GraduationCap,
  Search,
  ChevronDown,
  ChevronUp,
  Send,
  FileText,
  Calendar,
  MessageSquare,
  ThumbsUp,
  CheckCircle2,
  PhoneOff,
  Clock,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  ExternalLink,
  BookOpen,
  Briefcase,
  Layers,
  X,
  Plus
} from 'lucide-react';
import {
  WSC_CONTENT,
  PMW_PUBLICATIONS,
  MOCK_INTERNSHIPS,
  TEAM_MEMBERS,
  COMPANY_INFO
} from '../data/mockData';

export default function ResourcesScreen() {
  const { resourcesTab, setResourcesTab, openBooking, showToast, triggerConfetti, userPersona } = useApp();

  // WSC State
  const [wscSearch, setWscSearch] = useState("");
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [wscCategory, setWscCategory] = useState("all");
  const [ticketSubject, setTicketSubject] = useState("");
  const [ticketCategory, setTicketCategory] = useState("Technical");
  const [ticketDetails, setTicketDetails] = useState("");
  const [isTicketSubmitted, setIsTicketSubmitted] = useState(false);

  // Community State
  const [discussionInput, setDiscussionInput] = useState("");
  const [discussions, setDiscussions] = useState([
    {
      id: "d-1",
      author: "David Vance, PMP",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80",
      time: "2 hours ago",
      topic: "Best governance practices for designated secondary backup PMs",
      likes: 18,
      replies: 5
    },
    {
      id: "d-2",
      author: "Judith Bragg (Director of Publications)",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80",
      time: "1 day ago",
      topic: "Call for papers: How higher-ed internship models adapt to remote SaaS teams",
      likes: 34,
      replies: 12
    }
  ]);

  // Internship Apply Modal State
  const [selectedInternship, setSelectedInternship] = useState(null);
  const [applicantName, setApplicantName] = useState(userPersona.name);
  const [applicantCollege, setApplicantCollege] = useState("Bay Area Community College District");
  const [applicantMajor, setApplicantMajor] = useState("Project Management / Business");
  const [isInternApplied, setIsInternApplied] = useState(false);

  // WSC FAQs Filter
  const filteredFaqs = WSC_CONTENT.faqs.filter(f => {
    const matchesSearch = f.q.toLowerCase().includes(wscSearch.toLowerCase()) || f.a.toLowerCase().includes(wscSearch.toLowerCase());
    const matchesCategory = wscCategory === "all" || f.category === wscCategory;
    return matchesSearch && matchesCategory;
  });

  const handleTicketSubmit = (e) => {
    e.preventDefault();
    if (!ticketSubject.trim()) return;
    setIsTicketSubmitted(true);
    triggerConfetti();
    showToast("Support ticket created! SLA confirmation sent to your email.");
    setTimeout(() => {
      setIsTicketSubmitted(false);
      setTicketSubject("");
      setTicketDetails("");
    }, 2500);
  };

  const handleApplyInternship = (e) => {
    e.preventDefault();
    setIsInternApplied(true);
    triggerConfetti();
    showToast(`Application submitted for ${selectedInternship.title}!`);
    setTimeout(() => {
      setIsInternApplied(false);
      setSelectedInternship(null);
    }, 1500);
  };

  const handlePostDiscussion = (e) => {
    e.preventDefault();
    if (!discussionInput.trim()) return;
    const newTopic = {
      id: `d-${Date.now()}`,
      author: userPersona.name,
      avatar: userPersona.avatar,
      time: "Just now",
      topic: discussionInput,
      likes: 1,
      replies: 0
    };
    setDiscussions([newTopic, ...discussions]);
    setDiscussionInput("");
    showToast("Discussion topic shared with 2000+ PMW members!");
  };

  const tabs = [
    { id: 'community', label: 'PMW Community', icon: UsersRound },
    { id: 'wsc', label: 'WSC Support Desk', icon: Headphones },
    { id: 'internships', label: 'Internship Hub', icon: GraduationCap }
  ];

  return (
    <div className="space-y-4 pb-6 animate-in fade-in duration-300">

      {/* 1. CLEAN MODERN HEADER (No bulky gradient banner) */}
      <div className="pt-1">
        <span className="text-[10px] font-bold uppercase tracking-wider text-[#8B4C8C] dark:text-purple-400 block">
          KNOWLEDGE, COMMUNITY & SUPPORT
        </span>
        <div className="flex items-center justify-between mt-0.5">
          <h1 className="font-heading font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white leading-tight">
            Resource Center
          </h1>
          <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">
            3 Core Hubs
          </span>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
          PMW publications, 24/7 web support platform demo, and collegiate internship programs.
        </p>
      </div>

      {/* 2. HORIZONTAL SEGMENT FILTER PILLS (Matching Services/Projects) */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none -mx-4 px-4">
        {tabs.map((t) => {
          const Icon = t.icon;
          const isActive = resourcesTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setResourcesTab(t.id)}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-tight transition-all flex items-center gap-1.5 ${
                isActive
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-xs'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-purple-50 dark:border-slate-700 hover:bg-purple-50'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* ─────────────────────────────────────────────────────────────
          TAB 1: PMW COMMUNITY
         ───────────────────────────────────────────────────────────── */}
      {resourcesTab === 'community' && (
        <div className="space-y-4 animate-in fade-in duration-200">

          {/* PMW Overview Card (Clean, modern, self-contained) */}
          <div className="p-4 rounded-3xl bg-white dark:bg-slate-800/90 border border-purple-100/70 dark:border-slate-700 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-purple-50 dark:bg-purple-950/60 text-[#8B4C8C] dark:text-purple-300 border border-purple-100 dark:border-purple-800">
                PMW GLOBAL ALLIANCE • SINCE 2014
              </span>
              <span className="text-[11px] font-bold text-slate-500">2,000+ Members</span>
            </div>

            <div>
              <h2 className="font-heading font-extrabold text-base text-slate-900 dark:text-white leading-tight">
                Project Management World (PMW)
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                Global association supporting project leaders since 2014. Editorial publications curated by <strong>Judith Bragg</strong> (Director of Publications).
              </p>
            </div>

            <button
              onClick={() => {
                triggerConfetti();
                showToast("You are now registered as an active PMW Associate Member!");
              }}
              className="w-full py-2.5 px-4 rounded-xl gradient-brand text-white font-heading font-bold text-xs tracking-wide shadow-xs hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Join PMW / Free Membership</span>
            </button>
          </div>

          {/* Curated Publications Feed */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#8B4C8C] dark:text-purple-400 block">
                  PUBLICATIONS
                </span>
                <h3 className="font-heading font-bold text-sm text-slate-900 dark:text-white">
                  Editorial Articles & Research
                </h3>
              </div>
              <span className="text-[11px] text-slate-400">Peer-Reviewed</span>
            </div>

            <div className="space-y-3">
              {PMW_PUBLICATIONS.map((pub) => (
                <div
                  key={pub.id}
                  className="p-3.5 rounded-2xl bg-white dark:bg-slate-800/90 border border-purple-50 dark:border-slate-700/60 shadow-xs hover:shadow-md transition-all space-y-2 group"
                >
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="font-bold text-[#8B4C8C] dark:text-purple-400 uppercase tracking-wide">
                      {pub.category}
                    </span>
                    <span className="text-slate-400 font-medium">{pub.readTime}</span>
                  </div>

                  <h4 className="font-heading font-bold text-xs text-slate-900 dark:text-white leading-snug">
                    {pub.title}
                  </h4>

                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                    {pub.summary}
                  </p>

                  <div className="flex items-center justify-between pt-1 border-t border-slate-100 dark:border-slate-700/50 text-[10px]">
                    <span className="font-semibold text-slate-600 dark:text-slate-300">
                      {pub.author}
                    </span>
                    <button
                      onClick={() => showToast(`Opening article: ${pub.title}`)}
                      className="font-bold text-[#8B4C8C] dark:text-purple-400 flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform"
                    >
                      <span>Read</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Discussion Topics & Forum */}
          <div className="p-4 rounded-3xl bg-white dark:bg-slate-800/90 border border-purple-100/70 dark:border-slate-700 shadow-sm space-y-3">
            <h3 className="font-heading font-bold text-xs text-slate-900 dark:text-white flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5 text-[#8B4C8C]" />
              <span>PMW Peer Discussions</span>
            </h3>

            {/* Input to share topic */}
            <form onSubmit={handlePostDiscussion} className="flex gap-2">
              <input
                type="text"
                value={discussionInput}
                onChange={(e) => setDiscussionInput(e.target.value)}
                placeholder="Share a challenge with PMW members..."
                className="flex-1 px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-900 border border-purple-100 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-purple-400"
              />
              <button
                type="submit"
                className="px-3.5 py-2 rounded-xl gradient-brand text-white font-bold text-xs hover:scale-105 active:scale-95 transition-all flex items-center gap-1"
              >
                <Send className="w-3 h-3" />
                <span>Post</span>
              </button>
            </form>

            {/* Discussions Feed */}
            <div className="space-y-2.5 pt-1">
              {discussions.map((d) => (
                <div
                  key={d.id}
                  className="p-3 rounded-2xl bg-purple-50/40 dark:bg-slate-700/40 border border-purple-50 dark:border-slate-700 flex items-start gap-2.5"
                >
                  <img
                    src={d.avatar}
                    alt={d.author}
                    className="w-8 h-8 rounded-xl object-cover shrink-0 mt-0.5"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="font-heading font-semibold text-xs text-slate-900 dark:text-white truncate">
                        {d.author}
                      </p>
                      <span className="text-[10px] text-slate-400 shrink-0">{d.time}</span>
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-1 leading-snug">
                      {d.topic}
                    </p>
                    <div className="flex items-center gap-3 mt-2 text-[10px] text-slate-500 font-medium">
                      <button
                        onClick={() => showToast("Liked discussion topic")}
                        className="flex items-center gap-1 hover:text-purple-600"
                      >
                        <ThumbsUp className="w-3 h-3" />
                        <span>{d.likes} upvotes</span>
                      </button>
                      <button
                        onClick={() => showToast("Opening discussion replies...")}
                        className="flex items-center gap-1 hover:text-purple-600"
                      >
                        <MessageSquare className="w-3 h-3" />
                        <span>{d.replies} replies</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          TAB 2: WSC (WEB SUPPORT CENTER DEMO)
         ───────────────────────────────────────────────────────────── */}
      {resourcesTab === 'wsc' && (
        <div className="space-y-4 animate-in fade-in duration-200">

          {/* Problem Statement Card */}
          <div className="p-4 rounded-3xl bg-slate-900 text-white shadow-md space-y-2 relative overflow-hidden">
            <div className="flex items-center gap-1.5 text-rose-300 text-[10px] font-bold uppercase tracking-wider">
              <PhoneOff className="w-3.5 h-3.5" />
              <span>THE PROBLEM WSC SOLVES</span>
            </div>
            <h2 className="font-heading font-bold text-sm text-white leading-snug">
              Companies Waste 40%+ Support Hours on Repetitive Phone Calls
            </h2>
            <p className="text-[11px] text-slate-300 leading-relaxed">
              Customers wait on hold listening to elevator music for simple answers. FieldDay's WSC provides 24x7x365 branded self-service that resolves 7 out of 10 requests automatically.
            </p>

            {/* 4 Quick Benefit Tags */}
            <div className="grid grid-cols-2 gap-2 pt-2">
              <div className="p-2 rounded-xl bg-white/10 backdrop-blur-xs text-[10px] flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Cuts Calls by ~68%</span>
              </div>
              <div className="p-2 rounded-xl bg-white/10 backdrop-blur-xs text-[10px] flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-purple-300 shrink-0" />
                <span>24x7x365 Coverage</span>
              </div>
            </div>
          </div>

          {/* Interactive Help Center Demo */}
          <div className="p-4 rounded-3xl bg-white dark:bg-slate-800/90 border border-purple-100/70 dark:border-slate-700 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#8B4C8C] dark:text-purple-400 block">
                  LIVE DEMO
                </span>
                <h3 className="font-heading font-bold text-xs text-slate-900 dark:text-white">
                  Customer Self-Service Search
                </h3>
              </div>
              <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-full">
                Active Demo
              </span>
            </div>

            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search help topics (e.g., onboarding, CRM, SLA)..."
                value={wscSearch}
                onChange={(e) => setWscSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-900 border border-purple-100 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-purple-400"
              />
            </div>

            {/* Filter Pills */}
            <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {['all', 'Onboarding', 'Technical', 'Features', 'Pricing'].map(c => (
                <button
                  key={c}
                  onClick={() => setWscCategory(c)}
                  className={`px-2.5 py-1 rounded-full text-[10px] font-bold transition-all ${
                    wscCategory === c
                      ? 'bg-[#8B4C8C] text-white shadow-xs'
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {c === 'all' ? 'All Questions' : c}
                </button>
              ))}
            </div>

            {/* FAQs Accordion */}
            <div className="space-y-2 pt-1">
              {filteredFaqs.map((faq, idx) => {
                const isExpanded = expandedFaq === idx;
                return (
                  <div
                    key={idx}
                    className="rounded-2xl border border-slate-100 dark:border-slate-700/80 overflow-hidden"
                  >
                    <button
                      onClick={() => setExpandedFaq(isExpanded ? null : idx)}
                      className="w-full p-3 text-left flex items-center justify-between gap-2 hover:bg-slate-50 dark:hover:bg-slate-700/40 transition-colors"
                    >
                      <span className="font-heading font-semibold text-xs text-slate-900 dark:text-white">
                        {faq.q}
                      </span>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4 text-[#8B4C8C] shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                      )}
                    </button>
                    {isExpanded && (
                      <div className="p-3 pt-0 text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-50 dark:border-slate-700/40">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Ticket Submission Form */}
          <div className="p-4 rounded-3xl bg-white dark:bg-slate-800/90 border border-purple-100/70 dark:border-slate-700 shadow-sm space-y-3">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#8B4C8C] dark:text-purple-400 block">
                ESCALATION DISPATCH
              </span>
              <h3 className="font-heading font-bold text-xs text-slate-900 dark:text-white">
                Submit Support Ticket
              </h3>
            </div>

            <form onSubmit={handleTicketSubmit} className="space-y-2.5">
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase">Subject</label>
                <input
                  type="text"
                  placeholder="e.g., Salesforce webhook configuration"
                  value={ticketSubject}
                  onChange={(e) => setTicketSubject(e.target.value)}
                  className="w-full text-xs p-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-purple-100 dark:border-slate-700 mt-0.5 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase">Category</label>
                <select
                  value={ticketCategory}
                  onChange={(e) => setTicketCategory(e.target.value)}
                  className="w-full text-xs p-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-purple-100 dark:border-slate-700 mt-0.5 text-slate-900 dark:text-white"
                >
                  <option>Technical / CRM Integration</option>
                  <option>FAQ Content Update</option>
                  <option>New SLA Request</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase">Details</label>
                <textarea
                  rows={2}
                  placeholder="Describe your request..."
                  value={ticketDetails}
                  onChange={(e) => setTicketDetails(e.target.value)}
                  className="w-full text-xs p-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-purple-100 dark:border-slate-700 mt-0.5 text-slate-900 dark:text-white"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-xl gradient-brand text-white font-heading font-bold text-xs tracking-wide shadow-xs hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                {isTicketSubmitted ? "Ticket Submitted ✓" : "Submit Support Ticket"}
              </button>
            </form>
          </div>

          {/* CTA: Set up WSC for my company */}
          <div className="p-4 rounded-3xl bg-[#14307A] text-white shadow-md space-y-2">
            <span className="text-[10px] font-bold text-purple-200 uppercase tracking-wider">
              READY TO CUT PHONE CALLS?
            </span>
            <h3 className="font-heading font-bold text-sm leading-snug">
              Set Up Branded WSC for Your Company
            </h3>
            <p className="text-[11px] text-purple-100/80 leading-relaxed">
              We audit your documentation, configure the self-service portal, and launch in 5 to 10 days.
            </p>
            <button
              onClick={() => openBooking()}
              className="w-full py-2 px-4 rounded-xl gradient-brand text-white font-heading font-bold text-xs shadow-xs hover:scale-105 active:scale-95 transition-all mt-1"
            >
              Request WSC Implementation Call
            </button>
          </div>

        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          TAB 3: COLLEGIATE INTERNSHIP HUB
         ───────────────────────────────────────────────────────────── */}
      {resourcesTab === 'internships' && (
        <div className="space-y-4 animate-in fade-in duration-200">

          {/* Overview Card */}
          <div className="p-4 rounded-3xl bg-white dark:bg-slate-800/90 border border-purple-100/70 dark:border-slate-700 shadow-sm space-y-2">
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
              LEADSQUARED HIGHER-ED PIPELINE
            </span>
            <h2 className="font-heading font-extrabold text-base text-slate-900 dark:text-white leading-tight">
              Collegiate Internship & Job-Share Hub
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Connecting US & Canada community colleges and universities with vetted, paid, part-time internships.
            </p>
          </div>

          {/* Internship Listings */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#8B4C8C] dark:text-purple-400 block">
                ACTIVE OPENINGS
              </span>
              <span className="text-[11px] text-slate-400">{MOCK_INTERNSHIPS.length} Cohorts Open</span>
            </div>

            {MOCK_INTERNSHIPS.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-3xl bg-white dark:bg-slate-800/90 border border-purple-50 dark:border-slate-700/60 shadow-xs hover:shadow-md transition-all space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                    {item.type}
                  </span>
                  <span className="font-heading font-black text-xs text-slate-900 dark:text-white">
                    {item.stipend}
                  </span>
                </div>

                <div>
                  <h4 className="font-heading font-bold text-sm text-slate-900 dark:text-white leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-[11px] font-semibold text-[#8B4C8C] dark:text-purple-300 mt-0.5">
                    {item.company} • {item.location}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Requirements */}
                <div className="space-y-1 pt-1 border-t border-slate-100 dark:border-slate-700/60">
                  {item.requirements.map((r, i) => (
                    <div key={i} className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#8B4C8C] shrink-0" />
                      <span className="truncate">{r}</span>
                    </div>
                  ))}
                </div>

                {/* Action button */}
                <button
                  onClick={() => setSelectedInternship(item)}
                  className="w-full py-2 px-3 rounded-xl gradient-brand text-white font-heading font-bold text-xs tracking-wide shadow-xs hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-1.5"
                >
                  <span>Apply for Internship</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

          {/* For College Deans / Directors Card */}
          <div className="p-4 rounded-3xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 space-y-2">
            <span className="text-[10px] font-bold text-[#8B4C8C] dark:text-purple-300 uppercase tracking-wider">
              FOR COLLEGES & UNIVERSITIES
            </span>
            <h3 className="font-heading font-bold text-xs text-slate-900 dark:text-white leading-snug">
              Fixed-Price Workshops & Alliance Building
            </h3>
            <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
              We consult for community colleges on student retention, LeadSquared integration, and corporate sponsorship pipelines.
            </p>
            <button
              onClick={() => openBooking()}
              className="py-1.5 px-3 rounded-xl bg-white dark:bg-slate-800 text-[#8B4C8C] dark:text-purple-300 font-bold text-xs border border-purple-200 dark:border-purple-700 hover:bg-purple-50 transition-colors"
            >
              Book Collegiate Briefing →
            </button>
          </div>

        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────
          INTERNSHIP APPLICATION MODAL (In-place slide up)
         ───────────────────────────────────────────────────────────── */}
      {selectedInternship && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in">
          <div className="w-full sm:max-w-md bg-white dark:bg-slate-900 rounded-t-3xl sm:rounded-3xl p-5 space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
              <div>
                <span className="text-[10px] font-mono text-purple-600 uppercase font-bold">Fast Application</span>
                <h3 className="font-heading font-black text-sm text-slate-900 dark:text-white truncate">
                  {selectedInternship.title}
                </h3>
              </div>
              <button 
                onClick={() => setSelectedInternship(null)} 
                className="p-1 rounded-full text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleApplyInternship} className="space-y-3">
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase">Full Name</label>
                <input
                  type="text"
                  required
                  value={applicantName}
                  onChange={(e) => setApplicantName(e.target.value)}
                  className="w-full text-xs p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-purple-100 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase">College / University</label>
                <input
                  type="text"
                  required
                  value={applicantCollege}
                  onChange={(e) => setApplicantCollege(e.target.value)}
                  className="w-full text-xs p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-purple-100 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase">Degree / Field of Study</label>
                <input
                  type="text"
                  required
                  value={applicantMajor}
                  onChange={(e) => setApplicantMajor(e.target.value)}
                  className="w-full text-xs p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-purple-100 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>

              <div className="p-3 rounded-xl bg-purple-50/50 dark:bg-slate-800/50 border border-dashed border-purple-200 dark:border-purple-800 text-center">
                <FileText className="w-5 h-5 text-purple-600 mx-auto mb-1" />
                <span className="text-[11px] font-semibold text-purple-700 dark:text-purple-300 block">
                  Transcript or Resume Attached
                </span>
                <span className="text-[9px] text-slate-400">PDF, DOCX up to 10MB</span>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-xl gradient-brand text-white font-heading font-bold text-xs tracking-wide shadow-xs hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                {isInternApplied ? "Application Submitted ✓" : "Confirm & Submit Application"}
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
