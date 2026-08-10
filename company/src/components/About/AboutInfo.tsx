import Link from "next/link";
import { ArrowRight, Target, Eye, Truck, Recycle, Smartphone, Users } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function AboutInfo() {
  return (
    <div className="space-y-6">
      {/* Category Pill */}
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#16A34A]/10 border border-[#16A34A]/30 text-xs font-bold text-[#16A34A] uppercase tracking-wider">
        <span>About R2A Waste Innovation</span>
      </div>

      {/* Main Section Heading */}
      <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
        Building a Cleaner Future Through Smarter Waste Management.
      </h2>

      {/* Description */}
      <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
        {siteConfig.shortName} combines <strong className="text-[#0F172A]">waste collection</strong>,{" "}
        <strong className="text-[#0F172A]">recycling processing</strong>,{" "}
        <strong className="text-[#0F172A]">smart logistics</strong>, and{" "}
        <strong className="text-[#0F172A]">digital technology</strong> to deliver sustainable environmental solutions for homes, businesses, and communities in {siteConfig.primaryMarket}.
      </p>

      {/* Combined Pillars Grid */}
      <div className="grid grid-cols-2 gap-3 py-2">
        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
          <div className="p-2 rounded-lg bg-[#16A34A]/10 text-[#16A34A] shrink-0">
            <Truck className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider">Waste Collection</h4>
            <p className="text-xs text-slate-500 mt-0.5">Reliable scheduled pickups.</p>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
          <div className="p-2 rounded-lg bg-[#16A34A]/10 text-[#16A34A] shrink-0">
            <Recycle className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider">Recycling &amp; Scrap</h4>
            <p className="text-xs text-slate-500 mt-0.5">Material aggregation &amp; sale.</p>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
          <div className="p-2 rounded-lg bg-[#16A34A]/10 text-[#16A34A] shrink-0">
            <Smartphone className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider">Tech Platform</h4>
            <p className="text-xs text-slate-500 mt-0.5">Digital request &amp; records.</p>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3">
          <div className="p-2 rounded-lg bg-[#16A34A]/10 text-[#16A34A] shrink-0">
            <Users className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider">Community Impact</h4>
            <p className="text-xs text-slate-500 mt-0.5">Cleaner, healthier spaces.</p>
          </div>
        </div>
      </div>

      {/* Mission & Vision Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
        <div className="p-4 rounded-xl bg-[#0F172A] text-white space-y-2 border border-slate-800">
          <div className="flex items-center gap-2 text-[#22C55E] font-bold text-sm">
            <Target className="w-4 h-4" />
            <span>Our Mission</span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            To provide accessible, technology-driven waste management and recycling solutions that turn waste into tangible economic value while protecting the environment.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-[#14532D] text-white space-y-2 border border-[#16A34A]/40">
          <div className="flex items-center gap-2 text-[#22C55E] font-bold text-sm">
            <Eye className="w-4 h-4" />
            <span>Our Vision</span>
          </div>
          <p className="text-xs text-emerald-100 leading-relaxed">
            To become Nigeria&apos;s leading environmental technology company, transforming circular economy infrastructure across major cities starting from Kaduna.
          </p>
        </div>
      </div>

      {/* CTA Button */}
      <div className="pt-2">
        <Link
          href="#services"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0F172A] hover:bg-[#16A34A] text-white font-bold text-sm transition-all duration-200 group"
        >
          <span>Explore Our Solutions</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
