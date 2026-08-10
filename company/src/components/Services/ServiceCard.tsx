import Link from "next/link";
import { Truck, Recycle, Layers, Building2, Factory, Smartphone, ArrowRight, LucideIcon } from "lucide-react";
import { ServiceItem } from "./ServiceData";

const iconMap: Record<string, LucideIcon> = {
  Truck,
  Recycle,
  Layers,
  Building2,
  Factory,
  Smartphone,
};

interface ServiceCardProps {
  service: ServiceItem;
  delay?: number;
}

export default function ServiceCard({ service, delay = 0 }: ServiceCardProps) {
  const IconComponent = iconMap[service.iconName] || Truck;

  return (
    <div
      data-aos="fade-up"
      data-aos-delay={delay}
      className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-[#16A34A] transition-all duration-300 shadow-sm hover:shadow-xl hover:-translate-y-1 group flex flex-col justify-between"
    >
      <div>
        <div className="w-12 h-12 rounded-xl bg-[#16A34A]/10 text-[#16A34A] flex items-center justify-center mb-5 group-hover:bg-[#16A34A] group-hover:text-white transition-all duration-300">
          <IconComponent className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-bold text-[#0F172A] mb-2 group-hover:text-[#16A34A] transition-colors">
          {service.title}
        </h3>
        <p className="text-slate-600 text-sm leading-relaxed mb-6">
          {service.description}
        </p>
      </div>

      <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
        <Link
          href={service.href}
          className="inline-flex items-center gap-2 text-xs font-bold text-[#16A34A] uppercase tracking-wider group-hover:text-[#15803D] transition-colors"
        >
          <span>{service.ctaText}</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </Link>
        <span className="text-slate-300 text-xs font-mono font-medium">0{service.id}</span>
      </div>
    </div>
  );
}
