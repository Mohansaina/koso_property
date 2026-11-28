"use client";

import React, { useState } from "react";
import { X, Bed, Bath, Users, Car, Check, Calendar, MapPin, ChevronLeft, ChevronRight } from "lucide-react";
import { Property } from "@/data/properties";

interface PropertyDetailsModalProps {
  property: Property | null;
  onClose: () => void;
  onBookNow: (property: Property) => void;
}

export default function PropertyDetailsModal({
  property,
  onClose,
  onBookNow,
}: PropertyDetailsModalProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  if (!property) return null;

  const images = property.gallery && property.gallery.length > 0 ? property.gallery : [property.image];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-3xl w-full p-5 sm:p-8 shadow-2xl relative my-auto max-h-[94vh] overflow-y-auto text-[#1E2420]">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 text-gray-500 hover:text-gray-900 rounded-full bg-white/80 backdrop-blur-sm hover:bg-gray-100 transition-colors shadow-sm"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Gallery Carousel */}
        <div className="relative h-64 sm:h-80 w-full rounded-2xl overflow-hidden mb-6 bg-gray-100">
          <img
            src={images[activeImageIndex]}
            alt={property.title}
            className="w-full h-full object-cover transition-all duration-300"
          />

          {images.length > 1 && (
            <>
              <button
                onClick={() =>
                  setActiveImageIndex((prev) =>
                    prev === 0 ? images.length - 1 : prev - 1
                  )
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white hover:bg-black/75 transition-colors"
                aria-label="Previous photo"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() =>
                  setActiveImageIndex((prev) =>
                    prev === images.length - 1 ? 0 : prev + 1
                  )
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white hover:bg-black/75 transition-colors"
                aria-label="Next photo"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                {images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImageIndex(i)}
                    className={`w-2.5 h-2.5 rounded-full transition-all ${
                      activeImageIndex === i ? "bg-[#E8D0B3] scale-125" : "bg-white/60"
                    }`}
                  />
                ))}
              </div>
            </>
          )}

          <div className="absolute top-3 left-3 bg-[#1E2420]/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-white">
            {property.type}
          </div>
        </div>

        {/* Title & Price Header */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4 pb-4 border-b border-gray-100">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 leading-snug">
              {property.title}
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-1 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#B38F66]" />
              <span>{property.location}</span>
            </p>
          </div>
          <div className="text-left sm:text-right shrink-0">
            <span className="text-2xl font-extrabold text-[#B38F66]">
              £{property.pricePerNight}
            </span>
            <span className="text-xs text-gray-500 block">/ night (bills included)</span>
            <span className="text-[11px] text-emerald-700 font-semibold">
              Weekly rate: £{property.pricePerWeek}/wk
            </span>
          </div>
        </div>

        {/* Key Specs Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-3 px-4 bg-[#FAF7F2] rounded-xl text-xs text-gray-800 font-medium mb-6">
          <div className="flex items-center gap-2">
            <Bed className="w-4 h-4 text-[#B38F66]" />
            <span>{property.bedrooms} Bedroom{property.bedrooms > 1 ? "s" : ""}</span>
          </div>
          <div className="flex items-center gap-2">
            <Bath className="w-4 h-4 text-[#B38F66]" />
            <span>{property.bathrooms} Bathroom{property.bathrooms > 1 ? "s" : ""}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-[#B38F66]" />
            <span>Up to {property.maxGuests} Guests</span>
          </div>
          <div className="flex items-center gap-2">
            <Car className="w-4 h-4 text-[#B38F66]" />
            <span className="truncate">{property.parking}</span>
          </div>
        </div>

        {/* Description */}
        <div className="mb-6">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-800 mb-2">
            About This Property
          </h3>
          <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
            {property.description}
          </p>
        </div>

        {/* Facilities & Amenities */}
        <div className="mb-6">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-800 mb-2">
            Key Amenities Included
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-700">
            {property.features.map((feat, i) => (
              <div key={i} className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#cfa876] shrink-0" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Proximity to Work Sites */}
        {property.distanceToKeySites && property.distanceToKeySites.length > 0 && (
          <div className="mb-6 bg-gray-50 p-4 rounded-xl border border-gray-100">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
              Proximity to Manchester Work Hubs
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
              {property.distanceToKeySites.map((site, i) => (
                <div key={i} className="bg-white p-2.5 rounded-lg border border-gray-100">
                  <span className="font-bold text-gray-900 block truncate">{site.name}</span>
                  <span className="text-[11px] text-[#B38F66] font-semibold">{site.time}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            onClick={() => {
              onClose();
              onBookNow(property);
            }}
            className="flex-1 py-3.5 bg-[#E8D0B3] hover:bg-[#d8be9e] text-[#1E2420] text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md text-center flex items-center justify-center gap-2"
          >
            <Calendar className="w-4 h-4" />
            <span>Book This Property</span>
          </button>
          <a
            href={`https://wa.me/447803087150?text=Hi%20Kyle,%20I'm%20inquiring%20about%20booking%20${encodeURIComponent(
              property.title
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 border border-gray-300 text-gray-800 text-xs font-semibold uppercase tracking-wider rounded-xl hover:bg-gray-50 transition-all text-center"
          >
            Ask Questions on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
