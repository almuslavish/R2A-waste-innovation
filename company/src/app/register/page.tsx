import type { Metadata } from "next";
import Link from "next/link";
import { Recycle } from "lucide-react";
import RegisterForm from "@/components/auth/RegisterForm";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Create Account | ${siteConfig.name}`,
  description: `Create your free ${siteConfig.name} account and start requesting waste collection services in ${siteConfig.primaryMarket}.`,
};

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-[#0F172A] flex flex-col items-center justify-center px-4 py-16">
      {/* Background glow */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_70%_20%,_var(--tw-gradient-stops))] from-[#14532D]/20 via-[#0F172A] to-[#0F172A] pointer-events-none" />

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="mb-8 flex flex-col items-center gap-2">
          <Link
            href="/"
            className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-[#16A34A] rounded-xl p-1"
            aria-label="Go to homepage"
          >
            <div className="w-12 h-12 bg-[#14532D] rounded-2xl flex items-center justify-center border border-[#16A34A]/40 group-hover:border-[#16A34A] transition-colors shadow-xl shadow-[#16A34A]/20">
              <Recycle className="w-6 h-6 text-[#22C55E]" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-xl text-white tracking-tight leading-tight group-hover:text-[#22C55E] transition-colors">
                {siteConfig.shortName}
              </span>
              <span className="text-[10px] font-semibold tracking-widest text-[#16A34A] uppercase">
                WASTE INNOVATION
              </span>
            </div>
          </Link>
        </div>

        {/* Card */}
        <div className="bg-[#1E293B]/80 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8 shadow-2xl">
          <div className="mb-6 text-center">
            <h1 className="text-2xl font-extrabold text-white tracking-tight">
              Create your account
            </h1>
            <p className="mt-1.5 text-sm text-slate-400">
              Join {siteConfig.shortName} and start managing your waste collection
            </p>
          </div>

          <RegisterForm />
        </div>

        {/* Back to site */}
        <p className="mt-6 text-center text-xs text-slate-500">
          <Link href="/" className="hover:text-slate-300 transition-colors">
            ← Back to {siteConfig.name}
          </Link>
        </p>
      </div>
    </div>
  );
}
