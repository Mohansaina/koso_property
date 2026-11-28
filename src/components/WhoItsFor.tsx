"use client";

import React, { useState } from "react";
import { WHO_ITS_FOR } from "@/data/properties";
import { ArrowUpRight, Check, X } from "lucide-react";

interface WhoItsForProps {
  onSelectCategory: (categoryTitle: string) => void;
}

export default function WhoItsFor({ onSelectCategory }: WhoItsForProps) {
  const [activeModalItem, setActiveModalItem] = useState<(typeof WHO_ITS_FOR)[0] | null>(null);

  return (
    <section id="who-its-for" className="py-20 sm:py-28 bg-[#FAFAF8] text-[#1E2420]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Header Label matching screenshot */}
        <span className="text-xs uppercase tracking-widest font-semibold text-gray-500 mb-2 block">
          WHO IT&apos;S FOR
        </span>

        {/* Headline matching screenshot: BUILT FOR WORKING GUESTS */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-[#1E2420] uppercase mb-4">
          BUILT FOR <span className="font-semibold">WORKING GUESTS</span>
        </h2>

        {/* Subhead */}
        <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto mb-6">
          MKSO Properties provides accommodation specifically for people working away from home in Manchester.
        </p>

        {/* Pill matching screenshot: Not suitable for parties or social stays */}
        <div className="inline-block px-5 py-2 rounded-full border border-gray-300 text-xs sm:text-sm font-medium text-gray-700 bg-white shadow-sm mb-14">
          Not suitable for parties or social stays
        </div>

        {/* Cards Grid matching screenshot layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 text-left">
          {WHO_ITS_FOR.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-md transition-all duration-300 group"
            >
              <div>
                {/* Image Container with Brand Mark Watermark in Corner */}
                <div className="relative h-44 w-full rounded-xl overflow-hidden mb-4 bg-gray-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-2.5 right-2.5 bg-black/50 backdrop-blur-sm p-1.5 rounded-lg text-white">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="w-4 h-4 text-[#E8D0B3]"
                    >
                      <path d="M3 10l9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10z" />
                    </svg>
                  </div>
                  <div className="absolute bottom-2.5 left-2.5 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-gray-800 shadow-sm">
                    {item.badge}
                  </div>
                </div>

                {/* Title with grey rectangle indicator matching screenshot */}
                <div className="flex items-start gap-2 mb-2">
                  <span className="w-2.5 h-4 bg-[#3E4641] rounded-xs mt-1 shrink-0" />
                  <h3 className="font-bold text-sm sm:text-base text-gray-900 leading-snug">
                    {item.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-xs text-gray-600 leading-relaxed mb-4">
                  {item.shortDesc}
                </p>
              </div>

              {/* Learn More Button matching screenshot */}
              <div className="pt-2 border-t border-gray-50 flex items-center justify-end">
                <button
                  onClick={() => setActiveModalItem(item)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-gray-200 rounded-lg text-xs font-medium text-gray-700 hover:text-gray-900 hover:border-gray-400 transition-colors"
                >
                  <span>Learn More</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-gray-500" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detail Modal when Learn More is clicked */}
      {activeModalItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl relative text-left">
            <button
              onClick={() => setActiveModalItem(null)}
              className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-3">
              <span className="w-2.5 h-5 bg-[#3E4641] rounded-xs shrink-0" />
              <h3 className="text-xl font-bold text-gray-900">
                {activeModalItem.title}
              </h3>
            </div>

            <p className="text-sm text-gray-600 mb-6 leading-relaxed">
              {activeModalItem.shortDesc}
            </p>

            <div className="bg-[#FAF7F2] p-4 rounded-xl mb-6">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-700 mb-3">
                Key Benefits For Your Manchester Stay:
              </h4>
              <ul className="space-y-2">
                {activeModalItem.bulletPoints.map((point, index) => (
                  <li key={index} className="flex items-center gap-2 text-xs sm:text-sm text-gray-800">
                    <Check className="w-4 h-4 text-[#cfa876] shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  const targetTitle = activeModalItem.title;
                  setActiveModalItem(null);
                  onSelectCategory(targetTitle);
                }}
                className="flex-1 py-3 bg-[#E8D0B3] hover:bg-[#d8be9e] text-[#1E2420] text-xs font-bold uppercase tracking-wider rounded-xl transition-all text-center"
              >
                Inquire For This Category
              </button>
              <button
                onClick={() => setActiveModalItem(null)}
                className="px-4 py-3 border border-gray-200 text-gray-700 text-xs font-medium rounded-xl hover:bg-gray-50"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
