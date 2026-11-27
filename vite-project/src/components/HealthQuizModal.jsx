import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Activity, ShieldAlert, CheckCircle2, AlertTriangle, ArrowRight, Sparkles, RotateCcw } from 'lucide-react';
import { HEALTH_CHECK_QUIZ, SERVICES_COMPANIES } from '../data/mockData';

export default function HealthQuizModal() {
  const { isHealthQuizOpen, setIsHealthQuizOpen, openBooking, triggerConfetti } = useApp();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isCompleted, setIsCompleted] = useState(false);

  if (!isHealthQuizOpen) return null;

  const currentQ = HEALTH_CHECK_QUIZ[currentQuestionIndex];

  const handleSelectOption = (score) => {
    const updatedAnswers = { ...answers, [currentQuestionIndex]: score };
    setAnswers(updatedAnswers);

    if (currentQuestionIndex < HEALTH_CHECK_QUIZ.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      triggerConfetti();
      setIsCompleted(true);
    }
  };

  const restartQuiz = () => {
    setAnswers({});
    setCurrentQuestionIndex(0);
    setIsCompleted(false);
  };

  // Calculate total score
  const totalScore = Object.values(answers).reduce((acc, curr) => acc + curr, 0);
  const maxPossible = 120; // 35 * 3 + 30 = 135 roughly, scaled
  const normalizedScore = Math.min(100, Math.round((totalScore / 110) * 100));

  let riskTier = {
    title: "Low Risk / Healthy Execution",
    color: "text-emerald-500",
    bg: "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800",
    icon: CheckCircle2,
    serviceId: "comp-4", // PM Coaching
    serviceName: "PM Coaching for Teams & PMO Evaluation",
    recommendation: "Your foundations are solid! To sustain this velocity and build long-term institutional scalability, consider lightweight PM coaching or a PMO evaluation."
  };

  if (normalizedScore > 55) {
    riskTier = {
      title: "Critical / High At-Risk Delivery",
      color: "text-rose-500",
      bg: "bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800",
      icon: ShieldAlert,
      serviceId: "comp-3", // Turnaround
      serviceName: "Turnaround of Struggling & At-Risk Projects",
      recommendation: "Urgent diagnostic intervention is advised. Lack of scope baselines and key-person vulnerability threaten completion dates and sponsor trust. PMWC's 72-hour turnaround triage can stabilize the critical path immediately."
    };
  } else if (normalizedScore > 25) {
    riskTier = {
      title: "Moderate Risk / Potential Bottlenecks",
      color: "text-amber-500",
      bg: "bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800",
      icon: AlertTriangle,
      serviceId: "comp-1", // Full/Part-time PM with Backup
      serviceName: "Full/Part-Time PM with Guaranteed Backup",
      recommendation: "Your project shows signs of key-person dependency and loose scope tracking. Adding a dedicated project manager with built-in backup coverage will eliminate single points of failure."
    };
  }

  const RiskIcon = riskTier.icon;

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-md p-3 animate-in fade-in duration-200">
      <div className="relative w-full h-full max-h-[96%] bg-white dark:bg-[#14307A] rounded-3xl shadow-2xl border border-purple-100 dark:border-slate-700 flex flex-col overflow-hidden">

        {/* Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-[#8B4C8C] to-[#1E5A9C] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-base leading-tight text-white">
                Project Health Check
              </h3>
              <p className="text-xs text-purple-100">
                2-minute diagnostic risk scoring
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsHealthQuizOpen(false)}
            className="p-1.5 rounded-full hover:bg-white/20 text-white/80 hover:text-white transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {!isCompleted ? (
            <div className="space-y-6">
              {/* Progress bar */}
              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                  <span>Question {currentQuestionIndex + 1} of {HEALTH_CHECK_QUIZ.length}</span>
                  <span>{Math.round(((currentQuestionIndex) / HEALTH_CHECK_QUIZ.length) * 100)}% Complete</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full gradient-brand transition-all duration-300"
                    style={{ width: `${((currentQuestionIndex + 1) / HEALTH_CHECK_QUIZ.length) * 100}%` }}
                  />
                </div>
              </div>

              {/* Question */}
              <div>
                <h4 className="font-heading font-bold text-base text-slate-800 dark:text-white leading-snug">
                  {currentQ.question}
                </h4>
              </div>

              {/* Options */}
              <div className="space-y-3">
                {currentQ.options.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => handleSelectOption(opt.score)}
                    className="w-full text-left p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 hover:bg-purple-50/80 dark:bg-slate-800/80 dark:hover:bg-slate-800 hover:border-purple-300 dark:hover:border-purple-600 transition-all text-xs font-medium text-slate-700 dark:text-slate-200 leading-relaxed group flex items-start gap-3"
                  >
                    <span className="w-5 h-5 rounded-full border border-slate-300 dark:border-slate-600 flex items-center justify-center shrink-0 mt-0.5 group-hover:border-purple-600 group-hover:bg-purple-600 group-hover:text-white text-[10px] font-bold">
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span>{opt.text}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            /* Results Screen */
            <div className="space-y-6 animate-in fade-in duration-300">

              {/* Score Display Card */}
              <div className={`p-6 rounded-3xl border text-center ${riskTier.bg}`}>
                <div className="w-14 h-14 rounded-2xl mx-auto flex items-center justify-center mb-3 bg-white dark:bg-slate-800 shadow-md">
                  <RiskIcon className={`w-8 h-8 ${riskTier.color}`} />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Calculated Risk Index
                </span>
                <div className="font-heading font-black text-4xl text-slate-900 dark:text-white my-1">
                  {normalizedScore} <span className="text-xl font-medium text-slate-400">/ 100</span>
                </div>
                <p className={`font-heading font-bold text-base ${riskTier.color}`}>
                  {riskTier.title}
                </p>
              </div>

              {/* Recommendation Box */}
              <div>
                <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-300 mb-2">
                  Diagnostic Assessment & Analysis
                </h5>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-700">
                  {riskTier.recommendation}
                </p>
              </div>

              {/* Recommended Service Card */}
              <div className="p-4 rounded-2xl gradient-brand-subtle border border-purple-200 dark:border-purple-900">
                <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700 dark:text-purple-300">
                  Tailored FieldDay Service
                </span>
                <h5 className="font-heading font-bold text-sm text-slate-900 dark:text-white mt-1">
                  {riskTier.serviceName}
                </h5>

                <div className="mt-3 flex items-center gap-2">
                  <button
                    onClick={() => {
                      setIsHealthQuizOpen(false);
                      openBooking(riskTier.serviceId);
                    }}
                    className="flex-1 py-2.5 px-4 rounded-xl gradient-brand text-white text-xs font-heading font-semibold shadow-md hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Book Strategy Call</span>
                  </button>

                  <button
                    onClick={restartQuiz}
                    className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    title="Retake Quiz"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>
          )}
        </div>

      </div>
    </div>
  );
}
