"use client";

import React, { useState } from "react";
import { Property, PROPERTIES } from "@/data/properties";
import { Bed, Bath, Users, Car, Check, ArrowRight } from "lucide-react";

interface PropertiesProps {
  filteredArea: string;
  onExploreProperty: (property: Property) => void;
  onBookProperty: (property: Property) => void;
}

export default function Properties({
  filteredArea,
  onExploreProperty,
  onBookProperty,
}: PropertiesProps) {
  const [selectedFilter, setSelectedFilter] = useState(filteredArea || "All");

  // Keep in sync if prop changes
  React.useEffect(() => {
    if (filteredArea) {
      setSelectedFilter(filteredArea);
    }
  }, [filteredArea]);

  const areas = [
    { label: "All Properties", value: "All" },
    { label: "Salford Quays", value: "Salford Quays" },
    { label: "Trafford Park", value: "Trafford" },
    { label: "City Centre", value: "City Centre" },
    { label: "South MCR & Airport", value: "South Manchester" },
    { label: "East MCR & Etihad", value: "East Manchester" },
  ];

  const filteredProperties =
    selectedFilter === "All"
      ? PROPERTIES
      : PROPERTIES.filter((p) => p.area === selectedFilter);

  return (
    <section id="properties" className="py-20 sm:py-28 bg-white text-[#1E2420]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Header Label matching screenshot 8 */}
        <span className="text-xs uppercase tracking-widest font-semibold text-gray-500 mb-2 block">
          BOOK YOUR STAY
        </span>

        {/* Main Title matching screenshot 8 */}
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-light tracking-tight text-[#1E2420] uppercase mb-4 max-w-4xl mx-auto">
          CAREFULLY SELECTED PROPERTIES FOR{" "}
          <span className="font-semibold">COMFORT AND CONVENIENCE</span>
        </h2>

        <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto mb-10">
          Hand-picked contractor houses and serviced suites across Manchester with seamless motorway access, van parking, and high-speed Wi-Fi.
        </p>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {areas.map((area) => (
            <button
              key={area.value}
              onClick={() => setSelectedFilter(area.value)}
              className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all ${
                selectedFilter === area.value
                  ? "bg-[#1E2420] text-white shadow-md"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {area.label}
            </button>
          ))}
        </div>

        {/* Properties Grid matching screenshot 8 card structure */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
          {filteredProperties.map((property) => (
            <div
              key={property.id}
              className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Property Image with Badges */}
                <div className="relative h-60 w-full overflow-hidden bg-gray-100">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 bg-[#1E2420]/80 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-semibold text-white">
                    {property.type}
                  </div>
                  <div className="absolute top-3 right-3 bg-[#E8D0B3] text-[#1E2420] px-3 py-1 rounded-full text-xs font-bold shadow-md">
                    From £{property.pricePerNight}/night
                  </div>
                  <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm text-white px-2.5 py-1 rounded-md text-[10px] flex items-center gap-1.5">
                    <Car className="w-3 h-3 text-[#E8D0B3]" />
                    <span>{property.parking}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 sm:p-6">
                  {/* Title */}
                  <h3 className="font-bold text-lg text-gray-900 mb-2 leading-snug group-hover:text-[#B38F66] transition-colors">
                    {property.title}
                  </h3>

                  {/* Location */}
                  <p className="text-xs text-gray-500 mb-3 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B38F66]" />
                    <span>{property.location}</span>
                  </p>

                  {/* Description */}
                  <p className="text-xs text-gray-600 line-clamp-3 mb-4 leading-relaxed">
                    {property.description}
                  </p>

                  {/* Key Specs */}
                  <div className="grid grid-cols-3 gap-2 py-3 border-y border-gray-100 text-[11px] text-gray-700 font-medium mb-4">
                    <div className="flex items-center gap-1.5">
                      <Bed className="w-3.5 h-3.5 text-[#B38F66]" />
                      <span>{property.bedrooms} Bed{property.bedrooms > 1 ? "s" : ""}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Bath className="w-3.5 h-3.5 text-[#B38F66]" />
                      <span>{property.bathrooms} Bath{property.bathrooms > 1 ? "s" : ""}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-[#B38F66]" />
                      <span>Up to {property.maxGuests}</span>
                    </div>
                  </div>

                  {/* Quick Features List */}
                  <div className="space-y-1 mb-2">
                    {property.features.slice(0, 3).map((feat, i) => (
                      <div key={i} className="flex items-center gap-1.5 text-xs text-gray-600">
                        <Check className="w-3.5 h-3.5 text-[#B38F66] shrink-0" />
                        <span className="truncate">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons matching screenshot 8: [Explore Property] & [Book Your Stay] */}
              <div className="p-5 sm:p-6 pt-0 grid grid-cols-2 gap-3">
                <button
                  onClick={() => onExploreProperty(property)}
                  className="py-2.5 px-3 bg-[#E8D0B3] hover:bg-[#d8be9e] text-[#1E2420] text-xs font-bold uppercase tracking-wider rounded-lg transition-all text-center flex items-center justify-center gap-1 shadow-xs"
                >
                  <span>Explore</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => onBookProperty(property)}
                  className="py-2.5 px-3 border border-gray-300 hover:border-gray-900 text-gray-800 hover:text-gray-900 text-xs font-semibold uppercase tracking-wider rounded-lg transition-all text-center"
                >
                  Book Stay
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Group Booking Callout */}
        <div className="mt-14 bg-[#FAF7F2] border border-[#E8D0B3]/50 rounded-2xl p-6 sm:p-8 max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-left">
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">
              Need accommodation for a large team or long-term contract?
            </h3>
            <p className="text-xs sm:text-sm text-gray-600">
              We arrange bespoke multi-property bookings, weekly VAT invoicing, and contractor discounts across Manchester.
            </p>
          </div>
          <a
            href="https://wa.me/447803087150?text=Hi%20Kyle,%20I'd%20like%20a%20corporate%20group%20quote%20for%20our%20workforce%20in%20Manchester."
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 px-6 py-3 bg-[#1E2420] text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-black transition-all shadow-md"
          >
            Request Corporate Quote
          </a>
        </div>
      </div>
    </section>
  );
}
