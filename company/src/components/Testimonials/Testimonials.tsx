"use client";

import TestimonialCard from "./TestimonialCard";
import { testimonialsData } from "@/data/testimonials";
import { useAos } from "@/hooks/useAos";

export default function Testimonials() {
  useAos();

  return (
    <section className="py-20 bg-slate-50 text-[#0F172A] border-b border-slate-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3" data-aos="fade-up">
          <span className="text-xs font-bold uppercase tracking-widest text-[#16A34A] bg-[#16A34A]/10 px-3.5 py-1.5 rounded-full border border-[#16A34A]/20 inline-block">
            Client Feedback
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F172A]">
            What Our Partners Say
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            Trusted by residential managers, business directors, and community leaders in Kaduna.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonialsData.map((item, idx) => (
            <TestimonialCard key={item.id} testimonial={item} delay={idx * 100} />
          ))}
        </div>
      </div>
    </section>
  );
}
