"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { getCurrentUser } from "@/lib/mockAuth";
import { getDashboardPath } from "@/lib/auth/roles";
import { Loader2 } from "lucide-react";

/**
 * /dashboard — role-based router.
 * Reads the mock session and redirects to the correct role dashboard.
 * If no session exists, redirects to /login.
 */
export default function DashboardIndexPage() {
  const router = useRouter();

  useEffect(() => {
    const user = getCurrentUser();

    if (!user) {
      router.replace("/login");
      return;
    }

    router.replace(getDashboardPath(user.role));
  }, [router]);

  return (
    <div className="min-h-screen bg-[#0F172A] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4 text-slate-400">
        <Loader2 className="w-8 h-8 animate-spin text-[#22C55E]" />
        <p className="text-sm font-medium">Loading your dashboard…</p>
      </div>
    </div>
  );
}
