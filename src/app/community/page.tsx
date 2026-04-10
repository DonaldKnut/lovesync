"use client";

import LegalLayout from "@/components/LegalLayout";
import { Users, Shield, Heart, Sparkles, MessageCircle } from "lucide-react";

export default function CommunityPage() {
  return (
    <LegalLayout 
      title="Our Community" 
      subtitle="The Covenant of Connection"
    >
      <div className="space-y-12">
        <section className="space-y-6">
          <h2 className="text-3xl font-bold text-white font-syne">A Sanctuary for All Believers</h2>
          <p className="text-white/60 font-light leading-relaxed">
            LoveSync is more than just a matchmaking service; it is a global community of believers dedicated to finding and fostering God-honoring relationships. Whether you are a minister, a worship seeker, or a quiet believer, you have a place in our sanctuary.
          </p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
                { title: "Verity First", desc: "We are committed to truth. Every profile is checked for authenticity.", icon: Shield },
                { title: "Graceful Conduct", desc: "Every interaction should be seasoned with salt and uplifting in nature.", icon: Heart },
                { title: "Shared Growth", desc: "Beyond matches, we provide resources for collective spiritual growth.", icon: Sparkles },
                { title: "Inclusive Sanctuary", desc: "We welcome all Christian denominations with open hearts and unity.", icon: Users }
            ].map((pillar, i) => (
                <div key={i} className="p-8 rounded-3xl glass-morphism border-white/5 space-y-4">
                    <pillar.icon className="w-8 h-8 text-[#D4AF37]" />
                    <h3 className="text-xl font-bold text-white font-syne">{pillar.title}</h3>
                    <p className="text-white/40 text-sm font-light leading-relaxed">{pillar.desc}</p>
                </div>
            ))}
        </div>

        <section className="pt-12 border-t border-white/5 space-y-6">
          <h2 className="text-3xl font-bold text-white font-syne">Community Guidelines</h2>
          <div className="space-y-4 text-white/50 font-light">
             <div className="flex gap-4">
                <div className="w-6 h-6 rounded-full bg-[#D4AF37]/20 flex items-center justify-center shrink-0">
                    <span className="text-[#D4AF37] text-xs font-bold">1</span>
                </div>
                <p>Respect personal boundaries and religious differences within the Christian faith.</p>
             </div>
             <div className="flex gap-4">
                <div className="w-6 h-6 rounded-full bg-[#D4AF37]/20 flex items-center justify-center shrink-0">
                    <span className="text-[#D4AF37] text-xs font-bold">2</span>
                </div>
                <p>No solicitation, spamming, or commercial activity is allowed within the sanctuary.</p>
             </div>
             <div className="flex gap-4">
                <div className="w-6 h-6 rounded-full bg-[#D4AF37]/20 flex items-center justify-center shrink-0">
                    <span className="text-[#D4AF37] text-xs font-bold">3</span>
                </div>
                <p>Maintain the sanctity of conversation; avoid vulgarity or unwholesome talk.</p>
             </div>
          </div>
        </section>

        <div className="mt-16 p-10 rounded-[3rem] bg-gradient-to-br from-[#D4AF37]/10 to-transparent border border-[#D4AF37]/20 text-center">
            <h3 className="text-2xl font-bold text-white font-syne mb-4">Join the Conversation</h3>
            <p className="text-white/40 mb-8">Follow our community updates and spiritual insights on our social channels.</p>
            <div className="flex justify-center gap-6 text-white/40">
                <MessageCircle className="w-6 h-6 hover:text-[#D4AF37] cursor-pointer" />
            </div>
        </div>
      </div>
    </LegalLayout>
  );
}
