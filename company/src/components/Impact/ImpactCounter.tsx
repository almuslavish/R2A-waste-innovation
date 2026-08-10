"use client";

import { Users, Scale, Truck, Building2, LucideIcon } from "lucide-react";

export interface ImpactMetric {
  id: string;
  value: string;
  label: string;
  iconName: "Users" | "Scale" | "Truck" | "Building2";
  description: string;
}

const iconMap: Record<string, LucideIcon> = {
  Users,
  Scale,
  Truck,
  Building2,
};

export const impactMetricsData: ImpactMetric[] = [
  {
    id: "metric-1",
    value: "500+",
    label: "Active Customers",
    iconName: "Users",
    description: "Households and individuals registered for waste pickups",
  },
  {
    id: "metric-2",
    value: "2,500+",
    label: "KG Recovered",
    iconName: "Scale",
    description: "Recyclable plastic, paper & metal diverted from dumps",
  },
  {
    id: "metric-3",
    value: "500+",
    label: "Completed Collections",
    iconName: "Truck",
    description: "Successful logistics pickup operations completed",
  },
  {
    id: "metric-4",
    value: "50+",
    label: "Business Clients",
    iconName: "Building2",
    description: "Commercial establishments with scheduled contracts",
  },
];

interface ImpactCounterProps {
  metric: ImpactMetric;
  delay?: number;
}

export default function ImpactCounter({ metric, delay = 0 }: ImpactCounterProps) {
  const IconComponent = iconMap[metric.iconName] || Users;

  return (
    <div
      data-aos="zoom-in"
      data-aos-delay={delay}
      className="p-8 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-[#16A34A] hover:shadow-xl transition-all duration-300 text-center flex flex-col items-center group"
    >
      <div className="w-14 h-14 rounded-2xl bg-[#16A34A]/10 text-[#16A34A] flex items-center justify-center mb-4 group-hover:bg-[#16A34A] group-hover:text-white transition-all duration-300">
        <IconComponent className="w-7 h-7" />
      </div>
      <div className="text-4xl sm:text-5xl font-extrabold text-[#0F172A] tracking-tight mb-2 group-hover:text-[#16A34A] transition-colors">
        {metric.value}
      </div>
      <h3 className="text-lg font-bold text-slate-800 mb-1">{metric.label}</h3>
      <p className="text-xs text-slate-500 max-w-xs">{metric.description}</p>
    </div>
  );
}
