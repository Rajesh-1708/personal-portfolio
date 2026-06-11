import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { ArrowRight, FileText, Mail, Terminal, Play, Server, Layers, Cpu } from "lucide-react";
import { profileData } from "../data";

interface HeroProps {
  onOpenATS: () => void;
}

export default function Hero({ onOpenATS }: HeroProps) {
  const [typingText, setTypingText] = useState("");
  const [skillIndex, setSkillIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // High-reliability skill typing loop
  useEffect(() => {
    const activeWord = profileData.skillsTyping[skillIndex];
    let timer: NodeJS.Timeout;

    if (isDeleting) {
      timer = setTimeout(() => {
        setTypingText((prev) => prev.slice(0, -1));
      }, 40);
    } else {
      timer = setTimeout(() => {
        setTypingText((prev) => activeWord.slice(0, prev.length + 1));
      }, 85);
    }

    if (!isDeleting && typingText === activeWord) {
      // Pause on finished word
      timer = setTimeout(() => setIsDeleting(true), 2500);
    } else if (isDeleting && typingText === "") {
      setIsDeleting(false);
      setSkillIndex((prev) => (prev + 1) % profileData.skillsTyping.length);
    }

    return () => clearTimeout(timer);
  }, [typingText, skillIndex, isDeleting]);

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = el.offsetTop - 80;
      window.scrollTo({ top: offset, behavior: "smooth" });
    }
  };

  return (
    <section 
      id="hero"
      className="relative min-h-[92vh] flex items-center pt-24 pb-16 overflow-hidden bg-radial from-slate-50 to-neutral-100 dark:from-zinc-950 dark:to-black transition-colors duration-300"
    >
      {/* Background Decoratives - Pure subtle lights */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30 dark:opacity-40">
        <div className="absolute top-1/4 left-1/4 w-[380px] h-[380px] rounded-full bg-sky-400/20 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-[420px] h-[420px] rounded-full bg-indigo-500/15 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Col: Headings and CTAs */}
        <div className="lg:col-span-7 space-y-6 text-left">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sky-100/70 dark:bg-sky-950/20 text-sky-700 dark:text-sky-300 border border-sky-200/50 dark:border-sky-800/30 text-xs font-mono font-bold uppercase tracking-wider"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Available for Recruiter Interviews</span>
          </motion.div>

          <div className="space-y-2">
            <motion.h4
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="text-sm font-semibold tracking-wide uppercase text-zinc-500 dark:text-zinc-400 font-mono"
            >
              Professional Portfolio
            </motion.h4>
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.5 }}
              className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-zinc-900 dark:text-white"
            >
              Hi, I'm <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-600 via-indigo-600 to-amber-600 dark:from-sky-400 dark:via-indigo-400 dark:to-amber-400">{profileData.name}</span>
            </motion.h1>
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-xl sm:text-2xl font-semibold text-zinc-700 dark:text-zinc-300 flex items-center min-h-[36px]"
            >
              <span className="text-zinc-400 dark:text-zinc-500 mr-2 font-mono text-base font-normal">&lt;coder&gt;</span>
              <span className="border-r-2 border-sky-500 dark:border-amber-400 pr-1 select-none animate-pulse-slow">
                {typingText || "\u00A0"}
              </span>
              <span className="text-zinc-400 dark:text-zinc-500 ml-2 font-mono text-base font-normal">&lt;/coder&gt;</span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.5 }}
            className="text-base sm:text-lg text-zinc-650 dark:text-zinc-305 max-w-xl leading-relaxed font-sans"
          >
            A certified Full Stack Developer with 3+ years of building production-grade services. Specialized in high-performance Node.js REST controllers, event-driven WebSocket architectures, and reactive payment frameworks.
          </motion.p>

          {/* Call-to-actions */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="flex flex-wrap items-center gap-4 pt-3.5"
          >
            {/* Download/View Resume */}
            <button
              id="hero-ats-btn"
              onClick={onOpenATS}
              className="flex items-center gap-2 px-6 py-3 font-semibold text-sm bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-700 hover:to-indigo-700 text-white rounded-xl shadow-lg shadow-indigo-500/10 dark:shadow-none hover:shadow-indigo-500/20 active:scale-98 transition-all cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>Interactive ATS Resume</span>
            </button>

            {/* View Projects */}
            <button
              id="hero-projects-btn"
              onClick={() => handleScrollTo("projects")}
              className="flex items-center gap-1.5 px-5 py-3 font-semibold text-sm bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-zinc-800 border border-zinc-200/60 dark:border-zinc-800/60 rounded-xl hover:text-sky-600 dark:hover:text-amber-400 transition-colors shadow-sm cursor-pointer"
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Contact Me */}
            <button
              id="hero-contact-btn"
              onClick={() => handleScrollTo("contact")}
              className="flex items-center gap-1.5 px-5 py-3 font-semibold text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>Contact Me</span>
            </button>
          </motion.div>

          {/* Micro Terminal Display Card */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45 }}
            className="hidden sm:block p-4 rounded-xl bg-zinc-900/90 dark:bg-black/40 border border-zinc-800 text-zinc-300 max-w-lg font-mono text-xs shadow-md select-none"
          >
            <div className="flex items-center justify-between border-b border-zinc-800 pb-2 mb-2 text-[10px] text-zinc-550">
              <span className="flex items-center gap-1.5 font-bold">
                <Terminal className="w-3.5 h-3.5 text-sky-500" />
                anantha@portfolio: ~ 
              </span>
              <span>online</span>
            </div>
            <p className="text-zinc-500">$ curl -s https://anantharajesh.dev/profile</p>
            <p className="text-amber-400 mt-1">{"{"}</p>
            <p className="pl-4"><span className="text-sky-400">"name"</span>: <span className="text-emerald-400">"Anantha Rajesh"</span>,</p>
            <p className="pl-4"><span className="text-sky-400">"experience"</span>: <span className="text-emerald-400">"3+ Years Full Stack"</span>,</p>
            <p className="pl-4"><span className="text-sky-400">"specialization"</span>: [<span className="text-emerald-400">"Node.js", "Angular", "WebSockets"</span>]</p>
            <p className="text-amber-400">{"}"}</p>
          </motion.div>

        </div>

        {/* Right Col: Premium Interactive Profile Showcase & Mockup Dashboard */}
        <div className="lg:col-span-5 relative flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="w-full max-w-[430px] aspect-auto sm:aspect-square min-h-[440px] sm:min-h-0 relative rounded-3xl p-5 bg-white/75 dark:bg-zinc-900/65 backdrop-blur-lg border border-neutral-200/60 dark:border-zinc-800/60 shadow-2xl overflow-hidden group"
          >
            {/* Ambient Backlight Glow */}
            <div className="absolute -right-12 -top-12 w-48 h-48 bg-gradient-to-br from-sky-400/20 to-indigo-600/20 rounded-full blur-2xl transition-all duration-700 group-hover:scale-125" />
            
            {/* Interactive Container details */}
            <div className="w-full h-full flex flex-col justify-between relative z-10 text-left">
              
              {/* Fake IDE Title Header row */}
              <div className="flex items-center justify-between border-b border-zinc-250/60 dark:border-zinc-800 pb-3">
                <div className="flex items-center gap-1.5 animate-pulse">
                  <div className="w-2.5 h-2.5 rounded-full bg-sky-500" />
                  <span className="text-[10px] font-mono text-sky-600 dark:text-sky-400 font-bold uppercase tracking-wider">Session Console</span>
                </div>
                <div className="text-[9px] font-mono text-zinc-400 tracking-wider">profile_controller.ts</div>
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span className="text-[8px] font-mono text-emerald-500 uppercase font-bold">Live</span>
                </div>
              </div>

              {/* Central Premium Profile Image Display with Orbiting Satellite Badges */}
              <div className="my-5 flex-1 flex flex-col items-center justify-center relative">
                
                {/* Orbital Ring Container */}
                <div className="relative flex items-center justify-center w-52 h-52">
                  
                  {/* Rotating dashed vectors */}
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
                    className="absolute inset-0 border border-dashed border-sky-500/25 dark:border-sky-400/20 rounded-full"
                  />
                  <motion.div 
                    animate={{ rotate: -360 }}
                    transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
                    className="absolute -inset-4 border border-dashed border-indigo-500/25 dark:border-indigo-400/20 rounded-full"
                  />

                  {/* Pulsating back-glow rings */}
                  <motion.div
                    animate={{ scale: [1, 1.08, 1], opacity: [0.3, 0.5, 0.3] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                    className="absolute inset-2 bg-gradient-to-tr from-sky-450/15 via-indigo-455/10 to-amber-450/15 rounded-full blur"
                  />

                  {/* Ultimate Professional Circular Portrait Card */}
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    animate={{ y: [0, -6, 0] }}
                    transition={{
                      y: { repeat: Infinity, duration: 6, ease: "easeInOut" },
                      scale: { duration: 0.2 }
                    }}
                    className="w-36 h-36 rounded-full p-1 bg-gradient-to-tr from-sky-500 via-indigo-500 to-amber-500 shadow-xl shadow-indigo-500/10 flex items-center justify-center relative z-20 cursor-pointer overflow-hidden aspect-square"
                  >
                    <div className="w-full h-full rounded-full bg-zinc-900 border-2 border-white dark:border-black overflow-hidden flex items-center justify-center">
                      <img 
                        src={profileData.avatar} 
                        alt={profileData.name} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover scale-102 transition-transform duration-500 hover:scale-110"
                      />
                    </div>
                  </motion.div>

                  {/* Floating Micro tags orbiting or fixed on margins for contrast */}
                  <div className="absolute top-2 -left-2 sm:-left-4 z-30">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[9px] font-mono font-bold bg-white/95 dark:bg-zinc-950/95 shadow-md shadow-zinc-500/5 dark:shadow-none border border-neutral-200/85 dark:border-zinc-800 rounded-lg text-sky-600 dark:text-sky-400">
                      <Cpu className="w-3 h-3 text-sky-500 animate-spin" />
                      <span>Node.js Core</span>
                    </span>
                  </div>

                  <div className="absolute bottom-2 -right-2 sm:-right-4 z-30">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[9px] font-mono font-bold bg-white/95 dark:bg-zinc-950/95 shadow-md shadow-zinc-500/5 dark:shadow-none border border-neutral-200/85 dark:border-zinc-800 rounded-lg text-emerald-600 dark:text-emerald-400">
                      <Server className="w-3 h-3 text-emerald-500" />
                      <span>Angular SSR</span>
                    </span>
                  </div>

                </div>

                {/* Micro tech chips row */}
                <div className="grid grid-cols-3 gap-2.5 w-full pt-4">
                  <div className="py-2 px-1 rounded-xl bg-neutral-50/50 dark:bg-zinc-950 border border-zinc-200/40 dark:border-zinc-850 text-center flex flex-col items-center justify-center shadow-xs">
                    <Server className="w-3.5 h-3.5 text-sky-500 mb-0.5" />
                    <span className="text-[8px] font-bold font-mono uppercase text-zinc-655 dark:text-zinc-300">Backend API</span>
                  </div>
                  <div className="py-2 px-1 rounded-xl bg-neutral-50/50 dark:bg-zinc-950 border border-zinc-200/40 dark:border-zinc-850 text-center flex flex-col items-center justify-center shadow-xs">
                    <Layers className="w-3.5 h-3.5 text-indigo-500 mb-0.5" />
                    <span className="text-[8px] font-bold font-mono uppercase text-zinc-655 dark:text-zinc-300">WS Channels</span>
                  </div>
                  <div className="py-2 px-1 rounded-xl bg-neutral-50/50 dark:bg-zinc-950 border border-zinc-200/40 dark:border-zinc-850 text-center flex flex-col items-center justify-center shadow-xs">
                    <Cpu className="w-3.5 h-3.5 text-amber-500 mb-0.5" />
                    <span className="text-[8px] font-bold font-mono uppercase text-zinc-655 dark:text-zinc-300">Auth Systems</span>
                  </div>
                </div>

              </div>

              {/* Bottom Real-time Node System Telemetry Logs */}
              <div className="border-t border-zinc-250/60 dark:border-zinc-800 pt-3 text-[9px] text-zinc-450 dark:text-zinc-500 font-mono flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-550 animate-pulse" />
                  <span>WS Sockets Connection: OK</span>
                </span>
                <span>Latency: 1.8ms</span>
                <span>CPU Load: 12%</span>
              </div>
              
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
