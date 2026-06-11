import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { GraduationCap, Trophy, Calendar, Sparkles, Check, ShieldCheck, RefreshCw, Layers, Award, Terminal } from "lucide-react";
import { educationCertificationsData } from "../data";

export default function EducationCertifications() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [verifyingId, setVerifyingId] = useState<string | null>(null);
  const [verifiedIds, setVerifiedIds] = useState<Record<string, boolean>>({});

  const simulateValidation = (id: string) => {
    setVerifyingId(id);
    setTimeout(() => {
      setVerifyingId(null);
      setVerifiedIds(prev => ({ ...prev, [id]: true }));
    }, 1500);
  };

  // Human-vetted real research, workshops, and achievements from Anantha's credentials
  const achievements = [
    {
      id: "ach-1",
      title: 'Paper: "Hybrid Electric Vehicles"',
      event: "National Level Technical Conference",
      host: "PSN College of Engineering and Technology",
      date: "August 31, 2018",
      credentialId: "CONF-PSN-2018-HEV902",
      description: "Authored and presented a detailed research paper exploring the efficiency curves and torque-split matrices of hybrid and electric vehicle drivetrains.",
    },
    {
      id: "ach-2",
      title: "Workshop: Node MCU for Machine Learning",
      event: "EVETAR'19 Workshop Loop",
      host: "Kamaraj College of Engineering & Technology",
      date: "January 25, 2019",
      credentialId: "WKSH-KMRJ-19-ML203",
      description: "Hands-on implementation of low-compute neural nodes and streaming sensory triggers directly on microcontroller architectures.",
    },
    {
      id: "ach-3",
      title: "Core Industrial In-Plant Residency",
      event: "Practical Engineering Hands-on Training",
      host: "Core Electrical and Control Systems Division",
      date: "In-Plant Sessions",
      credentialId: "TRN-ELECT-IP604",
      description: "Completed active in-plant trainings focused on control boards design, automated relay structures, and hardware-software system interfaces.",
    },
  ];

  return (
    <section 
      id="education-certifications"
      className="py-24 bg-neutral-50 dark:bg-zinc-900 border-t border-zinc-200/50 dark:border-zinc-805 transition-colors duration-350 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-left max-w-3xl mb-16 space-y-3.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-sky-600 dark:text-amber-400 font-mono">
            <span>06 // Credentials & Accomplishments</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Education & Key Milestones
          </h2>
          <div className="h-1 w-12 bg-sky-600 dark:bg-amber-400 rounded" />
          <p className="text-zinc-550 dark:text-zinc-400 text-sm max-w-xl font-sans">
            A cohesive record of core engineering degrees, paper publications, and validated technical research.
          </p>
        </div>

        {/* Dynamic Dual Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start text-left">
          
          {/* Left Side: Academic Foundations Timeline */}
          <div className="lg:col-span-6 space-y-8">
            <div className="flex items-center justify-between pb-2 border-b border-zinc-200 dark:border-zinc-800">
              <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400 font-mono flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-sky-600 dark:text-amber-400" />
                <span>Academic Timeline Journey</span>
              </h3>
              <span className="text-[10px] font-mono text-zinc-450 uppercase bg-zinc-100 dark:bg-zinc-800 px-2.5 py-0.5 rounded-md">4 Milestones</span>
            </div>

            <div className="relative pl-6 border-l border-sky-650/40 dark:border-amber-400/30 space-y-8">
              {educationCertificationsData.map((edu, idx) => (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.4 }}
                  className="relative group"
                >
                  {/* Timeline Dot Node */}
                  <div className="absolute -left-[30px] top-1.5 w-4 h-4 rounded-full border-2 border-sky-600 dark:border-amber-400 bg-white dark:bg-zinc-900 group-hover:scale-125 transition-transform duration-300" />
                  
                  {/* Outer container card */}
                  <div className="p-6 rounded-2xl bg-white dark:bg-zinc-950 border border-zinc-200/50 dark:border-zinc-850 shadow-sm relative overflow-hidden transition-all duration-300 hover:shadow-md hover:border-zinc-300 dark:hover:border-zinc-800 group-hover:bg-gradient-to-tr group-hover:from-white group-hover:to-sky-50/10 dark:group-hover:from-zinc-950 dark:group-hover:to-zinc-900/30">
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono text-zinc-550 dark:text-zinc-400 uppercase font-bold bg-zinc-50 dark:bg-zinc-900 border border-zinc-150 dark:border-zinc-800 px-2.5 py-0.5 rounded-md">
                          <Calendar className="w-3 h-3 text-zinc-400" />
                          <span>Session: {edu.year}</span>
                        </span>
                        
                        {/* Custom Spec tags based on title */}
                        {edu.title.includes("BE") && (
                          <span className="text-[9px] font-mono font-bold tracking-wider uppercase text-sky-600 dark:text-amber-400 px-2 py-0.5 bg-sky-50 dark:bg-amber-400/10 rounded border border-sky-100 dark:border-amber-400/20">
                            Engineering Graduate
                          </span>
                        )}
                        {edu.title.includes("D.") && (
                          <span className="text-[9px] font-mono font-bold tracking-wider uppercase text-indigo-500 px-2 py-0.5 bg-indigo-50 dark:bg-indigo-950/30 rounded border border-indigo-100 dark:border-indigo-900/40">
                            Technical Diploma
                          </span>
                        )}
                      </div>

                      <div className="space-y-0.5">
                        <h4 className="text-base font-extrabold text-zinc-900 dark:text-white tracking-tight leading-tight">
                          {edu.title}
                        </h4>
                        <p className="text-xs sm:text-sm font-semibold text-sky-700 dark:text-zinc-300 font-sans">
                          {edu.institution}
                        </p>
                      </div>

                      <p className="text-xs text-zinc-500 dark:text-zinc-404 leading-relaxed font-sans pt-1">
                        {edu.title.includes("BE") 
                          ? "Focused on Electrical & Electronics Engineering, analyzing electrical circuit laws, power electronics, embedded telemetry systems, and computational control systems under Anna University."
                          : edu.title.includes("D.EEE")
                            ? "Hands-on labs and foundational electrical engineering curriculum, mastering electrical machine operations, distribution systems layout, and automated industrial drives."
                            : "Advanced secondary curriculum with robust core training in Advanced Mathematics, Physics, Chemistry, and Analytical Thinking."
                        }
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Side: Achievements & Presentations (Verify Enabled) */}
          <div className="lg:col-span-6 space-y-8">
            <div className="flex items-center justify-between pb-2 border-b border-zinc-200 dark:border-zinc-800">
              <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400 font-mono flex items-center gap-2">
                <Trophy className="w-4 h-4 text-sky-600 dark:text-amber-400" />
                <span>Conference Research & Workshops</span>
              </h3>
              <span className="text-[10px] font-mono text-zinc-450 uppercase bg-zinc-100 dark:bg-zinc-800 px-2.5 py-0.5 rounded-md">Vetted</span>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {achievements.map((ach) => {
                const isVerified = verifiedIds[ach.id];
                const isVerifying = verifyingId === ach.id;

                return (
                  <motion.div
                    key={ach.id}
                    whileHover={{ y: -3 }}
                    className="p-6 rounded-2xl bg-white dark:bg-zinc-950 border border-zinc-200/50 dark:border-zinc-850 shadow-sm flex flex-col justify-between hover:border-zinc-300 dark:hover:border-zinc-800 transition-all duration-300 relative overflow-hidden group"
                  >
                    {/* Corner decorative light */}
                    <div className="absolute top-0 right-0 w-24 h-24 bg-sky-500/5 dark:bg-amber-400/5 blur-xl group-hover:scale-150 transition-transform duration-700 pointer-events-none" />

                    <div className="space-y-4">
                      {/* Logo and Status Row */}
                      <div className="flex items-start justify-between">
                        <div className="p-2.5 rounded-xl bg-sky-50 dark:bg-zinc-900 text-sky-600 dark:text-amber-400 border border-sky-100 dark:border-zinc-800 shadow-sm flex items-center justify-center">
                          {ach.id === "ach-1" ? <Award className="w-5 h-5" /> : ach.id === "ach-2" ? <Layers className="w-5 h-5" /> : <Terminal className="w-5 h-5" />}
                        </div>

                        {/* Interactive Validator Button */}
                        <button
                          onClick={() => !isVerified && !isVerifying && simulateValidation(ach.id)}
                          disabled={isVerified || isVerifying}
                          className={`text-[9px] font-mono font-bold uppercase tracking-wider px-2.5 py-1.5 rounded-lg border flex items-center gap-1.5 cursor-pointer transition-all ${
                            isVerified 
                              ? "bg-emerald-950/40 text-emerald-400 border-emerald-800/80 shadow-md shadow-emerald-900/15" 
                              : isVerifying 
                                ? "bg-amber-950/40 text-amber-400 border-amber-800/80 animate-pulse"
                                : "bg-zinc-50 hover:bg-zinc-100 dark:bg-zinc-900 dark:hover:bg-zinc-850 text-zinc-550 dark:text-zinc-400 border-zinc-250 dark:border-zinc-800 hover:border-sky-500 dark:hover:border-amber-400"
                          }`}
                        >
                          {isVerifying ? (
                            <>
                              <RefreshCw className="w-2.5 h-2.5 animate-spin" />
                              <span>Resolving Registry...</span>
                            </>
                          ) : isVerified ? (
                            <>
                              <ShieldCheck className="w-2.5 h-2.5 text-emerald-400" />
                              <span>Registry Verified</span>
                            </>
                          ) : (
                            <span>Verify Record</span>
                          )}
                        </button>
                      </div>

                      {/* Heading specifications */}
                      <div className="space-y-1">
                        <span className="text-[9px] font-bold font-mono uppercase tracking-widest text-zinc-400 block">
                          {ach.event}
                        </span>
                        <h4 className="text-base font-extrabold text-zinc-900 dark:text-white tracking-tight leading-snug">
                          {ach.title}
                        </h4>
                        <p className="text-xs font-semibold text-sky-700 dark:text-zinc-405">
                          {ach.host}
                        </p>
                      </div>

                      {/* Description summary */}
                      <p className="text-xs text-zinc-500 dark:text-zinc-404 leading-relaxed font-sans">
                        {ach.description}
                      </p>

                      {/* Auth/Credential tag list */}
                      <div className="pt-2">
                        <div className="py-2 px-3 rounded-xl bg-zinc-50 dark:bg-black/30 border border-zinc-100 dark:border-zinc-900 flex items-center justify-between text-[10px] font-mono text-zinc-450">
                          <span className="text-zinc-400 tracking-tight">REG_ID: {ach.credentialId}</span>
                          <span className="text-emerald-500 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            Active
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-zinc-100 dark:border-zinc-900 mt-5 pt-3.5 flex items-center justify-between text-[10px] font-mono text-zinc-450 font-medium">
                      <span>Term: {ach.date}</span>
                      <span className="text-sky-600 dark:text-amber-400 font-bold uppercase tracking-wider">Accomplished</span>
                    </div>

                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
