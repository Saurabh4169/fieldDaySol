import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { Search, X, ArrowRight, Briefcase, Users, FolderKanban, Sparkles, HelpCircle } from 'lucide-react';
import { SERVICES_COMPANIES, SERVICES_COLLEGES, TEAM_MEMBERS, FUTURE_PRODUCTS, WSC_CONTENT } from '../data/mockData';

export default function GlobalSearchModal() {
  const {
    isSearchOpen,
    setIsSearchOpen,
    setSelectedService,
    setSelectedTeamMember,
    setCurrentScreen,
    setServicesTab,
    setResourcesTab,
    setNotifyProduct,
    setIsNotifyModalOpen
  } = useApp();

  const [searchQuery, setSearchQuery] = useState("");

  const searchResults = useMemo(() => {
    if (!searchQuery.trim() || searchQuery.length < 2) return [];
    const q = searchQuery.toLowerCase();

    const results = [];

    // Search Services
    [...SERVICES_COMPANIES, ...SERVICES_COLLEGES].forEach(s => {
      if (s.title.toLowerCase().includes(q) || s.shortDesc.toLowerCase().includes(q) || s.category.toLowerCase().includes(q)) {
        results.push({
          type: "service",
          title: s.title,
          subtitle: `${s.category} • ${s.duration}`,
          item: s,
          icon: Briefcase
        });
      }
    });

    // Search Team
    TEAM_MEMBERS.forEach(t => {
      if (t.name.toLowerCase().includes(q) || t.role.toLowerCase().includes(q) || t.tags.some(tag => tag.toLowerCase().includes(q))) {
        results.push({
          type: "team",
          title: t.name,
          subtitle: t.role,
          item: t,
          icon: Users
        });
      }
    });

    // Search Future Products
    FUTURE_PRODUCTS.forEach(p => {
      if (p.name.toLowerCase().includes(q) || p.headline.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)) {
        results.push({
          type: "product",
          title: p.name,
          subtitle: p.headline,
          item: p,
          icon: Sparkles
        });
      }
    });

    // Search FAQs
    WSC_CONTENT.faqs.forEach(faq => {
      if (faq.q.toLowerCase().includes(q) || faq.a.toLowerCase().includes(q)) {
        results.push({
          type: "faq",
          title: faq.q,
          subtitle: `WSC Support • ${faq.category}`,
          item: faq,
          icon: HelpCircle
        });
      }
    });

    return results;
  }, [searchQuery]);

  if (!isSearchOpen) return null;

  const handleResultClick = (res) => {
    setIsSearchOpen(false);
    if (res.type === "service") {
      setSelectedService(res.item);
    } else if (res.type === "team") {
      setSelectedTeamMember(res.item);
    } else if (res.type === "product") {
      setNotifyProduct(res.item);
      setIsNotifyModalOpen(true);
    } else if (res.type === "faq") {
      setCurrentScreen("resources");
      setResourcesTab("wsc");
    }
  };

  return (
    <div className="absolute inset-0 z-50 flex items-start justify-center pt-8 bg-slate-900/70 backdrop-blur-md p-3 animate-in fade-in duration-200">
      <div className="relative w-full max-w-sm bg-white dark:bg-[#14307A] rounded-3xl shadow-2xl border border-purple-100 dark:border-slate-700 flex flex-col max-h-[90%] overflow-hidden">
        
        {/* Search Input Bar */}
        <div className="p-4 px-5 border-b border-purple-100 dark:border-slate-700/80 flex items-center gap-3">
          <Search className="w-5 h-5 text-purple-600 dark:text-purple-400 shrink-0" />
          <input
            type="text"
            autoFocus
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search services, team members, products, FAQs..."
            className="flex-1 bg-transparent text-sm text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              Clear
            </button>
          )}
          <button
            onClick={() => setIsSearchOpen(false)}
            className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {searchQuery.trim().length < 2 ? (
            <div className="py-8 text-center">
              <p className="text-xs text-slate-400 dark:text-slate-300">
                Type at least 2 characters to search across FieldDay Solutions...
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {["Backup PM", "Turnaround", "Jacky Hood", "Colleges", "LeadSquared", "WSC", "eDay"].map((chip) => (
                  <button
                    key={chip}
                    onClick={() => setSearchQuery(chip)}
                    className="px-3 py-1 rounded-full text-xs bg-slate-100 dark:bg-slate-800 hover:bg-purple-50 text-slate-600 dark:text-slate-300 transition-colors"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>
          ) : searchResults.length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-400 dark:text-slate-300">
              No matching records found for "{searchQuery}". Try different keywords.
            </div>
          ) : (
            searchResults.map((res, idx) => {
              const Icon = res.icon;
              return (
                <button
                  key={idx}
                  onClick={() => handleResultClick(res)}
                  className="w-full text-left p-3 rounded-2xl hover:bg-purple-50 dark:hover:bg-slate-800/80 border border-transparent hover:border-purple-100 dark:hover:border-slate-700 transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-8 h-8 rounded-xl bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="truncate">
                      <p className="font-heading font-semibold text-xs text-slate-800 dark:text-white truncate">
                        {res.title}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                        {res.subtitle}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-purple-600 dark:group-hover:text-purple-400 shrink-0 ml-2 group-hover:translate-x-0.5 transition-transform" />
                </button>
              );
            })
          )}
        </div>

      </div>
    </div>
  );
}
