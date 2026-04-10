"use client";

import { motion } from "framer-motion";
import { UserPlus, Sparkles, MessageCircle, MapPin } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    title: "The Covenant",
    description: "Define your values and share your spiritual journey in a sanctified profile.",
    delay: 0,
  },
  {
    icon: Sparkles,
    title: "Divine Discernment",
    description: "Our AI helps you discern compatibility based on faith, goals, and core beliefs.",
    delay: 0.2,
  },
  {
    icon: MessageCircle,
    title: "Spiritual Dialog",
    description: "Commence meaningful conversations guided by scripture-based icebreakers.",
    delay: 0.4,
  },
  {
    icon: MapPin,
    title: "Real Connection",
    description: "Meet in person to see how your shared faith builds a foundation for the future.",
    delay: 0.6,
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-32 relative bg-background overflow-hidden transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-bold font-syne text-foreground mb-6"
          >
            The <span className="gold-gradient italic">Divine Path</span>
          </motion.h2>
          <p className="text-foreground/40 max-w-2xl mx-auto text-lg font-light leading-relaxed">
            A thoughtful, scripture-centered approach to finding your forever partner.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connecting Line (Abstract) */}
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent hidden md:block -translate-y-1/2" />
          
          {steps.slice(0, 3).map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="relative z-10 p-10 rounded-[3rem] glass-morphism group hover:border-[#D4AF37]/30 transition-all duration-500 text-center"
            >
              <div className="mb-8 relative inline-block">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#1a1c4b] to-[#4a148c] dark:from-[#D4AF37] dark:to-[#B8860B] flex items-center justify-center shadow-xl group-hover:rotate-[360deg] transition-transform duration-1000">
                  <step.icon className="w-8 h-8 text-white dark:text-black" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-background border border-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] text-xs font-bold shadow-lg">
                  {i + 1}
                </div>
              </div>

              <h3 className="text-2xl font-bold text-foreground mb-4 font-syne group-hover:text-[#D4AF37] transition-colors">
                {step.title}
              </h3>
              <p className="text-foreground/40 text-sm font-light leading-relaxed px-4">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bible Verse Accent */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1, duration: 2 }}
          className="mt-32 text-center italic"
        >
          <p className="text-foreground/20 text-2xl font-syne font-light max-w-3xl mx-auto">
            "He who finds a wife finds what is good and receives favor from the Lord."
          </p>
          <span className="text-[#D4AF37]/50 text-xs tracking-widest uppercase mt-4 block">Proverbs 18:22</span>
        </motion.div>
      </div>
    </section>
  );
}

