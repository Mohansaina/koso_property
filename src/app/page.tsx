"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhoItsFor from "@/components/WhoItsFor";
import Facilities from "@/components/Facilities";
import Properties from "@/components/Properties";
import LandlordR2R from "@/components/LandlordR2R";
import LocationGuide from "@/components/LocationGuide";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import MobileStickyBar from "@/components/MobileStickyBar";
import BookingModal from "@/components/BookingModal";
import PropertyDetailsModal from "@/components/PropertyDetailsModal";
import { Property, PROPERTIES } from "@/data/properties";

export default function Home() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedPropertyForModal, setSelectedPropertyForModal] = useState<Property | null>(null);
  const [bookingPreselectedProperty, setBookingPreselectedProperty] = useState<Property | null>(null);
  const [preselectedCategory, setPreselectedCategory] = useState<string | null>(null);
  const [filteredArea, setFilteredArea] = useState("All");

  const handleHeroSearch = (
    area: string,
    checkIn: string,
    checkOut: string,
    guests: string
  ) => {
    setFilteredArea(area);
  };

  const handleOpenBooking = (property?: Property | null) => {
    setBookingPreselectedProperty(property || null);
    setPreselectedCategory(null);
    setIsBookingOpen(true);
  };

  const handleCategoryInquiry = (categoryTitle: string) => {
    setPreselectedCategory(categoryTitle);
    setBookingPreselectedProperty(null);
    setIsBookingOpen(true);
  };

  const handleExploreProperty = (property: Property) => {
    setSelectedPropertyForModal(property);
  };

  return (
    <main className="min-h-screen flex flex-col bg-[#FDFBF7] selection:bg-[#E2C4A2] selection:text-[#181B19]">
      {/* Top Navbar */}
      <Navbar onOpenBooking={() => handleOpenBooking(null)} />

      {/* Hero Section matching screenshot 1 */}
      <Hero
        onSearch={handleHeroSearch}
        onOpenBooking={() => handleOpenBooking(null)}
      />

      {/* Who It's For section matching screenshots 2 & 3 */}
      <WhoItsFor onSelectCategory={handleCategoryInquiry} />

      {/* Facilities & Practical Living matching screenshots 4, 5, 6, 7 */}
      <Facilities />

      {/* Properties & Stays matching screenshot 8 */}
      <Properties
        filteredArea={filteredArea}
        onExploreProperty={handleExploreProperty}
        onBookProperty={(prop) => handleOpenBooking(prop)}
      />

      {/* Landlords, R2R Guaranteed Rent & Investor Networking */}
      <LandlordR2R />

      {/* Strategic Location Guide for Manchester */}
      <LocationGuide />

      {/* Testimonials & Proof */}
      <Testimonials />

      {/* Footer matching screenshot 9 */}
      <Footer onOpenBooking={() => handleOpenBooking(null)} />

      {/* Mobile Sticky Conversion Bar */}
      <MobileStickyBar onOpenBooking={() => handleOpenBooking(null)} />

      {/* Booking / Inquiry Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        initialProperty={bookingPreselectedProperty}
        initialCategory={preselectedCategory}
      />

      {/* Property Details Inspection Modal */}
      <PropertyDetailsModal
        property={selectedPropertyForModal}
        onClose={() => setSelectedPropertyForModal(null)}
        onBookNow={(prop) => {
          setSelectedPropertyForModal(null);
          handleOpenBooking(prop);
        }}
      />
    </main>
  );
}
