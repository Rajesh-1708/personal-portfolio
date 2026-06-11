import { motion } from "motion/react";
import { Zap, Target, BookOpen, Layers, Award, ShieldCheck, Briefcase, Cpu, Terminal, Gauge } from "lucide-react";
import { profileData, statsData } from "../data";

export default function About() {
  const values = [
    {
      icon: Target,
      title: "Backend Precision",
      description: "Developing robust, thread-safe asynchronous API systems using clustered processes and cache proxies to optimize server utilization."
    },
    {
      icon: Zap,
      title: "Real-Time Focus",
      description: "Harnessing WebSocket frames and PostgreSQL/Mongo stream alerts to build zero-lag operational sync dashboards."
    },
    {
      icon: ShieldCheck,
      title: "Secure Transaction Pipelines",
      description: "Implementing resilient, secure merchant architectures with the Stripe API, handling webhooks, subscriptions, and idempotency."
    }
  ];

  return (
    <section 
      id="about"
      className="py-24 bg-white dark:bg-zinc-950 border-t border-zinc-105 dark:border-zinc-900 transition-colors duration-300 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-left max-w-3xl mb-16 space-y-3.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-sky-600 dark:text-amber-400 font-mono">
            <span>01 // Core Summary</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Engineering High-Performance Backend Ecosystems
          </h2>
          <div className="h-1 w-12 bg-sky-600 dark:bg-amber-400 rounded" />
        </div>

        {/* Narrative & Stats Bento Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Narrative Summary */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <h3 className="text-xl font-bold text-zinc-800 dark:text-zinc-100">
              Passionate about high-throughput APIs, responsive architecture, and bulletproof security.
            </h3>
            
            <p className="text-zinc-650 dark:text-zinc-350 leading-relaxed text-sm sm:text-base">
              My engineering philosophy revolves around **system efficiency and reliability**. Over the past 3+ years, I have worked as a full-stack engineer building production applications. I specialize in designing scalable backend architectures in **Node.js/Express/Nest**, real-time services on **WebSockets**, and payment integrations using **Stripe Core and Billing**.
            </p>

            <p className="text-zinc-650 dark:text-zinc-350 leading-relaxed text-sm sm:text-base">
              On the frontend, I create strictly typed standalone modules using <strong className="text-zinc-900 dark:text-white">Angular (latest)</strong> with RxJS declarative reactive pipelines, delivering responsive dashboards with clean designs and high performance. I prioritize writing **clean code, optimized database queries, and clear documentation** to ensure systems remain maintainable and scalable.
            </p>

            {/* Core focus grids */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6">
              {values.map((v, i) => {
                const IconComponent = v.icon;
                return (
                  <div 
                    key={i} 
                    className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-900/45 border border-zinc-200/50 dark:border-zinc-850 text-left"
                  >
                    <div className="w-8 h-8 rounded-lg bg-sky-100 dark:bg-sky-950/40 text-sky-650 dark:text-sky-350 flex items-center justify-center mb-3">
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-800 dark:text-zinc-200 mb-1">{v.title}</h4>
                    <p className="text-[10px] sm:text-xs text-zinc-500 dark:text-zinc-400 leading-normal">{v.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Highly Styled Interactive Statistics Bento Box */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
            {statsData.map((stat, idx) => {
              // Custom rendering logic for EACH stats card to maximize design quality
              if (idx === 0) {
                // Card 1: Experience Years
                return (
                  <motion.div
                    key={idx}
                    id="stats-experience-card"
                    whileHover={{ y: -6, scale: 1.015 }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.08, duration: 0.5 }}
                    className="p-5 rounded-2xl bg-gradient-to-br from-indigo-50/50 to-white dark:from-zinc-900/40 dark:to-zinc-950/20 border border-neutral-200/50 dark:border-zinc-800/70 shadow-sm hover:shadow-md text-left flex flex-col justify-between aspect-square select-none relative overflow-hidden group transition-all duration-300"
                  >
                    {/* Glowing background accent */}
                    <div className="absolute -top-10 -right-10 w-24 h-24 bg-indigo-500/10 dark:bg-indigo-500/5 rounded-full blur-2xl group-hover:bg-indigo-500/15 dark:group-hover:bg-indigo-500/10 transition-colors duration-500" />
                    
                    {/* Top line: Icon & Milestone tag */}
                    <div className="flex justify-between items-start">
                      <div className="w-10 h-10 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/30 text-indigo-650 dark:text-indigo-400 flex items-center justify-center shadow-inner">
                        <Briefcase className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-mono font-medium tracking-wider uppercase px-2 py-0.5 rounded-full bg-indigo-100/50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300">
                        Senior track
                      </span>
                    </div>

                    {/* Middle: Number & Custom Timeline visual */}
                    <div className="my-auto pt-4 pb-2">
                      <div className="text-4xl sm:text-5xl font-black font-sans tracking-tight text-zinc-900 dark:text-white flex items-baseline gap-1">
                        {stat.value}
                        <span className="text-sm font-semibold text-indigo-650 dark:text-indigo-400 font-mono">Years</span>
                      </div>
                      
                      {/* Interactive Milestone Indicator */}
                      <div className="mt-3 flex items-center gap-1.5">
                        <div className="flex -space-x-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400 animate-pulse" />
                          <span className="w-1.5 h-1.5 rounded-full bg-zinc-300 dark:bg-zinc-650" />
                          <span className="w-1.5 h-1.5 rounded-full bg-zinc-300 dark:bg-zinc-650" />
                        </div>
                        <span className="text-[10px] font-mono text-zinc-450 opacity-80">Core codebase active</span>
                      </div>
                    </div>

                    {/* Bottom: Title & Details */}
                    <div className="space-y-0.5 border-t border-zinc-200/40 dark:border-zinc-800/40 pt-2.5">
                      <h4 className="text-xs font-bold tracking-tight text-zinc-800 dark:text-zinc-200">{stat.label}</h4>
                      <p className="text-[10px] text-zinc-450 font-mono tracking-wide leading-none">{stat.detail}</p>
                    </div>
                  </motion.div>
                );
              }

              if (idx === 1) {
                // Card 2: Industrial Projects
                return (
                  <motion.div
                    key={idx}
                    id="stats-projects-card"
                    whileHover={{ y: -6, scale: 1.015 }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.08, duration: 0.5 }}
                    className="p-5 rounded-2xl bg-gradient-to-br from-amber-50/50 to-white dark:from-zinc-900/40 dark:to-zinc-950/20 border border-neutral-200/50 dark:border-zinc-800/70 shadow-sm hover:shadow-md text-left flex flex-col justify-between aspect-square select-none relative overflow-hidden group transition-all duration-300"
                  >
                    {/* Glowing background accent */}
                    <div className="absolute -top-10 -right-10 w-24 h-24 bg-amber-500/10 dark:bg-amber-500/5 rounded-full blur-2xl group-hover:bg-amber-500/15 dark:group-hover:bg-amber-500/10 transition-colors duration-500" />
                    
                    {/* Top line: Icon & Live status */}
                    <div className="flex justify-between items-start">
                      <div className="w-10 h-10 rounded-xl bg-amber-100/60 dark:bg-amber-950/30 text-amber-650 dark:text-amber-400 flex items-center justify-center shadow-inner">
                        <Cpu className="w-5 h-5" />
                      </div>
                      <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-100/40 dark:bg-emerald-950/20 border border-emerald-200/30 dark:border-emerald-900/10">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-[9px] font-mono text-emerald-700 dark:text-emerald-400 font-bold uppercase tracking-wider">Prod live</span>
                      </div>
                    </div>

                    {/* Middle: Number & Node Connection mesh visualizer */}
                    <div className="my-auto pt-4 pb-2">
                      <div className="text-4xl sm:text-5xl font-black font-sans tracking-tight text-zinc-900 dark:text-white flex items-baseline gap-1">
                        {stat.value}
                        <span className="text-sm font-semibold text-amber-650 dark:text-amber-400 font-mono">Builds</span>
                      </div>

                      {/* Connected nodes mesh indicator */}
                      <div className="mt-3 flex gap-1 items-center">
                        {[1, 2, 3, 4, 5].map((node) => (
                          <div 
                            key={node} 
                            className={`h-2 w-2 rounded-sm border transition-colors duration-75 ${
                              node <= 3 
                                ? "bg-amber-500/90 border-amber-600 dark:bg-amber-400/95 dark:border-amber-300/40" 
                                : "bg-zinc-200 dark:bg-zinc-800 border-zinc-300 dark:border-zinc-700"
                            }`} 
                          />
                        ))}
                        <span className="text-[10px] font-mono text-zinc-450 ml-1">Edge Active</span>
                      </div>
                    </div>

                    {/* Bottom: Title & Details */}
                    <div className="space-y-0.5 border-t border-zinc-200/40 dark:border-zinc-800/40 pt-2.5">
                      <h4 className="text-xs font-bold tracking-tight text-zinc-800 dark:text-zinc-200">{stat.label}</h4>
                      <p className="text-[10px] text-zinc-450 font-mono tracking-wide leading-none">{stat.detail}</p>
                    </div>
                  </motion.div>
                );
              }

              if (idx === 2) {
                // Card 3: Core Tech Stack
                return (
                  <motion.div
                    key={idx}
                    id="stats-tech-card"
                    whileHover={{ y: -6, scale: 1.015 }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.08, duration: 0.5 }}
                    className="p-5 rounded-2xl bg-gradient-to-br from-sky-50/50 to-white dark:from-zinc-900/40 dark:to-zinc-950/20 border border-neutral-200/50 dark:border-zinc-800/70 shadow-sm hover:shadow-md text-left flex flex-col justify-between aspect-square select-none relative overflow-hidden group transition-all duration-300"
                  >
                    {/* Glowing background accent */}
                    <div className="absolute -top-10 -right-10 w-24 h-24 bg-sky-500/10 dark:bg-sky-500/5 rounded-full blur-2xl group-hover:bg-sky-500/15 dark:group-hover:bg-sky-500/10 transition-colors duration-500" />
                    
                    {/* Top line: Icon & Stack tag */}
                    <div className="flex justify-between items-start">
                      <div className="w-10 h-10 rounded-xl bg-sky-100/60 dark:bg-sky-950/30 text-sky-650 dark:text-sky-400 flex items-center justify-center shadow-inner">
                        <Terminal className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-mono font-medium tracking-wider uppercase px-2 py-0.5 rounded-full bg-sky-100/50 dark:bg-sky-900/20 text-sky-700 dark:text-sky-300">
                        Production
                      </span>
                    </div>

                    {/* Middle: Number & Tech Tags list */}
                    <div className="my-auto pt-4 pb-2">
                      <div className="text-4xl sm:text-5xl font-black font-sans tracking-tight text-zinc-900 dark:text-white flex items-baseline gap-1">
                        {stat.value}
                        <span className="text-sm font-semibold text-sky-650 dark:text-sky-400 font-mono">Tools</span>
                      </div>

                      {/* Small Tech Pills wrapper */}
                      <div className="mt-3 flex flex-wrap gap-1 max-w-[200px]">
                        {["Node.js", "Angular", "Stripe", "Postgres"].map((tech) => (
                          <span 
                            key={tech} 
                            className="text-[8px] font-mono font-semibold px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-650 dark:text-zinc-300 border border-zinc-200/30 dark:border-zinc-700/50"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Bottom: Title & Details */}
                    <div className="space-y-0.5 border-t border-zinc-200/40 dark:border-zinc-800/40 pt-2.5">
                      <h4 className="text-xs font-bold tracking-tight text-zinc-800 dark:text-zinc-200">{stat.label}</h4>
                      <p className="text-[10px] text-zinc-450 font-mono tracking-wide leading-none">{stat.detail}</p>
                    </div>
                  </motion.div>
                );
              }

              // Card 4: System Performance
              return (
                <motion.div
                  key={idx}
                  id="stats-performance-card"
                  whileHover={{ y: -6, scale: 1.015 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08, duration: 0.5 }}
                  className="p-5 rounded-2xl bg-gradient-to-br from-emerald-50/50 to-white dark:from-zinc-900/40 dark:to-zinc-950/20 border border-neutral-200/50 dark:border-zinc-800/70 shadow-sm hover:shadow-md text-left flex flex-col justify-between aspect-square select-none relative overflow-hidden group transition-all duration-300"
                >
                  {/* Glowing background accent */}
                  <div className="absolute -top-10 -right-10 w-24 h-24 bg-emerald-500/10 dark:bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/15 dark:group-hover:bg-emerald-500/10 transition-colors duration-500" />
                  
                  {/* Top line: Icon & Latency */}
                  <div className="flex justify-between items-start">
                    <div className="w-10 h-10 rounded-xl bg-emerald-100/60 dark:bg-emerald-950/30 text-emerald-650 dark:text-emerald-400 flex items-center justify-center shadow-inner">
                      <Gauge className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono font-medium tracking-wider text-emerald-700 dark:text-emerald-400 flex items-center gap-1 bg-emerald-100/50 dark:bg-emerald-950/30 px-2 py-0.5 rounded-full">
                      <Zap className="w-3 h-3 fill-emerald-500 animate-pulse text-emerald-500" />
                      &lt; 30ms
                    </span>
                  </div>

                  {/* Middle: Number & Circular metric indicator or sparkline */}
                  <div className="my-auto pt-4 pb-2 flex items-center justify-between">
                    <div>
                      <div className="text-4xl sm:text-5xl font-black font-sans tracking-tight text-zinc-900 dark:text-white">
                        {stat.value}
                      </div>
                      <span className="text-[10px] font-mono text-zinc-450 block mt-1">Uptime SLA rating</span>
                    </div>

                    {/* SVG Circular Gauge */}
                    <div className="relative w-11 h-11 flex-shrink-0">
                      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                        <path
                          className="text-zinc-105 dark:text-zinc-800"
                          strokeWidth="3.5"
                          stroke="currentColor"
                          fill="none"
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        />
                        <path
                          className="text-emerald-500 dark:text-emerald-400"
                          strokeWidth="3.5"
                          strokeDasharray="93, 100"
                          strokeLinecap="round"
                          stroke="currentColor"
                          fill="none"
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        />
                      </svg>
                      <span className="absolute inset-0 flex items-center justify-center text-[9px] font-mono font-bold text-emerald-650 dark:text-emerald-400 select-none">
                        93%
                      </span>
                    </div>
                  </div>

                  {/* Bottom: Title & Details */}
                  <div className="space-y-0.5 border-t border-zinc-200/40 dark:border-zinc-800/40 pt-2.5">
                    <h4 className="text-xs font-bold tracking-tight text-zinc-800 dark:text-zinc-200">{stat.label}</h4>
                    <p className="text-[10px] text-zinc-450 font-mono tracking-wide leading-none">{stat.detail}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
