"use client";

import { useState, useEffect } from "react";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled 
          ? "bg-gradient-to-r from-purple-600/90 to-pink-600/90 backdrop-blur-xl shadow-2xl border-b border-white/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl flex items-center justify-center shadow-lg">
              <div className="w-6 h-6 bg-white rounded-lg"></div>
            </div>
            <span
              className={`text-2xl font-bold transition-colors duration-500 ${
                scrolled ? "text-white drop-shadow-lg" : "text-white"
              }`}
            >
              LoveSync
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#features"
              className={`font-medium transition-all duration-300 hover:text-purple-200 hover:scale-105 ${
                scrolled ? "text-white/90" : "text-white"
              }`}
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className={`font-medium transition-all duration-300 hover:text-purple-200 hover:scale-105 ${
                scrolled ? "text-white/90" : "text-white"
              }`}
            >
              How It Works
            </a>
            <a
              href="#testimonials"
              className={`font-medium transition-all duration-300 hover:text-purple-200 hover:scale-105 ${
                scrolled ? "text-white/90" : "text-white"
              }`}
            >
              Stories
            </a>
            <a
              href="#download"
              className={`font-medium transition-all duration-300 hover:text-purple-200 hover:scale-105 ${
                scrolled ? "text-white/90" : "text-white"
              }`}
            >
              Download
            </a>
            <button className="bg-white text-purple-600 px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-105">
              Join Waitlist
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 rounded-lg transition-all duration-300 hover:bg-white/10"
          >
            <div className="w-6 h-6 flex flex-col justify-center items-center">
              <span
                className={`w-6 h-0.5 bg-current transition-all duration-300 ${
                  scrolled ? "text-white" : "text-white"
                } ${isOpen ? "rotate-45 translate-y-1" : ""}`}
              ></span>
              <span
                className={`w-6 h-0.5 bg-current transition-all duration-300 ${
                  scrolled ? "text-white" : "text-white"
                } mt-1 ${isOpen ? "opacity-0" : ""}`}
              ></span>
              <span
                className={`w-6 h-0.5 bg-current transition-all duration-300 ${
                  scrolled ? "text-white" : "text-white"
                } mt-1 ${isOpen ? "-rotate-45 -translate-y-1" : ""}`}
              ></span>
            </div>
          </button>
      </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
            isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="py-6 space-y-4 border-t border-white/20">
            <a
              href="#features"
              className="block font-medium text-white/90 hover:text-purple-200 transition-colors duration-300"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="block font-medium text-white/90 hover:text-purple-200 transition-colors duration-300"
            >
              How It Works
            </a>
            <a
              href="#testimonials"
              className="block font-medium text-white/90 hover:text-purple-200 transition-colors duration-300"
            >
              Stories
            </a>
            <a
              href="#download"
              className="block font-medium text-white/90 hover:text-purple-200 transition-colors duration-300"
            >
              Download
            </a>
            <button className="w-full bg-white text-purple-600 px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                Join Waitlist
              </button>
            </div>
        </div>
      </div>
    </nav>
  );
}
