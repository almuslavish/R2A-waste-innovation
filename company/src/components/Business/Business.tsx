"use client";

import Link from "next/link";
import { ArrowRight, Building2, Store, Hotel, GraduationCap, Factory, Utensils, Home, PartyPopper } from "lucide-react";
import BusinessCard from "./BusinessCard";
import { useAos } from "@/hooks/useAos";

const targetIndustries = [
  { name: "Restaurants", icon: Utensils },
  { name: "Hotels", icon: Hotel },
  { name: "Offices", icon: Building2 },
  { name: "Schools", icon: GraduationCap },
  { name: "Supermarkets", icon: Store },
  { name: "Estates", icon: Home },
  { name: "Factories", icon: Factory },
  { name: "Events", icon: PartyPopper },
];

export default function Business() {
  useAos();

  return (
    <section id="business" className="py-20 bg-slate-900 text-white border-b border-slate-800 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3" data-aos="fade-up">
          <span className="text-xs font-bold uppercase tracking-widest text-[#22C55E] bg-[#14532D]/80 px-3.5 py-1.5 rounded-full border border-[#16A34A]/40 inline-block">
            Enterprise &amp; Commercial Solutions
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Waste Management Built for Your Business
          </h2>
          <p className="text-base sm:text-lg text-slate-300">
            Tailored B2B services engineered to keep your commercial premises clean, compliant, and sustainable.
          </p>
        </div>

        {/* Target Market Pills */}
        <div className="mb-14" data-aos="fade-up" data-aos-delay="100">
          <p className="text-center text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">
            Serving Organizations Across Industries
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {targetIndustries.map((item) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.name}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-slate-200 text-xs sm:text-sm font-medium hover:border-[#16A34A] hover:text-[#22C55E] transition-colors"
                >
                  <IconComp className="w-4 h-4 text-[#16A34A]" />
                  <span>{item.name}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* B2B Features Grid */}
        <BusinessCard />

        {/* CTA Banner */}
        <div className="mt-14 p-8 rounded-2xl bg-gradient-to-r from-[#14532D] via-emerald-950 to-[#0F172A] border border-[#16A34A]/40 flex flex-col md:flex-row items-center justify-between gap-6" data-aos="zoom-in">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-xl sm:text-2xl font-bold text-white">Need a Custom Commercial Waste Contract?</h3>
            <p className="text-sm text-slate-300">Get a free waste audit and customized service proposal for your business.</p>
          </div>
          <Link
            href="#cta"
            className="px-8 py-3.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-bold transition-all shadow-lg flex items-center gap-2 shrink-0 group"
          >
            <span>Request Business Service</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
