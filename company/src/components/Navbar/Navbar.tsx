"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowRight } from "lucide-react";
import { navItems, ctaButtons } from "@/data/navigation";
import { useScroll } from "@/hooks/useScroll";
import { siteConfig } from "@/config/site";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeItem, setActiveItem] = useState("#home");
  const { scrolled } = useScroll(10);

  const toggleMobileMenu = () => {
    setMobileMenuOpen((prev) => !prev);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
          ? "bg-[#0F172A]/90 backdrop-blur-md shadow-lg py-3 border-b border-[#334155]/50 text-white"
          : "bg-[#0F172A] py-4 text-white"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            href="#home"
            className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-[#16A34A] rounded-lg p-1"
            onClick={() => setActiveItem("#home")}
          >
            <div className="relative w-10 h-10 bg-[#14532D] rounded-xl flex items-center justify-center border border-[#16A34A]/40 group-hover:border-[#16A34A] transition-colors">
              <span className="font-extrabold text-[#22C55E] text-xl tracking-tighter">R2A</span>
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg text-white tracking-tight leading-tight group-hover:text-[#22C55E] transition-colors">
                {siteConfig.shortName}
              </span>
              <span className="text-[10px] font-semibold tracking-widest text-[#16A34A] uppercase">
                WASTE INNOVATION
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main Navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setActiveItem(item.href)}
                className={`text-sm font-medium transition-colors hover:text-[#22C55E] ${activeItem === item.href ? "text-[#22C55E] font-semibold" : "text-slate-300"
                  }`}
              >
                {item.title}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              href={ctaButtons.requestPickup.href}
              className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white bg-[#16A34A] hover:bg-[#15803D] rounded-lg transition-all duration-200 shadow-md shadow-[#16A34A]/20 flex items-center gap-1.5 group"
            >
              <span>{ctaButtons.requestPickup.title}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          {/* Mobile Hamburger Toggle Button */}
          <button
            type="button"
            onClick={toggleMobileMenu}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle Navigation Menu"
            className="lg:hidden p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#16A34A]"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0F172A] border-b border-[#334155] px-4 pt-3 pb-6 space-y-4 animate-in fade-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col space-y-3 pt-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => {
                  setActiveItem(item.href);
                  closeMobileMenu();
                }}
                className={`text-base font-medium py-2 px-3 rounded-md transition-colors ${activeItem === item.href
                    ? "bg-[#14532D]/50 text-[#22C55E] font-semibold"
                    : "text-slate-200 hover:bg-slate-800 hover:text-white"
                  }`}
              >
                {item.title}
              </Link>
            ))}
          </nav>

          <div className="pt-4 border-t border-slate-800 flex flex-col gap-3">
            <Link
              href={ctaButtons.requestPickup.href}
              onClick={closeMobileMenu}
              className="w-full text-center py-2.5 px-4 text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#15803D] rounded-lg transition-colors shadow-md shadow-[#16A34A]/20 flex items-center justify-center gap-2"
            >
              <span>{ctaButtons.requestPickup.title}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
