import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { TrendingUp, AlertCircle, CheckCircle2, ChevronRight, Layers, ArrowUpRight, Zap } from "lucide-react";
import { caseStudiesData } from "../data";

export default function CaseStudies() {
  const [activeId, setActiveId] = useState(caseStudiesData[0].id);

  const activeStudy = caseStudiesData.find((cs) => cs.id === activeId) || caseStudiesData[0];

  return (
    <section 
      id="case-studies"
      className="py-24 bg-neutral-50 dark:bg-zinc-900 border-t border-zinc-200/50 dark:border-zinc-805 transition-colors duration-300 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-left max-w-3xl mb-12 space-y-3.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-sky-600 dark:text-amber-400 font-mono">
            <span>04 // Performance Logs</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Architectural Case Studies
          </h2>
          <div className="h-1 w-12 bg-sky-600 dark:bg-amber-400 rounded" />
          <p className="text-zinc-550 dark:text-zinc-400 text-sm max-w-xl">
            Real performance bottlenecks diagnosed, engineered, and optimized. Click through to view deep system metrics.
          </p>
        </div>

        {/* Case Studies Selector Menu */}
        <div className="flex flex-col md:flex-row gap-2 mb-12 border-b border-zinc-200/50 dark:border-zinc-800 pb-2">
          {caseStudiesData.map((cs) => (
            <button
              key={cs.id}
              id={`case-study-tab-${cs.id}`}
              onClick={() => setActiveId(cs.id)}
              className={`flex items-center justify-between px-5 py-3 text-xs sm:text-sm font-bold rounded-xl text-left transition-all tracking-wide cursor-pointer relative ${
                activeId === cs.id
                  ? "text-sky-600 dark:text-amber-400"
                  : "text-zinc-650 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
              }`}
            >
              {activeId === cs.id && (
                <motion.span
                  layoutId="activeCaseStudyTab"
                  className="absolute inset-0 bg-white dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700 shadow-md rounded-xl -z-10"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <span className="truncate pr-4">{cs.title}</span>
              <ChevronRight className="w-4 h-4 opacity-75" />
            </button>
          ))}
        </div>

        {/* Interactive Case Study Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStudy.id}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.28 }}
            className="p-6 sm:p-10 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200/60 dark:border-zinc-850 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch"
          >
            
            {/* Left Side: Problem & Solution Details */}
            <div className="lg:col-span-7 space-y-6 text-left flex flex-col justify-between">
              
              <div className="space-y-5">
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
                  {activeStudy.title}
                </h3>

                {/* Problem definition block */}
                <div className="space-y-2">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold font-mono uppercase tracking-wider text-red-650 bg-red-50 dark:bg-red-950/20 px-2.5 py-1 rounded border border-red-200/30 dark:border-red-952/30">
                    <AlertCircle className="w-3 h-3 text-red-500" />
                    <span>The Bottleneck Paradox</span>
                  </span>
                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-sans">
                    {activeStudy.problem}
                  </p>
                </div>

                {/* Solution block */}
                <div className="space-y-2">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold font-mono uppercase tracking-wider text-emerald-650 bg-emerald-50 dark:bg-emerald-950/20 px-2.5 py-1 rounded border border-emerald-200/30 dark:border-emerald-952/30">
                    <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                    <span>Optimized Solution</span>
                  </span>
                  <p className="text-xs sm:text-sm text-zinc-604 dark:text-zinc-350 leading-relaxed font-sans border-l-2 border-emerald-500 pl-3">
                    {activeStudy.solution}
                  </p>
                </div>

                {/* Architecture detail mapping */}
                <div className="space-y-1.5 pt-1">
                  <span className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-wide text-zinc-500 font-mono">
                    <Layers className="w-3.5 h-3.5 text-zinc-400" />
                    <span>Data Pipeline Architecture</span>
                  </span>
                  <p className="text-xs text-zinc-500 bg-neutral-50 dark:bg-zinc-900/60 p-3 rounded-xl border border-zinc-100 dark:border-zinc-800 font-mono leading-relaxed">
                    {activeStudy.architecture}
                  </p>
                </div>
              </div>

              {/* Success Bullets list */}
              <div className="pt-4 border-t border-zinc-100 dark:border-zinc-900 mt-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2 font-mono">Quantifiable Milestones</h4>
                <ul className="space-y-2">
                  {activeStudy.results.map((r, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs text-zinc-650 dark:text-zinc-400">
                      <Zap className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Right Side: Visual Metrics Dashboard */}
            <div className="lg:col-span-5 p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-900/40 border border-zinc-200/50 dark:border-zinc-850 flex flex-col justify-between text-left">
              
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-zinc-200/55 dark:border-zinc-800 pb-2.5 text-zinc-500 text-xs">
                  <span className="font-bold flex items-center gap-1.5"><TrendingUp className="w-4 h-4 text-sky-500" /> SYSTEM_KPI_TELEMETRY</span>
                  <span>RESULT_OK</span>
                </div>

                {/* Comparative Analytics visual bar graphics */}
                <div className="space-y-4">
                  {activeStudy.metrics.map((m, idx) => (
                    <div key={idx} className="space-y-2 border-b border-zinc-200/30 dark:border-zinc-800/20 pb-3 last:border-0 last:pb-0">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-zinc-800 dark:text-zinc-200">{m.label}</span>
                        <span className="text-sky-650 dark:text-amber-400 font-mono font-bold text-[10px] uppercase bg-white dark:bg-zinc-850 px-1.5 py-0.5 rounded shadow-sm">
                          {m.improvement}
                        </span>
                      </div>
                      
                      {/* Before / After graphic layers */}
                      <div className="grid grid-cols-2 gap-4 pt-1">
                        <div>
                          <span className="text-[9px] text-zinc-450 block uppercase tracking-wider font-mono">Legacy Metric</span>
                          <div className="text-xs font-bold font-mono text-rose-500 mt-0.5 flex items-center gap-1">
                            <span>{m.before}</span>
                          </div>
                          <div className="w-full h-1 bg-rose-250 dark:bg-rose-950/40 rounded-full mt-1 overflow-hidden">
                            <div className="w-full h-full bg-rose-500 rounded-full" />
                          </div>
                        </div>
                        
                        <div>
                          <span className="text-[9px] text-zinc-450 block uppercase tracking-wider font-mono">Optimized Metric</span>
                          <div className="text-xs font-bold font-mono text-emerald-500 mt-0.5 flex items-center gap-1">
                            <span>{m.after}</span>
                          </div>
                          <div className="w-full h-1 bg-emerald-250 dark:bg-emerald-950/40 rounded-full mt-1 overflow-hidden">
                            <div className="w-[15%] h-full bg-emerald-500 rounded-full" />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Telemetry bottom quote */}
              <div className="p-3 rounded-lg bg-white dark:bg-zinc-950 border border-zinc-200/50 dark:border-zinc-800/80 text-xs text-zinc-550 flex items-center gap-2.5 mt-6 sm:mt-0 font-sans shadow-xs">
                <span className="p-1 rounded bg-sky-50 dark:bg-sky-950/30 text-sky-600 dark:text-sky-350"><ArrowUpRight className="w-4 h-4" /></span>
                <p className="leading-normal">
                  "Calculated aggregates demonstrate an average system optimization factor of **15x** across payment operations."
                </p>
              </div>

            </div>

          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
