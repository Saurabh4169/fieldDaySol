import React from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, Bell, CheckCircle2, ShieldCheck, Zap, Users, ArrowRight, Layers } from 'lucide-react';
import { FUTURE_PRODUCTS } from '../data/mockData';

export default function FutureProductsScreen() {
  const { setNotifyProduct, setIsNotifyModalOpen } = useApp();

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl gradient-brand text-white shadow-xl">
        <span className="text-xs font-bold uppercase tracking-widest text-purple-200">
          FieldDay Solutions R&D Lab
        </span>
        <h1 className="font-heading font-black text-2xl sm:text-3xl lg:text-4xl text-white mt-1">
          Next-Generation Platforms
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-purple-100 max-w-2xl leading-relaxed">
          From pay-per-transaction support to Salesforce-integrated mobile workforce dispatching and peer knowledge marketplaces. Register for early beta access.
        </p>
      </div>

      {/* 3 Detailed Product Showcase Cards */}
      <div className="space-y-4">
        {FUTURE_PRODUCTS.map((prod) => (
          <div
            key={prod.id}
            className="p-4 sm:p-5 rounded-3xl bg-white dark:bg-[#14307A]/80 border border-purple-100 dark:border-slate-800 shadow-sm flex flex-col gap-3"
          >
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-700 dark:bg-purple-900/60 dark:text-purple-300">
                  {prod.badge}
                </span>
                <span className="text-[11px] font-semibold text-slate-400">
                  {prod.stage}
                </span>
              </div>

              <h2 className="font-heading font-black text-lg text-slate-900 dark:text-white">
                {prod.name}
              </h2>
              <p className="text-[11px] font-semibold text-purple-600 dark:text-purple-300">
                {prod.headline}
              </p>

              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {prod.description}
              </p>

              {/* Key Features */}
              <div className="grid grid-cols-1 gap-1.5 pt-1">
                {prod.keyBenefits.map((b, i) => (
                  <div key={i} className="flex items-start gap-2 text-[11px] text-slate-700 dark:text-slate-200">
                    <CheckCircle2 className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400 shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>

              <p className="text-[10px] text-slate-500 dark:text-slate-400 pt-1">
                Target: <strong className="text-slate-700 dark:text-slate-300">{prod.targetAudience}</strong>
              </p>
            </div>

            {/* CTA Button */}
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-[10px] text-slate-400">
                Early beta access
              </span>
              <button
                onClick={() => {
                  setNotifyProduct(prod);
                  setIsNotifyModalOpen(true);
                }}
                className="px-4 py-2 rounded-xl gradient-brand text-white font-heading font-semibold text-xs tracking-wide shadow-sm hover:scale-105 active:scale-95 transition-all flex items-center gap-1.5"
              >
                <Bell className="w-3.5 h-3.5" />
                <span>Join VIP Waitlist</span>
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
