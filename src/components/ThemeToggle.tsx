"use client";

import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="relative p-3 rounded-xl glass-morphism overflow-hidden group border-white/5"
    >
      <AnimatePresence mode="wait">
        {theme === "dark" ? (
          <motion.div
            key="moon"
            initial={{ opacity: 0, rotate: -45, y: 10 }}
            animate={{ opacity: 1, rotate: 0, y: 0 }}
            exit={{ opacity: 0, rotate: 45, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <Moon className="w-5 h-5 text-[#D4AF37]" />
          </motion.div>
        ) : (
          <motion.div
            key="sun"
            initial={{ opacity: 0, rotate: 45, y: 10 }}
            animate={{ opacity: 1, rotate: 0, y: 0 }}
            exit={{ opacity: 0, rotate: -45, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <Sun className="w-5 h-5 text-[#D4AF37]" />
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Sparkle effects on toggle */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        <Sparkles className="w-full h-full text-[#D4AF37]/20 p-2 animate-pulse" />
      </div>
    </motion.button>
  );
}
