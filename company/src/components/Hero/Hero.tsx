"use client";

import Link from "next/link";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import HeroImage from "./HeroImage";
import { siteConfig } from "@/config/site";
import { useAos } from "@/hooks/useAos";

export default function Hero() {
  useAos();

  return (
    <section id="home" className="relative pt-28 pb-16 md:pt-36 md:pb-24 bg-[#0F172A] text-white overflow-hidden">
      {/* Background Radial Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,_var(--tw-gradient-stops))] from-[#14532D]/30 via-[#0F172A] to-[#0F172A] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Content Column */}
          <div className="lg:col-span-7 space-y-6" data-aos="fade-right">
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#14532D]/60 border border-[#16A34A]/40 text-xs font-medium text-[#22C55E]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Next-Gen Waste &amp; Recycling Technology</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
              Turn Waste <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22C55E] via-[#16A34A] to-emerald-400">
                Into Value.
              </span>
            </h1>

            {/* Supporting Text */}
            <p className="text-lg sm:text-xl text-slate-300 max-w-2xl font-normal leading-relaxed">
              {siteConfig.description}
            </p>

            {/* Bullet Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-sm text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0" />
                <span>Homes &amp; Commercial Pickups</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0" />
                <span>Scheduled &amp; On-Demand Pickups</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0" />
                <span>Scrap Metal &amp; E-Waste Aggregation</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0" />
                <span>Serving {siteConfig.primaryMarket}</span>
              </div>
            </div>

            {/* CTA Action Buttons - Desktop & Tablet */}
            <div className="pt-4 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
              <Link
                href="/login"
                className="px-8 py-3.5 text-sm font-bold text-white bg-[#16A34A] hover:bg-[#15803D] rounded-xl transition-all duration-200 shadow-lg shadow-[#16A34A]/25 flex items-center justify-center gap-2 group text-center"
              >
                <span>Request Pickup</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Right Image/Visual Column */}
          <div className="lg:col-span-5" data-aos="zoom-in" data-aos-delay="150">
            <HeroImage />
          </div>
        </div>
      </div>
    </section>
  );
}
