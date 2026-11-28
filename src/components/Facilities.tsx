"use client";

import React from "react";
import { Bed, Bath, Utensils, WashingMachine, Wifi, KeyRound, Sparkles, RefreshCw, Headset, Car } from "lucide-react";

export default function Facilities() {
  return (
    <section id="accommodation" className="py-20 sm:py-28 bg-[#1F2522] text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Horizontal Divider with Section Label matching screenshot 4 */}
        <div className="flex items-center justify-center gap-4 mb-4">
          <div className="h-px bg-white/20 w-16 sm:w-32" />
          <span className="text-xs uppercase tracking-widest font-semibold text-[#E8D0B3]">
            CONTRACTOR & CORPORATE ACCOMMODATION
          </span>
          <div className="h-px bg-white/20 w-16 sm:w-32" />
        </div>

        {/* Headline matching screenshot 4 */}
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-light tracking-tight uppercase text-white mb-6 max-w-4xl mx-auto leading-tight">
          EVERYTHING YOU NEED FOR A <span className="font-semibold text-[#E8D0B3]">COMFORTABLE WORKING STAY</span>
        </h2>

        {/* Subhead matching screenshot 4 */}
        <div className="max-w-3xl mx-auto space-y-3 text-gray-300 text-xs sm:text-sm md:text-base font-light leading-relaxed mb-12">
          <p>
            Professionally managed accommodation designed around the needs of contractors, engineers, and working professionals in Manchester.
          </p>
          <p className="text-gray-400">
            Whether you&apos;re staying for a few nights, several weeks or longer, our properties provide practical facilities, regular cleaning, and the flexibility you need while working away from home.
          </p>
        </div>

        {/* Hero Image matching screenshot 4 luxury bedroom banner */}
        <div className="relative w-full h-64 sm:h-96 md:h-[420px] rounded-2xl overflow-hidden mb-16 shadow-2xl border border-white/10 group">
          <img
            src="https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1600&q=80"
            alt="High-spec bedroom accommodation in Manchester"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1F2522] via-transparent to-transparent opacity-80" />
          <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-center justify-between gap-4 text-left">
            <div>
              <span className="inline-block px-3 py-1 bg-[#E8D0B3] text-[#1E2420] text-xs font-bold uppercase tracking-wider rounded-md mb-1">
                Manchester Portfolio
              </span>
              <p className="text-white text-sm sm:text-base font-medium">
                Pristine, orthopaedic beds and quiet environments for restorative sleep.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#E8D0B3] bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
              <Sparkles className="w-4 h-4" />
              <span>Showroom Standard Condition</span>
            </div>
          </div>
        </div>

        {/* SECTION 1: ROOMS TO SUIT YOUR STAY (matching screenshot 5) */}
        <div className="mb-14 text-center">
          <span className="text-xs uppercase tracking-widest text-gray-400 font-semibold mb-6 block">
            ROOMS TO SUIT YOUR STAY
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl mx-auto text-left">
            <div className="bg-[#FAF2E8] text-[#1E2420] rounded-xl p-5 sm:p-6 shadow-sm flex items-start gap-4">
              <div className="p-2.5 bg-white rounded-lg shadow-xs text-[#B38F66]">
                <Bed className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-base text-gray-900 mb-1">
                  Single & Double Rooms
                </h3>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                  Comfortable, spacious rooms available across our shared properties and private houses with orthopaedic mattresses.
                </p>
              </div>
            </div>

            <div className="bg-[#FAF2E8] text-[#1E2420] rounded-xl p-5 sm:p-6 shadow-sm flex items-start gap-4">
              <div className="p-2.5 bg-white rounded-lg shadow-xs text-[#B38F66]">
                <Bath className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-base text-gray-900 mb-1">
                  Ensuite Options
                </h3>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                  Choose from properties with private ensuite bathrooms or pristine shared facilities with high-pressure power showers.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 2: PRACTICAL FACILITIES (matching screenshot 5) */}
        <div className="mb-14 text-center">
          <span className="text-xs uppercase tracking-widest text-gray-400 font-semibold mb-6 block">
            PRACTICAL FACILITIES
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl mx-auto text-left">
            <div className="bg-[#FAF2E8] text-[#1E2420] rounded-xl p-5 sm:p-6 shadow-sm flex items-start gap-4">
              <div className="p-2.5 bg-white rounded-lg shadow-xs text-[#B38F66]">
                <Utensils className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-base text-gray-900 mb-1">
                  Fully Equipped Kitchens
                </h3>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                  Cook and prepare meals without relying on eating out. Ovens, hobs, microwaves, air fryers, and fridge-freezers.
                </p>
              </div>
            </div>

            <div className="bg-[#FAF2E8] text-[#1E2420] rounded-xl p-5 sm:p-6 shadow-sm flex items-start gap-4">
              <div className="p-2.5 bg-white rounded-lg shadow-xs text-[#B38F66]">
                <WashingMachine className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-base text-gray-900 mb-1">
                  Laundry Facilities
                </h3>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                  Convenient on-site washing machines, tumble dryers, and iron facilities for longer stays without laundrette visits.
                </p>
              </div>
            </div>

            <div className="bg-[#FAF2E8] text-[#1E2420] rounded-xl p-5 sm:p-6 shadow-sm flex items-start gap-4">
              <div className="p-2.5 bg-white rounded-lg shadow-xs text-[#B38F66]">
                <Wifi className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-base text-gray-900 mb-1">
                  Fast Wi-Fi
                </h3>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                  Stay connected for work, video conferencing, entertainment, and everyday essentials with 350Mbps+ fibre.
                </p>
              </div>
            </div>

            <div className="bg-[#FAF2E8] text-[#1E2420] rounded-xl p-5 sm:p-6 shadow-sm flex items-start gap-4">
              <div className="p-2.5 bg-white rounded-lg shadow-xs text-[#B38F66]">
                <KeyRound className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-base text-gray-900 mb-1">
                  Self Check-In
                </h3>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                  Flexible digital keypad arrival without needing to coordinate key handovers with a host after late or unpredictable shifts.
                </p>
              </div>
            </div>

            <div className="bg-[#FAF2E8] text-[#1E2420] rounded-xl p-5 sm:p-6 shadow-sm flex items-start gap-4 sm:col-span-2">
              <div className="p-2.5 bg-white rounded-lg shadow-xs text-[#B38F66]">
                <Car className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-base text-gray-900 mb-1">
                  Commercial Van Parking & Tool Security
                </h3>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                  Off-street driveways, dedicated bays, and secure residential streets suitable for medium and large contractor vans.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 3: PROFESSIONALLY MANAGED (matching screenshot 6) */}
        <div className="mb-20 text-center">
          <span className="text-xs uppercase tracking-widest text-gray-400 font-semibold mb-6 block">
            PROFESSIONALLY MANAGED
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto text-left">
            <div className="bg-[#FAF2E8] text-[#1E2420] rounded-xl p-5 shadow-sm">
              <div className="p-2 bg-white rounded-lg w-fit text-[#B38F66] mb-3">
                <Sparkles className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-base text-gray-900 mb-1">
                Cleaning Every 2 Days
              </h3>
              <p className="text-xs text-gray-700 leading-relaxed">
                Our dedicated cleaning team professionally cleans communal areas every two days to keep spaces immaculate.
              </p>
            </div>

            <div className="bg-[#FAF2E8] text-[#1E2420] rounded-xl p-5 shadow-sm">
              <div className="p-2 bg-white rounded-lg w-fit text-[#B38F66] mb-3">
                <RefreshCw className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-base text-gray-900 mb-1">
                Weekly Linen Changes
              </h3>
              <p className="text-xs text-gray-700 leading-relaxed">
                Long-term guests receive fresh hotel-grade linen, duvet sets, and plush towels every week.
              </p>
            </div>

            <div className="bg-[#FAF2E8] text-[#1E2420] rounded-xl p-5 shadow-sm sm:col-span-2 lg:col-span-1">
              <div className="p-2 bg-white rounded-lg w-fit text-[#B38F66] mb-3">
                <Headset className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-base text-gray-900 mb-1">
                Responsive Support
              </h3>
              <p className="text-xs text-gray-700 leading-relaxed">
                Our team is available throughout your stay should you need maintenance assistance or schedule extensions.
              </p>
            </div>
          </div>
        </div>

        {/* BUILT AROUND WORKING LIFE (matching screenshot 6 & 7) */}
        <div className="pt-10 border-t border-white/10">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px bg-white/20 w-12 sm:w-24" />
            <span className="text-xl sm:text-3xl font-light uppercase tracking-wide text-white">
              BUILT AROUND <span className="font-semibold text-[#E8D0B3]">WORKING LIFE</span>
            </span>
            <div className="h-px bg-white/20 w-12 sm:w-24" />
          </div>

          <p className="text-gray-300 text-xs sm:text-sm md:text-base max-w-3xl mx-auto leading-relaxed mb-10">
            Early starts. Long shifts. Extended stays. We understand that contractors need accommodation that works around their schedule — not the other way around. That&apos;s why MKSO Properties focuses on clean, comfortable, and professionally managed accommodation for people working away from home.
          </p>

          <div className="mb-6">
            <span className="text-xs sm:text-sm uppercase tracking-widest font-semibold text-[#E8D0B3] block mb-2">
              PROFESSIONALLY CLEANED. REGULARLY MAINTAINED
            </span>
            <p className="text-xs sm:text-sm text-gray-400 max-w-xl mx-auto">
              Our dedicated cleaning team keeps communal areas clean every two days, with weekly linen changes for long-term guests.
            </p>
          </div>

          {/* Photo of professional cleaning staff (matching screenshot 7) */}
          <div className="relative w-full max-w-3xl mx-auto h-60 sm:h-80 rounded-2xl overflow-hidden shadow-2xl border border-white/10">
            <img
              src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=80"
              alt="Professional housekeeping and cleaning team in Manchester"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/20" />
            <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-lg text-[11px] text-gray-200">
              ✓ Deep sanitization · Regular touchpoint inspection · 100% spotless standard
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
