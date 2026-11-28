"use client";

import React, { useState } from "react";
import { ShieldCheck, TrendingUp, HandCoins, Sparkles, Clock, ArrowUpRight, CheckCircle2 } from "lucide-react";

export default function LandlordR2R() {
  const [propertyType, setPropertyType] = useState<"2bed" | "3bed" | "4bed" | "5bed">("3bed");
  const [currentRent, setCurrentRent] = useState(1300);

  // Calculate guaranteed rent benefit vs traditional AST with voids & fees
  const annualGrossAST = currentRent * 12;
  const agentFees12Percent = annualGrossAST * 0.12;
  const voidWeeksCost = (currentRent / 4) * 4; // 1 month average void
  const netAST = annualGrossAST - agentFees12Percent - voidWeeksCost;

  // MKSO Guaranteed Rent (guaranteed monthly on time, 0% fees, 0 voids)
  const guaranteedAnnual = annualGrossAST;
  const landlordExtraEarnings = Math.max(0, guaranteedAnnual - netAST);

  return (
    <section id="landlords" className="py-20 sm:py-28 bg-[#181D1A] text-white relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#cfa876]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#cfa876]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-[#E8D0B3] text-xs font-semibold tracking-wider uppercase mb-3">
            <ShieldCheck className="w-4 h-4 text-[#E8D0B3]" />
            <span>FOR LANDLORDS & PROPERTY INVESTORS</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light uppercase tracking-tight text-white mb-4">
            GUARANTEED RENT & <span className="font-semibold text-[#E8D0B3]">R2R SOLUTIONS</span>
          </h2>

          <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
            Hands-off property management in Manchester. We take on your property, guarantee your monthly rent for 3 to 5 years, and look after it like our own.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <div className="bg-[#242C27] border border-white/10 rounded-2xl p-6 hover:border-[#E8D0B3]/50 transition-all">
            <div className="w-12 h-12 rounded-xl bg-[#FAF2E8] text-[#1E2420] flex items-center justify-center mb-4">
              <HandCoins className="w-6 h-6 text-[#B38F66]" />
            </div>
            <h3 className="font-bold text-lg text-white mb-2">Guaranteed Rent</h3>
            <p className="text-xs text-gray-300 leading-relaxed">
              Paid directly to your bank account on the exact same date every month, regardless of occupancy or guest status.
            </p>
          </div>

          <div className="bg-[#242C27] border border-white/10 rounded-2xl p-6 hover:border-[#E8D0B3]/50 transition-all">
            <div className="w-12 h-12 rounded-xl bg-[#FAF2E8] text-[#1E2420] flex items-center justify-center mb-4">
              <Clock className="w-6 h-6 text-[#B38F66]" />
            </div>
            <h3 className="font-bold text-lg text-white mb-2">Zero Void Periods</h3>
            <p className="text-xs text-gray-300 leading-relaxed">
              No more losing thousands between tenancies. You receive 12 unbroken rent payments every single year for 3–5 years.
            </p>
          </div>

          <div className="bg-[#242C27] border border-white/10 rounded-2xl p-6 hover:border-[#E8D0B3]/50 transition-all">
            <div className="w-12 h-12 rounded-xl bg-[#FAF2E8] text-[#1E2420] flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6 text-[#B38F66]" />
            </div>
            <h3 className="font-bold text-lg text-white mb-2">Showroom Cleaned</h3>
            <p className="text-xs text-gray-300 leading-relaxed">
              Cleaned professionally every 2 days. Minor maintenance taken care of with zero hassle to you.
            </p>
          </div>

          <div className="bg-[#242C27] border border-white/10 rounded-2xl p-6 hover:border-[#E8D0B3]/50 transition-all">
            <div className="w-12 h-12 rounded-xl bg-[#FAF2E8] text-[#1E2420] flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6 text-[#B38F66]" />
            </div>
            <h3 className="font-bold text-lg text-white mb-2">£0 Management Fees</h3>
            <p className="text-xs text-gray-300 leading-relaxed">
              No 12-15% letting agent commissions, no inventory fees, and no renewal charges. 100% of agreed rent is yours.
            </p>
          </div>
        </div>

        {/* Interactive Guaranteed Rent Calculator */}
        <div className="bg-[#232B26] border border-white/15 rounded-3xl p-6 sm:p-10 mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="text-xs font-bold uppercase tracking-widest text-[#E8D0B3] mb-2 block">
                INTERACTIVE COMPARISON
              </span>
              <h3 className="text-2xl sm:text-3xl font-light uppercase text-white mb-4">
                Calculate Your True Net Income
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 mb-6 leading-relaxed">
                Traditional letting agents charge 10–15% in fees, plus void periods between tenants and tenant wear-and-tear. With MKSO Properties R2R, your income is guaranteed 100%.
              </p>

              {/* Slider for Rent */}
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs text-gray-300 mb-2 font-medium">
                    <span>Target Monthly Rental Value:</span>
                    <span className="text-[#E8D0B3] text-base font-bold">£{currentRent} / month</span>
                  </div>
                  <input
                    type="range"
                    min="800"
                    max="3500"
                    step="50"
                    value={currentRent}
                    onChange={(e) => setCurrentRent(Number(e.target.value))}
                    className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-[#cfa876]"
                  />
                  <div className="flex justify-between text-[10px] text-gray-500 mt-1">
                    <span>£800</span>
                    <span>£2,000</span>
                    <span>£3,500</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs pt-2">
                  <div className="bg-[#1A201C] p-3 rounded-xl border border-white/5">
                    <span className="text-gray-400 block mb-1">Standard Agent Net:</span>
                    <span className="text-base font-bold text-gray-200">
                      £{Math.round(netAST).toLocaleString()}{" "}
                      <span className="text-[10px] text-red-400 font-normal">(-£{Math.round(agentFees12Percent + voidWeeksCost)} in fees & voids)</span>
                    </span>
                  </div>
                  <div className="bg-[#1A201C] p-3 rounded-xl border border-[#cfa876]/30">
                    <span className="text-[#E8D0B3] block mb-1">MKSO Guaranteed Net:</span>
                    <span className="text-base font-bold text-[#E8D0B3]">
                      £{guaranteedAnnual.toLocaleString()}{" "}
                      <span className="text-[10px] text-emerald-400 font-normal">(100% Guaranteed)</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Result Card */}
            <div className="lg:col-span-5 bg-gradient-to-br from-[#1C221E] to-[#27302A] p-6 sm:p-8 rounded-2xl border border-[#E8D0B3]/30 text-center flex flex-col justify-between shadow-xl">
              <div>
                <span className="text-xs uppercase tracking-wider text-gray-400 block mb-2">
                  Estimated Landlord Benefit
                </span>
                <div className="text-4xl sm:text-5xl font-extrabold text-[#E8D0B3] mb-2">
                  +£{Math.round(landlordExtraEarnings).toLocaleString()}
                </div>
                <span className="text-xs text-gray-300 block mb-4">
                  Average yearly gain + 0 hours spent dealing with tenant issues
                </span>
                <div className="space-y-2 text-left text-xs text-gray-300 py-3 border-t border-white/10">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#cfa876] shrink-0" />
                    <span>3 to 5 Year Long-Term Lease Agreement</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#cfa876] shrink-0" />
                    <span>Zero tenant callouts for lightbulbs or blockages</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#cfa876] shrink-0" />
                    <span>Full internal upkeep & cosmetic refresh</span>
                  </div>
                </div>
              </div>

              <a
                href="https://wa.me/447803087150?text=Hi%20Kyle,%20I'm%20a%20landlord%20in%20Manchester%20interested%20in%20guaranteed%20rent%20and%20R2R."
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 w-full py-3.5 bg-[#E8D0B3] hover:bg-[#d8be9e] text-[#1E2420] text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md block text-center"
              >
                Discuss Your Property With Kyle
              </a>
            </div>
          </div>
        </div>

        {/* Director Profile / Let's Network & Build Wealth Section */}
        <div className="bg-[#1C221E] border border-white/10 rounded-3xl p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
            {/* Director Initials / Badge */}
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-tr from-[#cfa876] to-[#FAF2E8] p-1 flex items-center justify-center shrink-0 shadow-lg">
              <div className="w-full h-full bg-[#181D1A] rounded-xl flex flex-col items-center justify-center text-white">
                <span className="text-xl sm:text-2xl font-black text-[#E8D0B3]">KS</span>
                <span className="text-[9px] uppercase tracking-wider text-gray-400">Director</span>
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-1">
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  Kyle Shorey-Okoronkwo
                </h3>
                <span className="px-2.5 py-0.5 bg-[#cfa876]/20 text-[#E8D0B3] text-[10px] font-semibold rounded-full border border-[#cfa876]/30">
                  Director | MKSO Properties
                </span>
              </div>
              <p className="text-xs sm:text-sm text-gray-400 mb-3">
                Manchester · R2R & Serviced Accommodation · Building Wealth Through Property
              </p>
              <p className="text-xs text-gray-300 max-w-xl italic">
                &ldquo;Whether you are an established landlord looking for reliable hands-off guaranteed rent, or a fellow investor looking to co-invest and scale in Manchester, let&apos;s network and build together.&rdquo;
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
            <a
              href="https://www.instagram.com/koso_property/?hl=en#"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-2 transition-all border border-white/15"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="#E8D0B3"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              <span>@koso_property</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-gray-400" />
            </a>

            <a
              href="https://wa.me/447803087150?text=Hi%20Kyle,%20let's%20network%20and%20discuss%20property%20opportunities."
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-[#E8D0B3] hover:bg-[#d8be9e] text-[#1E2420] text-xs font-bold uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-md"
            >
              <span>Connect on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
