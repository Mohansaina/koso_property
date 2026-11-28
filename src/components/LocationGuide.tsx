"use client";

import React, { useState } from "react";
import { MapPin, Navigation, Car, Clock, Building2, Train } from "lucide-react";

export default function LocationGuide() {
  const hubs = [
    {
      name: "Salford Quays & MediaCityUK",
      tag: "Tech & Media Hub",
      distance: "8 mins from city",
      description: "Home to BBC, ITV, dock10 studios, and major commercial offices. Excellent Metrolink links and rapid M602 motorway access.",
      keyProjects: ["MediaCity Phase 2", "Regent Road Corridor", "Salford Crescent Masterplan"],
    },
    {
      name: "Trafford Park Industrial Zone",
      tag: "Contractor Epicenter",
      distance: "5 mins to M60",
      description: "Europe's largest planned industrial estate with over 1,300 businesses and 35,000 workers. Unbeatable location for heavy trades and engineering contractors.",
      keyProjects: ["Trafford Waters Regeneration", "Logistics Hub Extensions", "Industrial Upgrades"],
    },
    {
      name: "Manchester City Centre & Deansgate",
      tag: "Corporate & Financial",
      distance: "Walking distance",
      description: "Spinningfields, Castlefield, and St Peter's Square. Walking distance to major corporate HQs, legal practices, and Piccadilly & Victoria stations.",
      keyProjects: ["St Michael's Development", "Great Northern Redevelopment", "Trinity Islands"],
    },
    {
      name: "Manchester Airport & Wythenshawe Hospital",
      tag: "Aviation & Healthcare",
      distance: "12 mins to M56",
      description: "Crucial location for NHS healthcare workers, airport engineers, logistics operators, and project managers connected by the M56 and M60.",
      keyProjects: ["Manchester Airport Transformation", "Wythenshawe Hospital Campus", "Enterprise Zone"],
    },
    {
      name: "Etihad Campus & East Manchester",
      tag: "Sports & Infrastructure",
      distance: "4 mins to Co-op Live",
      description: "Surrounding the Co-op Live arena, Etihad Stadium, and East Manchester regeneration zones. Direct road access via Ashton New Road.",
      keyProjects: ["Etihad Stadium North Stand Expansion", "Co-op Live Events Operations", "Ancoats Mobility Hub"],
    },
  ];

  const [activeHubIndex, setActiveHubIndex] = useState(0);

  return (
    <section id="location" className="py-20 sm:py-28 bg-[#FAFAF8] text-[#1E2420]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest font-semibold text-gray-500 mb-2 block">
            STRATEGIC LOCATIONS
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light uppercase tracking-tight text-[#1E2420] mb-4">
            CONNECTING <span className="font-semibold">GREATER MANCHESTER</span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            Our properties are intentionally located within minutes of key industrial estates, infrastructure schemes, and major transport arteries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Interactive Hub Buttons */}
          <div className="lg:col-span-5 space-y-3">
            {hubs.map((hub, idx) => (
              <button
                key={hub.name}
                onClick={() => setActiveHubIndex(idx)}
                className={`w-full p-4 sm:p-5 rounded-2xl text-left transition-all flex items-start justify-between border ${
                  activeHubIndex === idx
                    ? "bg-[#1E2420] text-white border-[#1E2420] shadow-lg"
                    : "bg-white text-gray-800 border-gray-200 hover:border-gray-400"
                }`}
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <MapPin className={`w-4 h-4 ${activeHubIndex === idx ? "text-[#E8D0B3]" : "text-[#B38F66]"}`} />
                    <span className="font-bold text-sm sm:text-base">{hub.name}</span>
                  </div>
                  <span
                    className={`text-xs block ${
                      activeHubIndex === idx ? "text-[#E8D0B3]" : "text-gray-500"
                    }`}
                  >
                    {hub.tag} · {hub.distance}
                  </span>
                </div>
                <Navigation
                  className={`w-4 h-4 mt-1 transition-transform ${
                    activeHubIndex === idx ? "text-[#E8D0B3] translate-x-1" : "text-gray-400"
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Right: Hub Details & Travel Insights */}
          <div className="lg:col-span-7 bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-sm">
            <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-100">
              <div>
                <span className="text-xs uppercase font-bold text-[#B38F66] tracking-wider">
                  Featured Zone
                </span>
                <h3 className="text-2xl font-bold text-gray-900 mt-1">
                  {hubs[activeHubIndex].name}
                </h3>
              </div>
              <div className="px-3 py-1 bg-[#FAF2E8] text-[#1E2420] rounded-full text-xs font-semibold">
                {hubs[activeHubIndex].tag}
              </div>
            </div>

            <p className="text-sm text-gray-700 leading-relaxed mb-6">
              {hubs[activeHubIndex].description}
            </p>

            <div className="bg-[#FAFAF8] rounded-2xl p-4 sm:p-5 mb-6 border border-gray-100">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-600 mb-3 flex items-center gap-1.5">
                <Building2 className="w-4 h-4 text-[#B38F66]" />
                <span>Major Schemes & Nearby Work Sites:</span>
              </h4>
              <div className="flex flex-wrap gap-2">
                {hubs[activeHubIndex].keyProjects.map((proj, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 bg-white border border-gray-200 text-gray-800 text-xs font-medium rounded-lg shadow-2xs"
                  >
                    {proj}
                  </span>
                ))}
              </div>
            </div>

            {/* Travel matrix */}
            <div className="grid grid-cols-3 gap-3 text-center text-xs">
              <div className="p-3 bg-[#FAF7F2] rounded-xl">
                <Car className="w-4 h-4 text-[#B38F66] mx-auto mb-1" />
                <span className="font-bold text-gray-900 block">M60 / M602</span>
                <span className="text-[10px] text-gray-500">2-5 mins</span>
              </div>
              <div className="p-3 bg-[#FAF7F2] rounded-xl">
                <Train className="w-4 h-4 text-[#B38F66] mx-auto mb-1" />
                <span className="font-bold text-gray-900 block">Metrolink Tram</span>
                <span className="text-[10px] text-gray-500">3-6 mins walk</span>
              </div>
              <div className="p-3 bg-[#FAF7F2] rounded-xl">
                <Clock className="w-4 h-4 text-[#B38F66] mx-auto mb-1" />
                <span className="font-bold text-gray-900 block">City Centre</span>
                <span className="text-[10px] text-gray-500">8-12 mins</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
