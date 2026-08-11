"use client";

import { useRouter } from "next/navigation";
import { Menu, Bell, LogOut, ChevronDown } from "lucide-react";
import { mockSignOut, type SessionUser } from "@/lib/mockAuth";
import { getRoleLabel } from "@/lib/auth/roles";
import { useState } from "react";

interface HeaderProps {
  user: SessionUser;
  title: string;
  onMenuToggle: () => void;
}

export default function Header({ user, title, onMenuToggle }: HeaderProps) {
  const router = useRouter();
  const [profileOpen, setProfileOpen] = useState(false);

  function handleLogout() {
    mockSignOut();
    router.push("/login");
  }

  return (
    <header className="h-16 bg-[#0F172A] border-b border-slate-800 flex items-center px-4 sm:px-6 gap-4 shrink-0 relative z-10">
      {/* Mobile menu toggle */}
      <button
        type="button"
        onClick={onMenuToggle}
        aria-label="Toggle sidebar"
        className="lg:hidden p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Page title */}
      <h1 className="text-base font-bold text-white truncate flex-1">{title}</h1>

      {/* Right actions */}
      <div className="flex items-center gap-2">
        {/* Notifications bell */}
        <button
          type="button"
          aria-label="Notifications"
          className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors relative"
        >
          <Bell className="w-5 h-5" />
          {/* Unread dot */}
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#22C55E] ring-2 ring-[#0F172A]" />
        </button>

        {/* Profile dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setProfileOpen((o) => !o)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl hover:bg-slate-800 transition-colors"
            aria-haspopup="true"
            aria-expanded={profileOpen}
          >
            <div className="w-7 h-7 rounded-lg bg-[#14532D] border border-[#16A34A]/30 flex items-center justify-center shrink-0">
              <span className="text-[#22C55E] font-bold text-xs">
                {user.name.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="hidden sm:flex flex-col items-start min-w-0">
              <span className="text-white text-xs font-semibold truncate max-w-[120px]">
                {user.name}
              </span>
              <span className="text-slate-500 text-[10px] truncate max-w-[120px]">
                {getRoleLabel(user.role)}
              </span>
            </div>
            <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${profileOpen ? "rotate-180" : ""}`} />
          </button>

          {/* Dropdown */}
          {profileOpen && (
            <div className="absolute right-0 top-full mt-2 w-48 bg-[#1E293B] border border-slate-700 rounded-xl shadow-xl py-1 z-50">
              <div className="px-4 py-2 border-b border-slate-700">
                <p className="text-white text-xs font-semibold truncate">{user.name}</p>
                <p className="text-slate-400 text-[11px] truncate">{user.email}</p>
              </div>
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-slate-300 hover:bg-red-500/10 hover:text-red-400 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
