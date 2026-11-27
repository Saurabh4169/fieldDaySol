import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Sparkles, Bell, CheckCircle2, ShieldCheck, Mail, Building } from 'lucide-react';

export default function FutureProductModal() {
  const { isNotifyModalOpen, setIsNotifyModalOpen, notifyProduct, showToast, triggerConfetti, userPersona } = useApp();
  const [email, setEmail] = useState("earlyaccess@fielddaysolutions.com");
  const [organization, setOrganization] = useState(userPersona?.organization || "");
  const [useCase, setUseCase] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isNotifyModalOpen || !notifyProduct) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    triggerConfetti();
    showToast(`You are on the VIP Early Access waitlist for ${notifyProduct.name}!`);
    setTimeout(() => {
      setIsSubmitted(false);
      setIsNotifyModalOpen(false);
    }, 1800);
  };

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-md p-3 animate-in fade-in duration-200">
      <div className="relative w-full max-w-sm bg-white dark:bg-[#14307A] rounded-3xl shadow-2xl border border-purple-100 dark:border-slate-700 flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-[#8B4C8C] to-[#1E5A9C] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-purple-200">
                {notifyProduct.badge}
              </span>
              <h3 className="font-heading font-bold text-base leading-tight text-white">
                Early Access: {notifyProduct.name}
              </h3>
            </div>
          </div>

          <button
            onClick={() => setIsNotifyModalOpen(false)}
            className="p-1.5 rounded-full hover:bg-white/20 text-white/80 hover:text-white transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Join the private preview program for <strong className="text-purple-600 dark:text-purple-300">{notifyProduct.name}</strong> ({notifyProduct.headline}). Early adopters receive direct roadmap input and preferential pricing.
            </p>

            <div className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-300 mb-1">
                  Work Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-300 mb-1">
                  Company / Organization
                </label>
                <div className="relative">
                  <Building className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    required
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Company or institution"
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-300 mb-1">
                  Primary Use Case (optional)
                </label>
                <textarea
                  rows={2}
                  value={useCase}
                  onChange={(e) => setUseCase(e.target.value)}
                  placeholder="e.g. Field dispatch for 20 technicians, or pay-per-ticket support"
                  className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl gradient-brand text-white font-heading font-semibold text-xs tracking-wide shadow-md hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2 mt-4"
            >
              <Bell className="w-4 h-4" />
              <span>Get Priority Early Access</span>
            </button>
          </form>
        ) : (
          <div className="p-8 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h4 className="font-heading font-bold text-base text-slate-900 dark:text-white">
              You're on the VIP list!
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Our product team will reach out with early sandbox credentials.
            </p>
          </div>
        )}

      </div>
    </div>
  );
}
