"use client";

import React, { useState, useEffect } from "react";
import { Phone, MessageCircle, Search, Calendar, Users, MapPin } from "lucide-react";

interface HeroProps {
  onSearch: (area: string, checkIn: string, checkOut: string, guests: string) => void;
  onOpenBooking: () => void;
}

export default function Hero({ onSearch, onOpenBooking }: HeroProps) {
  const [selectedArea, setSelectedArea] = useState("All");
  const [checkIn, setCheckIn] = useState("2026-11-28");
  const [checkOut, setCheckOut] = useState("2026-12-05");
  const [guests, setGuests] = useState("1 Guest");

  useEffect(() => {
    try {
      const now = new Date();
      const todayStr = now.toISOString().split("T")[0];
      const nextWeekStr = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0];
      setCheckIn(todayStr);
      setCheckOut(nextWeekStr);
    } catch {}
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(selectedArea, checkIn, checkOut, guests);
    // Smooth scroll down to properties
    const element = document.getElementById("properties");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const whatsappMessage = encodeURIComponent(
    `Hi Kyle, I'm checking availability for accommodation in Manchester for ${guests} from ${checkIn} to ${checkOut} (Location: ${selectedArea}).`
  );

  return (
    <section
      id="home"
      className="relative min-h-[92vh] lg:min-h-screen flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 bg-[#181D1A] overflow-hidden"
    >
      {/* Background Image with Dark Vignette Overlay matching screenshot aesthetic */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-700 opacity-40 scale-105"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2000&q=80')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#181D1A]/90 via-[#181D1A]/75 to-[#181D1A]" />

      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
        {/* Subtitle tag matching screenshot: SHORT AND LONG STAYS · WEEKLY RATES · BILLS INCLUDED */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/15 text-[#E8D0B3] text-xs sm:text-sm tracking-widest uppercase font-medium mb-6">
          <span>SHORT AND LONG STAYS</span>
          <span className="w-1 h-1 rounded-full bg-[#E8D0B3]" />
          <span>WEEKLY RATES</span>
          <span className="w-1 h-1 rounded-full bg-[#E8D0B3]" />
          <span>BILLS INCLUDED</span>
        </div>

        {/* Headline matching screenshot layout */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-white uppercase max-w-4xl leading-[1.1] mb-6">
          WORK-READY ACCOMMODATION IN{" "}
          <span className="font-semibold text-[#E8D0B3] block sm:inline">
            MANCHESTER
          </span>
        </h1>

        {/* Subhead matching screenshot */}
        <p className="text-base sm:text-lg md:text-xl text-gray-300 font-light max-w-2xl mb-8 leading-relaxed">
          Quiet, fully furnished rooms and serviced apartments for contractors,
          engineers, project workers, and corporate teams across Greater Manchester.
        </p>

        {/* Call to Actions matching screenshot: [Call Now] and [Check Availability on WhatsApp] */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-12 sm:mb-16 w-full sm:w-auto">
          <a
            href="tel:+447803087150"
            className="w-full sm:w-auto px-8 py-3.5 bg-[#E8D0B3] hover:bg-[#dec19e] text-[#1E2420] text-sm font-semibold rounded-full shadow-lg transition-all transform hover:-translate-y-0.5 active:translate-y-0 text-center flex items-center justify-center gap-2"
          >
            <Phone className="w-4 h-4 text-[#1E2420]" />
            <span>Call Now</span>
          </a>

          <a
            href={`https://wa.me/447803087150?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-7 py-3.5 bg-transparent hover:bg-white/10 text-white text-sm font-medium border border-white/30 hover:border-white/60 rounded-full transition-all text-center flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4 text-[#25D366]" />
            <span>Check Availability on WhatsApp</span>
          </a>
        </div>

        {/* Booking / Search Bar (Exactly matching screenshot 1 layout) */}
        <form
          onSubmit={handleSearchSubmit}
          className="w-full max-w-4xl bg-white/95 backdrop-blur-md p-3 sm:p-4 rounded-2xl sm:rounded-xl shadow-2xl border border-white/20 text-[#1E2420]"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-center">
            {/* Location dropdown */}
            <div className="relative text-left">
              <label className="block text-[10px] uppercase font-bold tracking-wider text-gray-500 mb-1 flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#cfa876]" />
                Location / Area
              </label>
              <select
                value={selectedArea}
                onChange={(e) => setSelectedArea(e.target.value)}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm font-medium text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#cfa876]"
              >
                <option value="All">All Manchester</option>
                <option value="Salford Quays">Salford Quays / MediaCity</option>
                <option value="Trafford">Trafford Park & Industrial</option>
                <option value="City Centre">City Centre / Deansgate</option>
                <option value="South Manchester">South MCR & Airport</option>
                <option value="East Manchester">East MCR & Etihad</option>
              </select>
            </div>

            {/* Check-in date */}
            <div className="relative text-left">
              <label className="block text-[10px] uppercase font-bold tracking-wider text-gray-500 mb-1 flex items-center gap-1">
                <Calendar className="w-3 h-3 text-[#cfa876]" />
                Check-in
              </label>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm font-medium text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#cfa876]"
              />
            </div>

            {/* Check-out date */}
            <div className="relative text-left">
              <label className="block text-[10px] uppercase font-bold tracking-wider text-gray-500 mb-1 flex items-center gap-1">
                <Calendar className="w-3 h-3 text-[#cfa876]" />
                Check-out
              </label>
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm font-medium text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#cfa876]"
              />
            </div>

            {/* Guests selector */}
            <div className="relative text-left">
              <label className="block text-[10px] uppercase font-bold tracking-wider text-gray-500 mb-1 flex items-center gap-1">
                <Users className="w-3 h-3 text-[#cfa876]" />
                Occupancy
              </label>
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm font-medium text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#cfa876]"
              >
                <option value="1 Guest">1 Guest</option>
                <option value="2 Guests">2 Guests</option>
                <option value="3-4 Guests">3-4 Guests</option>
                <option value="Team 5+ Guests">Team 5+ Guests</option>
              </select>
            </div>

            {/* Search Button matching beige pill in screenshot */}
            <div className="pt-2 sm:pt-4 lg:pt-0">
              <button
                type="submit"
                className="w-full py-2.5 px-6 bg-[#E8D0B3] hover:bg-[#d8be9e] text-[#1E2420] text-sm font-bold tracking-wider uppercase rounded-lg shadow-md transition-all flex items-center justify-center gap-2"
              >
                <Search className="w-4 h-4" />
                <span>Search</span>
              </button>
            </div>
          </div>
        </form>

        {/* Quick Highlights Under Search */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs text-gray-300 font-light max-w-3xl">
          <div className="flex items-center justify-center gap-1.5">
            <span className="text-[#E8D0B3]">✓</span>
            <span>Commercial Van Parking</span>
          </div>
          <div className="flex items-center justify-center gap-1.5">
            <span className="text-[#E8D0B3]">✓</span>
            <span>Flexible Weekly Invoicing</span>
          </div>
          <div className="flex items-center justify-center gap-1.5">
            <span className="text-[#E8D0B3]">✓</span>
            <span>Regular Cleaning Included</span>
          </div>
          <div className="flex items-center justify-center gap-1.5">
            <span className="text-[#E8D0B3]">✓</span>
            <span>Direct With Kyle & Team</span>
          </div>
        </div>
      </div>
    </section>
  );
}
