"use client";

import { useEffect, useRef } from "react";

export default function AppShowcase() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content Side */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                Find Your Soulmate Through
                <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  {" "}
                  Faith & Love
                </span>
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                LoveSync is the first Christian dating app that combines modern
                technology with timeless Christian values. We believe that true
                love begins with shared faith and meaningful connections.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Faith-Based Matching
                  </h3>
                  <p className="text-gray-600">
                    Our advanced algorithm prioritizes spiritual compatibility,
                    ensuring you connect with someone who shares your Christian
                    values and beliefs.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-6 h-6 bg-gradient-to-r from-pink-500 to-red-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Meaningful Conversations
                  </h3>
                  <p className="text-gray-600">
                    Start conversations that matter with faith-based
                    ice-breakers and discussion prompts designed to reveal
                    character and values.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Community & Events
                  </h3>
                  <p className="text-gray-600">
                    Join faith-based groups, attend Christian events, and build
                    relationships beyond the app in a supportive community.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-105">
                  Join the Waitlist
                </button>
                <button className="border-2 border-purple-600 text-purple-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-purple-600 hover:text-white transition-all duration-300 transform hover:-translate-y-1">
                  Learn More
                </button>
              </div>
            </div>

            <div>
              <div className="flex items-center space-x-8 pt-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">
                    50,000+
                  </div>
                  <div className="text-gray-600 text-sm">Active Users</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">2,500+</div>
                  <div className="text-gray-600 text-sm">
                    Successful Matches
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">98%</div>
                  <div className="text-gray-600 text-sm">Satisfaction Rate</div>
                </div>
              </div>
            </div>
          </div>

          {/* Image Side - Placeholder for AI Generated Image */}
          <div className="relative">
            <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-3xl p-8 shadow-2xl border border-purple-200/50">
              <div className="aspect-square bg-gradient-to-br from-purple-200 to-pink-200 rounded-2xl flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="w-24 h-24 bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl flex items-center justify-center mx-auto shadow-lg">
                    <div className="w-12 h-12 bg-white rounded-2xl"></div>
                  </div>
                  <div className="space-y-2">
                    <div className="w-32 h-4 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mx-auto"></div>
                    <div className="w-24 h-3 bg-gradient-to-r from-purple-300 to-pink-300 rounded-full mx-auto"></div>
                  </div>
                  <p className="text-purple-600 font-medium">
                    AI Generated Image Coming Soon
                  </p>
                  <p className="text-purple-500 text-sm">
                    Using Labs to create the perfect app mockup
                  </p>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full opacity-80 animate-float"></div>
            <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-r from-green-400 to-blue-400 rounded-full opacity-80 animate-float-delayed"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
