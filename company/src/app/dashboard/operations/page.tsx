"use client";

import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { getCurrentUser } from "@/lib/mockAuth";
import {
  Recycle,
  UserCheck,
  Car,
  ClipboardList,
  ArrowUpRight,
  Bell,
  Calendar,
  MapPin,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

const stats = [
  { label: "Collections Today", value: "94", icon: Recycle, color: "text-[#22C55E]", bg: "bg-[#16A34A]/10 border-[#16A34A]/20" },
  { label: "Active Workers", value: "18", icon: UserCheck, color: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/20" },
  { label: "Vehicles Active", value: "7", icon: Car, color: "text-amber-400", bg: "bg-amber-500/10 border-amber-500/20" },
  { label: "Pending Requests", value: "23", icon: ClipboardList, color: "text-red-400", bg: "bg-red-500/10 border-red-500/20" },
];

const sections = [
  { label: "Collection Requests", description: "View and assign pending pickup requests", href: "/dashboard/operations/requests" },
  { label: "Schedule", description: "Daily and weekly collection schedule", href: "/dashboard/operations/schedule" },
  { label: "Workers", description: "Field workers and their assignments", href: "/dashboard/operations/workers" },
  { label: "Vehicles", description: "Fleet tracking and maintenance status", href: "/dashboard/operations/vehicles" },
  { label: "Routes", description: "Optimised collection routes", href: "/dashboard/operations/routes" },
  { label: "Assignments", description: "Assign workers to routes and requests", href: "/dashboard/operations/assignments" },
  { label: "Daily Operations", description: "Today's ops log and field updates", href: "/dashboard/operations/daily" },
  { label: "Reports", description: "Collection efficiency and performance", href: "/dashboard/operations/reports" },
];

const schedule = [
  { id: "COL-021", area: "Barnawa GRA", worker: "Musa Aliyu", vehicle: "KD-203-AA", time: "07:00", status: "completed" },
  { id: "COL-022", area: "Malali Estate", worker: "Chidi Okafor", vehicle: "KD-107-BB", time: "09:30", status: "in-progress" },
  { id: "COL-023", area: "Tudun Wada", worker: "Fatima Bello", vehicle: "KD-089-CC", time: "11:00", status: "pending" },
  { id: "COL-024", area: "Sabon Tasha", worker: "Emeka Nwosu", vehicle: "KD-312-DD", time: "14:00", status: "pending" },
];

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    completed: "bg-[#16A34A]/10 text-[#22C55E] border-[#16A34A]/20",
    "in-progress": "bg-blue-500/10 text-blue-400 border-blue-500/20",
    pending: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  };
  const labels: Record<string, string> = {
    completed: "Completed",
    "in-progress": "In Progress",
    pending: "Pending",
  };
  return (
    <span className={`px-2 py-0.5 rounded-lg text-xs font-semibold border ${map[status] ?? ""}`}>
      {labels[status] ?? status}
    </span>
  );
}

export default function OperationsDashboardPage() {
  const user = getCurrentUser();

  return (
    <DashboardLayout title="Operations Dashboard" requiredRoute="/dashboard/operations">
      <div className="space-y-8">
        {/* Welcome */}
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight">
            Good morning, {user?.name ?? "Manager"} 👋
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Today you have 94 collections scheduled across 7 active routes.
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
          <h3 className="text-base font-bold text-white mb-4">Operations Sections</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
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

        {/* Today's schedule */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-4 h-4 text-[#22C55E]" />
            <h3 className="text-base font-bold text-white">Today&apos;s Collection Schedule</h3>
          </div>
          <div className="rounded-2xl border border-slate-700/50 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-800/60 text-slate-400 text-xs">
                    <th className="text-left px-4 py-3 font-semibold">ID</th>
                    <th className="text-left px-4 py-3 font-semibold">Area</th>
                    <th className="text-left px-4 py-3 font-semibold hidden sm:table-cell">Worker</th>
                    <th className="text-left px-4 py-3 font-semibold hidden md:table-cell">Vehicle</th>
                    <th className="text-left px-4 py-3 font-semibold">Time</th>
                    <th className="text-left px-4 py-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-700/50">
                  {schedule.map((row) => (
                    <tr key={row.id} className="bg-[#1E293B]/30 hover:bg-[#1E293B]/60 transition-colors">
                      <td className="px-4 py-3 text-slate-400 font-mono text-xs">{row.id}</td>
                      <td className="px-4 py-3 text-white font-medium">
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-3 h-3 text-[#22C55E] shrink-0" />
                          {row.area}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-slate-400 hidden sm:table-cell">{row.worker}</td>
                      <td className="px-4 py-3 text-slate-400 hidden md:table-cell">{row.vehicle}</td>
                      <td className="px-4 py-3 text-slate-300">{row.time}</td>
                      <td className="px-4 py-3"><StatusBadge status={row.status} /></td>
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
              { text: "Vehicle KD-203-AA completed route and returned to depot", icon: CheckCircle2, color: "text-[#22C55E]" },
              { text: "Worker Chidi Okafor reported traffic delay on Malali route", icon: AlertCircle, color: "text-amber-400" },
              { text: "23 new pickup requests need assignment", icon: ClipboardList, color: "text-blue-400" },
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
