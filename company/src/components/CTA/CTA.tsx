"use client";

import Link from "next/link";
import { ArrowRight, Recycle, Sparkles, CheckCircle2 } from "lucide-react";
import { useAos } from "@/hooks/useAos";
import { siteConfig } from "@/config/site";

export default function CTA() {
  useAos();

  return (
    <section id="cta" className="py-20 bg-[#0F172A] text-white relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#16A34A]/25 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          data-aos="zoom-in"
          className="p-10 sm:p-14 rounded-3xl bg-gradient-to-br from-[#14532D] via-[#0F172A] to-[#0F172A] border border-[#16A34A]/50 shadow-2xl text-center space-y-8"
        >
          {/* Top Pill Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16A34A]/20 border border-[#16A34A]/40 text-xs font-extrabold uppercase tracking-widest text-[#22C55E]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Get Started Today</span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight max-w-3xl mx-auto">
            Ready to Turn Waste Into Value?
          </h2>

          {/* Text */}
          <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Schedule a collection or find out how you can earn from recyclable materials with {siteConfig.shortName} in {siteConfig.primaryMarket}.
          </p>

          {/* Quick Perks */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-slate-300 font-medium">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#22C55E]" />
              <span>Fast Online Scheduling</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#22C55E]" />
              <span>Fair Market Pricing</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#22C55E]" />
              <span>Verified Eco Operations</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/login"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-extrabold transition-all duration-200 shadow-xl shadow-[#16A34A]/30 flex items-center justify-center gap-2 group"
            >
              <span>Request Pickup</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="#recyclables"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-sm font-extrabold border border-slate-700 hover:border-[#16A34A] transition-all duration-200 flex items-center justify-center gap-2"
            >
              <Recycle className="w-4 h-4 text-[#22C55E]" />
              <span>Sell Recyclables</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
