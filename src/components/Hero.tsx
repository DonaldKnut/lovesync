"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { Heart, Cross, Users, Shield } from "lucide-react";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (heroRef.current) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("animate-in");
            }
          });
        },
        { threshold: 0.1 }
      );

      const animatedElements =
        heroRef.current.querySelectorAll(".animate-on-scroll");
      animatedElements.forEach((el) => observer.observe(el));

      return () => observer.disconnect();
    }
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-purple-900 via-pink-900 to-blue-900"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-20 animate-float"></div>
        <div className="absolute top-40 right-32 w-24 h-24 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-20 animate-float-delayed"></div>
        <div className="absolute bottom-32 left-32 w-20 h-20 bg-gradient-to-r from-pink-400 to-red-400 rounded-full opacity-20 animate-float-slow"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full opacity-15 animate-float"></div>
        <div className="absolute top-1/3 right-1/4 w-12 h-12 bg-gradient-to-r from-green-400 to-blue-400 rounded-full opacity-15 animate-float-delayed"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
        {/* Logo/Brand */}
        <div className="animate-on-scroll mb-8 opacity-0 translate-y-8 transition-all duration-1000">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl mb-6 shadow-2xl">
            <div className="w-10 h-10 bg-white rounded-xl"></div>
          </div>
        </div>

        {/* Main Title */}
        <h1 className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-1000 delay-200 text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
            LoveSync
          </span>
          <br />
          <span className="text-3xl md:text-5xl text-white/90">
            Where Faith Meets Love
          </span>
        </h1>

        {/* Enhanced Subtitle */}
        <p className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-1000 delay-400 text-xl md:text-2xl text-white/80 mb-8 max-w-4xl mx-auto leading-relaxed">
          The first Christian dating app that goes beyond swipes. We bring
          together
          <span className="text-white font-semibold">
            {" "}
            hearts that beat for God
          </span>{" "}
          and create
          <span className="text-white font-semibold">
            {" "}
            meaningful connections
          </span>{" "}
          that last a lifetime.
        </p>

        {/* Trust Indicators */}
        <div className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-1000 delay-500 mb-12">
          <div className="flex flex-wrap justify-center items-center gap-8 text-white/70 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-400 rounded-full"></div>
              <span>100% Faith-Based</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
              <span>Verified Profiles</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-purple-400 rounded-full"></div>
              <span>Safe & Secure</span>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-1000 delay-600 space-y-6">
          <div className="inline-block">
            <button className="group bg-gradient-to-r from-purple-600 to-pink-600 text-white px-10 py-5 rounded-full text-xl font-bold shadow-2xl hover:shadow-purple-500/25 transition-all duration-500 transform hover:-translate-y-2 hover:scale-105 relative overflow-hidden">
              <span className="relative z-10">
                Start Your Faith Journey Today
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </button>
          </div>
          
          <p className="text-white/60 text-base">
            <span className="font-semibold">Coming Soon</span> • Join 15,000+
            Christians on the waitlist
          </p>
        </div>

        {/* Enhanced Feature Highlights */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-1000 delay-800 group">
            <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-2xl transition-all duration-300 group-hover:scale-110">
              <div className="w-10 h-10 bg-white rounded-xl"></div>
            </div>
            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-purple-200 transition-colors duration-300">
              Faith-First Matching
            </h3>
            <p className="text-white/70 leading-relaxed group-hover:text-white/90 transition-colors duration-300">
              Connect with believers who share your spiritual journey and
              Christian values
            </p>
          </div>

          <div className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-1000 delay-1000 group">
            <div className="w-20 h-20 bg-gradient-to-r from-pink-500 to-red-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-2xl transition-all duration-300 group-hover:scale-110">
              <div className="w-10 h-10 bg-white rounded-xl"></div>
            </div>
            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-pink-200 transition-colors duration-300">
              Meaningful Connections
            </h3>
            <p className="text-white/70 leading-relaxed group-hover:text-white/90 transition-colors duration-300">
              Build relationships that go beyond surface-level attraction and
              last forever
            </p>
          </div>

          <div className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-1000 delay-1200 group">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:shadow-2xl transition-all duration-300 group-hover:scale-110">
              <div className="w-10 h-10 bg-white rounded-xl"></div>
            </div>
            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-200 transition-colors duration-300">
              Safe & Blessed
            </h3>
            <p className="text-white/70 leading-relaxed group-hover:text-white/90 transition-colors duration-300">
              Your privacy and safety are protected with enterprise-grade
              security
            </p>
          </div>
        </div>

        {/* Social Proof */}
        <div className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-1000 delay-1400 mt-16">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 max-w-2xl mx-auto border border-white/20">
            <p className="text-white/90 text-lg mb-3">
              "LoveSync helped me find my soulmate. We're getting married next
              spring!"
            </p>
            <div className="flex items-center justify-center space-x-4">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
                <div className="w-4 h-4 bg-white rounded-full"></div>
              </div>
              <span className="text-white/80 font-medium">Sarah & Michael</span>
              <span className="text-white/60 text-sm">• Atlanta, GA</span>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <div className="animate-on-scroll opacity-0 transition-all duration-1000 delay-1600 absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="text-center">
          <p className="text-white/60 text-sm mb-3 font-medium">
            Discover More
          </p>
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center mx-auto">
            <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
