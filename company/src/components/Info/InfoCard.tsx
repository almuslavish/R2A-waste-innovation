import { Leaf, Coins, HeartHandshake, Cpu, LucideIcon } from "lucide-react";

interface InfoCardProps {
  title: string;
  description: string;
  iconName: "Leaf" | "Coins" | "HeartHandshake" | "Cpu";
  delay?: number;
}

const iconMap: Record<string, LucideIcon> = {
  Leaf,
  Coins,
  HeartHandshake,
  Cpu,
};

export default function InfoCard({ title, description, iconName, delay = 0 }: InfoCardProps) {
  const IconComponent = iconMap[iconName] || Leaf;

  return (
    <div
      data-aos="fade-up"
      data-aos-delay={delay}
      className="p-6 rounded-2xl bg-[#0F172A] border border-slate-800 hover:border-[#16A34A] transition-all duration-300 group flex flex-col justify-between shadow-lg hover:shadow-xl hover:-translate-y-1"
    >
      <div>
        <div className="w-12 h-12 rounded-xl bg-[#14532D] text-[#22C55E] flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-[#16A34A] group-hover:text-white transition-all duration-300">
          <IconComponent className="w-6 h-6" />
        </div>
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#22C55E] transition-colors">
          {title}
        </h3>
        <p className="text-slate-300 text-sm leading-relaxed">
          {description}
        </p>
      </div>
      <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
        <span className="font-semibold uppercase tracking-wider text-[#16A34A]">Core Pillar</span>
        <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
      </div>
    </div>
  );
}
