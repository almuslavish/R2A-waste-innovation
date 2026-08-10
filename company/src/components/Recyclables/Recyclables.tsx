"use client";

import MaterialCard from "./MaterialCard";
import { recyclablesData } from "./MaterialData";
import { useAos } from "@/hooks/useAos";

export default function Recyclables() {
  useAos();

  return (
    <section id="recyclables" className="py-20 bg-[#0F172A] text-white border-b border-slate-800 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3" data-aos="fade-up">
          <span className="text-xs font-bold uppercase tracking-widest text-[#22C55E] bg-[#14532D]/80 px-3.5 py-1.5 rounded-full border border-[#16A34A]/40 inline-block">
            Turn Trash Into Cash
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Don&apos;t Throw It Away. Sell It.
          </h2>
          <p className="text-base sm:text-lg text-slate-300">
            We purchase clean recyclable waste and scrap materials directly from households, aggregators, and commercial premises.
          </p>
        </div>

        {/* Materials Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 lg:grid-cols-4 gap-6">
          {recyclablesData.map((material, idx) => (
            <MaterialCard
              key={material.id}
              material={material}
              delay={idx * 80}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
