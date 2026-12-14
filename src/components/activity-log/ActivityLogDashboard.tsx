"use client";

import React, { useMemo, useState } from "react";
import {
  MOCK_ACTIVITY_LOGS,
  filterActivityLogs,
  type ActivityLogEntry,
  type ActivityLogFilters,
  type HealthThemeMode,
  type ResolvedHealthTheme,
} from "@/data/activityLogData";
import { ActivityHeader } from "./ActivityHeader";
import { ActivityKpiGrid } from "./ActivityKpiGrid";
import { BentoAnalyticsGrid } from "./BentoAnalyticsGrid";
import { ActivityFilterBar } from "./ActivityFilterBar";
import { ActivityAuditTable } from "./ActivityAuditTable";
import { ActivityDetailDrawer } from "./ActivityDetailDrawer";

const INITIAL_FILTERS: ActivityLogFilters = {
  search: "",
  module: "all",
  method: "all",
  statusGroup: "all",
  dateRange: "quarter",
  employeeId: "all",
  page: 1,
};

const PAGE_SIZE = 6;

const ADAPTIVE_THEME_STYLES: Record<ResolvedHealthTheme, string> = {
  healthy:
    "bg-gradient-to-br from-[#0f172a] via-[#172338] to-[#1e293b] border-sky-400/20",
  warnings:
    "bg-gradient-to-br from-[#1c1917] via-[#261f16] to-[#292114] border-amber-400/30",
  critical:
    "bg-gradient-to-br from-[#1f1216] via-[#281419] to-[#2d151b] border-rose-400/35",
};

export function ActivityLogDashboard() {
  const [filters, setFilters] = useState<ActivityLogFilters>(INITIAL_FILTERS);
  const [healthMode, setHealthMode] = useState<HealthThemeMode>("auto");
  const [showBento, setShowBento] = useState<boolean>(true);
  const [selectedEntry, setSelectedEntry] = useState<ActivityLogEntry | null>(null);

  const resolvedTheme: ResolvedHealthTheme = useMemo(() => {
    if (healthMode !== "auto") return healthMode;
    if (filters.statusGroup === "5xx" || filters.method === "DELETE") return "critical";
    if (filters.statusGroup === "4xx" || filters.statusGroup === "errors") return "warnings";
    return "healthy";
  }, [healthMode, filters.statusGroup, filters.method]);

  const filteredLogs = useMemo(
    () => filterActivityLogs(MOCK_ACTIVITY_LOGS, filters),
    [filters]
  );

  const totalPages = Math.max(1, Math.ceil(filteredLogs.length / PAGE_SIZE));
  const safePage = Math.min(filters.page, totalPages);
  const pagedLogs = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredLogs.slice(start, start + PAGE_SIZE);
  }, [filteredLogs, safePage]);

  const patchFilters = (patch: Partial<ActivityLogFilters>) => {
    setFilters((prev) => ({ ...prev, ...patch }));
  };

  const clearAllFilters = () => {
    setFilters(INITIAL_FILTERS);
  };

  const handleExportCsv = () => {
    const headers = [
      "Log ID",
      "Timestamp",
      "Employee Name",
      "Employee ID",
      "Role",
      "Method",
      "Module",
      "Record ID",
      "Endpoint",
      "Status Code",
      "Latency (ms)",
      "Summary",
    ];
    const escapeCell = (val: string | number) =>
      `"${String(val).replace(/"/g, '""')}"`;

    const rows = filteredLogs.map((l) =>
      [
        l.id,
        l.timestampIso,
        l.employeeName,
        l.employeeId,
        l.employeeRole,
        l.method,
        l.module,
        l.recordId,
        l.endpoint,
        l.statusCode,
        l.latencyMs,
        l.summary,
      ]
        .map(escapeCell)
        .join(",")
    );

    const csv = [headers.map(escapeCell).join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `erp-activity-log-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className={`rounded-3xl border p-4 sm:p-5 space-y-4 transition-all duration-500 shadow-2xl ${ADAPTIVE_THEME_STYLES[resolvedTheme]}`}
    >
      <ActivityHeader
        healthMode={healthMode}
        resolvedTheme={resolvedTheme}
        onChangeHealthMode={setHealthMode}
        showBento={showBento}
        onToggleBento={() => setShowBento((s) => !s)}
        onExportCsv={handleExportCsv}
        filteredCount={filteredLogs.length}
      />

      <ActivityKpiGrid filters={filters} onToggleFilter={patchFilters} />

      {showBento && (
        <BentoAnalyticsGrid filters={filters} onPatchFilters={patchFilters} />
      )}

      <ActivityFilterBar
        filters={filters}
        onPatchFilters={patchFilters}
        onClearAll={clearAllFilters}
      />

      <ActivityAuditTable
        logs={pagedLogs}
        totalCount={filteredLogs.length}
        page={safePage}
        totalPages={totalPages}
        onChangePage={(next) => patchFilters({ page: next })}
        onInspect={setSelectedEntry}
      />

      <ActivityDetailDrawer
        entry={selectedEntry}
        onClose={() => setSelectedEntry(null)}
      />
    </div>
  );
}
