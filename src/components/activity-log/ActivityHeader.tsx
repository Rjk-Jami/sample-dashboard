"use client";

import React from "react";
import { Download, Eye, EyeOff, ShieldAlert, ShieldCheck, AlertTriangle } from "lucide-react";
import type { HealthThemeMode, ResolvedHealthTheme } from "@/data/activityLogData";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface ActivityHeaderProps {
  healthMode: HealthThemeMode;
  resolvedTheme: ResolvedHealthTheme;
  onChangeHealthMode: (mode: HealthThemeMode) => void;
  showBento: boolean;
  onToggleBento: () => void;
  onExportCsv: () => void;
  filteredCount: number;
}

const HEALTH_PILLS: { id: HealthThemeMode; label: string }[] = [
  { id: "auto", label: "Auto" },
  { id: "healthy", label: "Healthy" },
  { id: "warnings", label: "Warnings" },
  { id: "critical", label: "Critical" },
];

export function ActivityHeader({
  healthMode,
  resolvedTheme,
  onChangeHealthMode,
  showBento,
  onToggleBento,
  onExportCsv,
  filteredCount,
}: ActivityHeaderProps) {
  return (
    <header className="rounded-2xl border border-white/12 bg-white/[0.05] px-4 py-3.5 sm:px-5 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.22)]">
      <div className="flex flex-col gap-3.5 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-lg sm:text-xl font-semibold tracking-tight text-white">
              System Activity &amp; Audit Log
            </h1>
            <Badge
              variant="subtle"
              className={cn(
                "capitalize border",
                resolvedTheme === "critical"
                  ? "border-rose-400/50 bg-rose-500/20 text-rose-200"
                  : resolvedTheme === "warnings"
                    ? "border-amber-400/50 bg-amber-500/20 text-amber-200"
                    : "border-sky-400/40 bg-sky-500/15 text-sky-200"
              )}
            >
              {resolvedTheme === "critical" ? (
                <ShieldAlert className="h-3 w-3" />
              ) : resolvedTheme === "warnings" ? (
                <AlertTriangle className="h-3 w-3" />
              ) : (
                <ShieldCheck className="h-3 w-3" />
              )}
              {resolvedTheme} mode
            </Badge>
          </div>
          <p className="mt-0.5 text-xs text-white/65 italic">
            Real-time audit trail of API mutations, module actions, and employee operations.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Adaptive System Health Mode Selector */}
          <div className="flex items-center rounded-xl border border-white/15 bg-white/[0.04] p-0.5 backdrop-blur-md">
            {HEALTH_PILLS.map((pill) => {
              const isActive = healthMode === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => onChangeHealthMode(pill.id)}
                  className={cn(
                    "rounded-lg px-2.5 py-1 text-[11px] font-medium transition-all cursor-pointer",
                    isActive
                      ? "bg-white/18 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]"
                      : "text-white/60 hover:text-white"
                  )}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>

          <Button type="button" variant="glass" size="sm" onClick={onToggleBento}>
            {showBento ? (
              <>
                <EyeOff className="h-3.5 w-3.5" />
                Hide Bento Analytics
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5" />
                Show Bento Analytics
              </>
            )}
          </Button>

          <Button type="button" variant="accent" size="sm" onClick={onExportCsv}>
            <Download className="h-3.5 w-3.5" />
            Export CSV ({filteredCount})
          </Button>
        </div>
      </div>
    </header>
  );
}
