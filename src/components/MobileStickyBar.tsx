"use client";

import React from "react";
import { Phone, MessageCircle, Calendar } from "lucide-react";

interface MobileStickyBarProps {
  onOpenBooking: () => void;
}

export default function MobileStickyBar({ onOpenBooking }: MobileStickyBarProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#181D1A]/95 backdrop-blur-md border-t border-white/10 p-2 sm:hidden shadow-2xl">
      <div className="grid grid-cols-3 gap-2">
        <a
          href="tel:+447803087150"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-white/10 text-white active:bg-white/20 transition-colors"
        >
          <Phone className="w-4 h-4 text-[#E8D0B3] mb-0.5" />
          <span className="text-[10px] font-semibold tracking-wider uppercase">Call</span>
        </a>

        <a
          href="https://wa.me/447803087150?text=Hi%20Kyle,%20I'm%20inquiring%20about%20availability%20for%20serviced%20accommodation%20in%20Manchester."
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-[#25D366]/20 border border-[#25D366]/30 text-[#25D366] active:bg-[#25D366]/30 transition-colors"
        >
          <MessageCircle className="w-4 h-4 mb-0.5" />
          <span className="text-[10px] font-semibold tracking-wider uppercase">WhatsApp</span>
        </a>

        <button
          onClick={onOpenBooking}
          className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-[#E8D0B3] text-[#1E2420] active:bg-[#d8be9e] transition-colors shadow-sm"
        >
          <Calendar className="w-4 h-4 mb-0.5" />
          <span className="text-[10px] font-bold tracking-wider uppercase">Book Stay</span>
        </button>
      </div>
    </div>
  );
}
