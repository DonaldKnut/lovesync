"use client";

import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

export default function LegalLayout({
  children,
  title,
  subtitle
}: {
  children: React.ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <main className="bg-background min-h-screen transition-colors duration-500">
      <Navigation />
      
      <section className="pt-40 pb-32">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-20"
          >
            <h1 className="text-5xl md:text-7xl font-bold font-syne text-foreground mb-6 uppercase tracking-tight">{title}</h1>
            <p className="text-[#D4AF37] text-sm uppercase tracking-[0.3em] font-bold">{subtitle}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="max-w-none"
          >
            <div className="glass-morphism rounded-[3rem] p-12 md:p-20 border-foreground/5 dark:border-white/5 space-y-12 text-foreground/80 font-light leading-relaxed shadow-2xl">
              {children}
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
