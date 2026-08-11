"use client";

import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { getCurrentUser } from "@/lib/mockAuth";
import {
  Users,
  ClipboardList,
  AlertCircle,
  Ticket,
  MessageSquare,
  ArrowUpRight,
  Bell,
  CheckCircle2,
} from "lucide-react";

const stats = [
  { label: "Total Customers", value: "1,248", icon: Users, color: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/20" },
  { label: "New Requests", value: "34", icon: ClipboardList, color: "text-amber-400", bg: "bg-amber-500/10 border-amber-500/20" },
  { label: "Open Complaints", value: "12", icon: AlertCircle, color: "text-red-400", bg: "bg-red-500/10 border-red-500/20" },
  { label: "Support Tickets", value: "28", icon: Ticket, color: "text-[#22C55E]", bg: "bg-[#16A34A]/10 border-[#16A34A]/20" },
];

const sections = [
  { label: "Customers", description: "View and manage customer accounts", href: "/dashboard/customer-care/customers" },
  { label: "Service Requests", description: "Handle incoming collection requests", href: "/dashboard/customer-care/requests" },
  { label: "Complaints", description: "Review and resolve customer complaints", href: "/dashboard/customer-care/complaints" },
  { label: "Support Tickets", description: "Manage open and closed support tickets", href: "/dashboard/customer-care/tickets" },
  { label: "Messages", description: "Customer messages and communications", href: "/dashboard/customer-care/messages" },
  { label: "Customer Info", description: "Customer profiles and history", href: "/dashboard/customer-care/info" },
];

const recentTickets = [
  { id: "TKT-001", customer: "Amaka Obi", subject: "Missed collection on Monday", status: "open", time: "10 min ago" },
  { id: "TKT-002", customer: "Ibrahim Yusuf", subject: "Wrong invoice amount", status: "pending", time: "45 min ago" },
  { id: "TKT-003", customer: "Grace Emmanuel", subject: "Request to change pickup day", status: "resolved", time: "2 hr ago" },
  { id: "TKT-004", customer: "James Adeyemi", subject: "App not loading properly", status: "open", time: "3 hr ago" },
];

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    open: "bg-red-500/10 text-red-400 border-red-500/20",
    pending: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    resolved: "bg-[#16A34A]/10 text-[#22C55E] border-[#16A34A]/20",
  };
  return (
    <span className={`px-2 py-0.5 rounded-lg text-xs font-semibold border ${map[status] ?? "bg-slate-700 text-slate-300 border-slate-600"}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

export default function CustomerCareDashboardPage() {
  const user = getCurrentUser();

  return (
    <DashboardLayout title="Customer Care Dashboard" requiredRoute="/dashboard/customer-care">
      <div className="space-y-8">
        {/* Welcome */}
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight">
            Welcome, {user?.name ?? "Agent"} 👋
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            You have 12 open tickets and 34 new service requests today.
          </p>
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

        {/* Management sections */}
        <div>
          <h3 className="text-base font-bold text-white mb-4">Management Sections</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {sections.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="group p-4 rounded-2xl bg-[#1E293B]/60 border border-slate-700/50 hover:border-[#16A34A]/50 hover:bg-[#14532D]/20 transition-all duration-200 flex flex-col gap-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-white text-sm font-semibold group-hover:text-[#22C55E] transition-colors">{s.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-[#22C55E] transition-colors" />
                </div>
                <p className="text-slate-500 text-xs leading-relaxed">{s.description}</p>
              </a>
            ))}
          </div>
        </div>

        {/* Recent tickets */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Ticket className="w-4 h-4 text-[#22C55E]" />
            <h3 className="text-base font-bold text-white">Recent Support Tickets</h3>
          </div>
          <div className="rounded-2xl border border-slate-700/50 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-800/60 text-slate-400 text-xs">
                    <th className="text-left px-4 py-3 font-semibold">ID</th>
                    <th className="text-left px-4 py-3 font-semibold">Customer</th>
                    <th className="text-left px-4 py-3 font-semibold hidden sm:table-cell">Subject</th>
                    <th className="text-left px-4 py-3 font-semibold">Status</th>
                    <th className="text-left px-4 py-3 font-semibold hidden md:table-cell">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700/50">
                  {recentTickets.map((t) => (
                    <tr key={t.id} className="bg-[#1E293B]/30 hover:bg-[#1E293B]/60 transition-colors">
                      <td className="px-4 py-3 text-slate-400 font-mono text-xs">{t.id}</td>
                      <td className="px-4 py-3 text-white font-medium">{t.customer}</td>
                      <td className="px-4 py-3 text-slate-400 hidden sm:table-cell">{t.subject}</td>
                      <td className="px-4 py-3"><StatusBadge status={t.status} /></td>
                      <td className="px-4 py-3 text-slate-500 text-xs hidden md:table-cell">{t.time}</td>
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
              { text: "New complaint from Ibrahim Yusuf assigned to you", icon: AlertCircle, color: "text-amber-400" },
              { text: "Ticket TKT-003 resolved by Grace Emmanuel", icon: CheckCircle2, color: "text-[#22C55E]" },
              { text: "4 new service requests awaiting assignment", icon: MessageSquare, color: "text-blue-400" },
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
