"use client";

import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import gsap from "gsap";
import {
  Heart,
  Cross,
  Users,
  Shield,
  MessageCircle,
  MapPin,
  Star,
  Lock,
} from "lucide-react";

const features = [
  {
    icon: Heart,
    title: "Faith-Based Matching",
    description:
      "Connect with Christian singles who share your spiritual journey and values",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Users,
    title: "Community Building",
    description:
      "Join faith-based groups and events to meet like-minded believers",
    color: "from-pink-500 to-red-500",
  },
  {
    icon: MessageCircle,
    title: "Meaningful Conversations",
    description:
      "Start conversations that matter with ice-breakers focused on faith and values",
    color: "from-red-500 to-orange-500",
  },
  {
    icon: MapPin,
    title: "Local Connections",
    description: "Find Christian singles in your area for real-world meetups",
    color: "from-orange-500 to-yellow-500",
  },
  {
    icon: Star,
    title: "Quality Matches",
    description:
      "Advanced algorithms ensure compatibility beyond just physical attraction",
    color: "from-yellow-500 to-green-500",
  },
  {
    icon: Lock,
    title: "Privacy & Safety",
    description:
      "Your personal information is protected with enterprise-grade security",
    color: "from-green-500 to-blue-500",
  },
  {
    icon: Cross,
    title: "Spiritual Growth",
    description:
      "Daily devotionals and prayer partners to strengthen your faith journey",
    color: "from-blue-500 to-purple-500",
  },
  {
    icon: Shield,
    title: "Verified Profiles",
    description:
      "All profiles are manually verified to ensure authentic Christian connections",
    color: "from-purple-500 to-indigo-500",
  },
];

export default function Features() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView && sectionRef.current) {
      const cards = sectionRef.current.querySelectorAll(".feature-card");
      gsap.fromTo(
        cards,
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "power2.out",
        }
      );
    }
  }, [isInView]);

  return (
    <section id="features" ref={sectionRef} className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Everything You Need for
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              {" "}
              Meaningful Connections
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            LoveSync combines modern technology with timeless Christian values
            to create the perfect environment for finding your soulmate.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="feature-card group"
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group-hover:border-purple-200">
                <div
                  className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-3xl p-12 border border-purple-100">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Ready to Find Your Soulmate?
            </h3>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Join thousands of Christian singles who are already waiting to
              meet someone special. Download LoveSync and start your journey to
              lasting love.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Get Early Access
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
