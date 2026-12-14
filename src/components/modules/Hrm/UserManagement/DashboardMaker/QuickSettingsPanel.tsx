"use client";

import React from "react";
import { SlidersHorizontal, Filter } from "lucide-react";
import {
  COMPANIES_OPTIONS,
  DEPARTMENTS_OPTIONS,
  EMPLOYEE_TYPES_OPTIONS,
  SECTIONS_OPTIONS,
  UNITS_OPTIONS,
  type DropdownOption,
} from "@/data/hrmDashboardData";
import {
  getRowFilters,
  useDashboardMakerStore,
  type CardSizeOption,
  type ColumnLayoutOption,
  type DateRangePreset,
} from "@/store/Hrm/dashboard/useDashboardMakerStore";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

function MultiChipSelect({
  label,
  options,
  selectedIds,
  onChange,
  hasAllOption = false,
}: {
  label: string;
  options: DropdownOption[];
  selectedIds: string[];
  onChange: (ids: string[], names: string[]) => void;
  hasAllOption?: boolean;
}) {
  const toggleId = (id: string) => {
    const exists = selectedIds.includes(id);
    const next = exists ? selectedIds.filter((x) => x !== id) : [...selectedIds, id];
    const names = next.map((x) => options.find((o) => o.value === x)?.label ?? x);
    onChange(next, names);
  };

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-medium text-white/80">{label}</span>
        {hasAllOption && (
          <button
            type="button"
            onClick={() => onChange([], [])}
            className="text-[10px] text-[var(--accent)] hover:underline cursor-pointer"
          >
            {selectedIds.length === 0 ? "All selected" : "Reset All"}
          </button>
        )}
      </div>
      <div className="flex flex-wrap gap-1">
        {options.map((opt) => {
          const active = selectedIds.includes(opt.value);
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => toggleId(opt.value)}
              className={cn(
                "rounded-lg border px-2 py-0.5 text-[10px] transition-all cursor-pointer",
                active
                  ? "border-[var(--accent)] bg-[var(--accent-soft)] text-white font-medium"
                  : "border-white/12 bg-white/[0.04] text-white/65 hover:bg-white/[0.1] hover:text-white"
              )}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function QuickSettingsPanel() {
  const {
    activeDevice,
    selectedRowIndex,
    settings,
    setDeviceColumns,
    setDeviceCardSize,
    updateRowFilter,
  } = useDashboardMakerStore();

  const deviceSet = settings.deviceSettings[activeDevice];
  const rowFilter = getRowFilters(settings, selectedRowIndex);

  const filteredSections =
    rowFilter.visibleDepartmentIds.length > 0
      ? SECTIONS_OPTIONS.filter(
          (s) => s.departmentId && rowFilter.visibleDepartmentIds.includes(s.departmentId)
        )
      : SECTIONS_OPTIONS;

  const filteredUnits =
    rowFilter.visibleCompanyIds.length > 0
      ? UNITS_OPTIONS.filter(
          (u) => u.companyId && rowFilter.visibleCompanyIds.includes(u.companyId)
        )
      : UNITS_OPTIONS;

  return (
    <aside className="glass-panel rounded-2xl p-3.5 space-y-4 h-full max-h-[calc(100vh-145px)] overflow-y-auto">
      {/* Device Layout Settings */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-white/60">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[var(--accent)]" />
            Device Settings
          </div>
          <Badge variant="subtle" className="capitalize">
            {activeDevice}
          </Badge>
        </div>

        <div className="space-y-1">
          <label className="text-[11px] font-medium text-white/80">Column Layout</label>
          <div className="grid grid-cols-6 gap-1">
            {(["1", "2", "3", "4", "1/2", "1/3"] as ColumnLayoutOption[]).map((col) => (
              <button
                key={col}
                type="button"
                onClick={() => setDeviceColumns(col)}
                className={cn(
                  "rounded-lg border py-1 text-[10.5px] font-medium cursor-pointer transition-all",
                  deviceSet.columns === col
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] text-white"
                    : "border-white/12 bg-white/[0.04] text-white/65 hover:text-white"
                )}
              >
                {col}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[11px] font-medium text-white/80">Card Size</label>
          <div className="grid grid-cols-3 gap-1.5">
            {(["small", "medium", "large"] as CardSizeOption[]).map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => setDeviceCardSize(sz)}
                className={cn(
                  "rounded-lg border py-1 text-[11px] capitalize cursor-pointer transition-all",
                  deviceSet.cardSize === sz
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] text-white font-medium"
                    : "border-white/12 bg-white/[0.04] text-white/65 hover:text-white"
                )}
              >
                {sz}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Per-Layout Filters */}
      <div className="space-y-3 border-t border-white/12 pt-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-white/60">
            <Filter className="h-3.5 w-3.5 text-[var(--accent)]" />
            Layout {selectedRowIndex + 1} Filters
          </div>
          <Badge variant="accent">Row {selectedRowIndex + 1}</Badge>
        </div>

        <div className="glass-nested rounded-xl p-2.5 flex items-center justify-between">
          <span className="text-xs font-medium text-white/85">Auto Refresh</span>
          <Switch
            checked={rowFilter.autoRefresh}
            onCheckedChange={(checked) =>
              updateRowFilter(selectedRowIndex, { autoRefresh: checked })
            }
          />
        </div>

        <div className="space-y-1">
          <label className="text-[11px] font-medium text-white/80">Refresh Interval</label>
          <Select
            value={String(rowFilter.refreshIntervalMs)}
            onValueChange={(v) =>
              updateRowFilter(selectedRowIndex, { refreshIntervalMs: Number(v) })
            }
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="30000">30 seconds</SelectItem>
              <SelectItem value="60000">1 minute</SelectItem>
              <SelectItem value="300000">5 minutes</SelectItem>
              <SelectItem value="600000">10 minutes</SelectItem>
              <SelectItem value="900000">15 minutes</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1">
          <label className="text-[11px] font-medium text-white/80">Default Date Range</label>
          <Select
            value={rowFilter.defaultDateRange}
            onValueChange={(v) =>
              updateRowFilter(selectedRowIndex, {
                defaultDateRange: v as DateRangePreset,
              })
            }
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="last_7_days">Last 7 Days</SelectItem>
              <SelectItem value="this_month">This Month</SelectItem>
              <SelectItem value="last_30_days">Last 30 Days</SelectItem>
              <SelectItem value="this_year">This Year</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <MultiChipSelect
          label="Visible Companies"
          hasAllOption
          options={COMPANIES_OPTIONS}
          selectedIds={rowFilter.visibleCompanyIds}
          onChange={(ids, names) =>
            updateRowFilter(selectedRowIndex, {
              visibleCompanyIds: ids,
              visibleUnitIds: [],
              filterLabels: { companyNames: names, unitNames: [] },
            })
          }
        />

        <MultiChipSelect
          label="Visible Employee Type"
          options={EMPLOYEE_TYPES_OPTIONS}
          selectedIds={rowFilter.visibleEmployeeTypeIds}
          onChange={(ids, names) =>
            updateRowFilter(selectedRowIndex, {
              visibleEmployeeTypeIds: ids,
              filterLabels: { employeeTypeNames: names },
            })
          }
        />

        <MultiChipSelect
          label="Visible Departments"
          options={DEPARTMENTS_OPTIONS}
          selectedIds={rowFilter.visibleDepartmentIds}
          onChange={(ids, names) =>
            updateRowFilter(selectedRowIndex, {
              visibleDepartmentIds: ids,
              visibleSectionIds: [],
              filterLabels: { departmentNames: names, sectionNames: [] },
            })
          }
        />

        <MultiChipSelect
          label="Visible Section"
          options={filteredSections}
          selectedIds={rowFilter.visibleSectionIds}
          onChange={(ids, names) =>
            updateRowFilter(selectedRowIndex, {
              visibleSectionIds: ids,
              filterLabels: { sectionNames: names },
            })
          }
        />

        <MultiChipSelect
          label="Visible Unit (Cascading Company)"
          options={filteredUnits}
          selectedIds={rowFilter.visibleUnitIds}
          onChange={(ids, names) =>
            updateRowFilter(selectedRowIndex, {
              visibleUnitIds: ids,
              filterLabels: { unitNames: names },
            })
          }
        />
      </div>
    </aside>
  );
}
