"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  LayoutDashboard,
  LayoutGrid,
  UserCheck,
  ShieldCheck,
  X,
} from "lucide-react";
import { useShell } from "@/store/useShellStore";
import { cn } from "@/lib/utils";

const DASHBOARD_LINKS = [
  { href: "/dashboard", label: "HRIS Dashboard", icon: LayoutDashboard },
  { href: "/my-dashboard", label: "My Dashboard", icon: UserCheck },
  { href: "/custom-dashboard", label: "Custom Dashboard", icon: LayoutGrid },
  { href: "/user-management/dashboard-maker", label: "Dashboard Maker", icon: ShieldCheck },
  { href: "/activity-log", label: "Activity Log", icon: Activity },
] as const;

export function getActiveSidebarHref(pathname: string): string {
  const match = DASHBOARD_LINKS.find(
    (item) => pathname === item.href || pathname.startsWith(`${item.href}/`)
  );
  return match?.href ?? "/dashboard";
}

interface SidebarContentProps {
  collapsed: boolean;
  onNavigate?: () => void;
}

function SidebarContent({ collapsed, onNavigate }: SidebarContentProps) {
  const pathname = usePathname() || "/dashboard";

  return (
    <div className="flex h-full flex-col py-3 px-2.5 overflow-y-auto">
      {/* Dashboards & Builder */}
      <div className="space-y-1">
        {!collapsed && (
          <div className="px-2.5 pb-1 text-[10px] font-semibold uppercase tracking-wider text-white/45">
            Dashboards &amp; Builder
          </div>
        )}
        {DASHBOARD_LINKS.map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href ||
            pathname.startsWith(`${item.href}/`) ||
            (pathname === "/" && item.href === "/dashboard");

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              title={collapsed ? item.label : undefined}
              className={cn(
                "flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-xs font-medium transition-all",
                collapsed && "justify-center px-0",
                isActive
                  ? "border border-[var(--accent)]/70 bg-white/14 text-white shadow-[0_0_16px_-6px_var(--accent-glow),inset_0_1px_0_rgba(255,255,255,0.25)]"
                  : "border border-transparent text-white/75 hover:bg-white/[0.08] hover:text-white"
              )}
            >
              <Icon
                className={cn(
                  "h-4 w-4 shrink-0",
                  isActive ? "text-[var(--accent)]" : "text-white/65"
                )}
              />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export function Sidebar() {
  const { sidebarCollapsed, mobileSidebarOpen, setMobileSidebarOpen } = useShell();

  return (
    <>
      {/* Desktop Collapsible Sidebar (225px / 80px) */}
      <aside
        className="hidden lg:block shrink-0 border-r border-white/12 bg-black/15 backdrop-blur-xl transition-all duration-300"
        style={{ width: sidebarCollapsed ? "80px" : "225px" }}
      >
        <div className="sticky top-14 h-[calc(100vh-56px)]">
          <SidebarContent collapsed={sidebarCollapsed} />
        </div>
      </aside>

      {/* Mobile Drawer (< 1024px) */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileSidebarOpen(false)}
          />
          <aside className="relative z-10 w-[250px] h-full border-r border-white/20 bg-zinc-950/90 backdrop-blur-2xl flex flex-col">
            <div className="flex items-center justify-between border-b border-white/12 px-4 py-3">
              <span className="text-xs font-bold tracking-wide text-white">PAKIZA HRIS</span>
              <button
                type="button"
                onClick={() => setMobileSidebarOpen(false)}
                className="rounded-lg p-1 text-white/60 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <SidebarContent
                collapsed={false}
                onNavigate={() => setMobileSidebarOpen(false)}
              />
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
