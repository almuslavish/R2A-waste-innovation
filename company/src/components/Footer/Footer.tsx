import Link from "next/link";
import { MapPin, Mail, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function Footer() {
  const currentYear = 2026;

  return (
    <footer className="bg-[#0B1120] text-slate-400 text-sm border-t border-slate-800 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          {/* Brand Info Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="#home" className="flex items-center gap-3">
              <div className="w-9 h-9 bg-[#14532D] rounded-lg flex items-center justify-center border border-[#16A34A]/40 text-[#22C55E] font-extrabold text-base">
                R2A
              </div>
              <div>
                <span className="font-extrabold text-lg text-white tracking-tight leading-tight block">
                  {siteConfig.name}
                </span>
                <span className="text-[10px] font-semibold tracking-widest text-[#16A34A] uppercase block">
                  {siteConfig.tagline}
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              {siteConfig.description}
            </p>

            <div className="space-y-2 pt-2 text-xs text-slate-300">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#16A34A] shrink-0" />
                <span>{siteConfig.contact.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#16A34A] shrink-0" />
                <span>{siteConfig.contact.email}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#16A34A] shrink-0" />
                <span>{siteConfig.contact.phone}</span>
              </div>
            </div>
          </div>

          {/* Column 1: Company */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider">Company</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link href="#about" className="hover:text-[#22C55E] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#services" className="hover:text-[#22C55E] transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="#how-it-works" className="hover:text-[#22C55E] transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="#cta" className="hover:text-[#22C55E] transition-colors">
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Services */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider">Services</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link href="#services" className="hover:text-[#22C55E] transition-colors">
                  Waste Collection
                </Link>
              </li>
              <li>
                <Link href="#recyclables" className="hover:text-[#22C55E] transition-colors">
                  Recycling Solutions
                </Link>
              </li>
              <li>
                <Link href="#recyclables" className="hover:text-[#22C55E] transition-colors">
                  Scrap Metal Aggregation
                </Link>
              </li>
              <li>
                <Link href="#business" className="hover:text-[#22C55E] transition-colors">
                  Business Solutions
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Support & Legal */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider">Support &amp; Legal</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link href="#faq" className="hover:text-[#22C55E] transition-colors">
                  FAQ &amp; Help Center
                </Link>
              </li>
              <li>
                <Link href="#cta" className="hover:text-[#22C55E] transition-colors">
                  Schedule Pickup
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-[#22C55E] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-[#22C55E] transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; {currentYear} {siteConfig.name}. All rights reserved.</p>

          {/* Social Placeholder Links */}
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-[#22C55E] transition-colors" aria-label="Facebook">
              Facebook
            </a>
            <a href="#" className="hover:text-[#22C55E] transition-colors" aria-label="Instagram">
              Instagram
            </a>
            <a href="#" className="hover:text-[#22C55E] transition-colors" aria-label="TikTok">
              TikTok
            </a>
            <a href="#" className="hover:text-[#22C55E] transition-colors" aria-label="LinkedIn">
              LinkedIn
            </a>
            <a href="#" className="hover:text-[#22C55E] transition-colors" aria-label="X (Twitter)">
              X
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
