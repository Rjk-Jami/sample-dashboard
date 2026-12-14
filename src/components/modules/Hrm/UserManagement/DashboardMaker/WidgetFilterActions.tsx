"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AlertCircle, Settings } from "lucide-react";
import {
  AREAS_OPTIONS,
  COMPANIES_OPTIONS,
  DEPARTMENTS_OPTIONS,
  EMPLOYEE_TYPES_OPTIONS,
  SECTIONS_OPTIONS,
  UNITS_OPTIONS,
} from "@/data/hrmDashboardData";
import { useShell } from "@/store/useShellStore";
import type { RowFilterConfig } from "@/store/Hrm/dashboard/useDashboardMakerStore";
import { Popover } from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function useCardRegionFilterState(visibleCompanyIds: string[]) {
  const { defaultCompanyId, defaultAreaId } = useShell();

  const allowedCompanies = useMemo(() => {
    if (!visibleCompanyIds || visibleCompanyIds.length === 0) return COMPANIES_OPTIONS;
    return COMPANIES_OPTIONS.filter((c) => visibleCompanyIds.includes(c.value));
  }, [visibleCompanyIds]);

  const [companyId, setCompanyId] = useState<string>(
    allowedCompanies[0]?.value ?? defaultCompanyId
  );

  const allowedAreas = useMemo(() => {
    if (!companyId || companyId === "all") return AREAS_OPTIONS;
    return AREAS_OPTIONS.filter((a) => a.companyId === companyId);
  }, [companyId]);

  const [areaId, setAreaId] = useState<string>(
    allowedAreas[0]?.value ?? defaultAreaId
  );

  useEffect(() => {
    if (allowedAreas.length > 0 && !allowedAreas.some((a) => a.value === areaId)) {
      setAreaId(allowedAreas[0].value);
    }
  }, [allowedAreas, areaId]);

  const companyName =
    COMPANIES_OPTIONS.find((c) => c.value === companyId)?.label ?? "All Allowed Companies";
  const areaName =
    AREAS_OPTIONS.find((a) => a.value === areaId)?.label ?? "All Areas";

  return {
    companyId,
    setCompanyId,
    areaId,
    setAreaId,
    allowedCompanies,
    allowedAreas,
    companyName,
    areaName,
  };
}

interface WidgetFilterActionsProps {
  rowFilters: RowFilterConfig;
  dateRange: { from_date: string; to_date: string };
  regionState: ReturnType<typeof useCardRegionFilterState>;
}

function resolveNames(ids: string[], source: { value: string; label: string }[], allText: string) {
  if (!ids || ids.length === 0) return allText;
  return ids
    .map((id) => source.find((s) => s.value === id)?.label ?? id)
    .join(", ");
}

export function WidgetFilterActions({
  rowFilters,
  dateRange,
  regionState,
}: WidgetFilterActionsProps) {
  const refreshLabel = !rowFilters.autoRefresh
    ? "Off"
    : rowFilters.refreshIntervalMs < 60000
      ? `${rowFilters.refreshIntervalMs / 1000}s`
      : `${rowFilters.refreshIntervalMs / 60000}m`;

  return (
    <div className="flex items-center gap-1">
      {/* Settings Icon: Live Card Scope Override (Company & Area) */}
      <Popover
        trigger={
          <button
            type="button"
            title="Live card scope (Company & Area)"
            className="flex h-6 w-6 items-center justify-center rounded-lg border border-white/15 bg-white/[0.07] text-white/70 hover:bg-white/[0.16] hover:text-white cursor-pointer"
          >
            <Settings className="h-3 w-3" />
          </button>
        }
        className="w-64 space-y-2.5"
      >
        <div className="text-[10px] font-semibold uppercase tracking-wider text-white/55">
          Live Preview Scope
        </div>

        <div className="space-y-1">
          <label className="text-[11px] font-medium text-white/80">Company</label>
          <Select value={regionState.companyId} onValueChange={regionState.setCompanyId}>
            <SelectTrigger className="h-7 text-[11px]">
              <SelectValue placeholder="Select company" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Allowed Companies</SelectItem>
              {regionState.allowedCompanies.map((c) => (
                <SelectItem key={c.value} value={c.value}>
                  {c.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1">
          <label className="text-[11px] font-medium text-white/80">Area</label>
          <Select value={regionState.areaId} onValueChange={regionState.setAreaId}>
            <SelectTrigger className="h-7 text-[11px]">
              <SelectValue placeholder="Select area" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Areas</SelectItem>
              {regionState.allowedAreas.map((a) => (
                <SelectItem key={a.value} value={a.value}>
                  {a.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </Popover>

      {/* Exclamation Icon: Active Resolved Filter Summary */}
      <Popover
        openOnHover
        trigger={
          <button
            type="button"
            title="Active filters & date range"
            className="flex h-6 w-6 items-center justify-center rounded-lg border border-white/15 bg-white/[0.07] text-white/70 hover:bg-white/[0.16] hover:text-white cursor-pointer"
          >
            <AlertCircle className="h-3 w-3" />
          </button>
        }
        className="w-72 space-y-1.5"
      >
        <div className="text-[10px] font-semibold uppercase tracking-wider text-white/55 pb-1 border-b border-white/10">
          Active Card Filters
        </div>
        {[
          { k: "Company", v: resolveNames(rowFilters.visibleCompanyIds, COMPANIES_OPTIONS, "All") },
          { k: "Company Name", v: regionState.companyName },
          { k: "Area Name", v: regionState.areaName },
          { k: "Date Range", v: `${rowFilters.defaultDateRange} (${dateRange.from_date} → ${dateRange.to_date})` },
          { k: "Employee Type", v: resolveNames(rowFilters.visibleEmployeeTypeIds, EMPLOYEE_TYPES_OPTIONS, "All") },
          { k: "Department", v: resolveNames(rowFilters.visibleDepartmentIds, DEPARTMENTS_OPTIONS, "All") },
          { k: "Section", v: resolveNames(rowFilters.visibleSectionIds, SECTIONS_OPTIONS, "All") },
          { k: "Unit", v: resolveNames(rowFilters.visibleUnitIds, UNITS_OPTIONS, "All") },
          { k: "Refresh Time", v: refreshLabel },
        ].map((item) => (
          <div key={item.k} className="flex items-start justify-between gap-2 text-[10.5px]">
            <span className="text-white/55 shrink-0">{item.k}:</span>
            <span className="text-right text-white/90 font-medium">{item.v}</span>
          </div>
        ))}
      </Popover>
    </div>
  );
}
