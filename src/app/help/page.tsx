"use client";

import LegalLayout from "@/components/LegalLayout";
import { Search, Mail, MessageCircle, HelpCircle } from "lucide-react";

export default function HelpPage() {
  return (
    <LegalLayout 
      title="Help Center" 
      subtitle="Guiding Your Journey"
    >
      <div className="space-y-12">
        <div className="relative mb-16">
          <input 
            type="text" 
            placeholder="Search for guidance..." 
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-5 text-white focus:outline-none focus:border-[#D4AF37]/50 transition-colors"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { title: "Account & Sanctuary", desc: "Setting up your profile, verification, and sanctuary settings.", icon: HelpCircle },
            { title: "Divine Matching", desc: "Understanding the algorithm and improving your match quality.", icon: MessageCircle },
            { title: "Safety & Integrity", desc: "Report concerns and learn about our spiritual safety standards.", icon: HelpCircle },
            { title: "Premium Benefits", desc: "Discover the features of our 'Disciples' & 'Mentors' plans.", icon: HelpCircle }
          ].map((topic, i) => (
            <div key={i} className="p-8 rounded-3xl bg-white/5 border border-white/5 hover:border-[#D4AF37]/20 transition-all cursor-pointer group">
              <topic.icon className="w-8 h-8 text-[#D4AF37] mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold text-white font-syne mb-2">{topic.title}</h3>
              <p className="text-white/40 font-light text-sm">{topic.desc}</p>
            </div>
          ))}
        </div>

        <div className="pt-12 border-t border-white/5 text-center">
            <h3 className="text-2xl font-bold text-white font-syne mb-6">Still Need Grace?</h3>
            <p className="text-white/40 mb-8 max-w-lg mx-auto">If you couldn't find what you were looking for, our support team of believers is here to help.</p>
            <button className="celestial-button flex items-center justify-center gap-2 mx-auto">
                <Mail className="w-5 h-5" />
                Contact Sanctuary Support
            </button>
        </div>
      </div>
    </LegalLayout>
  );
}
