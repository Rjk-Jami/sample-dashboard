"use client";

import React from "react";
import { Search, X } from "lucide-react";
import {
  EMPLOYEE_BENCHMARK_42,
  ERP_MODULES,
  type ActivityLogFilters,
  type DateRangeFilter,
  type ErpModule,
  type HttpMethod,
  type StatusGroupFilter,
} from "@/data/activityLogData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface ActivityFilterBarProps {
  filters: ActivityLogFilters;
  onPatchFilters: (patch: Partial<ActivityLogFilters>) => void;
  onClearAll: () => void;
}

const DATE_LABELS: Record<DateRangeFilter, string> = {
  today: "Today",
  "7d": "Last 7 Days",
  "30d": "Last 30 Days",
  quarter: "Fiscal Quarter",
};

const STATUS_LABELS: Record<StatusGroupFilter, string> = {
  all: "All Statuses",
  "2xx": "2xx Success",
  "4xx": "4xx Client Errors",
  "5xx": "5xx Server Errors",
  errors: "All Errors",
};

export function ActivityFilterBar({
  filters,
  onPatchFilters,
  onClearAll,
}: ActivityFilterBarProps) {
  const activeChips: { key: string; label: string; onRemove: () => void }[] = [];

  if (filters.search.trim()) {
    activeChips.push({
      key: "search",
      label: `Search: "${filters.search.trim()}"`,
      onRemove: () => onPatchFilters({ search: "", page: 1 }),
    });
  }
  if (filters.module !== "all") {
    activeChips.push({
      key: "module",
      label: `Module: ${filters.module}`,
      onRemove: () => onPatchFilters({ module: "all", page: 1 }),
    });
  }
  if (filters.method !== "all") {
    activeChips.push({
      key: "method",
      label: `Method: ${filters.method}`,
      onRemove: () => onPatchFilters({ method: "all", page: 1 }),
    });
  }
  if (filters.statusGroup !== "all") {
    activeChips.push({
      key: "status",
      label: `Status: ${STATUS_LABELS[filters.statusGroup]}`,
      onRemove: () => onPatchFilters({ statusGroup: "all", page: 1 }),
    });
  }
  if (filters.dateRange !== "quarter") {
    activeChips.push({
      key: "date",
      label: `Date: ${DATE_LABELS[filters.dateRange]}`,
      onRemove: () => onPatchFilters({ dateRange: "quarter", page: 1 }),
    });
  }
  if (filters.employeeId !== "all") {
    const emp = EMPLOYEE_BENCHMARK_42.find((e) => e.employeeId === filters.employeeId);
    activeChips.push({
      key: "emp",
      label: `Employee: ${emp?.name ?? filters.employeeId}`,
      onRemove: () => onPatchFilters({ employeeId: "all", page: 1 }),
    });
  }

  return (
    <div className="rounded-2xl border border-white/12 bg-white/[0.05] p-3.5 backdrop-blur-md space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[minmax(0,1.6fr)_repeat(4,minmax(0,1fr))] gap-2.5">
        {/* Global Search */}
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-white/45" />
          <Input
            value={filters.search}
            onChange={(e) => onPatchFilters({ search: e.target.value, page: 1 })}
            placeholder="Search Employee, EMP ID, Record ID, Summary, or Endpoint..."
            className="pl-8 h-9"
          />
        </div>

        {/* Module Dropdown */}
        <Select
          value={filters.module}
          onValueChange={(v) =>
            onPatchFilters({ module: v as ErpModule | "all", page: 1 })
          }
        >
          <SelectTrigger className="h-9">
            <SelectValue placeholder="Module" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Modules</SelectItem>
            {ERP_MODULES.map((mod) => (
              <SelectItem key={mod} value={mod}>
                {mod}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* HTTP Method Dropdown */}
        <Select
          value={filters.method}
          onValueChange={(v) =>
            onPatchFilters({ method: v as HttpMethod | "all", page: 1 })
          }
        >
          <SelectTrigger className="h-9">
            <SelectValue placeholder="HTTP Method" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Methods</SelectItem>
            <SelectItem value="POST">POST</SelectItem>
            <SelectItem value="PUT">PUT</SelectItem>
            <SelectItem value="PATCH">PATCH</SelectItem>
            <SelectItem value="DELETE">DELETE</SelectItem>
          </SelectContent>
        </Select>

        {/* Status Group Dropdown */}
        <Select
          value={filters.statusGroup}
          onValueChange={(v) =>
            onPatchFilters({ statusGroup: v as StatusGroupFilter, page: 1 })
          }
        >
          <SelectTrigger className="h-9">
            <SelectValue placeholder="Status Group" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="2xx">2xx Success</SelectItem>
            <SelectItem value="4xx">4xx Client Errors</SelectItem>
            <SelectItem value="5xx">5xx Server Errors</SelectItem>
            <SelectItem value="errors">All Errors (4xx/5xx)</SelectItem>
          </SelectContent>
        </Select>

        {/* Date Range Dropdown */}
        <Select
          value={filters.dateRange}
          onValueChange={(v) =>
            onPatchFilters({ dateRange: v as DateRangeFilter, page: 1 })
          }
        >
          <SelectTrigger className="h-9">
            <SelectValue placeholder="Date Range" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="today">Today</SelectItem>
            <SelectItem value="7d">Last 7 Days</SelectItem>
            <SelectItem value="30d">Last 30 Days</SelectItem>
            <SelectItem value="quarter">Fiscal Quarter</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Active Filter Chips */}
      {activeChips.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 pt-0.5">
          <span className="text-[11px] text-white/50">Active filters:</span>
          {activeChips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={chip.onRemove}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-white hover:bg-white/20 cursor-pointer"
            >
              <span>{chip.label}</span>
              <X className="h-3 w-3 text-white/70" />
            </button>
          ))}
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onClearAll}
            className="h-6 px-2 text-[11px] text-rose-300 hover:text-rose-200"
          >
            Clear All
          </Button>
        </div>
      )}
    </div>
  );
}
