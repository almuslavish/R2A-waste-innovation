import { Quote, Star, MapPin } from "lucide-react";
import { TestimonialItem } from "@/data/testimonials";

interface TestimonialCardProps {
  testimonial: TestimonialItem;
  delay?: number;
}

export default function TestimonialCard({ testimonial, delay = 0 }: TestimonialCardProps) {
  return (
    <div
      data-aos="fade-up"
      data-aos-delay={delay}
      className="p-8 rounded-2xl bg-white border border-slate-200 shadow-sm hover:border-[#16A34A] hover:shadow-xl transition-all duration-300 flex flex-col justify-between group relative"
    >
      {/* Top Quote Icon & Rating */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <div className="p-3 rounded-xl bg-[#16A34A]/10 text-[#16A34A]">
            <Quote className="w-6 h-6" />
          </div>
          <div className="flex items-center gap-1">
            {[...Array(testimonial.rating)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
            ))}
          </div>
        </div>

        {/* Quote Text */}
        <p className="text-slate-700 text-sm sm:text-base leading-relaxed italic mb-8">
          &ldquo;{testimonial.quote}&rdquo;
        </p>
      </div>

      {/* Author Details */}
      <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
        <div>
          <h4 className="text-base font-bold text-[#0F172A] group-hover:text-[#16A34A] transition-colors">
            {testimonial.authorName}
          </h4>
          <p className="text-xs font-medium text-slate-500">
            {testimonial.authorRole} &bull; <span className="text-slate-700">{testimonial.companyName}</span>
          </p>
        </div>

        <div className="flex items-center gap-1 text-[11px] font-semibold text-slate-400 bg-slate-100 px-2.5 py-1 rounded-md">
          <MapPin className="w-3 h-3 text-[#16A34A]" />
          <span>{testimonial.location.split(",")[0]}</span>
        </div>
      </div>
    </div>
  );
}
