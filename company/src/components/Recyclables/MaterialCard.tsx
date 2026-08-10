import Link from "next/link";
import { Wine, Box, Zap, Sparkles, Disc, Archive, Cpu, ArrowRight, LucideIcon } from "lucide-react";
import { RecyclableMaterial } from "./MaterialData";

const iconMap: Record<string, LucideIcon> = {
  Wine,
  Box,
  Zap,
  Sparkles,
  Disc,
  Archive,
  Cpu,
};

interface MaterialCardProps {
  material: RecyclableMaterial;
  delay?: number;
}

export default function MaterialCard({ material, delay = 0 }: MaterialCardProps) {
  const IconComponent = iconMap[material.iconName] || Archive;

  return (
    <div
      data-aos="fade-up"
      data-aos-delay={delay}
      className="p-6 rounded-2xl bg-[#0F172A] border border-slate-800 hover:border-[#16A34A] transition-all duration-300 shadow-md hover:shadow-2xl hover:-translate-y-1 group flex flex-col justify-between"
    >
      <div>
        {/* Top Header with Category Badge */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-slate-800 px-2.5 py-1 rounded-md">
            {material.category}
          </span>
          {material.badgeText && (
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#22C55E] bg-[#14532D] border border-[#16A34A]/40 px-2.5 py-1 rounded-md">
              {material.badgeText}
            </span>
          )}
        </div>

        {/* Icon */}
        <div className="w-12 h-12 rounded-xl bg-[#14532D] text-[#22C55E] flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-[#16A34A] group-hover:text-white transition-all duration-300">
          <IconComponent className="w-6 h-6" />
        </div>

        {/* Name */}
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#22C55E] transition-colors">
          {material.name}
        </h3>

        {/* Description */}
        <p className="text-slate-300 text-sm leading-relaxed mb-6">
          {material.description}
        </p>
      </div>

      {/* CTA Button Link */}
      <div className="pt-4 border-t border-slate-800">
        <Link
          href="#cta"
          className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-[#16A34A] text-white text-xs font-bold uppercase tracking-wider transition-colors group-hover:shadow-md"
        >
          <span>{material.ctaText}</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
