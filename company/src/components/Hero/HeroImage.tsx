import Image from "next/image";
import { ShieldCheck, Recycle, Truck, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function HeroImage() {
  return (
    <div className="relative w-full aspect-[4/3] lg:aspect-square max-w-xl mx-auto flex items-center justify-center">
      {/* Glow Effects */}
      <div className="absolute -top-10 -right-10 w-72 h-72 bg-[#16A34A]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-[#14532D]/30 rounded-full blur-3xl pointer-events-none" />

      {/* Main Hero Card Container */}
      <div className="relative z-10 w-full h-full rounded-2xl overflow-hidden border border-[#334155]/60 bg-[#0F172A] shadow-2xl flex flex-col justify-between p-6">
        {/* Background Visual Graphic */}
        <div className="absolute inset-0 z-0 opacity-80">
          <Image
            src="/images/hero/hero-visual.svg"
            alt="R2A Waste Innovation Visual"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Overlay Badges */}
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0F172A]/80 backdrop-blur-md border border-[#16A34A]/40 text-xs font-semibold text-[#22C55E]">
            <MapPin className="w-3.5 h-3.5 text-[#16A34A]" />
            <span>{siteConfig.location}</span>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#14532D]/80 backdrop-blur-md border border-[#16A34A]/30 text-xs font-medium text-slate-200">
            <ShieldCheck className="w-3.5 h-3.5 text-[#22C55E]" />
            <span>Verified Eco Tech</span>
          </div>
        </div>

        {/* Bottom Floating Stats Box */}
        <div className="relative z-10 grid grid-cols-2 gap-3 mt-auto pt-6">
          <div className="p-3.5 rounded-xl bg-[#0F172A]/90 backdrop-blur-md border border-slate-800 flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-[#14532D] text-[#22C55E]">
              <Recycle className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium">Recyclables</p>
              <p className="text-sm font-bold text-white">PET &amp; Scrap Metals</p>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-[#0F172A]/90 backdrop-blur-md border border-slate-800 flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-slate-800 text-[#16A34A]">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium">Logistics</p>
              <p className="text-sm font-bold text-white">On-Demand Pickup</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
