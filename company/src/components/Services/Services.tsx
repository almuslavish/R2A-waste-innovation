"use client";

import ServiceCard from "./ServiceCard";
import { servicesData } from "./ServiceData";
import { useAos } from "@/hooks/useAos";

export default function Services() {
  useAos();

  return (
    <section id="services" className="py-20 bg-[#F8FAFC] text-[#0F172A] border-b border-slate-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3" data-aos="fade-up">
          <span className="text-xs font-bold uppercase tracking-widest text-[#16A34A] bg-[#16A34A]/10 px-3.5 py-1.5 rounded-full border border-[#16A34A]/20 inline-block">
            End-to-End Solutions
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F172A]">
            Comprehensive Waste &amp; Recycling Services
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            From scheduled doorstep collection to industrial scrap aggregation and recycling distribution.
          </p>
        </div>

        {/* 6 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, idx) => (
            <ServiceCard key={service.id} service={service} delay={idx * 100} />
          ))}
        </div>
      </div>
    </section>
  );
}
