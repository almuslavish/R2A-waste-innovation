import Image from "next/image";
import { Award, Compass } from "lucide-react";

export default function AboutImage() {
  return (
    <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-[#0F172A] border border-slate-200 shadow-xl group">
      <Image
        src="/images/about/about-visual.svg"
        alt="R2A Waste Innovation About Us Visual"
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-transparent opacity-80" />

      {/* Floating Badge */}
      <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-[#0F172A]/90 backdrop-blur-md border border-[#16A34A]/40 text-white flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-lg bg-[#16A34A]/20 text-[#22C55E]">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Our Standards</p>
            <p className="text-sm font-bold text-white">Clean, Efficient &amp; Traceable</p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-1 text-xs text-[#22C55E] font-semibold bg-[#14532D]/60 px-3 py-1.5 rounded-full border border-[#16A34A]/30">
          <Compass className="w-3.5 h-3.5" />
          <span>Kaduna Operations</span>
        </div>
      </div>
    </div>
  );
}
