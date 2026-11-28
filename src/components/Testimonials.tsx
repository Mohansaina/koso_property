"use client";

import React from "react";
import { Star, Quote, Building } from "lucide-react";

export default function Testimonials() {
  const reviews = [
    {
      name: "Marcus Davies",
      role: "Senior Project Manager, Civil Engineering",
      company: "Trafford Wharf Infrastructure Project",
      text: "Kyle and the MKSO team have been a lifesaver for our 6-man crew on the Trafford Park contract. We've booked houses with them for 4 months. The regular cleaning every 2 days, dedicated van driveway, and fast Wi-Fi make a massive difference. 10/10.",
      rating: 5,
      date: "Stayed 14 weeks",
    },
    {
      name: "Sarah Jenkins",
      role: "Operations Director",
      company: "Northern Powergrid Contractor Partner",
      text: "We switched from Premier Inn to MKSO Properties and saved over 35% on accommodation costs while giving our engineers private kitchens and separate double rooms. Invoicing is hassle-free with direct VAT statements. Highly recommended.",
      rating: 5,
      date: "Corporate Account",
    },
    {
      name: "David O'Connor",
      role: "Property Owner & Landlord",
      company: "Salford & Manchester Portfolio",
      text: "Handed over two 4-bed properties in Greater Manchester on Kyle's R2R guaranteed rent model. Rent has landed without fail on the 1st of every month. I visited for an annual inspection and the properties are in better condition than when I gave them over.",
      rating: 5,
      date: "Guaranteed Rent Client",
    },
  ];

  return (
    <section className="py-20 sm:py-24 bg-white text-[#1E2420] border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs uppercase tracking-widest font-semibold text-gray-500 mb-2 block">
            CLIENT & LANDLORD FEEDBACK
          </span>
          <h2 className="text-2xl sm:text-4xl font-light uppercase tracking-tight text-[#1E2420]">
            TRUSTED BY <span className="font-semibold">CONTRACTORS & OWNERS</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="bg-[#FAFAF8] border border-gray-200/80 rounded-2xl p-6 sm:p-7 flex flex-col justify-between hover:shadow-lg transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex gap-1 text-[#cfa876]">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-[11px] text-gray-500 font-medium">
                    {rev.date}
                  </span>
                </div>

                <Quote className="w-8 h-8 text-[#E8D0B3] mb-2 opacity-50" />

                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed italic mb-6">
                  &ldquo;{rev.text}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-gray-200/60">
                <h4 className="font-bold text-sm text-gray-900">{rev.name}</h4>
                <p className="text-xs text-gray-600 font-medium">{rev.role}</p>
                <div className="flex items-center gap-1.5 mt-1 text-[11px] text-gray-500">
                  <Building className="w-3 h-3 text-[#B38F66]" />
                  <span>{rev.company}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
