"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import DownloadSection from "@/components/DownloadSection";
import Footer from "@/components/Footer";

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (mainRef.current) {
      gsap.fromTo(
        mainRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1, ease: "power2.out" }
      );
    }
  }, []);

  return (
    <>
      <Navigation />
      <main
        ref={mainRef}
        className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50"
      >
        <Hero />
        <Features />
        <HowItWorks />
        <Testimonials />
        <DownloadSection />
        <Footer />
      </main>
    </>
  );
}
