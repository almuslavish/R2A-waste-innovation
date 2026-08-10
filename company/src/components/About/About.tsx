"use client";

import AboutInfo from "./AboutInfo";
import AboutImage from "./AboutImage";
import { useAos } from "@/hooks/useAos";

export default function About() {
  useAos();

  return (
    <section id="about" className="py-20 bg-white text-[#0F172A] border-b border-slate-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          {/* Visual Left */}
          <div className="lg:col-span-5" data-aos="fade-right">
            <AboutImage />
          </div>

          {/* Info Right */}
          <div className="lg:col-span-7" data-aos="fade-left" data-aos-delay="100">
            <AboutInfo />
          </div>
        </div>
      </div>
    </section>
  );
}
