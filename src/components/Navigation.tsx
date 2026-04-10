"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Menu, X, Sparkles } from "lucide-react";
import Link from "next/link";

import ThemeToggle from "./ThemeToggle";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Sanctuary", href: "/#features" },
    { name: "The Journey", href: "/how-it-works" },
    { name: "Testimonies", href: "/testimonies" },
  ];

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "py-4"
          : "py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className={`relative px-6 py-3 rounded-2xl transition-all duration-500 ${
          scrolled 
            ? "glass-morphism" 
            : "bg-transparent"
        }`}>
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3 group">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.8 }}
                className="w-10 h-10 bg-gradient-to-br from-[#D4AF37] to-[#B8860B] rounded-xl flex items-center justify-center shadow-lg shadow-yellow-500/20"
              >
                <Heart className="w-6 h-6 text-black fill-black" />
              </motion.div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold tracking-tight font-syne text-foreground leading-none">
                  LoveSync
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
                  Divine Connections
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-sm font-medium text-foreground/70 hover:text-[#D4AF37] transition-all duration-300 relative group overflow-hidden"
                >
                  <span className="relative z-10">{item.name}</span>
                  <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#D4AF37] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-right group-hover:origin-left" />
                </Link>
              ))}
              
              <div className="h-6 w-[1px] bg-foreground/10 mx-2" />
              
              <ThemeToggle />

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="celestial-button flex items-center gap-2 group whitespace-nowrap"
              >
                <span>Join the Fold</span>
                <Sparkles className="w-4 h-4 text-[#D4AF37] group-hover:animate-pulse" />
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-xl glass-morphism text-foreground"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-24 left-6 right-6 md:hidden glass-morphism rounded-3xl overflow-hidden z-50 p-6 shadow-2xl"
          >
            <div className="flex flex-col space-y-6">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-xl font-medium text-foreground/80 hover:text-[#D4AF37] font-syne transition-colors"
                >
                  {item.name}
                </Link>
              ))}
              <div className="flex items-center justify-between pt-4 border-t border-foreground/5">
                <span className="text-sm font-syne font-bold text-[#D4AF37]">Mode</span>
                <ThemeToggle />
              </div>
              <button className="celestial-button flex items-center justify-center gap-2 w-full">
                <span>Join the Fold</span>
                <Sparkles className="w-4 h-4 text-[#D4AF37]" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}







