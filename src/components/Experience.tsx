import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Briefcase, Building, Calendar, MapPin, CheckCircle, Zap } from "lucide-react";
import { experienceData } from "../data";

export default function Experience() {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeJob = experienceData[activeIdx];

  return (
    <section 
      id="experience"
      className="py-24 bg-white dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-900 transition-colors duration-300 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-left max-w-3xl mb-16 space-y-3.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-sky-600 dark:text-amber-400 font-mono">
            <span>05 // Career Journey</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Professional Experience Timeline
          </h2>
          <div className="h-1 w-12 bg-sky-600 dark:bg-amber-400 rounded" />
          <p className="text-zinc-500 dark:text-zinc-400 text-sm max-w-xl">
            A history of technical leadership, rigorous API performance optimizations, and successful enterprise fullstack executions. Select a position to explore the detailed breakdown.
          </p>
        </div>

        {/* Tabbed Interactive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 text-left items-start">
          
          {/* Tabs Sidebar panel */}
          <div className="lg:col-span-4 flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 gap-2.5 border-b lg:border-b-0 lg:border-r border-zinc-100 dark:border-zinc-900/60 scrollbar-none snap-x shrink-0">
            {experienceData.map((job, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={job.id}
                  onClick={() => setActiveIdx(idx)}
                  className={`flex flex-col items-start p-4 rounded-xl transition-all text-left relative min-w-[200px] sm:min-w-[240px] lg:min-w-0 snap-align-start select-none cursor-pointer border ${
                    isActive 
                      ? "bg-sky-50/50 dark:bg-amber-400/5 border-sky-100/60 dark:border-amber-400/20 shadow-sm"
                      : "bg-transparent border-transparent hover:bg-zinc-50 dark:hover:bg-zinc-900/40"
                  }`}
                >
                  {/* Left Highlight Active Line Accent for desktop */}
                  {isActive && (
                    <motion.div
                      layoutId="activeExperienceTabLine"
                      className="absolute left-0 top-3 bottom-3 w-1 bg-sky-600 dark:bg-amber-400 rounded-r hidden lg:block"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}

                  <div className="space-y-1 pl-0 lg:pl-3">
                    <span className={`text-[10px] font-bold font-mono tracking-wider uppercase ${
                      isActive ? "text-sky-600 dark:text-amber-400" : "text-zinc-400 dark:text-zinc-500"
                    }`}>
                      {job.duration}
                    </span>
                    <h4 className={`font-bold text-sm tracking-tight ${
                      isActive ? "text-zinc-900 dark:text-white" : "text-zinc-700 dark:text-zinc-450"
                    }`}>
                      {job.company}
                    </h4>
                    <span className="text-xs text-zinc-400 dark:text-zinc-500 line-clamp-1">
                      {job.role}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Details Content panel */}
          <div className="lg:col-span-8 min-h-[360px] w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeJob.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="p-6 sm:p-8 rounded-2xl bg-zinc-50/50 dark:bg-zinc-900/30 border border-neutral-200/40 dark:border-zinc-850 shadow-sm space-y-6"
              >
                {/* Header Section */}
                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[10px] font-bold font-mono text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700">
                        <Building className="w-3 h-3" />
                        <span>{activeJob.company}</span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white tracking-tight pt-1">
                        {activeJob.role}
                      </h3>
                    </div>

                    <div className="flex flex-row sm:flex-col items-center sm:items-end gap-2.5 sm:gap-1.5 font-mono text-left sm:text-right text-xs">
                      <span className="inline-flex items-center gap-1.5 font-bold text-sky-600 bg-sky-50 dark:text-amber-400 dark:bg-amber-400/5 border border-sky-100 dark:border-amber-400/10 px-3 py-1 rounded-full">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{activeJob.duration}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] text-zinc-400">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{activeJob.location}</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Core Responsibilities */}
                <div className="space-y-3 pt-6 border-t border-zinc-200/40 dark:border-zinc-800/40">
                  <h4 className="text-[10px] font-bold tracking-wider uppercase text-zinc-400 dark:text-zinc-500 font-mono flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5 text-sky-600 dark:text-amber-400" />
                    <span>Core Directives & Responsibilities</span>
                  </h4>
                  <ul className="grid grid-cols-1 gap-2.5">
                    {activeJob.responsibilities.map((resp, rIdx) => (
                      <li 
                        key={rIdx} 
                        className="flex items-start gap-3 text-xs text-zinc-650 dark:text-zinc-400 leading-relaxed font-sans"
                      >
                        <CheckCircle className="w-4 h-4 text-sky-500 dark:text-amber-400/70 shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Quantifiable Achievements */}
                <div className="p-4 sm:p-5 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200/50 dark:border-zinc-850 shadow-sm space-y-3">
                  <div className="flex items-center gap-2 text-[10px] font-bold tracking-wider uppercase text-sky-600 dark:text-amber-400 font-mono">
                    <Zap className="w-4 h-4 text-amber-500 shrink-0 animate-pulse" />
                    <span>Quantifiable Milestones & Achievements</span>
                  </div>
                  <ul className="space-y-2">
                    {activeJob.achievements.map((ach, aIdx) => (
                      <li 
                        key={aIdx} 
                        className="text-xs font-semibold text-zinc-800 dark:text-zinc-200 leading-relaxed list-disc pl-2 list-inside marker:text-sky-500 dark:marker:text-amber-400"
                      >
                        {ach}
                      </li>
                    ))}
                  </ul>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
