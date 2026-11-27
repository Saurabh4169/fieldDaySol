import React from 'react';
import { useApp } from '../context/AppContext';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export default function ToastNotification() {
  const { toast } = useApp();

  if (!toast) return null;

  return (
    <div className="absolute top-14 left-4 right-4 z-50 animate-in slide-in-from-top-3 duration-200 pointer-events-none">
      <div className="p-3 px-3.5 rounded-2xl bg-slate-900 text-white shadow-2xl border border-slate-700/80 flex items-center gap-2.5">
        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
        <p className="text-xs font-medium text-slate-100 flex-1 leading-snug">
          {toast.message}
        </p>
      </div>
    </div>
  );
}
