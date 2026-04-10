"use client";

import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Heart, Sparkles, Quote, Star, MessageSquare } from "lucide-react";

export default function TestimoniesPage() {
  const allTestimonies = [
    {
      names: "Tunde & Folake",
      location: "Lagos, Nigeria",
      story: "LoveSync connected us through our shared passion for international missions. We found more than a partner; we found a ministry companion.",
      tags: ["Engaged", "Ministry Partners"],
      avatar: "TF"
    },
    {
      names: "Chidi Okafor",
      location: "Enugu, Nigeria",
      story: "The spiritual depth of the profiles here is unmatched. It's truly a sanctuary for those who take their faith seriously.",
      tags: ["Married", "Worship Leaders"],
      avatar: "CO"
    },
    {
      names: "Amaka & Obinna",
      location: "Abuja, Nigeria",
      story: "We're building a foundation on Christ, thanks to the prayer-first matching on this app. Every day is a gift.",
      tags: ["Newlyweds", "Saved & Single"],
      avatar: "AO"
    },
    {
      names: "Pastor Segun Alabi",
      location: "Ibadan, Nigeria",
      story: "As a pastor, I recommend LoveSync to my congregation. It's the only platform that truly understands the spiritual journey.",
      tags: ["Pastor Endorsement"],
      avatar: "SA"
    },
    {
        names: "Ifeanyi & Zainab",
        location: "Kano, Nigeria",
        story: "We met and bonded over our shared love for theology and early morning prayer. Truly a divine connection.",
        tags: ["Dating", "Prayer Partners"],
        avatar: "IZ"
    },
    {
        names: "Olumide Bakare",
        location: "Port Harcourt, Nigeria",
        story: "I was skeptical about online dating, but the verification process and the quality of believers here changed my mind.",
        tags: ["Active Member"],
        avatar: "OB"
    }
  ];

  return (
    <main className="bg-background min-h-screen transition-colors duration-500">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-40 pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-background" />
          <div className="absolute bottom-0 left-0 w-full h-[600px] bg-gradient-to-t from-[#D4AF37]/5 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-morphism text-[#D4AF37] text-xs font-bold tracking-[0.3em] uppercase mb-8"
          >
            <Heart className="w-3 h-3" />
            Sanctified Success
          </motion.div>
          <h1 className="text-6xl md:text-8xl font-bold font-syne text-foreground mb-8 leading-[1.1]">
            Testimonies of <br />
            <span className="gold-gradient italic">Spiritual Union.</span>
          </h1>
          <p className="text-xl md:text-2xl text-foreground/40 max-w-3xl mx-auto font-light leading-relaxed">
            Real stories from believers who found their divine partner through prayer, patience, and purpose.
          </p>
        </div>
      </section>

      {/* Stories Grid */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
            {allTestimonies.map((testimony, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="break-inside-avoid p-10 rounded-[2.5rem] glass-morphism hover:border-[#D4AF37]/20 transition-all group"
              >
                <Quote className="w-8 h-8 text-[#D4AF37]/20 mb-8 group-hover:text-[#D4AF37] transition-colors" />
                <p className="text-foreground/70 text-lg font-light italic leading-relaxed mb-10">
                  "{testimony.story}"
                </p>
                
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#1a1c4b] to-[#4a148c] dark:from-[#D4AF37] dark:to-[#B8860B] flex items-center justify-center text-white dark:text-black font-bold text-xl shadow-md">
                    {testimony.avatar}
                  </div>
                  <div>
                    <h3 className="text-foreground font-bold font-syne leading-none mb-1">{testimony.names}</h3>
                    <span className="text-foreground/20 text-[10px] uppercase font-bold tracking-widest">{testimony.location}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {testimony.tags.map((tag, j) => (
                    <span key={j} className="px-3 py-1 rounded-full bg-foreground/5 border border-foreground/5 text-[9px] text-[#D4AF37] uppercase tracking-widest font-bold">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Submission Form Section */}
      <section className="py-32 bg-foreground/[0.02] dark:bg-[#050505]/50">
        <div className="max-w-4xl mx-auto px-6">
          <div className="p-16 rounded-[3.5rem] glass-morphism border-foreground/5 dark:border-white/10 relative overflow-hidden shadow-2xl">
             <div className="absolute top-0 right-0 p-8">
                <Sparkles className="w-12 h-12 text-[#D4AF37]/20" />
             </div>
             
             <div className="relative z-10 text-center mb-12">
                <h2 className="text-4xl font-bold font-syne text-foreground mb-4">Share Your Testimony</h2>
                <p className="text-foreground/40 font-light">Inspire the community with your divine connection story.</p>
             </div>

             <form className="space-y-8 max-w-2xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <input type="text" placeholder="Your Name" className="w-full bg-foreground/5 border border-foreground/10 rounded-2xl px-6 py-4 text-foreground focus:outline-none focus:border-[#D4AF37]/50 transition-colors" />
                    <input type="email" placeholder="Your Email" className="w-full bg-foreground/5 border border-foreground/10 rounded-2xl px-6 py-4 text-foreground focus:outline-none focus:border-[#D4AF37]/50 transition-colors" />
                </div>
                <input type="text" placeholder="Partner's Name (Optional)" className="w-full bg-foreground/5 border border-foreground/10 rounded-2xl px-6 py-4 text-foreground focus:outline-none focus:border-[#D4AF37]/50 transition-colors" />
                <textarea placeholder="Tell us your story..." rows={6} className="w-full bg-foreground/5 border border-foreground/10 rounded-3xl px-6 py-4 text-foreground focus:outline-none focus:border-[#D4AF37]/50 transition-colors"></textarea>
                
                <button type="submit" className="celestial-button w-full text-xl flex items-center justify-center gap-3 shadow-xl">
                    Send Testimony
                    <MessageSquare className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </button>
             </form>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
