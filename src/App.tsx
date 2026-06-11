import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import CaseStudies from "./components/CaseStudies";
import Experience from "./components/Experience";
import EducationCertifications from "./components/EducationCertifications";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import ATSResume from "./components/ATSResume";
import { profileData } from "./data";
import { Github, Linkedin, Mail, MapPin } from "lucide-react";

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(true);
  const [showATS, setShowATS] = useState<boolean>(false);

  // Initialize and Sync visual theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("anantha_portfolio_theme");
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    
    const initialThemeDark = savedTheme 
      ? savedTheme === "dark" 
      : true;
    
    setIsDark(initialThemeDark);
    
    if (initialThemeDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      localStorage.setItem("anantha_portfolio_theme", next ? "dark" : "light");
      if (next) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      return next;
    });
  };

  // If opening ATS panel, smooth scroll to the top of the body
  const handleOpenATS = () => {
    setShowATS(true);
    window.scrollTo({ top: 0 });
  };

  const handleCloseATS = () => {
    setShowATS(false);
    // Give a minor delay to let state render first, then scroll to section context if needed
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 50);
  };

  if (showATS) {
    return <ATSResume onBack={handleCloseATS} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-zinc-950 text-zinc-800 dark:text-zinc-100 font-sans transition-colors duration-300 overflow-x-hidden">
      
      {/* Sticky header controls */}
      <Navbar 
        isDark={isDark} 
        toggleTheme={toggleTheme} 
        onOpenATS={handleOpenATS} 
      />

      {/* Main Single Page structural blocks */}
      <main className="w-full max-w-full overflow-x-hidden">
        <Hero onOpenATS={handleOpenATS} />
        <About />
        <Skills />
        <Projects />
        <CaseStudies />
        <Experience />
        <EducationCertifications />
        <Testimonials />
        <Contact />
      </main>

      {/* Corporate Minimalist footer */}
      <footer className="bg-white dark:bg-zinc-950 border-t border-zinc-200/50 dark:border-zinc-900 py-12 px-4 sm:px-6 lg:px-8 text-center text-xs tracking-wide">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Logo Name block */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-gradient-to-tr from-sky-550 to-indigo-600 flex items-center justify-center font-bold text-white text-base select-none">
              AR
            </div>
            <div className="text-left">
              <span className="block font-bold text-sm tracking-tight text-zinc-900 dark:text-zinc-50">{profileData.name}</span>
              <span className="block text-[10px] font-mono text-zinc-400">Full Stack Engineer // Node.js + Angular Stack</span>
            </div>
          </div>

          {/* Social icons mapping */}
          <div className="flex items-center gap-6">
            <a 
              href={`mailto:${profileData.email}`} 
              className="text-zinc-400 hover:text-sky-600 dark:hover:text-amber-400 transition-colors"
              aria-label="Direct Email Link"
            >
              <Mail className="w-5 h-5" />
            </a>
            <a 
              href={profileData.linkedin} 
              target="_blank" 
              rel="noreferrer" 
              className="text-zinc-400 hover:text-sky-600 dark:hover:text-amber-400 transition-colors"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a 
              href={profileData.github} 
              target="_blank" 
              rel="noreferrer" 
              className="text-zinc-400 hover:text-sky-600 dark:hover:text-amber-400 transition-colors"
              aria-label="GitHub Repository Workspace"
            >
              <Github className="w-5 h-5" />
            </a>
          </div>

          {/* Copy write & Environment statement */}
          <div className="text-zinc-450 text-right space-y-1">
            <p>&copy; {new Date().getFullYear()} {profileData.name}. All rights reserved.</p>
            <p className="text-[10px] font-mono text-zinc-400">Engineered with React + TS + Tailwind v4 + motion</p>
          </div>

        </div>
      </footer>
    </div>
  );
}
