import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, FileText, Code, GraduationCap, Briefcase, Award, MessageSquare, Mail, Layers } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { profileData } from "../data";

interface NavbarProps {
  isDark: boolean;
  toggleTheme: () => void;
  onOpenATS: () => void;
}

export default function Navbar({ isDark, toggleTheme, onOpenATS }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [scrolled, setScrolled] = useState(false);

  // Monitor Scroll for Glassmorphism & Active section links
  useEffect(() => {
    const handleScroll = () => {
      // Glass backdrop trigger
      setScrolled(window.scrollY > 20);

      // Simple active link tracker
      const sections = ["hero", "about", "skills", "projects", "case-studies", "experience", "education-certifications", "testimonials", "contact"];
      const scrollPos = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Hero", href: "hero", icon: Code },
    { label: "About", href: "about", icon: Layers },
    { label: "Skills", href: "skills", icon: Award },
    { label: "Projects", href: "projects", icon: Code },
    { label: "Case Studies", href: "case-studies", icon: Briefcase },
    { label: "Experience", href: "experience", icon: Briefcase },
    { label: "Edu & Certs", href: "education-certifications", icon: GraduationCap },
    { label: "Testimonials", href: "testimonials", icon: MessageSquare },
    { label: "Contact", href: "contact", icon: Mail },
  ];

  const handleScrollClick = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const topOffset = element.offsetTop - 80;
      window.scrollTo({
        top: topOffset,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md shadow-sm border-b border-zinc-200/55 dark:border-zinc-800/55 py-2.5"
            : "bg-transparent py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo Name */}
          <motion.button
            id="nav-logo"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-2 cursor-pointer font-semibold text-zinc-900 dark:text-zinc-50"
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-white font-bold text-lg select-none shadow-sm">
              AR
            </div>
            <div className="text-left hidden xs:block">
              <span className="block text-sm font-bold tracking-tight">{profileData.name}</span>
              <span className="block text-[10px] font-mono opacity-60 tracking-wider uppercase">Full Stack Engineer</span>
            </div>
          </motion.button>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1.5 bg-zinc-100/60 dark:bg-zinc-900/60 p-1 rounded-full border border-zinc-200/40 dark:border-zinc-800/40">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => handleScrollClick(item.href)}
                className={`relative px-3.5 py-1.5 text-xs font-semibold rounded-full transition-all cursor-pointer ${
                  activeSection === item.href
                    ? "text-sky-600 dark:text-amber-400 font-bold"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
                }`}
              >
                {activeSection === item.href && (
                  <motion.span
                    layoutId="activeNavBackground"
                    className="absolute inset-0 bg-white dark:bg-zinc-800 shadow-sm rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                {item.label}
              </button>
            ))}
          </nav>

          {/* Special Control Hub Actions */}
          <div className="hidden xl:flex items-center gap-3">
            {/* ATS Resume Launcher button */}
            <motion.button
              id="ats-nav-toggle"
              onClick={onOpenATS}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200 rounded-lg shadow-sm transition-all cursor-pointer border border-zinc-200/10"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>ATS Resume</span>
            </motion.button>

            {/* Dark & Light toggle */}
            <ThemeToggle isDark={isDark} toggleTheme={toggleTheme} />
          </div>

          {/* Mobile Rightside controls (burger + theme toggle) */}
          <div className="flex items-center gap-2.5 xl:hidden">
            <ThemeToggle isDark={isDark} toggleTheme={toggleTheme} />
            <button
              id="ats-nav-mobile-resume"
              onClick={onOpenATS}
              className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 shadow-sm border border-zinc-200/50 dark:border-zinc-700/50 cursor-pointer"
              title="ATS Interactive Resume"
            >
              <FileText className="w-5 h-5" />
            </button>
            <button
              id="mobile-nav-toggle-btn"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 shadow-sm border border-zinc-200/50 dark:border-zinc-700/50 hover:text-sky-500 cursor-pointer"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer Menu Overlays */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-x-0 top-[60px] z-40 p-4 xl:hidden"
          >
            <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-xl p-4 flex flex-col gap-1.5 backdrop-blur-xl">
              {navItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <button
                    key={item.href}
                    onClick={() => handleScrollClick(item.href)}
                    className={`flex items-center gap-3.5 px-4 py-3 text-sm font-semibold rounded-xl text-left cursor-pointer transition-colors ${
                      activeSection === item.href
                        ? "bg-sky-50 dark:bg-amber-950/20 text-sky-600 dark:text-amber-400"
                        : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-55 dark:hover:bg-zinc-900"
                    }`}
                  >
                    <IconComponent className="w-4 h-4 opacity-75" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
              
              <div className="border-t border-zinc-100 dark:border-zinc-900 mt-2 pt-3">
                <button
                  id="ats-nav-mobile-btn"
                  onClick={() => {
                    setIsOpen(false);
                    onOpenATS();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200 font-semibold text-sm rounded-xl shadow cursor-pointer transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  <span>Interactive ATS-Friendly Resume</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
