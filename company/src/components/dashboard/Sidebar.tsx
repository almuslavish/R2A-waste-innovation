"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Headphones,
  Truck,
  Recycle,
  CreditCard,
  BarChart3,
  Settings,
  MessageSquare,
  ClipboardList,
  AlertCircle,
  Ticket,
  Calendar,
  MapPin,
  UserCheck,
  Car,
  Route,
  FileText,
  User,
  PackagePlus,
  ListChecks,
  Navigation,
  Bell,
  LogOut,
  ChevronRight,
} from "lucide-react";
import { mockSignOut, type SessionUser } from "@/lib/mockAuth";
import { getDashboardPath, getRoleLabel, type UserRole } from "@/lib/auth/roles";

// ---------------------------------------------------------------------------
// Nav item definitions per role
// ---------------------------------------------------------------------------

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
}

function getNavItems(role: UserRole, basePath: string): NavItem[] {
  switch (role) {
    case "admin":
      return [
        { label: "Overview", href: basePath, icon: LayoutDashboard },
        { label: "Users", href: `${basePath}/users`, icon: Users },
        { label: "Staff", href: `${basePath}/staff`, icon: UserCheck },
        { label: "Customer Care", href: `${basePath}/customer-care`, icon: Headphones },
        { label: "Operations", href: `${basePath}/operations`, icon: Truck },
        { label: "Waste Collection", href: `${basePath}/collection`, icon: Recycle },
        { label: "Payments", href: `${basePath}/payments`, icon: CreditCard },
        { label: "Reports", href: `${basePath}/reports`, icon: BarChart3 },
        { label: "Settings", href: `${basePath}/settings`, icon: Settings },
      ];
    case "customer_care":
      return [
        { label: "Overview", href: basePath, icon: LayoutDashboard },
        { label: "Customers", href: `${basePath}/customers`, icon: Users },
        { label: "Service Requests", href: `${basePath}/requests`, icon: ClipboardList },
        { label: "Complaints", href: `${basePath}/complaints`, icon: AlertCircle },
        { label: "Support Tickets", href: `${basePath}/tickets`, icon: Ticket },
        { label: "Messages", href: `${basePath}/messages`, icon: MessageSquare },
        { label: "Customer Info", href: `${basePath}/info`, icon: FileText },
      ];
    case "operations_manager":
      return [
        { label: "Overview", href: basePath, icon: LayoutDashboard },
        { label: "Collection Requests", href: `${basePath}/requests`, icon: ClipboardList },
        { label: "Schedule", href: `${basePath}/schedule`, icon: Calendar },
        { label: "Workers", href: `${basePath}/workers`, icon: UserCheck },
        { label: "Vehicles", href: `${basePath}/vehicles`, icon: Car },
        { label: "Routes", href: `${basePath}/routes`, icon: Route },
        { label: "Assignments", href: `${basePath}/assignments`, icon: MapPin },
        { label: "Daily Ops", href: `${basePath}/daily`, icon: ListChecks },
        { label: "Reports", href: `${basePath}/reports`, icon: BarChart3 },
      ];
    case "user":
    default:
      return [
        { label: "Overview", href: basePath, icon: LayoutDashboard },
        { label: "My Profile", href: `${basePath}/profile`, icon: User },
        { label: "Request Pickup", href: `${basePath}/request`, icon: PackagePlus },
        { label: "My Requests", href: `${basePath}/requests`, icon: ListChecks },
        { label: "Tracking", href: `${basePath}/tracking`, icon: Navigation },
        { label: "Payments", href: `${basePath}/payments`, icon: CreditCard },
        { label: "Invoices", href: `${basePath}/invoices`, icon: FileText },
        { label: "Complaints", href: `${basePath}/complaints`, icon: AlertCircle },
        { label: "Notifications", href: `${basePath}/notifications`, icon: Bell },
      ];
  }
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

interface SidebarProps {
  user: SessionUser;
  onClose?: () => void;
}

export default function Sidebar({ user, onClose }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const basePath = getDashboardPath(user.role);
  const navItems = getNavItems(user.role, basePath);

  function handleLogout() {
    mockSignOut();
    router.push("/login");
  }

  return (
    <aside className="flex flex-col h-full bg-[#0F172A] border-r border-slate-800 w-64">
      {/* Brand */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-slate-800 shrink-0">
        <div className="w-9 h-9 bg-[#14532D] rounded-xl flex items-center justify-center border border-[#16A34A]/40 shrink-0">
          <Recycle className="w-5 h-5 text-[#22C55E]" />
        </div>
        <div className="min-w-0">
          <p className="font-extrabold text-white text-sm tracking-tight leading-tight truncate">R2A</p>
          <p className="text-[10px] font-semibold tracking-widest text-[#16A34A] uppercase truncate">WASTE INNOVATION</p>
        </div>
      </div>

      {/* User info */}
      <div className="px-5 py-4 border-b border-slate-800 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#14532D] border border-[#16A34A]/30 flex items-center justify-center shrink-0">
            <span className="text-[#22C55E] font-bold text-sm">
              {user.name.charAt(0).toUpperCase()}
            </span>
          </div>
          <div className="min-w-0">
            <p className="text-white text-sm font-semibold truncate">{user.name}</p>
            <p className="text-slate-400 text-xs truncate">{getRoleLabel(user.role)}</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5" aria-label="Dashboard Navigation">
        {navItems.map((item) => {
          const Icon = item.icon;
          // Active if exact match or starts with href + "/"
          const isActive =
            pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group ${
                isActive
                  ? "bg-[#14532D]/60 text-[#22C55E] border border-[#16A34A]/30"
                  : "text-slate-400 hover:bg-slate-800/60 hover:text-white"
              }`}
            >
              <Icon className={`w-4 h-4 shrink-0 ${isActive ? "text-[#22C55E]" : "text-slate-500 group-hover:text-slate-300"}`} />
              <span className="truncate">{item.label}</span>
              {isActive && <ChevronRight className="w-3.5 h-3.5 ml-auto text-[#22C55E]/60" />}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="px-3 py-4 border-t border-slate-800 shrink-0">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-all duration-150 group"
        >
          <LogOut className="w-4 h-4 shrink-0 group-hover:text-red-400" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
