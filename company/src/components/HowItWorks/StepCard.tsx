import { CalendarCheck, ClipboardList, Truck, Scale, RefreshCw, LucideIcon } from "lucide-react";

export interface StepItem {
  number: string;
  title: string;
  description: string;
  iconName: "ClipboardList" | "CalendarCheck" | "Truck" | "Scale" | "RefreshCw";
}

const iconMap: Record<string, LucideIcon> = {
  ClipboardList,
  CalendarCheck,
  Truck,
  Scale,
  RefreshCw,
};

interface StepCardProps {
  step: StepItem;
  isLast?: boolean;
  delay?: number;
}

export default function StepCard({ step, delay = 0 }: StepCardProps) {
  const IconComponent = iconMap[step.iconName] || ClipboardList;

  return (
    <div
      data-aos="fade-up"
      data-aos-delay={delay}
      className="relative flex flex-col items-center text-center p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-[#16A34A] hover:shadow-lg transition-all duration-300 group z-10"
    >
      {/* Step Number Tag */}
      <span className="text-xs font-mono font-bold text-white bg-[#14532D] px-3 py-1 rounded-full mb-4 group-hover:bg-[#16A34A] transition-colors">
        STEP {step.number}
      </span>

      {/* Icon Circle */}
      <div className="w-14 h-14 rounded-2xl bg-[#16A34A]/10 text-[#16A34A] flex items-center justify-center mb-4 group-hover:bg-[#16A34A] group-hover:text-white group-hover:rotate-6 transition-all duration-300">
        <IconComponent className="w-7 h-7" />
      </div>

      {/* Title */}
      <h3 className="text-lg font-bold text-[#0F172A] mb-2 group-hover:text-[#16A34A] transition-colors">
        {step.title}
      </h3>

      {/* Description */}
      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
        {step.description}
      </p>
    </div>
  );
}
