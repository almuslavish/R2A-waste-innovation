import type { Metadata } from "next";
import Link from "next/link";
import { ShieldX, ArrowLeft } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Unauthorized | ${siteConfig.name}`,
};

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen bg-[#0F172A] flex flex-col items-center justify-center px-4 text-center">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_40%,_var(--tw-gradient-stops))] from-red-900/10 via-[#0F172A] to-[#0F172A] pointer-events-none" />

      <div className="relative max-w-md w-full space-y-6">
        {/* Icon */}
        <div className="mx-auto w-20 h-20 rounded-2xl bg-red-500/10 border border-red-500/30 flex items-center justify-center">
          <ShieldX className="w-10 h-10 text-red-400" />
        </div>

        {/* Text */}
        <div className="space-y-2">
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Access Denied
          </h1>
          <p className="text-slate-400 text-base leading-relaxed">
            You are not authorized to access this page.
            <br />
            Please go back to your dashboard.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            href="/dashboard"
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-bold transition-all duration-200 shadow-lg shadow-[#16A34A]/25 flex items-center justify-center gap-2"
          >
            Go to My Dashboard
          </Link>
          <Link
            href="/login"
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
