import { CheckCircle2 } from "lucide-react";

export interface BusinessFeature {
  title: string;
  description: string;
  iconName: string;
}

export const businessFeatures: BusinessFeature[] = [
  {
    title: "Scheduled Collection",
    description: "Customized daily, weekly, or bi-weekly pickup schedules aligned with your business operations.",
    iconName: "Calendar",
  },
  {
    title: "Digital Records",
    description: "Digital receipts, volume verification, and downloadable manifest records for accounting.",
    iconName: "FileSpreadsheet",
  },
  {
    title: "Recycling Reports",
    description: "Verified ESG environmental impact reports highlighting diverted landfill metrics.",
    iconName: "ShieldCheck",
  },
  {
    title: "Collection History",
    description: "Complete searchable archive of all past pickups, tonnage, and payment invoices.",
    iconName: "Building",
  },
  {
    title: "Flexible Plans",
    description: "Scalable commercial tiers for small venues, corporate headquarters, or manufacturing hubs.",
    iconName: "Calendar",
  },
  {
    title: "Dedicated Support",
    description: "A dedicated account manager and priority dispatch hotline for business clients.",
    iconName: "Headset",
  },
];

export default function BusinessCard() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {businessFeatures.map((feature, idx) => (
        <div
          key={feature.title}
          data-aos="fade-up"
          data-aos-delay={idx * 80}
          className="p-6 rounded-2xl bg-[#0F172A] border border-slate-800 hover:border-[#16A34A] transition-all duration-300 shadow-md group"
        >
          <div className="w-10 h-10 rounded-xl bg-[#14532D] text-[#22C55E] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#22C55E] transition-colors">
            {feature.title}
          </h3>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            {feature.description}
          </p>
        </div>
      ))}
    </div>
  );
}
