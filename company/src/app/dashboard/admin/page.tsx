"use client";

import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { getCurrentUser } from "@/lib/mockAuth";
import {
  Users,
  ClipboardList,
  Recycle,
  CreditCard,
  TrendingUp,
  Bell,
  AlertCircle,
  ArrowUpRight,
} from "lucide-react";

// ---------------------------------------------------------------------------
// Mock stats — replace with real API calls in Phase 2
// ---------------------------------------------------------------------------
const stats = [
  { label: "Total Users", value: "1,248", change: "+12%", icon: Users, color: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/20" },
  { label: "Service Requests", value: "348", change: "+8%", icon: ClipboardList, color: "text-amber-400", bg: "bg-amber-500/10 border-amber-500/20" },
  { label: "Collections Today", value: "94", change: "+3%", icon: Recycle, color: "text-[#22C55E]", bg: "bg-[#16A34A]/10 border-[#16A34A]/20" },
  { label: "Revenue (₦)", value: "₦2.4M", change: "+18%", icon: CreditCard, color: "text-purple-400", bg: "bg-purple-500/10 border-purple-500/20" },
];

const sections = [
  { label: "Users", description: "Manage registered customers and accounts", href: "/dashboard/admin/users" },
  { label: "Staff", description: "Manage employees and roles", href: "/dashboard/admin/staff" },
  { label: "Customer Care", description: "Monitor support tickets and complaints", href: "/dashboard/admin/customer-care" },
  { label: "Operations", description: "Collection schedule and field management", href: "/dashboard/admin/operations" },
  { label: "Waste Collection", description: "Pickup requests and collection tracking", href: "/dashboard/admin/collection" },
  { label: "Payments", description: "Revenue, invoices, and payment records", href: "/dashboard/admin/payments" },
  { label: "Reports", description: "Analytics and performance reports", href: "/dashboard/admin/reports" },
  { label: "Settings", description: "System configuration and preferences", href: "/dashboard/admin/settings" },
];

const notifications = [
  { text: "5 new service requests pending approval", time: "2 min ago", type: "warning" },
  { text: "Collection route #12 completed successfully", time: "15 min ago", type: "success" },
  { text: "New user registered: Amaka Ibrahim", time: "1 hr ago", type: "info" },
  { text: "Payment of ₦45,000 received from Biggs Ltd", time: "2 hr ago", type: "success" },
];

export default function AdminDashboardPage() {
  const user = getCurrentUser();

  return (
    <DashboardLayout title="Admin Dashboard" requiredRoute="/dashboard/admin">
      <div className="space-y-8">
        {/* Welcome */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-white tracking-tight">
              Welcome back, {user?.name ?? "Admin"} 👋
            </h2>
            <p className="text-slate-400 text-sm mt-1">
              Here&apos;s an overview of R2A Waste Innovation today.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400 bg-slate-800/60 border border-slate-700 px-3 py-2 rounded-xl">
            <TrendingUp className="w-3.5 h-3.5 text-[#22C55E]" />
            <span>All systems operational</span>
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className={`p-5 rounded-2xl border bg-[#1E293B]/50 ${stat.bg} flex items-start justify-between`}
              >
                <div>
                  <p className="text-slate-400 text-xs font-medium">{stat.label}</p>
                  <p className="text-2xl font-extrabold text-white mt-1">{stat.value}</p>
                  <span className="text-xs text-[#22C55E] font-semibold mt-1 inline-block">
                    {stat.change} this month
                  </span>
                </div>
                <div className={`p-2.5 rounded-xl ${stat.bg}`}>
                  <Icon className={`w-5 h-5 ${stat.color}`} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Management sections */}
        <div>
          <h3 className="text-base font-bold text-white mb-4">Management Sections</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
            {sections.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="group p-4 rounded-2xl bg-[#1E293B]/60 border border-slate-700/50 hover:border-[#16A34A]/50 hover:bg-[#14532D]/20 transition-all duration-200 flex flex-col gap-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-white text-sm font-semibold group-hover:text-[#22C55E] transition-colors">
                    {s.label}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-[#22C55E] transition-colors" />
                </div>
                <p className="text-slate-500 text-xs leading-relaxed">{s.description}</p>
              </a>
            ))}
          </div>
        </div>

        {/* Notifications */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Bell className="w-4 h-4 text-[#22C55E]" />
            <h3 className="text-base font-bold text-white">Recent Notifications</h3>
          </div>
          <div className="space-y-2">
            {notifications.map((n, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-4 rounded-xl bg-[#1E293B]/60 border border-slate-700/50"
              >
                <AlertCircle
                  className={`w-4 h-4 mt-0.5 shrink-0 ${
                    n.type === "success"
                      ? "text-[#22C55E]"
                      : n.type === "warning"
                      ? "text-amber-400"
                      : "text-blue-400"
                  }`}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-slate-300">{n.text}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{n.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
