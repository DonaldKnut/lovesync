"use client";

import { motion } from "framer-motion";
import { Download, Sparkles, Smartphone, Bell, Cross, Heart } from "lucide-react";

export default function DownloadSection() {
  return (
    <section id="download" className="py-32 relative bg-background overflow-hidden transition-colors duration-500">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-indigo-500/5 dark:bg-[#1a1c4b]/10 blur-[150px] rounded-full animate-pulse" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-morphism text-[#D4AF37] text-xs font-bold tracking-[0.2em] uppercase mb-8"
            >
              <Bell className="w-3 h-3" />
              The Sanctuary Awaits
            </motion.div>
            
            <h2 className="text-5xl md:text-7xl font-bold font-syne text-foreground mb-8 leading-[1.1]">
              Carry the <span className="gold-gradient italic">Divine Presence</span> with You
            </h2>
            
            <p className="text-foreground/40 text-lg md:text-xl font-light leading-relaxed mb-12 max-w-xl">
              LoveSync isn't just an app; it's a digital sanctuary for your heart. Join the exclusive waitlist to experience a new standard in faith-centered connection.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 mb-12">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="celestial-button group text-xl px-10 py-5 shadow-2xl"
              >
                <span className="flex items-center gap-3">
                  Join the Waitlist
                  <Sparkles className="w-5 h-5 text-[#D4AF37]" />
                </span>
              </motion.button>
              
              <div className="flex items-center gap-4 px-6 py-4 rounded-full border border-foreground/5 bg-foreground/5 backdrop-blur-md">
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold">Release Status</span>
                  <span className="text-foreground text-sm font-medium">Coming Spring 2026</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 pt-12 border-t border-foreground/5">
              <div className="flex items-center gap-3">
                <Smartphone className="w-5 h-5 text-[#D4AF37]" />
                <span className="text-foreground/40 text-sm font-light uppercase tracking-widest">iOS & Android</span>
              </div>
              <div className="flex items-center gap-3">
                <Cross className="w-5 h-5 text-[#D4AF37]" />
                <span className="text-foreground/40 text-sm font-light uppercase tracking-widest">Faith First</span>
              </div>
            </div>
          </motion.div>

          {/* Visual Showcase (Abstract) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[3rem] bg-gradient-to-br from-indigo-50/50 to-white dark:from-[#1a1c4b] dark:via-[#030303] dark:to-[#4a148c] border border-foreground/5 dark:border-white/10 shadow-2xl relative overflow-hidden group">
              {/* Abstract Light Play */}
              <div className="absolute inset-0 bg-gradient-to-t from-transparent via-[#D4AF37]/5 to-transparent animate-god-rays opacity-40" />
              
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div 
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="w-48 h-80 rounded-3xl glass-morphism border-[#D4AF37]/20 flex flex-col items-center justify-center gap-4 shadow-[0_0_50px_rgba(212,175,55,0.1)] transition-all duration-700 group-hover:border-[#D4AF37]/40"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#B8860B] flex items-center justify-center">
                    <Heart className="w-6 h-6 text-black fill-black" />
                  </div>
                  <div className="w-24 h-2 bg-foreground/10 dark:bg-white/10 rounded-full" />
                  <div className="w-16 h-2 bg-foreground/5 dark:bg-white/5 rounded-full" />
                </motion.div>
              </div>

              {/* Floaties */}
              <div className="absolute top-10 right-10 w-20 h-20 rounded-full glass-morphism border-foreground/5 dark:border-white/5 animate-celestial" />
              <div className="absolute bottom-20 left-10 w-12 h-12 rounded-full glass-morphism border-foreground/5 dark:border-white/5 animate-celestial [animation-delay:2s]" />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

