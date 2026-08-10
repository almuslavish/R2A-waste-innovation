"use client";

import InfoCard from "./InfoCard";
import { useAos } from "@/hooks/useAos";

const infoCardsData = [
  {
    title: "Environmental Impact",
    description: "Reduce waste entering uncontrolled disposal areas, open dumps, and sensitive waterways across urban environments.",
    iconName: "Leaf" as const,
  },
  {
    title: "Economic Value",
    description: "Turn recyclable materials into useful economic resources, unlocking cash value for households and businesses.",
    iconName: "Coins" as const,
  },
  {
    title: "Cleaner Communities",
    description: "Help create cleaner, healthier, and vector-free residential spaces through systematic scheduled waste collection.",
    iconName: "HeartHandshake" as const,
  },
  {
    title: "Technology",
    description: "Use digital tools to optimize pickup routes, maintain verified records, and streamline waste logistics.",
    iconName: "Cpu" as const,
  },
];

export default function Info() {
  useAos();

  return (
    <section className="py-20 bg-[#0F172A] text-white border-b border-slate-800 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3" data-aos="fade-up">
          <span className="text-xs font-bold uppercase tracking-widest text-[#22C55E] bg-[#14532D]/80 px-3.5 py-1.5 rounded-full border border-[#16A34A]/40 inline-block">
            Sustainability &amp; Value
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Why Smarter Waste Management Matters
          </h2>
          <p className="text-base sm:text-lg text-slate-300">
            A modernized waste management infrastructure drives environmental sustainability, public health, and circular economy growth.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {infoCardsData.map((card, idx) => (
            <InfoCard
              key={card.title}
              title={card.title}
              description={card.description}
              iconName={card.iconName}
              delay={idx * 100}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
