import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Layers, 
  ArrowRight, 
  Briefcase, 
  Headphones, 
  Users2, 
  GraduationCap, 
  Sparkles, 
  CheckCircle2, 
  Calendar 
} from 'lucide-react';

export default function SolutionsScreen() {
  const { 
    setCurrentScreen, 
    setServicesTab, 
    setResourcesTab, 
    openBooking, 
    setIsNotifyModalOpen, 
    setNotifyProduct 
  } = useApp();

  const solutions = [
    {
      id: "pmwc",
      tag: "Enterprise Consulting",
      title: "PMW Consultancy (PMWC)",
      subtitle: "Dedicated senior-led project managers with 4-month backup, comprehensive kickoffs, and turnaround of struggling projects.",
      image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&auto=format&fit=crop&q=80",
      spec: "Turnaround & Delivery",
      action: () => {
        setServicesTab('companies');
        setCurrentScreen('services');
      }
    },
    {
      id: "wsc",
      tag: "24x7x365 Platform",
      title: "Web Support Center (WSC)",
      subtitle: "Centralized self-service support platform that eliminates phone queues, provides automated FAQ search, and routes tickets.",
      image: "https://images.unsplash.com/photo-1556745757-8d76bdb6984b?w=800&auto=format&fit=crop&q=80",
      spec: "Cuts Phone Calls by ~68%",
      action: () => {
        setResourcesTab('wsc');
        setCurrentScreen('resources');
      }
    },
    {
      id: "pmw",
      tag: "Global Alliance",
      title: "Project Management World (PMW)",
      subtitle: "Worldwide professional network of 2,000+ PMs with peer forums, monthly webinars, and research publications edited by Judith Bragg.",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format&fit=crop&q=80",
      spec: "2,000+ Active Members",
      action: () => {
        setResourcesTab('community');
        setCurrentScreen('resources');
      }
    },
    {
      id: "internships",
      tag: "Higher-Ed Alliances",
      title: "Collegiate Workforce Alliances",
      subtitle: "Turnkey collegiate internships and job-share admin roles with community colleges and universities across the US and Canada.",
      image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&auto=format&fit=crop&q=80",
      spec: "LeadSquared Platform",
      action: () => {
        setServicesTab('colleges');
        setCurrentScreen('services');
      }
    },
    {
      id: "future",
      tag: "Innovation Suite",
      title: "FieldDay Next-Gen Platforms",
      subtitle: "eDay pay-per-transaction web support, FieldDay Worker field dispatching software, and Need-To-Know marketplace.",
      image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&auto=format&fit=crop&q=80",
      spec: "Early Access Beta",
      action: () => {
        setCurrentScreen('future-products');
      }
    }
  ];

  return (
    <div className="space-y-4 pb-6 animate-in fade-in duration-300">
      
      {/* Top Header matching SolarDepot Solutions */}
      <div className="pt-1">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#8B4C8C] dark:text-purple-400 block">
          SYSTEM ARCHITECTURE
        </span>
        <div className="flex items-center justify-between mt-0.5">
          <h1 className="font-heading font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white leading-tight">
            Strategic Solutions
          </h1>
          <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">
            {solutions.length} Architectures
          </span>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
          Integrated consulting frameworks and digital architectures built for sustainable operational scale.
        </p>
      </div>

      {/* Stacked Architecture Cards matching SolarDepot */}
      <div className="space-y-4 pt-1">
        {solutions.map((item) => (
          <div
            key={item.id}
            onClick={item.action}
            className="group rounded-3xl overflow-hidden bg-white dark:bg-slate-800/80 border border-purple-100/70 dark:border-slate-700/60 shadow-sm hover:shadow-md transition-all cursor-pointer"
          >
            {/* Banner Image with dark overlay */}
            <div className="relative h-44 w-full overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />
              
              {/* Badge */}
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/20 text-white text-[10px] font-bold flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#8B4C8C]" />
                {item.tag}
              </div>

              {/* Title on Image */}
              <div className="absolute bottom-3 left-3 right-3">
                <h3 className="font-heading font-black text-lg text-white leading-tight">
                  {item.title}
                </h3>
              </div>
            </div>

            {/* Bottom Content Body */}
            <div className="p-4 space-y-3">
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {item.subtitle}
              </p>

              <div className="flex items-center justify-between pt-1 border-t border-slate-100 dark:border-slate-700/60">
                <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                  {item.spec}
                </span>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    item.action();
                  }}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#8B4C8C] dark:text-purple-400 group-hover:text-purple-700 dark:group-hover:text-purple-300 transition-colors"
                >
                  <span>Explore Architecture</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Need Custom Architecture CTA card matching SolarDepot */}
      <div className="rounded-3xl p-5 bg-[#14307A] text-white space-y-3 shadow-lg">
        <span className="text-[10px] font-bold tracking-wider uppercase text-purple-200">
          NEED BESPOKE PM GOVERNANCE?
        </span>
        <h3 className="font-heading font-black text-base leading-snug">
          Request an Architecture Review
        </h3>
        <p className="text-xs text-purple-100/80 leading-relaxed">
          Our senior board and practice leads will evaluate your organization's delivery portfolio and recommend an actionable implementation roadmap.
        </p>
        <button
          onClick={() => openBooking()}
          className="w-full py-2.5 px-4 rounded-xl gradient-brand text-white font-heading font-bold text-xs shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
        >
          <Calendar className="w-4 h-4" />
          <span>Book Architecture Review</span>
        </button>
      </div>

    </div>
  );
}
