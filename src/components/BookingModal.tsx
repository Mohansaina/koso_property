"use client";

import React, { useState, useEffect } from "react";
import { X, Calendar, Users, MapPin, MessageCircle, Phone, CheckCircle2, Shield } from "lucide-react";
import { Property, PROPERTIES } from "@/data/properties";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProperty?: Property | null;
  initialCategory?: string | null;
}

export default function BookingModal({
  isOpen,
  onClose,
  initialProperty,
  initialCategory,
}: BookingModalProps) {
  const [selectedPropertyId, setSelectedPropertyId] = useState(
    initialProperty ? initialProperty.id : PROPERTIES[0].id
  );

  const [checkIn, setCheckIn] = useState("2026-11-28");
  const [checkOut, setCheckOut] = useState("2026-12-05");

  useEffect(() => {
    try {
      const now = new Date();
      const todayStr = now.toISOString().split("T")[0];
      const nextWeekStr = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0];
      setCheckIn(todayStr);
      setCheckOut(nextWeekStr);
    } catch {}
  }, []);
  const [guestCount, setGuestCount] = useState("1 Guest");
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState(
    initialCategory ? `Interested in ${initialCategory}` : ""
  );
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const currentProperty =
    PROPERTIES.find((p) => p.id === selectedPropertyId) || PROPERTIES[0];

  // Calculate nights
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const nights = Math.max(1, Math.round((end.getTime() - start.getTime()) / (1000 * 3600 * 24)));
  const estimatedCost = nights * currentProperty.pricePerNight;

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const whatsappMessage = encodeURIComponent(
    `Hi Kyle (MKSO Properties), I would like to inquire about booking:
Property: ${currentProperty.title}
Dates: ${checkIn} to ${checkOut} (${nights} nights)
Occupancy: ${guestCount}
Name: ${fullName || "Guest"}
Company: ${companyName || "N/A"}
Phone: ${phone || "N/A"}
Notes: ${notes || "None"}`
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative my-auto max-h-[92vh] overflow-y-auto text-[#1E2420]">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100 transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {isSubmitted ? (
          <div className="py-10 text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900">
              Booking Inquiry Received!
            </h3>
            <p className="text-sm text-gray-600 max-w-md mx-auto">
              Thank you {fullName || "for reaching out"}. Kyle and the MKSO team will review room availability for <strong>{currentProperty.title}</strong> and contact you directly within 30 minutes.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={`https://wa.me/447803087150?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-bold uppercase tracking-wider rounded-xl inline-flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Confirm Instantly via WhatsApp</span>
              </a>
              <button
                onClick={onClose}
                className="px-5 py-3 border border-gray-300 text-gray-700 text-xs font-semibold rounded-xl"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#B38F66]">
                MKSO PROPERTIES · DIRECT BOOKING & INQUIRY
              </span>
              <h2 className="text-2xl font-bold text-gray-900 mt-0.5">
                Reserve / Check Availability
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                Flexible terms · Weekly corporate discounts · No hidden fees · All bills included
              </p>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-4">
              {/* Select Property */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#B38F66]" />
                  Selected Property
                </label>
                <select
                  value={selectedPropertyId}
                  onChange={(e) => setSelectedPropertyId(e.target.value)}
                  className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#cfa876]"
                >
                  {PROPERTIES.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title} (£{p.pricePerNight}/night) - {p.area}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date pickers */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#B38F66]" />
                    Check-in Date
                  </label>
                  <input
                    type="date"
                    required
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-[#B38F66]" />
                    Check-out Date
                  </label>
                  <input
                    type="date"
                    required
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium"
                  />
                </div>
              </div>

              {/* Guests */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1 flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-[#B38F66]" />
                  Number of Guests / Workers
                </label>
                <select
                  value={guestCount}
                  onChange={(e) => setGuestCount(e.target.value)}
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm font-medium"
                >
                  <option value="1 Guest">1 Guest</option>
                  <option value="2 Guests">2 Guests</option>
                  <option value="3-4 Guests">3-4 Guests</option>
                  <option value="Team 5+ Guests">Team 5+ Guests (Full House / Crew)</option>
                </select>
              </div>

              {/* Guest / Company Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. John Smith"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Company / Contractor Firm
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Balfour Beatty / Self-employed"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 07800 123456"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. john@contractors.co.uk"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Additional Notes / Specific Van Parking Needs
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Need 2 long-wheelbase van parking spaces, weekly invoices..."
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm"
                />
              </div>

              {/* Estimate summary */}
              <div className="p-3.5 bg-[#FAF7F2] rounded-xl border border-[#E8D0B3]/60 flex items-center justify-between text-xs sm:text-sm">
                <div>
                  <span className="font-semibold text-gray-900 block">
                    Estimated Total ({nights} Nights)
                  </span>
                  <span className="text-[11px] text-gray-500">
                    £{currentProperty.pricePerNight}/night · All utilities & cleaning included
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-lg font-bold text-[#B38F66]">
                    £{estimatedCost}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3 pt-3">
                <button
                  type="submit"
                  className="flex-1 py-3.5 bg-[#E8D0B3] hover:bg-[#d8be9e] text-[#1E2420] text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md text-center"
                >
                  Send Booking Request
                </button>

                <a
                  href={`https://wa.me/447803087150?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3.5 bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Kyle</span>
                </a>
              </div>

              <div className="flex items-center justify-center gap-2 text-[11px] text-gray-500 pt-1">
                <Shield className="w-3.5 h-3.5 text-[#B38F66]" />
                <span>Zero booking fees · Flexible weekly cancellation terms</span>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
