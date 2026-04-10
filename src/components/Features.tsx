"use client";

import { motion } from "framer-motion";
import { BookOpen, Users, Shield, Heart, Sparkles, MessageCircle } from "lucide-react";

const features = [
  {
    title: "Prayer-First Matching",
    description: "Our proprietary algorithm prioritizes spiritual compatibility and shared prayer life above all.",
    icon: MessageCircle,
    color: "from-[#D4AF37] to-[#B8860B]",
  },
  {
    title: "Scripture Guidance",
    description: "Receive daily devotionals and scripture insights tailored to your relationship journey.",
    icon: BookOpen,
    color: "from-[#1a1c4b] to-[#4a148c]",
  },
  {
    title: "Verified Believers",
    description: "Multi-step verification process focusing on church community involvement and values.",
    icon: Shield,
    color: "from-[#D4AF37] to-[#B8860B]",
  },
  {
    title: "Spiritual Mentorship",
    description: "Connect with seasoned Christian couples for guidance and wisdom in your dating life.",
    icon: Users,
    color: "from-[#1a1c4b] to-[#4a148c]",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-32 relative bg-background transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-morphism text-[#D4AF37] text-xs font-bold tracking-widest uppercase mb-6"
          >
            <Sparkles className="w-3 h-3" />
            The Sanctuary Features
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-bold font-syne text-foreground mb-6">
            Designed for <span className="gold-gradient">Divine Purpose</span>
          </h2>
          <p className="text-foreground/40 max-w-2xl mx-auto text-lg font-light leading-relaxed">
            Every feature is crafted to honor your spiritual journey and facilitate meaningful, God-centered connections.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group p-10 rounded-[2.5rem] glass-morphism hover:border-[#D4AF37]/30 transition-all duration-500"
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4 font-syne tracking-wide">
                {feature.title}
              </h3>
              <p className="text-foreground/50 text-sm leading-relaxed font-light">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="inline-block p-[1px] rounded-[2rem] bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent">
            <div className="px-12 py-8 rounded-[2rem] bg-background dark:bg-[#0a0a0a] glass-morphism">
              <h3 className="text-2xl font-bold text-foreground mb-4 font-syne">Your Journey to God-Centered Love Starts Here</h3>
              <p className="text-foreground/40 mb-8 max-w-lg mx-auto font-light">Join our waitlist and be the first to experience the future of faith-based dating.</p>
              <button className="celestial-button shadow-lg">Request Early Access</button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

