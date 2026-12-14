"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bell,
  Building2,
  Globe,
  Menu,
  Palette,
  PanelLeftClose,
  PanelLeftOpen,
  Phone,
  Search,
  Sparkles,
  User,
} from "lucide-react";
import { HRM_DOMAINS, TOTAL_HRM_ROUTES, formatRouteTitle } from "@/config/hrmDomains";
import { THEME_LIST } from "@/data/themes";
import { useShell, type ActiveModule } from "@/store/useShellStore";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Popover } from "@/components/ui/popover";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

function getTimeGreeting(): string {
  const hr = new Date().getHours();
  if (hr < 12) return "Good Morning";
  if (hr < 17) return "Good Afternoon";
  return "Good Evening";
}

export function TopNav() {
  const router = useRouter();
  const {
    themeId,
    setThemeId,
    glassBlur,
    setGlassBlur,
    sidebarCollapsed,
    toggleSidebar,
    setMobileSidebarOpen,
    fontSize,
    setFontSize,
    language,
    setLanguage,
    activeModule,
    setActiveModule,
    userName,
    userRole,
  } = useShell();

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const topbarHeight = fontSize * 4;

  const filteredRoutes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list: { domain: string; route: string; title: string }[] = [];
    for (const d of HRM_DOMAINS) {
      for (const r of d.routes) {
        const title = formatRouteTitle(r);
        if (
          !q ||
          r.toLowerCase().includes(q) ||
          d.label.toLowerCase().includes(q) ||
          title.toLowerCase().includes(q)
        ) {
          list.push({ domain: d.label, route: r, title });
        }
      }
    }
    return list.slice(0, 24);
  }, [searchQuery]);

  const notifications = [
    { id: 1, title: "34 Pending Approvals", desc: "12 SSP · 8 Leave · 14 KPI reviews", href: "/approvals/all-pending-approval" },
    { id: 2, title: "Custom Dashboard Updated", desc: "HR Administrator template published", href: "/custom-dashboard" },
    { id: 3, title: "Monthly Salary Process Ready", desc: "Payroll cycle lock awaiting check", href: "/payroll/(salary-process)/check-salary" },
  ];

  return (
    <TooltipProvider delayDuration={180}>
      <header
        className="sticky top-0 z-30 border-b border-white/15 bg-black/20 backdrop-blur-xl px-3 sm:px-5 flex items-center justify-between gap-2"
        style={{ height: `${topbarHeight}px` }}
      >
        {/* Left: Branding, Module Badge, Sidebar Toggle & Greeting */}
        <div className="flex items-center gap-2.5 min-w-0">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="lg:hidden h-8 w-8"
            onClick={() => setMobileSidebarOpen(true)}
            aria-label="Open mobile menu"
          >
            <Menu className="h-4 w-4" />
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="hidden lg:inline-flex h-8 w-8"
            onClick={toggleSidebar}
            aria-label="Toggle sidebar"
          >
            {sidebarCollapsed ? (
              <PanelLeftOpen className="h-4 w-4" />
            ) : (
              <PanelLeftClose className="h-4 w-4" />
            )}
          </Button>

          <Link href="/dashboard" className="flex items-center gap-2 shrink-0">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/25 bg-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]">
              <Sparkles className="h-4 w-4 text-[var(--accent)]" />
            </div>
            <div className="hidden sm:block">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold tracking-wide text-white">PAKIZA</span>
                <Badge variant="accent" className="text-[10px] px-1.5 py-0">
                  {activeModule}
                </Badge>
              </div>
              <p className="text-[10px] text-white/55 leading-none mt-0.5">
                {getTimeGreeting()}, {userName.split(" ")[0]}
              </p>
            </div>
          </Link>

          {/* GlobalSearch Trigger */}
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="ml-1 hidden md:flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs text-white/60 hover:bg-white/[0.12] hover:text-white transition-colors cursor-pointer min-w-[200px] lg:min-w-[240px]"
          >
            <Search className="h-3.5 w-3.5 text-white/50" />
            <span className="truncate">Search {TOTAL_HRM_ROUTES} HRM routes...</span>
          </button>
        </div>

        {/* Right: Controls, Multi-Color Theme Switcher, Utilities & UserMenu */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="md:hidden h-8 w-8"
            onClick={() => setSearchOpen(true)}
            aria-label="Search routes"
          >
            <Search className="h-4 w-4" />
          </Button>

          {/* Multi-Color Glass Theme Switcher (ModeToggle) */}
          <div className="flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] px-2 py-1">
            <Palette className="h-3.5 w-3.5 text-white/70 hidden sm:block" />
            <div className="flex items-center gap-1">
              {THEME_LIST.map((t) => {
                const active = t.id === themeId;
                return (
                  <Tooltip key={t.id}>
                    <TooltipTrigger asChild>
                      <button
                        type="button"
                        onClick={() => setThemeId(t.id)}
                        aria-label={`Switch theme to ${t.name}`}
                        className={cn(
                          "h-4 w-4 rounded-full border transition-all cursor-pointer",
                          active
                            ? "scale-115 border-white shadow-[0_0_10px_rgba(255,255,255,0.65)]"
                            : "border-white/25 opacity-75 hover:opacity-100 hover:scale-105"
                        )}
                        style={{
                          background: `linear-gradient(135deg, ${t.swatch} 0%, ${t.swatchSecondary} 100%)`,
                        }}
                      />
                    </TooltipTrigger>
                    <TooltipContent>
                      <div className="font-semibold">{t.name}</div>
                      <div className="text-[10px] text-white/65">{t.tagline}</div>
                    </TooltipContent>
                  </Tooltip>
                );
              })}
            </div>
            <div className="hidden xl:flex items-center gap-1 pl-1 border-l border-white/15">
              {[
                { label: "S", val: 10, name: "Subtle Frost" },
                { label: "M", val: 18, name: "Balanced Glass" },
                { label: "L", val: 28, name: "Deep Blur" },
              ].map((p) => (
                <button
                  key={p.label}
                  type="button"
                  title={p.name}
                  onClick={() => setGlassBlur(p.val)}
                  className={cn(
                    "rounded px-1.5 py-0.5 text-[10px] font-semibold cursor-pointer",
                    glassBlur === p.val
                      ? "bg-white/20 text-white"
                      : "text-white/55 hover:text-white"
                  )}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* FontSizeControl */}
          <div className="hidden xl:flex items-center rounded-xl border border-white/15 bg-white/[0.06] px-1 py-0.5">
            <button
              type="button"
              onClick={() => setFontSize(Math.max(12, fontSize - 1))}
              className="px-1.5 py-0.5 text-[10px] text-white/70 hover:text-white cursor-pointer"
              title="Decrease font size"
            >
              A-
            </button>
            <span className="text-[10px] font-semibold text-white/85 px-1 tabular-nums">
              {fontSize}
            </span>
            <button
              type="button"
              onClick={() => setFontSize(Math.min(17, fontSize + 1))}
              className="px-1.5 py-0.5 text-[10px] text-white/70 hover:text-white cursor-pointer"
              title="Increase font size"
            >
              A+
            </button>
          </div>

          {/* LanguageSwitcher */}
          <button
            type="button"
            onClick={() => setLanguage(language === "EN" ? "BN" : "EN")}
            className="hidden sm:inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/[0.06] px-2 py-1 text-[11px] font-medium text-white/80 hover:bg-white/[0.12] cursor-pointer"
            title="Switch language"
          >
            <Globe className="h-3 w-3 text-white/60" />
            {language}
          </button>

          {/* CorporateModule Switcher */}
          <Popover
            trigger={
              <button
                type="button"
                className="hidden md:inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.06] px-2.5 py-1 text-[11px] font-medium text-white/85 hover:bg-white/[0.12] cursor-pointer"
              >
                <Building2 className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>{activeModule}</span>
              </button>
            }
            className="w-48 p-2"
          >
            <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-white/50">
              Corporate Module
            </div>
            {(["HRIS", "VMS", "Accounts", "Inventory"] as ActiveModule[]).map((mod) => (
              <button
                key={mod}
                type="button"
                onClick={() => setActiveModule(mod)}
                className={cn(
                  "flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs cursor-pointer",
                  activeModule === mod
                    ? "bg-white/15 text-white font-semibold"
                    : "text-white/75 hover:bg-white/10"
                )}
              >
                <span>{mod}</span>
                {activeModule === mod && (
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                )}
              </button>
            ))}
          </Popover>

          {/* /phonebook shortcut */}
          <Tooltip>
            <TooltipTrigger asChild>
              <Link
                href="/phonebook"
                className="hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-white/80 hover:bg-white/[0.14] hover:text-white transition-colors"
              >
                <Phone className="h-3.5 w-3.5" />
              </Link>
            </TooltipTrigger>
            <TooltipContent>Corporate Phonebook (/phonebook)</TooltipContent>
          </Tooltip>

          {/* Notifications Bell Popover */}
          <Popover
            trigger={
              <button
                type="button"
                aria-label="Notifications"
                className="relative inline-flex h-8 w-8 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-white/80 hover:bg-white/[0.14] cursor-pointer"
              >
                <Bell className="h-3.5 w-3.5" />
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[var(--accent)]" />
              </button>
            }
            className="w-72"
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="font-semibold text-white">Notifications</span>
              <Badge variant="accent">3 New</Badge>
            </div>
            <div className="space-y-1.5">
              {notifications.map((n) => (
                <Link
                  key={n.id}
                  href={n.href}
                  className="block rounded-xl border border-white/10 bg-white/[0.04] p-2 hover:bg-white/[0.1] transition-colors"
                >
                  <div className="font-medium text-white">{n.title}</div>
                  <div className="text-[11px] text-white/60">{n.desc}</div>
                </Link>
              ))}
            </div>
          </Popover>

          {/* UserMenu */}
          <Popover
            trigger={
              <button
                type="button"
                className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.08] px-2 py-1 text-left hover:bg-white/[0.15] cursor-pointer"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--accent)]/80 text-[11px] font-bold text-white">
                  {userName
                    .split(" ")
                    .filter(Boolean)
                    .slice(0, 2)
                    .map((n) => n[0]?.toUpperCase())
                    .join("")}
                </span>
                <span className="hidden lg:block leading-tight">
                  <span className="block text-[11px] font-semibold text-white">{userName}</span>
                  <span className="block text-[9.5px] text-white/60">{userRole}</span>
                </span>
              </button>
            }
            className="w-56 p-2"
          >
            <div className="px-2.5 py-2 border-b border-white/10 mb-1">
              <div className="font-semibold text-white">{userName}</div>
              <div className="text-[11px] text-white/55">{userRole} · PKZ-1042</div>
            </div>
            {[
              { label: "Organization Dashboard", href: "/dashboard" },
              { label: "My Self-Service Dashboard", href: "/my-dashboard" },
              { label: "Custom Dashboard Viewer", href: "/custom-dashboard" },
              { label: "Dashboard Maker (Admin)", href: "/user-management/dashboard-maker" },
              { label: "My Profile", href: "/profile" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs text-white/80 hover:bg-white/12 hover:text-white"
              >
                <User className="h-3.5 w-3.5 text-white/50" />
                {item.label}
              </Link>
            ))}
          </Popover>
        </div>
      </header>

      {/* Global Search Dialog across all 224 HRM routes */}
      <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
        <DialogContent onClose={() => setSearchOpen(false)} className="max-w-xl">
          <DialogHeader>
            <DialogTitle>Global HRM Route Explorer</DialogTitle>
          </DialogHeader>
          <Input
            autoFocus
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Type route, domain or module (e.g. dashboard-maker, payroll, kpi, ssp)..."
            className="mb-3 h-9"
          />
          <div className="max-h-72 overflow-y-auto space-y-1 pr-1">
            {filteredRoutes.map((item) => (
              <button
                key={item.route}
                type="button"
                onClick={() => {
                  setSearchOpen(false);
                  router.push(item.route.replace(/\[[^\]]+\]/g, "1"));
                }}
                className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-left hover:bg-white/[0.12] cursor-pointer"
              >
                <div>
                  <div className="text-xs font-medium text-white">{item.title}</div>
                  <div className="text-[10.5px] text-white/50">{item.route}</div>
                </div>
                <Badge variant="subtle">{item.domain}</Badge>
              </button>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </TooltipProvider>
  );
}
