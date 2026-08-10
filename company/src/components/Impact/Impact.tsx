"use client";

import ImpactCounter, { impactMetricsData } from "./ImpactCounter";
import { useAos } from "@/hooks/useAos";
import { siteConfig } from "@/config/site";

export default function Impact() {
  useAos();

  return (
    <section className="py-20 bg-[#F8FAFC] text-[#0F172A] border-b border-slate-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3" data-aos="fade-up">
          <span className="text-xs font-bold uppercase tracking-widest text-[#16A34A] bg-[#16A34A]/10 px-3.5 py-1.5 rounded-full border border-[#16A34A]/20 inline-block">
            Measurable Progress
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F172A]">
            Our Impact
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            Driving circular economy metrics and measurable environmental transformation in {siteConfig.primaryMarket}.
          </p>
        </div>

        {/* Counters Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {impactMetricsData.map((metric, idx) => (
            <ImpactCounter key={metric.id} metric={metric} delay={idx * 100} />
          ))}
        </div>

        {/* Disclaimer / Note */}
        <p className="text-center text-xs text-slate-400 mt-8 italic">
          * Metrics reflect initial project targets and demo placeholders for operational scaling.
        </p>
      </div>
    </section>
  );
}
