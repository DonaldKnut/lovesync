"use client";

import { motion } from "framer-motion";
import { Heart, Mail, Phone, MapPin, Instagram, Twitter, Facebook, Sparkles } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-foreground/5 transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-8">
          
          {/* Brand Column */}
          <div className="space-y-8">
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 bg-gradient-to-br from-[#D4AF37] to-[#B8860B] rounded-xl flex items-center justify-center shadow-lg">
                <Heart className="w-6 h-6 text-black fill-black" />
              </div>
              <span className="text-2xl font-bold font-syne text-foreground tracking-tight">LoveSync</span>
            </Link>
            <p className="text-foreground/40 text-sm leading-relaxed max-w-xs font-light">
              Building a digital sanctuary for Christian singles to find meaningful, God-centered connections.
            </p>
            <div className="flex items-center gap-4">
              {[Twitter, Instagram, Mail].map((Icon, i) => (
                <button 
                  key={i} 
                  className="w-10 h-10 rounded-xl glass-morphism border-foreground/5 flex items-center justify-center text-foreground hover:text-[#D4AF37] hover:border-[#D4AF37]/30 transition-all duration-300"
                >
                  <Icon className="w-5 h-5" />
                </button>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {[
            {
              title: "The Sanctuary",
              links: [
                { name: "Our Mission", href: "/about" },
                { name: "How it Works", href: "/how-it-works" },
                { name: "Testimonies", href: "/testimonies" },
                { name: "The App", href: "/#download" },
              ],
            },
            {
              title: "Guidance",
              links: [
                { name: "Privacy Policy", href: "/privacy" },
                { name: "Terms of Covenant", href: "/terms" },
                { name: "Help Center", href: "/help" },
                { name: "Community", href: "/community" },
              ],
            },
          ].map((col, i) => (
            <div key={i} className="space-y-8">
              <h4 className="text-[#D4AF37] text-xs font-bold tracking-[0.2em] uppercase">
                {col.title}
              </h4>
              <ul className="space-y-4">
                {col.links.map((link) => (
                  <li key={link.name}>
                    <Link 
                      href={link.href}
                      className="text-foreground/40 hover:text-foreground text-sm font-light transition-colors duration-300"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Scripture Column */}
          <div className="space-y-8">
            <h4 className="text-[#D4AF37] text-xs font-bold tracking-[0.2em] uppercase">Daily Word</h4>
            <div className="p-6 rounded-[2rem] glass-morphism border-foreground/5 relative overflow-hidden group">
              <p className="text-foreground/50 text-xs italic leading-relaxed mb-4 relative z-10">
                "And now these three remain: faith, hope and love. But the greatest of these is love."
              </p>
              <span className="text-[#D4AF37] text-[10px] font-bold uppercase tracking-widest relative z-10">
                1 Cor 13:13
              </span>
            </div>
          </div>

        </div>

        <div className="mt-20 pt-8 border-t border-foreground/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-foreground/20 text-[10px] uppercase tracking-widest font-medium">
            © {currentYear} LoveSync. Sanctified and Secured.
          </p>
          <div className="flex items-center gap-2 text-[#D4AF37]/50 text-xs font-bold uppercase tracking-widest">
            <span>Made with Grace</span>
            <Sparkles className="w-4 h-4" />
          </div>
        </div>
      </div>
    </footer>
  );
}







