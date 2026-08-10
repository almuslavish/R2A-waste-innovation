"use client";

import { ChevronDown } from "lucide-react";
import { FAQItemData } from "@/data/faq";

interface FAQItemProps {
  faq: FAQItemData;
  isOpen: boolean;
  onToggle: () => void;
}

export default function FAQItem({ faq, isOpen, onToggle }: FAQItemProps) {
  return (
    <div className="border border-slate-200 rounded-2xl bg-white overflow-hidden transition-all duration-200">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`faq-answer-${faq.id}`}
        className="w-full text-left p-6 flex items-center justify-between gap-4 font-bold text-base sm:text-lg text-[#0F172A] hover:text-[#16A34A] focus:outline-none focus:ring-2 focus:ring-[#16A34A] focus:ring-inset transition-colors"
      >
        <span>{faq.question}</span>
        <div
          className={`p-2 rounded-full bg-slate-100 text-[#0F172A] transition-transform duration-300 shrink-0 ${isOpen ? "rotate-180 bg-[#16A34A] text-white" : ""
            }`}
        >
          <ChevronDown className="w-4 h-4" />
        </div>
      </button>

      {isOpen && (
        <div
          id={`faq-answer-${faq.id}`}
          role="region"
          className="px-6 pb-6 pt-0 text-slate-600 text-sm sm:text-base leading-relaxed animate-in fade-in duration-200"
        >
          <div className="pt-2 border-t border-slate-100">
            {faq.answer}
          </div>
        </div>
      )}
    </div>
  );
}
