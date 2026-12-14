"use client";

import { useEffect, useMemo, useState } from "react";
import { HRIS_WIDGET_PRESET_MAP } from "@/config/dashboard/hrisWidgetPresets";
import type { DateRangePreset, RowFilterConfig } from "@/store/Hrm/dashboard/useDashboardMakerStore";

function formatYmd(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function resolveDashboardDateRange(preset: DateRangePreset): {
  from_date: string;
  to_date: string;
} {
  const today = new Date();
  const to_date = formatYmd(today);

  if (preset === "today") {
    return { from_date: to_date, to_date };
  }
  if (preset === "last_7_days") {
    const start = new Date(today);
    start.setDate(today.getDate() - 6);
    return { from_date: formatYmd(start), to_date };
  }
  if (preset === "this_month") {
    const start = new Date(today.getFullYear(), today.getMonth(), 1);
    return { from_date: formatYmd(start), to_date };
  }
  if (preset === "last_30_days") {
    const start = new Date(today);
    start.setDate(today.getDate() - 29);
    return { from_date: formatYmd(start), to_date };
  }
  // this_year
  const start = new Date(today.getFullYear(), 0, 1);
  return { from_date: formatYmd(start), to_date };
}

export function useDashboardWidgetData(
  widgetKey: string,
  rowFilters: RowFilterConfig,
  overrideCompanyId?: string,
  overrideAreaId?: string
) {
  const preset = HRIS_WIDGET_PRESET_MAP[widgetKey];
  const [tick, setTick] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  const dateRange = useMemo(
    () => resolveDashboardDateRange(rowFilters.defaultDateRange),
    [rowFilters.defaultDateRange]
  );

  // Dynamic refresh interval honoring rowFilters.autoRefresh & refreshIntervalMs
  useEffect(() => {
    if (!rowFilters.autoRefresh || !rowFilters.refreshIntervalMs) return;
    const id = setInterval(() => {
      setTick((t) => t + 1);
    }, rowFilters.refreshIntervalMs);
    return () => clearInterval(id);
  }, [rowFilters.autoRefresh, rowFilters.refreshIntervalMs]);

  // Brief shimmer on filter override change
  useEffect(() => {
    setIsLoading(true);
    const t = setTimeout(() => setIsLoading(false), 180);
    return () => clearTimeout(t);
  }, [overrideCompanyId, overrideAreaId, rowFilters.defaultDateRange, rowFilters.visibleDepartmentIds.length]);

  const scopeFactor = useMemo(() => {
    let f = 1;
    if (overrideCompanyId && overrideCompanyId !== "all") f *= 0.68;
    if (overrideAreaId && overrideAreaId !== "all") f *= 0.78;
    if (rowFilters.visibleDepartmentIds.length > 0) {
      f *= Math.max(0.25, rowFilters.visibleDepartmentIds.length / 6);
    }
    return f;
  }, [overrideCompanyId, overrideAreaId, rowFilters.visibleDepartmentIds.length]);

  const series = useMemo(() => {
    if (!preset) return [];
    return preset.previewSeries.map((pt) => ({
      ...pt,
      value: Math.max(1, Math.round(pt.value * scopeFactor)),
    }));
  }, [preset, scopeFactor]);

  const value = useMemo(() => {
    if (!preset) return "0";
    const rawNum = Number(preset.previewValue.replace(/[^0-9.]/g, ""));
    if (Number.isNaN(rawNum) || preset.previewValue.includes("%") || preset.previewValue.includes("$")) {
      return preset.previewValue;
    }
    if (scopeFactor === 1) return preset.previewValue;
    return Math.max(0, Math.round(rawNum * scopeFactor)).toLocaleString();
  }, [preset, scopeFactor]);

  return {
    value,
    delta: preset?.previewDelta ?? "",
    series,
    isLoading,
    dateRange,
    tick,
    apiPath: preset?.apiPath || "",
  };
}
