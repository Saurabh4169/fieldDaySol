import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { MessageSquare, X, Send, Bot, Sparkles, User, ArrowRight, ShieldCheck, Calendar, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO, SERVICES_COMPANIES, SERVICES_COLLEGES } from '../data/mockData';

export default function AiChatbot() {
  const { isAiOpen, setIsAiOpen, openBooking, setIsHealthQuizOpen, setCurrentScreen, setServicesTab } = useApp();
  const [messages, setMessages] = useState([
    {
      id: "m-1",
      sender: "bot",
      text: "Hello! I am your FieldDay Solutions AI Advisor. How can I help you accelerate your projects or empower your team today?",
      options: [
        "How does the backup PM work?",
        "My project is struggling / at-risk",
        "College internship partnerships",
        "Book a free consultation",
        "Check my project health"
      ]
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isAiOpen) {
      scrollToBottom();
    }
  }, [messages, isAiOpen, isTyping]);

  const handleSend = (textToSend = null) => {
    const text = textToSend || inputValue;
    if (!text.trim()) return;

    // Add user message
    const userMsg = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: text
    };
    setMessages(prev => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    // Bot response logic
    setTimeout(() => {
      let reply = "";
      let action = null;
      let options = [];
      const lower = text.toLowerCase();

      if (lower.includes("backup pm") || lower.includes("project manager") || lower.includes("four months") || lower.includes("staff")) {
        reply = "FieldDay's PMW Consultancy provides full-time or part-time project managers for 1 to 4 months. Uniquely, every PM comes with a designated secondary backup consultant briefed on your architecture, so sick days or emergencies never pause your delivery!";
        action = { label: "View PM Service Details", screen: "services", tab: "companies" };
        options = ["Book free consultation", "What does it cost?", "Check project health"];
      } else if (lower.includes("struggling") || lower.includes("at-risk") || lower.includes("rescue") || lower.includes("behind") || lower.includes("turnaround")) {
        reply = "We specialize in turnaround interventions for struggling projects. Our team deploys a 72-Hour Rapid Diagnostic Audit, descope bottlenecks, resets stakeholder alignment, and establishes an achievable flight path.";
        action = { label: "Run Project Health Check Quiz", actionType: "quiz" };
        options = ["Book emergency turnaround call", "Learn about kickoff methodology"];
      } else if (lower.includes("college") || lower.includes("intern") || lower.includes("leadsquared") || lower.includes("student") || lower.includes("university")) {
        reply = "For colleges and universities in the US & Canada, FieldDay sets up job-share administrative internships for students, helps build corporate alliances, and configures the proven LeadSquared platform for automated student-employer matching!";
        action = { label: "Explore College Services", screen: "services", tab: "colleges" };
        options = ["View internship listings", "Book higher-ed consultation"];
      } else if (lower.includes("book") || lower.includes("consultation") || lower.includes("meeting") || lower.includes("schedule") || lower.includes("talk")) {
        reply = "I would be delighted to schedule a free 30-minute consultation with one of our 10 expert consultants (like CEO Jacky Hood or Senior VP Pablo Chu). Let's pick a time that suits you!";
        action = { label: "Open Calendar Slot Picker", actionType: "book" };
        options = ["Who are the consultants?", "Explore client testimonials"];
      } else if (lower.includes("health") || lower.includes("quiz") || lower.includes("score") || lower.includes("risk")) {
        reply = "Our interactive Project Health Check takes under 2 minutes. It scores your project's risk across scope clarity, key-person risk, and stakeholder alignment.";
        action = { label: "Start 2-Min Health Quiz", actionType: "quiz" };
        options = ["How does backup PM work?", "Book free consultation"];
      } else if (lower.includes("wsc") || lower.includes("support") || lower.includes("help desk") || lower.includes("phone")) {
        reply = "FieldDay Web Support Center (WSC) provides 24x7x365 web-based self-service for growing companies. It slashes repetitive telephone support calls by ~68% with structured search and FAQ workflows.";
        action = { label: "Explore WSC Demo", screen: "resources", tab: "wsc" };
        options = ["Book free consultation", "Check future products"];
      } else {
        reply = `Thanks for asking! FieldDay Solutions brings together PMW (2000+ member global community), PMWC (expert project consultancy), and WSC (centralized web support). Would you like to explore our services for companies, collegiate programs, or schedule a free advisory session?`;
        options = ["How does backup PM work?", "College internship partnerships", "Book free consultation", "Check project health"];
      }

      setIsTyping(false);
      setMessages(prev => [
        ...prev,
        {
          id: `b-${Date.now()}`,
          sender: "bot",
          text: reply,
          action: action,
          options: options
        }
      ]);
    }, 900);
  };

  const handleActionClick = (action) => {
    if (!action) return;
    if (action.actionType === "book") {
      openBooking();
    } else if (action.actionType === "quiz") {
      setIsHealthQuizOpen(true);
    } else if (action.screen) {
      setCurrentScreen(action.screen);
      if (action.tab) setServicesTab(action.tab);
    }
  };

  return (
    <>
      {/* Floating Action Pill / Button */}
      {!isAiOpen && (
        <div className="absolute bottom-20 right-4 z-40 flex items-center gap-2 group">
          <button
            onClick={() => setIsAiOpen(true)}
            className="flex items-center gap-2 px-3.5 py-2.5 rounded-full gradient-brand text-white shadow-xl hover:shadow-purple-500/30 hover:scale-105 active:scale-95 transition-all duration-200 border border-white/20"
            aria-label="Talk to an Expert / AI Assistant"
          >
            <div className="relative">
              <Bot className="w-4 h-4 text-white" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-emerald-400 rounded-full border-2 border-white animate-pulse" />
            </div>
            <span className="font-heading font-semibold text-[11px] tracking-wide pr-0.5">
              AI Expert
            </span>
          </button>
        </div>
      )}

      {/* Chat Drawer / Window */}
      {isAiOpen && (
        <div className="absolute inset-x-2 bottom-16 top-12 z-50 bg-white dark:bg-[#14307A] rounded-3xl shadow-2xl border border-purple-200 dark:border-slate-700 flex flex-col overflow-hidden animate-in slide-in-from-bottom-4 duration-200">
          
          {/* Header */}
          <div className="p-4 bg-gradient-to-r from-[#8B4C8C] to-[#1E5A9C] text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="font-heading font-bold text-sm leading-tight text-white">
                    FieldDay AI Advisor
                  </h3>
                  <span className="text-[10px] font-semibold px-1.5 py-0.2 rounded-full bg-emerald-400/20 text-emerald-200 border border-emerald-400/30">
                    Online
                  </span>
                </div>
                <p className="text-[11px] text-purple-100">
                  PMWC & Higher Ed Solutions Guide
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsAiOpen(false)}
              className="p-1.5 rounded-full hover:bg-white/20 text-white/80 hover:text-white transition-colors"
              aria-label="Close Chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-slate-50/50 dark:bg-slate-900/50">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div className={`flex items-start gap-2 max-w-[85%] ${m.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                  <div className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold ${
                    m.sender === 'user' 
                      ? 'bg-purple-600 text-white' 
                      : 'bg-gradient-to-br from-[#8B4C8C] to-[#1E5A9C] text-white shadow-sm'
                  }`}>
                    {m.sender === 'user' ? <User className="w-4 h-4" /> : <Sparkles className="w-3.5 h-3.5" />}
                  </div>

                  <div className={`p-3 rounded-2xl text-xs leading-relaxed shadow-sm ${
                    m.sender === 'user'
                      ? 'bg-purple-600 text-white rounded-tr-none'
                      : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-100 dark:border-slate-700 rounded-tl-none'
                  }`}>
                    {m.text}
                  </div>
                </div>

                {/* Inline Action Button if available */}
                {m.action && (
                  <button
                    onClick={() => handleActionClick(m.action)}
                    className="mt-2 ml-9 px-3 py-1.5 rounded-xl gradient-brand text-white text-[11px] font-semibold flex items-center gap-1.5 shadow-sm hover:scale-[1.02] active:scale-95 transition-all"
                  >
                    <span>{m.action.label}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}

                {/* Quick prompt chips */}
                {m.options && m.options.length > 0 && (
                  <div className="mt-2 ml-9 flex flex-wrap gap-1.5">
                    {m.options.map((opt, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSend(opt)}
                        className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-purple-50 hover:bg-purple-100 text-purple-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 transition-colors"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-2 text-slate-400 text-xs">
                <div className="w-7 h-7 rounded-xl bg-purple-100 dark:bg-purple-950/60 flex items-center justify-center text-purple-600">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="bg-white dark:bg-slate-800 px-3 py-2 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                  <span className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                  <span className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-bounce" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Bar */}
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 bg-white dark:bg-[#14307A] border-t border-purple-100 dark:border-slate-700 flex items-center gap-2"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask about PM services, colleges, WSC..."
              className="flex-1 px-3.5 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <button
              type="submit"
              disabled={!inputValue.trim()}
              className="p-2 rounded-xl gradient-brand text-white disabled:opacity-40 hover:scale-105 active:scale-95 transition-all shadow-md"
              aria-label="Send Message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}
    </>
  );
}
