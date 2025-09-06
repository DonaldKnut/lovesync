"use client";

import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah & Michael",
    location: "Nashville, TN",
    story:
      "We met on LoveSync and instantly connected over our shared faith. After 6 months of dating, Michael proposed at our church. We're getting married next spring!",
    rating: 5,
    avatar: "SM",
  },
  {
    name: "David Chen",
    location: "Austin, TX",
    story:
      "As a pastor, I was looking for someone who shared my deep commitment to Christ. LoveSync helped me find Jessica, and we're now planning our future ministry together.",
    rating: 5,
    avatar: "DC",
  },
  {
    name: "Emily Rodriguez",
    location: "Miami, FL",
    story:
      "I was skeptical about online dating, but LoveSync's faith-based approach made all the difference. Carlos and I are celebrating our 1-year anniversary this month!",
    rating: 5,
    avatar: "ER",
  },
  {
    name: "James & Rachel",
    location: "Seattle, WA",
    story:
      "We both joined LoveSync looking for meaningful connections. Our first date was at a local coffee shop, and we talked for hours about our faith journey.",
    rating: 5,
    avatar: "JR",
  },
  {
    name: "Amanda Thompson",
    location: "Denver, CO",
    story:
      "LoveSync's community features helped me meet other Christian singles in my area. I'm grateful for the authentic connections I've made through this platform.",
    rating: 5,
    avatar: "AT",
  },
  {
    name: "Robert & Lisa",
    location: "Charlotte, NC",
    story:
      "We were both widowed and looking for love again. LoveSync brought us together, and we're proof that God has a plan for everyone, no matter their age.",
    rating: 5,
    avatar: "RL",
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="testimonials" ref={sectionRef} className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Success Stories from
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              {" "}
              LoveSync Couples
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real people finding real love through faith-based connections. These
            are just a few of the thousands of success stories from LoveSync.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-purple-100 h-full">
                {/* Quote Icon */}
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mb-6">
                  <Quote className="w-6 h-6 text-white" />
                </div>

                {/* Rating */}
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-yellow-400 fill-current"
                    />
                  ))}
                </div>

                {/* Story */}
                <p className="text-gray-700 leading-relaxed mb-6 italic">
                  "{testimonial.story}"
                </p>

                {/* Author */}
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white font-semibold text-lg mr-4">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      {testimonial.name}
                    </h4>
                    <p className="text-gray-600 text-sm">
                      {testimonial.location}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-12 text-white">
            <h3 className="text-3xl font-bold mb-8">
              Join Thousands of Happy Couples
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="text-4xl font-bold mb-2">50,000+</div>
                <div className="text-purple-100">Active Users</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">2,500+</div>
                <div className="text-purple-100">Successful Matches</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">98%</div>
                <div className="text-purple-100">Satisfaction Rate</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
