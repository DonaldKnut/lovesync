"use client";

import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Zap, Shield, Sparkles, Cross, MessageCircle, Heart, Smartphone } from "lucide-react";

export default function HowItWorksPage() {
  const deepSteps = [
    {
      title: "Spiritual Onboarding",
      desc: "Beyond the basics. We ask deep questions about your faith journey, denomination, and ministry involvement.",
      icon: Cross,
      detail: "Our onboarding is designed to be a meditative experience, helping you articulate your values clearly."
    },
    {
      title: "Divine Alignment AI",
      desc: "Our algorithm doesn't just match demographics; it honors spiritual momentum and shared theology.",
      icon: Zap,
      detail: "Matches are prioritized based on shared core beliefs and church life integration."
    },
    {
      title: "Covenanted Community",
      desc: "Every member is manually verified to ensure we maintain a sanctuary of authentic believers.",
      icon: Shield,
      detail: "We use multi-step verification to ensure every profile belongs to a real person committed to faith."
    },
    {
      title: "Prayer-First Interaction",
      desc: "Break the ice with scripture prompts and prayer requests, setting a spiritual tone from the first hello.",
      icon: MessageCircle,
      detail: "Guided icebreakers help move conversations beyond small talk into meaningful dialog."
    }
  ];

  return (
    <main className="bg-background min-h-screen transition-colors duration-500">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-40 pb-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-1/2 w-full h-full bg-gradient-to-l from-indigo-500/5 dark:from-[#4a148c]/10 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-morphism text-[#D4AF37] text-xs font-bold tracking-[0.3em] uppercase mb-8"
          >
            <Zap className="w-3 h-3" />
            The Sanctified Process
          </motion.div>
          <h1 className="text-6xl md:text-8xl font-bold font-syne text-foreground mb-8 leading-[1.1]">
            Engineering <br />
            <span className="gold-gradient italic">Connection.</span>
          </h1>
          <p className="text-xl md:text-2xl text-foreground/40 max-w-3xl mx-auto font-light leading-relaxed">
            Discover the technology and philosophy that makes LoveSync the world's most sophisticated sanctuary for Christian singles.
          </p>
        </div>
      </section>

      {/* The Deep Dive */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 gap-12">
            {deepSteps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`flex flex-col ${i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} gap-12 items-center p-12 rounded-[3.5rem] glass-morphism border-foreground/5 dark:border-white/5`}
              >
                <div className="w-full lg:w-1/2 space-y-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#1a1c4b] to-[#4a148c] dark:from-[#D4AF37] dark:to-[#B8860B] flex items-center justify-center shadow-lg">
                    <step.icon className="w-8 h-8 text-white dark:text-black" />
                  </div>
                  <h2 className="text-4xl font-bold font-syne text-foreground">{step.title}</h2>
                  <p className="text-foreground/60 text-lg font-light leading-relaxed">{step.desc}</p>
                  <p className="text-foreground/30 text-sm font-light leading-relaxed pt-4 border-t border-foreground/5 dark:border-white/5">{step.detail}</p>
                </div>
                <div className="w-full lg:w-1/2 aspect-video bg-foreground/[0.02] dark:bg-[#050505] rounded-[2.5rem] flex items-center justify-center relative overflow-hidden group shadow-inner">
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 dark:from-[#1a1c4b]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="w-20 h-2 bg-foreground/5 dark:bg-[#D4AF37]/10 rounded-full animate-pulse" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-foreground/[0.02] dark:bg-[#050505]/30">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-syne text-foreground mb-6">Common Questions</h2>
            <p className="text-foreground/40 font-light tracking-wide">Everything you need to know about the sanctuary.</p>
          </div>

          <div className="space-y-6">
            {[
              { q: "How do matches work?", a: "We prioritize spiritual alignment based on denomination, ministry, and prayer life frequency." },
              { q: "Is it really secure?", a: "Yes. We manually verify every single profile to ensure a sanctuary of authentic believers." },
              { q: "Can I use it for free?", a: "LoveSync offers a premium sanctuary experience. We do have a basic 'Entry' level as well." }
            ].map((faq, i) => (
              <details key={i} className="group p-8 rounded-3xl glass-morphism border-foreground/5 dark:border-white/5 cursor-pointer transition-all duration-300">
                <summary className="text-xl font-bold text-foreground font-syne flex items-center justify-between list-none">
                  {faq.q}
                  <Sparkles className="w-5 h-5 text-[#D4AF37] group-open:rotate-180 transition-transform duration-300" />
                </summary>
                <p className="mt-6 text-foreground/50 leading-relaxed font-light">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
