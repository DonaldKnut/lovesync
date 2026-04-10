"use client";

import { motion } from "framer-motion";
import { Quote, Sparkles, Heart } from "lucide-react";

const testimonials = [
  {
    name: "Tunde & Folake",
    location: "Lagos, Nigeria",
    story: "After years of praying for a partner who shared my deep commitment to ministry, LoveSync connected me with Folake. Our values weren't just a filter; they were the foundation.",
    avatar: "TF",
  },
  {
    name: "Chidi Okafor",
    location: "Enugu, Nigeria",
    story: "As a worship leader, I wanted someone who understood the rhythmic life of faith. LoveSync's algorithm honored my spiritual goals in a way no other app could.",
    avatar: "CO",
  },
  {
    name: "Amaka Bello",
    location: "Abuja, Nigeria",
    story: "I found more than a match; I found a prayer partner for life. We are now preparing for a life centered on service and shared purpose.",
    avatar: "AB",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-32 relative bg-background overflow-hidden transition-colors duration-500">
      {/* Background Glow */}
      <div className="glow-orb w-[600px] h-[600px] bottom-[-200px] left-1/2 -translateX-1/2 bg-indigo-500/5 dark:bg-[#1a1c4b]/20" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-morphism text-[#D4AF37] text-xs font-bold tracking-widest uppercase mb-6"
          >
            <Heart className="w-3 h-3" />
            Sanctified Success
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-bold font-syne text-foreground mb-6">
            Testimonies of <span className="gold-gradient">True Faith</span>
          </h2>
          <p className="text-foreground/40 max-w-2xl mx-auto text-lg font-light leading-relaxed">
            Real stories of hearts brought together by divine providence and thoughtful design.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative"
            >
              <div className="h-full p-10 rounded-[2.5rem] glass-morphism border-[var(--glass-border)] group-hover:border-[#D4AF37]/20 transition-all duration-500 relative flex flex-col">
                <Quote className="w-10 h-10 text-[#D4AF37]/20 mb-8 group-hover:text-[#D4AF37]/40 transition-colors" />
                
                <p className="text-foreground/70 text-lg font-light italic leading-relaxed mb-auto">
                  "{testimonial.story}"
                </p>

                <div className="mt-12 flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#B8860B] flex items-center justify-center text-black font-bold text-xl shadow-lg">
                    {testimonial.avatar}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-foreground font-bold font-syne text-xl leading-none mb-1">
                      {testimonial.name}
                    </span>
                    <span className="text-[#D4AF37] text-xs font-semibold tracking-wider uppercase">
                      {testimonial.location}
                    </span>
                  </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Sparkles className="w-5 h-5 text-[#D4AF37]/30" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Global Stats Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-32 p-12 rounded-[3.5rem] bg-gradient-to-br from-[#f8faff] via-white to-white dark:from-[#1a1c4b] dark:via-[#030303] dark:to-[#4a148c] border border-foreground/5 dark:border-white/10 text-center relative overflow-hidden shadow-2xl"
        >
          {/* Subtle Light Beam */}
          <div className="absolute inset-0 bg-gradient-to-t from-transparent via-[#D4AF37]/5 to-transparent animate-god-rays opacity-30" />
          
          <div className="relative z-10">
            <h3 className="text-3xl md:text-5xl font-bold font-syne text-foreground mb-12">
              Join a Global Community of Believers
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-4xl mx-auto">
              {[
                { label: "Hearts Connected", val: "10,000+" },
                { label: "Faith Journeys Shared", val: "50,000+" },
                { label: "Divine Pairings", val: "2,500+" }
              ].map((stat, i) => (
                <div key={i} className="flex flex-col items-center">
                  <span className="text-4xl font-bold text-foreground mb-2 gold-gradient">{stat.val}</span>
                  <span className="text-foreground/40 text-xs uppercase tracking-widest font-bold">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
