"use client";

import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Sparkles, Heart, Shield, Cross, Users } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="bg-background min-h-screen transition-colors duration-500">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-40 pb-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-indigo-500/5 dark:from-[#1a1c4b]/20 to-transparent" />
          <div className="glow-orb w-[600px] h-[600px] top-[-100px] left-[-100px] bg-[#D4AF37]/5" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-morphism text-[#D4AF37] text-xs font-bold tracking-[0.3em] uppercase mb-8"
          >
            <Cross className="w-3 h-3" />
            Our Sacred Mission
          </motion.div>
          <h1 className="text-6xl md:text-8xl font-bold font-syne text-foreground mb-8 leading-[1.1]">
            Where Faith Meets <br />
            <span className="gold-gradient italic">Divine Tech.</span>
          </h1>
          <p className="text-xl md:text-2xl text-foreground/40 max-w-3xl mx-auto font-light leading-relaxed">
            LoveSync was born from a simple prayer: to create a sanctuary where Christian singles can find meaningful connection without compromising their values.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h2 className="text-4xl md:text-5xl font-bold font-syne text-foreground">The Genesis of <span className="gold-gradient">LoveSync</span></h2>
              <p className="text-foreground/60 text-lg font-light leading-relaxed">
                In a digital landscape filled with superficiality, we saw a need for a platform that prioritizes the spirit. We didn't want to just build another dating app; we wanted to build a sanctuary.
              </p>
              <p className="text-foreground/60 text-lg font-light leading-relaxed">
                Our team of believers and technologists spent years developing an algorithm that understands the nuances of faith—from denomination and ministry involvement to core biblical values and shared prayer lives.
              </p>
              
              <div className="grid grid-cols-2 gap-8 pt-8">
                <div>
                  <div className="text-3xl font-bold text-foreground mb-1 font-syne">2024</div>
                  <div className="text-[#D4AF37] text-xs uppercase tracking-widest font-bold">Founded</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-foreground mb-1 font-syne">50K+</div>
                  <div className="text-[#D4AF37] text-xs uppercase tracking-widest font-bold">Believers Joined</div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-square rounded-[3rem] overflow-hidden glass-morphism border-foreground/10 p-2"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 dark:from-[#1a1c4b]/40 to-white dark:to-[#4a148c]/40" />
              <div className="relative h-full w-full rounded-[2.8rem] bg-white dark:bg-[#050505] flex items-center justify-center shadow-inner">
                 <Heart className="w-32 h-32 text-[#D4AF37]/20 animate-pulse" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-24 bg-foreground/[0.02] dark:bg-[#050505]/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-bold font-syne text-foreground mb-6">Our Core <span className="gold-gradient">Covenants</span></h2>
            <p className="text-foreground/40 max-w-2xl mx-auto">Timeless values, modern delivery.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                title: "Stewardship", 
                desc: "We guard your heart and data with the highest industry standards and spiritual integrity.",
                icon: Shield 
              },
              { 
                title: "Authenticity", 
                desc: "A community of verified believers committed to transparency and shared growth.",
                icon: Users 
              },
              { 
                title: "Divine Purpose", 
                desc: "Every feature is designed to move you closer to God's plan for your relationship.",
                icon: Sparkles 
              }
            ].map((value, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 rounded-[2.5rem] glass-morphism hover:border-[#D4AF37]/30 transition-all group"
              >
                <div className="w-14 h-14 rounded-2xl bg-foreground/5 border border-foreground/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                  <value.icon className="w-7 h-7 text-[#D4AF37]" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4 font-syne">{value.title}</h3>
                <p className="text-foreground/40 font-light leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
