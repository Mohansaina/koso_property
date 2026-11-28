"use client";

import React from "react";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";

interface FooterProps {
  onOpenBooking: () => void;
}

export default function Footer({ onOpenBooking }: FooterProps) {
  return (
    <footer id="contact" className="bg-white text-[#1E2420] pt-16 pb-24 sm:pb-16 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 sm:gap-8 items-start mb-16">
          {/* Quick Links Column (matching screenshot 9) */}
          <div className="text-left">
            <h4 className="text-xs uppercase tracking-widest font-bold text-gray-900 mb-6">
              QUICK LINKS
            </h4>
            <ul className="space-y-3 text-xs tracking-wider uppercase font-medium text-gray-600">
              <li>
                <a href="#home" className="hover:text-[#B38F66] transition-colors">
                  HOME
                </a>
              </li>
              <li>
                <a href="#who-its-for" className="hover:text-[#B38F66] transition-colors">
                  WHO IT&apos;S FOR
                </a>
              </li>
              <li>
                <a href="#accommodation" className="hover:text-[#B38F66] transition-colors">
                  ACCOMMODATION
                </a>
              </li>
              <li>
                <a href="#properties" className="hover:text-[#B38F66] transition-colors">
                  PROPERTIES & PRICING
                </a>
              </li>
              <li>
                <button
                  onClick={onOpenBooking}
                  className="hover:text-[#B38F66] transition-colors uppercase text-left"
                >
                  BOOKINGS & INQUIRIES
                </button>
              </li>
              <li>
                <a href="#landlords" className="hover:text-[#B38F66] transition-colors">
                  LANDLORDS & R2R
                </a>
              </li>
              <li>
                <a href="#location" className="hover:text-[#B38F66] transition-colors">
                  LOCATION & MANCHESTER
                </a>
              </li>
            </ul>
          </div>

          {/* Center Brand Identity (matching screenshot 9) */}
          <div className="flex flex-col items-center text-center">
            {/* Minimalist geometric line logo matching screenshot */}
            <div className="w-14 h-14 border border-[#cfa876] rounded-xl flex items-center justify-center p-2.5 bg-[#FAF7F2] mb-4 shadow-sm">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="#B38F66"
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

            <h3 className="text-2xl font-bold tracking-widest uppercase text-gray-900 mb-1">
              MKSO PROPERTIES
            </h3>
            <span className="text-xs uppercase font-semibold tracking-widest text-[#B38F66] mb-1">
              WORK-READY ACCOMMODATION
            </span>
            <span className="text-xs text-gray-500 mb-4">
              KOSO Property · MKSO Properties Limited · Manchester, UK
            </span>

            <div className="flex items-center gap-3 mt-1">
              <a
                href="https://www.instagram.com/koso_property/?hl=en#"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FAF7F2] hover:bg-[#FAF2E8] border border-gray-200 rounded-full text-xs font-medium text-gray-700 transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#B38F66"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-3.5 h-3.5"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>@koso_property</span>
                <ArrowUpRight className="w-3 h-3 text-gray-400" />
              </a>
            </div>
          </div>

          {/* Contact Infos Column (matching screenshot 9) */}
          <div className="text-left md:text-right flex flex-col md:items-end">
            <h4 className="text-xs uppercase tracking-widest font-bold text-gray-900 mb-6">
              CONTACT INFOS
            </h4>
            <div className="space-y-4 text-xs">
              <div className="flex items-start md:justify-end gap-2.5">
                <div className="order-2 md:order-1">
                  <span className="font-bold text-gray-900 block uppercase tracking-wider text-[11px]">
                    EMAIL
                  </span>
                  <a
                    href="mailto:bookings@mksoproperties.co.uk"
                    className="text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    bookings@mksoproperties.co.uk
                  </a>
                </div>
                <Mail className="w-4 h-4 text-[#B38F66] shrink-0 mt-0.5 order-1 md:order-2" />
              </div>

              <div className="flex items-start md:justify-end gap-2.5">
                <div className="order-2 md:order-1">
                  <span className="font-bold text-gray-900 block uppercase tracking-wider text-[11px]">
                    PHONE & WHATSAPP
                  </span>
                  <a
                    href="tel:+447803087150"
                    className="text-gray-600 hover:text-gray-900 transition-colors font-semibold"
                  >
                    (+44) 07803 087150
                  </a>
                </div>
                <Phone className="w-4 h-4 text-[#B38F66] shrink-0 mt-0.5 order-1 md:order-2" />
              </div>

              <div className="flex items-start md:justify-end gap-2.5">
                <div className="order-2 md:order-1">
                  <span className="font-bold text-gray-900 block uppercase tracking-wider text-[11px]">
                    LOCATION
                  </span>
                  <span className="text-gray-600">
                    Greater Manchester, United Kingdom
                  </span>
                </div>
                <MapPin className="w-4 h-4 text-[#B38F66] shrink-0 mt-0.5 order-1 md:order-2" />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar (matching screenshot 9) */}
        <div className="pt-8 border-t border-gray-100 text-center text-xs text-gray-500">
          <p>
            MKSO Properties Limited - All rights reserved. Serviced Accommodation & R2R Manchester.
          </p>
        </div>
      </div>
    </footer>
  );
}
