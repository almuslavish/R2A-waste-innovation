"use client";

import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { getCurrentUser } from "@/lib/mockAuth";
import {
  PackagePlus,
  ListChecks,
  Navigation,
  CreditCard,
  FileText,
  AlertCircle,
  Bell,
  ArrowRight,
  CheckCircle2,
  Clock,
  Recycle,
} from "lucide-react";

const stats = [
  { label: "My Requests", value: "5", icon: ListChecks, color: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/20" },
  { label: "Scheduled", value: "2", icon: Clock, color: "text-amber-400", bg: "bg-amber-500/10 border-amber-500/20" },
  { label: "Completed", value: "14", icon: CheckCircle2, color: "text-[#22C55E]", bg: "bg-[#16A34A]/10 border-[#16A34A]/20" },
  { label: "Outstanding (₦)", value: "₦3,500", icon: CreditCard, color: "text-red-400", bg: "bg-red-500/10 border-red-500/20" },
];

const myRequests = [
  { id: "REQ-041", type: "General Waste", date: "12 Aug 2026", status: "scheduled" },
  { id: "REQ-038", type: "Scrap Metal", date: "05 Aug 2026", status: "completed" },
  { id: "REQ-031", type: "E-Waste", date: "28 Jul 2026", status: "completed" },
  { id: "REQ-027", type: "PET Bottles", date: "20 Jul 2026", status: "completed" },
];

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    scheduled: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    "in-progress": "bg-amber-500/10 text-amber-400 border-amber-500/20",
    completed: "bg-[#16A34A]/10 text-[#22C55E] border-[#16A34A]/20",
    cancelled: "bg-red-500/10 text-red-400 border-red-500/20",
  };
  return (
    <span className={`px-2 py-0.5 rounded-lg text-xs font-semibold border ${map[status] ?? "bg-slate-700 text-slate-300 border-slate-600"}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

export default function UserDashboardPage() {
  const user = getCurrentUser();

  return (
    <DashboardLayout title="My Dashboard" requiredRoute="/dashboard/user">
      <div className="space-y-8">
        {/* Welcome + CTA */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-white tracking-tight">
              Hello, {user?.name ?? "there"} 👋
            </h2>
            <p className="text-slate-400 text-sm mt-1">
              Manage your waste collection requests and payments here.
            </p>
          </div>
          <a
            href="/dashboard/user/request"
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-bold transition-all duration-200 shadow-lg shadow-[#16A34A]/25 group w-full sm:w-auto justify-center"
          >
            <PackagePlus className="w-4 h-4" />
            <span>Request Waste Collection</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {stats.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.label} className={`p-5 rounded-2xl border bg-[#1E293B]/50 ${s.bg} flex items-start justify-between`}>
                <div>
                  <p className="text-slate-400 text-xs font-medium">{s.label}</p>
                  <p className="text-2xl font-extrabold text-white mt-1">{s.value}</p>
                </div>
                <div className={`p-2.5 rounded-xl ${s.bg}`}>
                  <Icon className={`w-5 h-5 ${s.color}`} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick links */}
        <div>
          <h3 className="text-base font-bold text-white mb-4">Quick Access</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {[
              { label: "Request Pickup", href: "/dashboard/user/request", icon: PackagePlus },
              { label: "My Requests", href: "/dashboard/user/requests", icon: ListChecks },
              { label: "Tracking", href: "/dashboard/user/tracking", icon: Navigation },
              { label: "Payments", href: "/dashboard/user/payments", icon: CreditCard },
              { label: "Invoices", href: "/dashboard/user/invoices", icon: FileText },
              { label: "Complaints", href: "/dashboard/user/complaints", icon: AlertCircle },
              { label: "Notifications", href: "/dashboard/user/notifications", icon: Bell },
              { label: "Recyclables", href: "/dashboard/user/recyclables", icon: Recycle },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className="group p-4 rounded-2xl bg-[#1E293B]/60 border border-slate-700/50 hover:border-[#16A34A]/50 hover:bg-[#14532D]/20 transition-all duration-200 flex flex-col items-center gap-2 text-center"
                >
                  <div className="w-9 h-9 rounded-xl bg-slate-800 group-hover:bg-[#14532D]/60 border border-slate-700 group-hover:border-[#16A34A]/30 flex items-center justify-center transition-all">
                    <Icon className="w-4 h-4 text-slate-400 group-hover:text-[#22C55E] transition-colors" />
                  </div>
                  <span className="text-xs font-semibold text-slate-300 group-hover:text-white transition-colors">{item.label}</span>
                </a>
              );
            })}
          </div>
        </div>

        {/* My recent requests */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <ListChecks className="w-4 h-4 text-[#22C55E]" />
              <h3 className="text-base font-bold text-white">My Recent Requests</h3>
            </div>
            <a href="/dashboard/user/requests" className="text-xs text-[#22C55E] hover:text-[#16A34A] transition-colors font-medium">
              View all →
            </a>
          </div>
          <div className="rounded-2xl border border-slate-700/50 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-800/60 text-slate-400 text-xs">
                    <th className="text-left px-4 py-3 font-semibold">ID</th>
                    <th className="text-left px-4 py-3 font-semibold">Type</th>
                    <th className="text-left px-4 py-3 font-semibold hidden sm:table-cell">Date</th>
                    <th className="text-left px-4 py-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700/50">
                  {myRequests.map((r) => (
                    <tr key={r.id} className="bg-[#1E293B]/30 hover:bg-[#1E293B]/60 transition-colors">
                      <td className="px-4 py-3 text-slate-400 font-mono text-xs">{r.id}</td>
                      <td className="px-4 py-3 text-white font-medium">{r.type}</td>
                      <td className="px-4 py-3 text-slate-400 hidden sm:table-cell">{r.date}</td>
                      <td className="px-4 py-3"><StatusBadge status={r.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Bell className="w-4 h-4 text-[#22C55E]" />
            <h3 className="text-base font-bold text-white">Notifications</h3>
          </div>
          <div className="space-y-2">
            {[
              { text: "Your collection REQ-041 is scheduled for 12 August 2026 at 9:00 AM", icon: CheckCircle2, color: "text-[#22C55E]" },
              { text: "Invoice #INV-0082 of ₦3,500 is due on 15 August 2026", icon: CreditCard, color: "text-amber-400" },
              { text: "Your scrap metal collection REQ-038 has been completed", icon: Recycle, color: "text-blue-400" },
            ].map((n, i) => {
              const Icon = n.icon;
              return (
                <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-[#1E293B]/60 border border-slate-700/50">
                  <Icon className={`w-4 h-4 mt-0.5 shrink-0 ${n.color}`} />
                  <p className="text-sm text-slate-300">{n.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
