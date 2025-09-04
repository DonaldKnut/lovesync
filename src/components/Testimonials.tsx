"use client";

import { useEffect, useRef } from "react";

export default function Testimonials() {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    const scroll = () => {
      if (
        scrollContainer.scrollLeft >=
        scrollContainer.scrollWidth - scrollContainer.clientWidth
      ) {
        scrollContainer.scrollLeft = 0;
      } else {
        scrollContainer.scrollLeft += 1;
      }
    };

    const interval = setInterval(scroll, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Real Stories from
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              {" "}
              Real Couples
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it. Here are some of the amazing love
            stories that started right here on LoveSync.
          </p>
        </div>

        {/* Scrolling Testimonials Container */}
        <div
          ref={scrollRef}
          className="flex gap-8 overflow-x-hidden whitespace-nowrap pb-8"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {/* First set of testimonials */}
          <div className="flex gap-8 flex-shrink-0">
            <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100 w-80 md:w-96 flex-shrink-0 overflow-hidden relative">
              {/* Decorative accent */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-pink-500"></div>

              {/* Quote icon */}
              <div className="text-4xl text-purple-200 mb-6">"</div>

              {/* Testimonial text */}
              <div className="mb-8">
                <p className="text-gray-700 leading-relaxed text-base mb-4">
                  LoveSync helped me find someone who truly understands my faith
                  and values. The connection was instant and genuine.
                </p>
                <p className="text-gray-700 leading-relaxed text-base">
                  We're now planning our future together, and I couldn't be
                  happier.
                </p>
              </div>

              {/* Author info */}
              <div className="flex items-center space-x-4 border-t border-gray-100 pt-6">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                  AO
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-gray-900 text-base">
                    Adaora Okonkwo
                  </h4>
                  <p className="text-gray-600 text-sm">Lagos, Nigeria</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100 w-80 md:w-96 flex-shrink-0 overflow-hidden relative">
              {/* Decorative accent */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-pink-500"></div>

              {/* Quote icon */}
              <div className="text-4xl text-purple-200 mb-6">"</div>

              {/* Testimonial text */}
              <div className="mb-8">
                <p className="text-gray-700 leading-relaxed text-base mb-4">
                  I was skeptical about online dating, but LoveSync's
                  faith-based approach made all the difference.
                </p>
                <p className="text-gray-700 leading-relaxed text-base">
                  We connected over our shared beliefs and now serve together in
                  our church.
                </p>
                </div>

              {/* Author info */}
              <div className="flex items-center space-x-4 border-t border-gray-100 pt-6">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                  KE
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-gray-900 text-base">
                    Kemi Eze
                  </h4>
                  <p className="text-gray-600 text-sm">Abuja, Nigeria</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100 w-80 md:w-96 flex-shrink-0 overflow-hidden relative">
              {/* Decorative accent */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-pink-500"></div>

              {/* Quote icon */}
              <div className="text-4xl text-purple-200 mb-6">"</div>

              {/* Testimonial text */}
              <div className="mb-8">
                <p className="text-gray-700 leading-relaxed text-base mb-4">
                  Finding someone who shares my Christian values was my
                  priority. LoveSync delivered exactly what I was looking for.
                </p>
                <p className="text-gray-700 leading-relaxed text-base">
                  We're building a beautiful relationship based on faith and
                  love.
                </p>
              </div>

              {/* Author info */}
              <div className="flex items-center space-x-4 border-t border-gray-100 pt-6">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                  UO
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-gray-900 text-base">
                    Uche Okafor
                  </h4>
                  <p className="text-gray-600 text-sm">
                    Port Harcourt, Nigeria
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Duplicate set for seamless loop */}
          <div className="flex gap-8 flex-shrink-0">
            <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100 w-80 md:w-96 flex-shrink-0 overflow-hidden relative">
              {/* Decorative accent */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-pink-500"></div>

              {/* Quote icon */}
              <div className="text-4xl text-purple-200 mb-6">"</div>

              {/* Testimonial text */}
              <div className="mb-8">
                <p className="text-gray-700 leading-relaxed text-base mb-4">
                  LoveSync helped me find someone who truly understands my faith
                  and values. The connection was instant and genuine.
                </p>
                <p className="text-gray-700 leading-relaxed text-base">
                  We're now planning our future together, and I couldn't be
                  happier.
                </p>
                  </div>

              {/* Author info */}
              <div className="flex items-center space-x-4 border-t border-gray-100 pt-6">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                  AO
                  </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-gray-900 text-base">
                    Adaora Okonkwo
                  </h4>
                  <p className="text-gray-600 text-sm">Lagos, Nigeria</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100 w-80 md:w-96 flex-shrink-0 overflow-hidden relative">
              {/* Decorative accent */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-pink-500"></div>

              {/* Quote icon */}
              <div className="text-4xl text-purple-200 mb-6">"</div>

              {/* Testimonial text */}
              <div className="mb-8">
                <p className="text-gray-700 leading-relaxed text-base mb-4">
                  I was skeptical about online dating, but LoveSync's
                  faith-based approach made all the difference.
                </p>
                <p className="text-gray-700 leading-relaxed text-base">
                  We connected over our shared beliefs and now serve together in
                  our church.
                </p>
        </div>

              {/* Author info */}
              <div className="flex items-center space-x-4 border-t border-gray-100 pt-6">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                  KE
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-gray-900 text-base">
                    Kemi Eze
                  </h4>
                  <p className="text-gray-600 text-sm">Abuja, Nigeria</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100 w-80 md:w-96 flex-shrink-0 overflow-hidden relative">
              {/* Decorative accent */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-pink-500"></div>

              {/* Quote icon */}
              <div className="text-4xl text-purple-200 mb-6">"</div>

              {/* Testimonial text */}
              <div className="mb-8">
                <p className="text-gray-700 leading-relaxed text-base mb-4">
                  Finding someone who shares my Christian values was my
                  priority. LoveSync delivered exactly what I was looking for.
                </p>
                <p className="text-gray-700 leading-relaxed text-base">
                  We're building a beautiful relationship based on faith and
                  love.
                </p>
              </div>

              {/* Author info */}
              <div className="flex items-center space-x-4 border-t border-gray-100 pt-6">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                  UO
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-gray-900 text-base">
                    Uche Okafor
                  </h4>
                  <p className="text-gray-600 text-sm">
                    Port Harcourt, Nigeria
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-gray-600 mb-6">
            Ready to write your own love story?
          </p>
          <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            Join LoveSync Today
          </button>
        </div>
      </div>
    </section>
  );
}


