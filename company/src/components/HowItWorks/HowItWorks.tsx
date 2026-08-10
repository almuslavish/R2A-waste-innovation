"use client";

import StepCard, { StepItem } from "./StepCard";
import { useAos } from "@/hooks/useAos";

const stepsData: StepItem[] = [
  {
    number: "01",
    title: "Request",
    description: "Submit a pickup request online or contact our dispatch team specifying material & volume.",
    iconName: "ClipboardList",
  },
  {
    number: "02",
    title: "Schedule",
    description: "Receive instant confirmation and a scheduled pickup slot matched to your convenient time.",
    iconName: "CalendarCheck",
  },
  {
    number: "03",
    title: "Collect",
    description: "Our logistics team arrives with specialized vehicle equipment for safe doorstep collection.",
    iconName: "Truck",
  },
  {
    number: "04",
    title: "Sort & Weigh",
    description: "Materials are weighed transparently on verified scales and categorized by grade.",
    iconName: "Scale",
  },
  {
    number: "05",
    title: "Recycle",
    description: "Recyclables are consolidated and supplied to vetted manufacturing partners for re-use.",
    iconName: "RefreshCw",
  },
];

export default function HowItWorks() {
  useAos();

  return (
    <section id="how-it-works" className="py-20 bg-white text-[#0F172A] border-b border-slate-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3" data-aos="fade-up">
          <span className="text-xs font-bold uppercase tracking-widest text-[#16A34A] bg-[#16A34A]/10 px-3.5 py-1.5 rounded-full border border-[#16A34A]/20 inline-block">
            Seamless Process
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F172A]">
            How It Works
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            A simple 5-step workflow designed for maximum efficiency, transparency, and environmental impact.
          </p>
        </div>

        {/* Timeline Desktop Container */}
        <div className="relative">
          {/* Connector Line for Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-12 right-12 h-1 bg-gradient-to-r from-[#14532D] via-[#16A34A] to-[#22C55E] -translate-y-1/2 z-0" />

          {/* Steps Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {stepsData.map((step, idx) => (
              <StepCard
                key={step.number}
                step={step}
                isLast={idx === stepsData.length - 1}
                delay={idx * 100}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
