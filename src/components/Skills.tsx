import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Server, Monitor, Database, Cloud, CreditCard, Activity, CheckCircle, Code2, GitBranch, Briefcase,
  FileCode, Braces, Layout, Palette, Layers, Terminal, Zap, Cpu, Grid, Columns,
  MonitorSmartphone, Route, Network, KeyRound, Lock, TableProperties, Layers3,
  Container, Workflow, RefreshCw, FolderGit, Send, Kanban, Laptop, Sparkles, Plug, Mail,
  Boxes, Puzzle, Gauge, Bug, ChevronDown, Radio
} from "lucide-react";
import { Skill } from "../types";
import { skillsData } from "../data";

type SkillCategory = 
  | "All" 
  | "Programming Languages" 
  | "Frontend Technologies" 
  | "Backend Technologies" 
  | "Databases" 
  | "Cloud & DevOps" 
  | "Version Control & Tools" 
  | "Payment & Integrations" 
  | "Software Development";

// Helper function to map a skill name to an appropriate visual React icon
function getSkillIcon(name: string) {
  const norm = name.toLowerCase();
  
  if (norm.includes("javascript")) return FileCode;
  if (norm.includes("typescript")) return Braces;
  if (norm.includes("html5")) return Layout;
  if (norm.includes("css3")) return Palette;
  if (norm.includes("scss")) return Layers;
  
  if (norm.includes("angular material")) return Grid;
  if (norm.includes("angular")) return Cpu;
  if (norm.includes("bootstrap")) return Columns;
  if (norm.includes("rxjs")) return Activity;
  if (norm.includes("responsive web design")) return MonitorSmartphone;
  
  if (norm.includes("node.js") || norm.includes("nodejs")) return Server;
  if (norm.includes("express.js") || norm.includes("expressjs")) return Route;
  if (norm.includes("restful api")) return Network;
  if (norm.includes("websocket")) return Radio;
  if (norm.includes("jwt")) return KeyRound;
  if (norm.includes("rbac") || norm.includes("role-based")) return Lock;
  
  if (norm.includes("mongodb")) return Database;
  if (norm.includes("postgresql")) return TableProperties;
  if (norm.includes("mongoose")) return Layers3;
  if (norm.includes("redis")) return Zap;
  if (norm.includes("database design") || norm.includes("optimization")) return Gauge;
  
  if (norm.includes("aws")) return Cloud;
  if (norm.includes("docker")) return Container;
  if (norm.includes("ci/cd")) return Workflow;
  if (norm.includes("nginx")) return RefreshCw;
  
  if (norm.includes("github")) return FolderGit;
  if (norm.includes("git")) return GitBranch;
  if (norm.includes("postman")) return Send;
  if (norm.includes("trello")) return Kanban;
  if (norm.includes("vs code") || norm.includes("vscode")) return Laptop;
  if (norm.includes("cursor") || norm.includes("cline") || norm.includes("augment")) return Sparkles;
  
  if (norm.includes("stripe")) return CreditCard;
  if (norm.includes("third-party")) return Plug;
  if (norm.includes("n8n")) return Workflow;
  if (norm.includes("mail") || norm.includes("smtp")) return Mail;
  
  if (norm.includes("object-oriented") || norm.includes("oop")) return Boxes;
  if (norm.includes("design pattern")) return Puzzle;
  if (norm.includes("agile") || norm.includes("scrum")) return RefreshCw;
  if (norm.includes("performance")) return Gauge;
  if (norm.includes("system design")) return Network;
  if (norm.includes("microservices")) return Layers3;
  if (norm.includes("error handling") || norm.includes("logging")) return Terminal;
  if (norm.includes("unit testing") || norm.includes("debugging")) return Bug;
  
  return Code2; // fallback
}

export default function Skills() {
  // Option 'All' removed as default, 'Programming Languages' selected as default first category
  const [activeTab, setActiveTab] = useState<SkillCategory>("Programming Languages");
  const [expandedSkills, setExpandedSkills] = useState<Record<string, boolean>>({});

  // Navigation ordering changed so 'All' is at the very end
  const categories: { label: SkillCategory; icon: any }[] = [
    { label: "Programming Languages", icon: Code2 },
    { label: "Frontend Technologies", icon: Monitor },
    { label: "Backend Technologies", icon: Server },
    { label: "Databases", icon: Database },
    { label: "Cloud & DevOps", icon: Cloud },
    { label: "Version Control & Tools", icon: GitBranch },
    { label: "Payment & Integrations", icon: CreditCard },
    { label: "Software Development", icon: Briefcase },
    { label: "All", icon: CheckCircle }
  ];

  const filteredSkills = activeTab === "All" 
    ? skillsData 
    : skillsData.filter(s => s.category === activeTab);

  const toggleSkill = (name: string) => {
    setExpandedSkills(prev => ({
      ...prev,
      [name]: !prev[name]
    }));
  };

  return (
    <section 
      id="skills"
      className="py-24 bg-neutral-50 dark:bg-zinc-900 border-t border-zinc-200/50 dark:border-zinc-800/80 transition-colors duration-300 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-left max-w-3xl mb-12 space-y-3.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-sky-600 dark:text-amber-400 font-mono">
            <span>02 // Tech Stack</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Practical Capabilities & Toolchains
          </h2>
          <div className="h-1 w-12 bg-sky-600 dark:bg-amber-400 rounded" />
          <p className="text-zinc-500 dark:text-zinc-400 text-sm max-w-xl">
            Clean division of expertise, from database schema engineering up through multi-threaded Node.js microservices and highly responsive Angular modules. Tap on any skill card to view the operational context.
          </p>
        </div>

        {/* Categories Navigation Filter Rails */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-2 border-b border-zinc-200/40 dark:border-zinc-800/40">
          {categories.map((cat) => {
            const IconComponent = cat.icon;
            const isSelected = activeTab === cat.label;
            return (
              <button
                key={cat.label}
                id={`skill-tab-${cat.label.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
                onClick={() => setActiveTab(cat.label)}
                className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold rounded-full transition-all tracking-wide cursor-pointer relative ${
                  isSelected
                    ? "text-sky-600 dark:text-amber-400"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="activeSkillTab"
                    className="absolute inset-0 bg-white dark:bg-zinc-800 border border-zinc-200/70 dark:border-zinc-700 shadow-sm rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <IconComponent className="w-3.5 h-3.5" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => {
              const SkillIcon = getSkillIcon(skill.name);
              const isExpanded = !!expandedSkills[skill.name];
              
              return (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => toggleSkill(skill.name)}
                  className="p-5 rounded-2xl bg-white dark:bg-zinc-950 border border-zinc-200/50 dark:border-zinc-850 shadow-sm flex flex-col justify-between text-left hover:shadow-md hover:border-zinc-300 dark:hover:border-zinc-700 transition-all cursor-pointer relative overflow-hidden group select-none"
                >
                  <div className="space-y-4 w-full">
                    {/* Header: Core Tech Icon and Title */}
                    <div className="flex items-start gap-3 w-full">
                      <div className="p-2 sm:p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900 group-hover:bg-sky-50 dark:group-hover:bg-amber-400/10 text-zinc-500 dark:text-zinc-400 group-hover:text-sky-600 dark:group-hover:text-amber-400 border border-zinc-150 dark:border-zinc-800 transition-colors duration-200 shrink-0">
                        <SkillIcon className="w-5 h-5" />
                      </div>
                      
                      <div className="space-y-1 flex-1 min-w-0">
                        {/* Category badge - Only shown when "All" category filter is selected, and styled beautifully */}
                        {activeTab === "All" && (
                          <div className="pb-1">
                            <span className="inline-block px-1.5 py-0.5 text-[8px] font-mono font-bold tracking-wider uppercase text-sky-600 dark:text-amber-400 bg-sky-50 dark:bg-amber-400/10 border border-sky-100/60 dark:border-amber-400/20 rounded">
                              {skill.category}
                            </span>
                          </div>
                        )}
                        <h3 className="font-bold text-zinc-800 dark:text-zinc-100 tracking-tight text-sm uppercase leading-snug break-words">
                          {skill.name}
                        </h3>
                        <div className="flex items-center gap-1.5 font-mono text-[10px] text-zinc-400 dark:text-zinc-500 font-semibold">
                          <span>Competency:</span>
                          <span className="text-sky-600 dark:text-amber-400 font-bold">{skill.level}%</span>
                        </div>
                      </div>
                    </div>

                    {/* Animated Progress bar */}
                    <div className="w-full h-1.5 bg-zinc-100 dark:bg-zinc-900 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.75, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-amber-400 dark:from-sky-500 dark:via-blue-600 dark:to-amber-400 rounded-full"
                      />
                    </div>

                    {/* Description - Expands smoothly only when clicked */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed font-sans pt-2 border-t border-zinc-100 dark:border-zinc-850">
                            {skill.description}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Toggle CTA Info Bar at the very bottom */}
                  <div className="flex items-center justify-between text-[9px] uppercase font-mono font-bold tracking-wider mt-4 pt-3 border-t border-zinc-100/50 dark:border-zinc-900/50 text-zinc-400 group-hover:text-zinc-600 dark:group-hover:text-zinc-300 transition-colors duration-200">
                    <span>{isExpanded ? "Click to COLLAPSE" : "Click to EXPAND"}</span>
                    <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${isExpanded ? "rotate-180 text-sky-600 dark:text-amber-400" : ""}`} />
                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}

