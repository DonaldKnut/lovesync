"use client";

import { motion } from "framer-motion";
import { Heart, Sparkles, Shield, Zap, Cross } from "lucide-react";

export default function AppShowcase() {
  return (
    <section className="py-32 relative bg-background overflow-hidden transition-colors duration-500">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-500/5 dark:bg-[#1a1c4b]/10 blur-[150px] opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* Image Side - Premium Mockup */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="relative z-10 aspect-[4/5] rounded-[3.5rem] bg-gradient-to-br from-indigo-50/50 to-white dark:from-[#1a1c4b] dark:via-[#030303] dark:to-[#4a148c] border border-foreground/5 dark:border-white/10 shadow-2xl p-1 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-transparent via-[#D4AF37]/5 to-transparent animate-god-rays opacity-30" />
              
              <div className="relative h-full w-full rounded-[3.4rem] bg-white dark:bg-[#050505] flex flex-col items-center justify-center p-12 overflow-hidden shadow-inner">
                {/* Abstract UI Element */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="w-full space-y-8"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#B8860B] flex items-center justify-center shadow-lg">
                      <Heart className="w-8 h-8 text-black" />
                    </div>
                    <div className="space-y-2">
                      <div className="w-32 h-3 bg-foreground/10 dark:bg-white/20 rounded-full" />
                      <div className="w-24 h-2 bg-foreground/5 dark:bg-white/10 rounded-full" />
                    </div>
                  </div>
                  <div className="w-full h-40 rounded-3xl glass-morphism border-[#D4AF37]/10 flex flex-col items-center justify-center gap-3">
                    <Cross className="w-8 h-8 text-[#D4AF37]/40" />
                    <div className="w-20 h-1 bg-foreground/5 dark:bg-white/5 rounded-full" />
                  </div>
                </motion.div>

                {/* Floating Glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[#D4AF37]/5 blur-[80px] pointer-events-none" />
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-10 -right-10 w-32 h-32 glass-morphism rounded-full animate-celestial" />
            <div className="absolute -bottom-10 -left-10 w-24 h-24 glass-morphism rounded-full animate-celestial [animation-delay:3s]" />
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="space-y-12"
          >
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-foreground/5 border border-foreground/10 text-[#D4AF37] text-[10px] font-bold tracking-[0.2em] uppercase"
              >
                <Sparkles className="w-3 h-3" />
                The Sanctified Standard
              </motion.div>
              <h2 className="text-5xl md:text-7xl font-bold font-syne text-foreground leading-[1.1]">
                A Sanctuary for <span className="gold-gradient italic">Your Soul</span>
              </h2>
              <p className="text-foreground/40 text-lg md:text-xl font-light leading-relaxed">
                LoveSync is the world's first premium sanctuary for Christian singles. We've combined cutting-edge technology with timeless spiritual principles to create a haven for meaningful connection.
              </p>
            </div>

            <div className="space-y-10">
              {[
                { 
                  title: "Divine Matching", 
                  desc: "Our AI respects your faith journey, prioritizing spiritual alignment over superficial attraction.",
                  icon: Zap 
                },
                { 
                  title: "Covenanted Community", 
                  desc: "Every profile is manually verified to ensure an authentic sanctuary of believers.",
                  icon: Shield 
                },
                { 
                  title: "Guided Grace", 
                  desc: "From prayer ice-breakers to scripture prompts, we guide every step of your journey.",
                  icon: Heart 
                }
              ].map((item, i) => (
                <div key={i} className="flex gap-6 group">
                  <div className="w-12 h-12 rounded-2xl bg-foreground/5 border border-foreground/10 flex items-center justify-center group-hover:border-[#D4AF37]/30 transition-colors shrink-0 shadow-sm">
                    <item.icon className="w-6 h-6 text-[#D4AF37]" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold text-foreground font-syne">{item.title}</h3>
                    <p className="text-foreground/40 text-sm font-light leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-8 border-t border-foreground/5 flex items-center gap-12">
              <div className="text-center">
                <div className="text-2xl font-bold text-foreground gold-gradient leading-none mb-1">98%</div>
                <div className="text-foreground/20 text-[10px] font-bold tracking-[0.2em] uppercase">Faith Match</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-foreground gold-gradient leading-none mb-1">50K+</div>
                <div className="text-foreground/20 text-[10px] font-bold tracking-[0.2em] uppercase">Believers</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-foreground gold-gradient leading-none mb-1">2.5K</div>
                <div className="text-foreground/20 text-[10px] font-bold tracking-[0.2em] uppercase">Covenants</div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

