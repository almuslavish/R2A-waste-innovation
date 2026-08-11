"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Loader2 } from "lucide-react";
import { getCurrentUser, type SessionUser } from "@/lib/mockAuth";
import { canAccessRoute } from "@/lib/auth/roles";
import Sidebar from "@/components/dashboard/Sidebar";
import Header from "@/components/dashboard/Header";

interface DashboardLayoutProps {
  children: React.ReactNode;
  /** Title shown in the header bar */
  title: string;
  /** The exact route this layout is protecting, e.g. "/dashboard/admin" */
  requiredRoute: string;
}

export default function DashboardLayout({
  children,
  title,
  requiredRoute,
}: DashboardLayoutProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<SessionUser | null>(null);
  const [checking, setChecking] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const current = getCurrentUser();

    if (!current) {
      router.replace("/login");
      return;
    }

    // Check role-based access
    if (!canAccessRoute(current, requiredRoute)) {
      router.replace("/unauthorized");
      return;
    }

    setUser(current);
    setChecking(false);
  }, [router, requiredRoute, pathname]);

  // Loading state while checking auth
  if (checking || !user) {
    return (
      <div className="min-h-screen bg-[#0F172A] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4 text-slate-400">
          <Loader2 className="w-8 h-8 animate-spin text-[#22C55E]" />
          <p className="text-sm font-medium">Loading dashboard…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0D1117] flex">
      {/* ------------------------------------------------------------------ */}
      {/* Desktop Sidebar — always visible on lg+ */}
      {/* ------------------------------------------------------------------ */}
      <div className="hidden lg:flex lg:shrink-0">
        <Sidebar user={user} />
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Mobile Sidebar — slides in as overlay */}
      {/* ------------------------------------------------------------------ */}
      {sidebarOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
          {/* Drawer */}
          <div className="fixed inset-y-0 left-0 z-50 lg:hidden flex">
            <Sidebar user={user} onClose={() => setSidebarOpen(false)} />
          </div>
        </>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* Main content area */}
      {/* ------------------------------------------------------------------ */}
      <div className="flex-1 flex flex-col min-w-0">
        <Header
          user={user}
          title={title}
          onMenuToggle={() => setSidebarOpen((o) => !o)}
        />

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
