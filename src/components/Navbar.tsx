"use client";

import React, { useState, useEffect } from "react";
import { Phone, MessageCircle, Menu, X, ArrowUpRight } from "lucide-react";

interface NavbarProps {
  onOpenBooking: (propertyTitle?: string) => void;
}

export default function Navbar({ onOpenBooking }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "HOME", href: "#home" },
    { label: "WHO IT'S FOR", href: "#who-its-for" },
    { label: "ACCOMMODATION", href: "#accommodation" },
    { label: "PROPERTIES", href: "#properties" },
    { label: "LANDLORDS & R2R", href: "#landlords" },
    { label: "LOCATION", href: "#location" },
    { label: "CONTACT", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#181D1A]/95 backdrop-blur-md shadow-lg border-b border-white/10 py-3"
          : "bg-gradient-to-b from-[#181D1A]/90 via-[#181D1A]/60 to-transparent py-4 sm:py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo matching reference geometric line logo */}
        <a href="#home" className="flex items-center gap-3 group">
          <div className="w-9 h-9 sm:w-10 sm:h-10 border border-[#E2C4A2] rounded-md flex items-center justify-center relative p-1.5 bg-[#1F2521] shadow-inner transition-transform group-hover:scale-105">
            {/* Minimalist architectural outline */}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="#E2C4A2"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-full h-full"
            >
              <path d="M3 10l9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10z" />
              <path d="M9 21V11h6v10" />
              <line x1="9" y1="11" x2="15" y2="11" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="text-white font-bold tracking-widest text-base sm:text-lg uppercase">
              MKSO PROPERTIES
            </span>
            <span className="text-[#E2C4A2] text-[10px] tracking-wider uppercase font-medium">
              KOSO PROPERTY · MANCHESTER
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs xl:text-sm tracking-wider uppercase text-gray-200 hover:text-[#E2C4A2] transition-colors font-medium"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center space-x-3">
          <a
            href="tel:+447803087150"
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-white/90 hover:text-white border border-white/20 rounded-full hover:border-[#E2C4A2] transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#E2C4A2]" />
            <span>07803 087150</span>
          </a>
          <button
            onClick={() => onOpenBooking()}
            className="px-5 py-2.5 bg-[#E8D0B3] hover:bg-[#d8be9e] text-[#1E2420] text-xs font-semibold tracking-wider uppercase rounded-full shadow-md transition-all transform hover:-translate-y-0.5 active:translate-y-0"
          >
            Book Now
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            onClick={() => onOpenBooking()}
            className="px-3 py-1.5 bg-[#E8D0B3] text-[#1E2420] text-xs font-bold rounded-full"
          >
            Book
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="p-2 rounded-lg text-white hover:text-[#E2C4A2] hover:bg-white/10 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#1A201C] border-b border-white/10 px-5 pt-4 pb-6 space-y-3 animate-fade-in shadow-2xl">
          <div className="flex flex-col space-y-3 divide-y divide-white/5">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="pt-2 text-sm uppercase tracking-wider text-gray-200 hover:text-[#E2C4A2] font-medium flex items-center justify-between"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#E2C4A2]/70" />
              </a>
            ))}
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-col gap-2.5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full py-3 bg-[#E8D0B3] text-[#1E2420] text-sm font-bold tracking-wider uppercase rounded-lg text-center"
            >
              Book Your Stay
            </button>
            <div className="grid grid-cols-2 gap-2">
              <a
                href="tel:+447803087150"
                className="flex items-center justify-center gap-2 py-2.5 bg-white/10 text-white text-xs font-medium rounded-lg"
              >
                <Phone className="w-4 h-4 text-[#E2C4A2]" />
                <span>Call Us</span>
              </a>
              <a
                href="https://wa.me/447803087150?text=Hi%20Kyle,%20I'm%20inquiring%20about%20MKSO%20Properties%20serviced%20accommodation%20in%20Manchester."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-2.5 bg-[#25D366]/20 text-[#25D366] text-xs font-medium rounded-lg border border-[#25D366]/30"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
