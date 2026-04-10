"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { Sparkles, Cross, Shield, Heart, Zap } from "lucide-react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  useEffect(() => {
    if (containerRef.current) {
      const ctx = gsap.context(() => {
        gsap.to(".god-ray", {
          rotate: 360,
          duration: 40,
          repeat: -1,
          ease: "none"
        });

        gsap.to(".floating-particle", {
          y: "random(-40, 40)",
          x: "random(-40, 40)",
          duration: "random(4, 8)",
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          stagger: 0.1
        });
      }, containerRef);
      return () => ctx.revert();
    }
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-[110vh] flex items-center justify-center overflow-hidden pt-20 bg-background transition-colors duration-500">
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-background" />
        
        {/* God Rays */}
        <div className="absolute top-[-20%] left-[-10%] w-[120%] h-[140%] opacity-[0.05] dark:opacity-20 animate-god-rays pointer-events-none transition-opacity duration-1000">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.05)_0%,transparent_50%)] dark:bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,55,0.1)_0%,transparent_50%)]" />
          {[...Array(6)].map((_, i) => (
            <div 
              key={i}
              className="god-ray absolute top-1/2 left-1/2 w-[2px] h-[2000px] bg-gradient-to-t from-transparent via-[#D4AF37]/10 dark:via-[#D4AF37]/20 to-transparent origin-center"
              style={{ transform: `translate(-50%, -50%) rotate(${i * 60}deg)` }}
            />
          ))}
        </div>

        {/* Spiritual Particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="floating-particle absolute w-1 h-1 bg-[#D4AF37]/30 dark:bg-[#D4AF37]/40 rounded-full blur-[1px] pointer-events-none"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
          />
        ))}

        {/* Glow Orbs */}
        <div className="glow-orb w-[600px] h-[600px] top-[-100px] left-[-100px] bg-[#1a1c4b] dark:bg-[#1a1c4b] opacity-[0.03] dark:opacity-20" />
        <div className="glow-orb w-[500px] h-[500px] bottom-[-100px] right-[-100px] bg-[#4a148c] dark:bg-[#4a148c] opacity-[0.03] dark:opacity-20" />
      </div>

      <motion.div 
        style={{ y: y1, opacity }}
        className="relative z-10 container mx-auto px-6 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-morphism text-[#D4AF37] text-xs font-bold tracking-[0.3em] uppercase mb-6 animate-pulse">
            <Sparkles className="w-3 h-3" />
            Faith-Centered Technology
          </span>
          <h1 className="text-6xl md:text-9xl font-bold font-syne leading-[0.9] mb-8">
            <span className="block text-foreground opacity-90">Divine</span>
            <span className="gold-gradient block">Connections</span>
            <span className="block text-foreground/40 italic">Redefined.</span>
          </h1>
          <p className="text-lg md:text-2xl text-foreground/60 max-w-2xl mx-auto font-light leading-relaxed mb-12">
            Where prayer meets algorithm. Join the world's most sophisticated sanctuary for Christian singles seeking a life built on His word.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="flex flex-col md:flex-row items-center justify-center gap-6"
        >
          <button className="celestial-button group px-12 py-5 text-xl shadow-xl">
            <span className="relative z-10 flex items-center gap-3">
              Enter the Sanctuary
              <Cross className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            </span>
          </button>
          <button className="px-10 py-5 rounded-full border border-foreground/10 text-foreground/80 hover:bg-foreground/5 transition-all flex items-center gap-2 text-lg">
            Our Mission
            <Zap className="w-4 h-4 text-[#D4AF37]" />
          </button>
        </motion.div>

        {/* Social Proof / Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1 }}
          className="mt-24 pt-12 border-t border-foreground/5 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
        >
          {[
            { label: "Faith First", icon: Cross },
            { label: "Secure", icon: Shield },
            { label: "Verified", icon: Zap },
            { label: "Community", icon: Heart },
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center gap-2 opacity-50 hover:opacity-100 transition-opacity cursor-default">
              <item.icon className="w-5 h-5 text-[#D4AF37]" />
              <span className="text-[10px] uppercase tracking-widest text-foreground font-bold">{item.label}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="w-[1px] h-20 bg-gradient-to-b from-[#D4AF37] to-transparent" />
      </motion.div>
    </section>
  );
}







