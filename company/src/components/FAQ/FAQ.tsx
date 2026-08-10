"use client";

import { useState } from "react";
import FAQItem from "./FAQItem";
import { faqData } from "@/data/faq";
import { useAos } from "@/hooks/useAos";

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(faqData[0]?.id || null);
  useAos();

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-20 bg-[#F8FAFC] text-[#0F172A] border-b border-slate-200 overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3" data-aos="fade-up">
          <span className="text-xs font-bold uppercase tracking-widest text-[#16A34A] bg-[#16A34A]/10 px-3.5 py-1.5 rounded-full border border-[#16A34A]/20 inline-block">
            Frequently Asked Questions
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F172A]">
            Everything You Need To Know
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            Find answers regarding pickup scheduling, recyclable rates, collection types, and service coverage.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4" data-aos="fade-up" data-aos-delay="100">
          {faqData.map((faq) => (
            <FAQItem
              key={faq.id}
              faq={faq}
              isOpen={openId === faq.id}
              onToggle={() => handleToggle(faq.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
