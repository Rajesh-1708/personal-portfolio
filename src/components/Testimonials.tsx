import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Quote, MessageSquare, Linkedin } from "lucide-react";
import { testimonialsData } from "../data";

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  const length = testimonialsData.length;

  const handlePrev = () => {
    setIndex((prev) => (prev === 0 ? length - 1 : prev - 1));
  };

  const handleNext = () => {
    setIndex((prev) => (prev === length - 1 ? 0 : prev + 1));
  };

  const active = testimonialsData[index];

  return (
    <section 
      id="testimonials"
      className="py-24 bg-white dark:bg-zinc-950 border-t border-zinc-200/50 dark:border-zinc-900 transition-colors duration-300 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-left max-w-3xl mb-16 space-y-3.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-sky-600 dark:text-amber-400 font-mono">
            <span>07 // Reference Board</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Peer Recommendations
          </h2>
          <div className="h-1 w-12 bg-sky-600 dark:bg-amber-400 rounded" />
          <p className="text-zinc-550 dark:text-zinc-400 text-sm max-w-xl">
            Endorsements from engineering leaders, product mentors, and architectural designers who can vouch for my technical excellence.
          </p>
        </div>

        {/* Carousel Slide Container */}
        <div className="relative max-w-4xl mx-auto">
          
          <div className="absolute -left-4 -top-8 text-sky-200/60 dark:text-zinc-800 pointer-events-none">
            <Quote className="w-20 h-20 rotate-180" />
          </div>

          <div className="relative z-10 bg-zinc-50 dark:bg-zinc-900/40 border border-neutral-200/50 dark:border-zinc-850 p-8 sm:p-12 rounded-3xl shadow-sm text-left">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                {/* Endorsement content */}
                <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed font-sans italic">
                  "{active.content}"
                </p>

                {/* Identity line blocks */}
                <div className="pt-6 border-t border-zinc-200/40 dark:border-zinc-800/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    {/* Fallback-safe portrait mock */}
                    <img 
                      src={active.avatar} 
                      alt={active.name} 
                      referrerPolicy="no-referrer"
                      className="w-12 h-12 rounded-full object-cover border-2 border-zinc-200 dark:border-zinc-800 shadow-sm"
                    />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h4 className="text-sm font-bold text-zinc-900 dark:text-white">{active.name}</h4>
                        {active.linkedin && (
                          <a
                            href={active.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center text-zinc-400 hover:text-[#0077b5] dark:text-zinc-500 dark:hover:text-[#0a66c2] transition-colors p-0.5 rounded focus:outline-none focus:ring-1 focus:ring-sky-500"
                            title={`Connect with ${active.name} on LinkedIn`}
                          >
                            <Linkedin className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                      <p className="text-xs font-medium text-zinc-400 dark:text-zinc-400">{active.role} at <strong className="text-zinc-700 dark:text-zinc-300">{active.company}</strong></p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-sky-650 bg-sky-50 dark:text-amber-300 dark:bg-amber-950/20 px-3 py-1 rounded-full border border-sky-100 dark:border-amber-950/30">
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>{active.relationship}</span>
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Action Navigation Controller Paddles */}
          {length > 1 && (
            <div className="flex items-center justify-end gap-3 mt-6">
              <button
                id="testimonial-prev-btn"
                onClick={handlePrev}
                className="p-3 rounded-xl bg-white hover:bg-zinc-100 dark:bg-zinc-900 dark:hover:bg-zinc-800 border border-zinc-200/50 dark:border-zinc-800 text-zinc-650 dark:text-zinc-300 cursor-pointer shadow-sm relative active:scale-95 transition-all"
                aria-label="Previous recommendation slide"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="text-xs font-mono font-medium text-zinc-450 select-none">
                {index + 1} / {length}
              </div>
              <button
                id="testimonial-next-btn"
                onClick={handleNext}
                className="p-3 rounded-xl bg-white hover:bg-zinc-100 dark:bg-zinc-900 dark:hover:bg-zinc-800 border border-zinc-200/50 dark:border-zinc-800 text-zinc-650 dark:text-zinc-300 cursor-pointer shadow-sm relative active:scale-95 transition-all"
                aria-label="Next recommendation slide"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
