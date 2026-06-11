import { Sun, Moon } from "lucide-react";
import { motion } from "motion/react";

interface ThemeToggleProps {
  isDark: boolean;
  toggleTheme: () => void;
}

export default function ThemeToggle({ isDark, toggleTheme }: ThemeToggleProps) {
  return (
    <motion.button
      id="theme-toggle-btn"
      onClick={toggleTheme}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Toggle visual theme"
      className="p-2.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-100 hover:text-sky-600 dark:hover:text-amber-400 border border-zinc-200/50 dark:border-zinc-700/50 transition-colors shadow-sm relative cursor-pointer"
    >
      <div className="relative w-5 h-5 flex items-center justify-center overflow-hidden">
        <motion.div
          animate={{
            y: isDark ? -30 : 0,
            opacity: isDark ? 0 : 1,
            rotate: isDark ? 45 : 0,
          }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="absolute"
        >
          <Sun className="w-5 h-5 text-amber-500 fill-amber-100 dark:fill-none" />
        </motion.div>
        <motion.div
          animate={{
            y: isDark ? 0 : 30,
            opacity: isDark ? 1 : 0,
            rotate: isDark ? 0 : -45,
          }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="absolute"
        >
          <Moon className="w-5 h-5 text-sky-400 fill-sky-950 dark:fill-none" />
        </motion.div>
      </div>
    </motion.button>
  );
}
