import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Search, 
  SlidersHorizontal, 
  LayoutGrid, 
  List, 
  Scale, 
  Heart, 
  ArrowRight, 
  Building2, 
  GraduationCap, 
  CheckCircle2, 
  ChevronDown 
} from 'lucide-react';
import { SERVICES_COMPANIES, SERVICES_COLLEGES } from '../data/mockData';

export default function ServicesScreen() {
  const { 
    servicesTab, 
    setServicesTab, 
    setSelectedService, 
    savedServices, 
    toggleSaveService 
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all'); // 'all' | 'companies' | 'colleges' | category
  const [sortBy, setSortBy] = useState('featured'); // 'featured' | 'alpha' | 'duration'
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'

  const allServices = useMemo(() => {
    return [
      ...SERVICES_COMPANIES.map(s => ({ ...s, audience: 'companies' })),
      ...SERVICES_COLLEGES.map(s => ({ ...s, audience: 'colleges' }))
    ];
  }, []);

  const filteredServices = useMemo(() => {
    return allServices.filter(s => {
      // Filter tab / category
      if (selectedFilter === 'companies' && s.audience !== 'companies') return false;
      if (selectedFilter === 'colleges' && s.audience !== 'colleges') return false;
      if (selectedFilter !== 'all' && selectedFilter !== 'companies' && selectedFilter !== 'colleges') {
        if (!s.category.toLowerCase().includes(selectedFilter.toLowerCase())) return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = s.title.toLowerCase().includes(q);
        const matchCode = s.code?.toLowerCase().includes(q);
        const matchCat = s.category.toLowerCase().includes(q);
        const matchDesc = s.shortDesc.toLowerCase().includes(q);
        if (!matchTitle && !matchCode && !matchCat && !matchDesc) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'alpha') return a.title.localeCompare(b.title);
      if (sortBy === 'duration') return (a.metric || '').localeCompare(b.metric || '');
      return 0; // featured default
    });
  }, [allServices, selectedFilter, searchQuery, sortBy]);

  const filterPills = [
    { id: 'all', label: `All (${allServices.length})` },
    { id: 'companies', label: `For Companies (${SERVICES_COMPANIES.length})` },
    { id: 'colleges', label: `For Colleges (${SERVICES_COLLEGES.length})` },
    { id: 'Turnaround', label: 'Turnaround' },
    { id: 'Staff Augmentation', label: 'Staffing' },
    { id: 'Planning', label: 'Kickoffs' },
    { id: 'Internship', label: 'Internships' }
  ];

  return (
    <div className="space-y-3.5 pb-6 animate-in fade-in duration-300">
      
      {/* 1. Header (SolarDepot style: Title + Count + Grid/List toggle) */}
      <div className="flex items-start justify-between pt-1">
        <div>
          <h1 className="font-heading font-extrabold text-xl text-slate-900 dark:text-white leading-tight">
            Consulting Services
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {filteredServices.length} services matching criteria
          </p>
        </div>

        {/* View Mode Toggle (Grid vs List) */}
        <div className="flex items-center p-0.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-1.5 rounded-lg transition-all ${
              viewMode === 'grid'
                ? 'bg-white dark:bg-slate-700 text-[#8B4C8C] shadow-xs'
                : 'text-slate-400 hover:text-slate-600'
            }`}
            title="Grid View"
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-1.5 rounded-lg transition-all ${
              viewMode === 'list'
                ? 'bg-white dark:bg-slate-700 text-[#8B4C8C] shadow-xs'
                : 'text-slate-400 hover:text-slate-600'
            }`}
            title="List View"
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 2. Rounded Search Bar with Filter Slider Button */}
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by service or scope..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs rounded-2xl bg-white dark:bg-slate-800/90 border border-purple-100/70 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#8B4C8C]/50 shadow-xs"
          />
        </div>

        <button
          onClick={() => {
            // Cycle through sort
            setSortBy(prev => prev === 'featured' ? 'alpha' : prev === 'alpha' ? 'duration' : 'featured');
          }}
          className="p-2 rounded-2xl bg-white dark:bg-slate-800/90 border border-purple-100/70 dark:border-slate-700 text-slate-600 dark:text-slate-300 shadow-xs hover:border-[#8B4C8C] transition-colors"
          title="Filter / Sort"
        >
          <SlidersHorizontal className="w-4 h-4" />
        </button>
      </div>

      {/* 3. Horizontal Filter Pills */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none -mx-4 px-4">
        {filterPills.map((pill) => {
          const isActive = selectedFilter === pill.id;
          return (
            <button
              key={pill.id}
              onClick={() => setSelectedFilter(pill.id)}
              className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold tracking-tight transition-all ${
                isActive
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-xs'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-purple-50 dark:border-slate-700 hover:bg-purple-50'
              }`}
            >
              {pill.label}
            </button>
          );
        })}
      </div>

      {/* 4. Sort Dropdown Indicator */}
      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-0.5">
        <div className="flex items-center gap-1">
          <span>⇅ Sort:</span>
          <span className="font-bold text-slate-800 dark:text-slate-200 capitalize">
            {sortBy}
          </span>
        </div>
        <span className="text-[11px] text-slate-400">
          Showing {filteredServices.length} items
        </span>
      </div>

      {/* 5. Services Grid or List View */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-2 gap-3 pt-1">
          {filteredServices.map((svc) => {
            const isSaved = savedServices && savedServices.some(s => s.id === svc.id);
            return (
              <div
                key={svc.id}
                onClick={() => setSelectedService(svc)}
                className="rounded-2xl overflow-hidden bg-white dark:bg-slate-800/90 border border-purple-50 dark:border-slate-700/60 shadow-xs hover:shadow-md transition-all group flex flex-col justify-between cursor-pointer"
              >
                {/* Photo with floating Compare & Heart buttons */}
                <div className="relative h-28 w-full overflow-hidden bg-slate-100 dark:bg-slate-700">
                  <img
                    src={svc.image}
                    alt={svc.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                  {/* Floating Action Buttons */}
                  <div className="absolute top-2 right-2 flex items-center gap-1.5">
                    {/* Compare */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        // open compare or save
                      }}
                      className="w-6 h-6 rounded-full bg-white/90 backdrop-blur-md text-slate-600 hover:text-purple-600 flex items-center justify-center shadow-xs transition-colors"
                      title="Compare"
                    >
                      <Scale className="w-3 h-3" />
                    </button>

                    {/* Heart / Favorite */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSaveService(svc);
                      }}
                      className={`w-6 h-6 rounded-full backdrop-blur-md flex items-center justify-center shadow-xs transition-colors ${
                        isSaved 
                          ? 'bg-rose-500 text-white' 
                          : 'bg-white/90 text-slate-400 hover:text-rose-500'
                      }`}
                      title={isSaved ? "Saved" : "Save"}
                    >
                      <Heart className={`w-3 h-3 ${isSaved ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="p-3 space-y-1.5 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Monospace Code + Metric */}
                    <div className="flex items-center justify-between text-[10px] font-mono font-bold">
                      <span className="text-[#8B4C8C] dark:text-purple-400">
                        {svc.code || 'FDS-PM'}
                      </span>
                      <span className="text-slate-600 dark:text-slate-300">
                        {svc.metric || 'Flexible'}
                      </span>
                    </div>

                    {/* Title */}
                    <h4 className="font-heading font-bold text-xs text-slate-900 dark:text-white line-clamp-2 mt-1 leading-snug">
                      {svc.title}
                    </h4>
                  </div>

                  {/* Category + Details link */}
                  <div className="flex items-center justify-between pt-1 border-t border-slate-100 dark:border-slate-700/60 text-[10px]">
                    <span className="text-slate-400 dark:text-slate-500 truncate max-w-[70px]">
                      {svc.category}
                    </span>
                    <span className="font-bold text-[#8B4C8C] dark:text-purple-400 flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
                      <span>Details</span>
                      <ArrowRight className="w-2.5 h-2.5" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* List View */
        <div className="space-y-3 pt-1">
          {filteredServices.map((svc) => {
            const isSaved = savedServices && savedServices.some(s => s.id === svc.id);
            return (
              <div
                key={svc.id}
                onClick={() => setSelectedService(svc)}
                className="p-3 rounded-2xl bg-white dark:bg-slate-800/90 border border-purple-50 dark:border-slate-700/60 shadow-xs hover:shadow-md transition-all flex items-center gap-3 cursor-pointer group"
              >
                <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-slate-100 relative">
                  <img
                    src={svc.image}
                    alt={svc.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded text-[8px] font-mono font-bold bg-black/60 text-white backdrop-blur-xs">
                    {svc.code}
                  </span>
                </div>

                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-[#8B4C8C] uppercase tracking-wide">
                      {svc.category}
                    </span>
                    <span className="text-[10px] font-mono text-slate-500">
                      {svc.metric}
                    </span>
                  </div>

                  <h4 className="font-heading font-bold text-xs text-slate-900 dark:text-white truncate">
                    {svc.title}
                  </h4>

                  <p className="text-[11px] text-slate-500 line-clamp-1">
                    {svc.shortDesc}
                  </p>

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[10px] text-purple-600 font-bold flex items-center gap-0.5">
                      <span>View Scope</span>
                      <ArrowRight className="w-2.5 h-2.5" />
                    </span>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSaveService(svc);
                      }}
                      className="p-1 text-slate-400 hover:text-rose-500 transition-colors"
                    >
                      <Heart className={`w-3.5 h-3.5 ${isSaved ? 'text-rose-500 fill-current' : ''}`} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Empty State */}
      {filteredServices.length === 0 && (
        <div className="text-center py-10 space-y-2">
          <p className="text-xs font-semibold text-slate-500">
            No consulting services found matching "{searchQuery}".
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedFilter('all');
            }}
            className="text-xs font-bold text-[#8B4C8C] hover:underline"
          >
            Clear all filters
          </button>
        </div>
      )}

    </div>
  );
}
