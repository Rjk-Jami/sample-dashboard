"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Plus, Search, Users, UserCog } from "lucide-react";
import { HRIS_WIDGET_PRESETS } from "@/config/dashboard/hrisWidgetPresets";
import { EMPLOYEES_OPTIONS, ROLES_OPTIONS } from "@/data/hrmDashboardData";
import { useTargetDashboardTemplate } from "@/hooks/Hrm/dashboard/useDashboardMakerApi";
import { useDashboardDnd } from "@/hooks/Hrm/dashboard/useDashboardDnd";
import {
  useDashboardMakerStore,
  type TargetType,
} from "@/store/Hrm/dashboard/useDashboardMakerStore";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

export function WidgetSidebar() {
  const {
    targetType,
    setTargetType,
    targetId,
    setTargetId,
    moduleId,
    setModuleId,
    openCreateModal,
    setIsTemplateLoading,
    loadTemplate,
    resetWidgetsForTarget,
  } = useDashboardMakerStore();

  const { onDragStartPreset } = useDashboardDnd();
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState<string>("All");

  const { data: loadedTemplate, isLoading } = useTargetDashboardTemplate(
    targetType,
    targetId,
    moduleId
  );

  useEffect(() => {
    setIsTemplateLoading(isLoading);
    if (!isLoading) {
      if (loadedTemplate) {
        loadTemplate(loadedTemplate);
      } else if (targetId) {
        resetWidgetsForTarget();
      }
    }
  }, [isLoading, loadedTemplate, targetId, setIsTemplateLoading, loadTemplate, resetWidgetsForTarget]);

  const targetOptions = targetType === "role" ? ROLES_OPTIONS : EMPLOYEES_OPTIONS;

  const filteredPresets = useMemo(() => {
    const q = search.trim().toLowerCase();
    return HRIS_WIDGET_PRESETS.filter((p) => {
      const catMatch = catFilter === "All" || p.category === catFilter;
      const qMatch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.widgetKey.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [search, catFilter]);

  const handleTargetTypeChange = (next: TargetType) => {
    setTargetType(next);
    setTargetId(next === "role" ? ROLES_OPTIONS[0].value : EMPLOYEES_OPTIONS[0].value);
  };

  return (
    <aside className="glass-panel rounded-2xl p-3.5 flex flex-col gap-3 h-full max-h-[calc(100vh-145px)]">
      {/* Target Type Switcher */}
      <div className="space-y-2">
        <div className="text-[10px] font-semibold uppercase tracking-wider text-white/55">
          Target Assignment
        </div>
        <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] p-1">
          <button
            type="button"
            onClick={() => handleTargetTypeChange("role")}
            className={cn(
              "flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-[11px] font-medium transition-all cursor-pointer",
              targetType === "role"
                ? "bg-white/16 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]"
                : "text-white/60 hover:text-white"
            )}
          >
            <UserCog className="h-3.5 w-3.5" />
            Role Base
          </button>
          <button
            type="button"
            onClick={() => handleTargetTypeChange("user")}
            className={cn(
              "flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-[11px] font-medium transition-all cursor-pointer",
              targetType === "user"
                ? "bg-white/16 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]"
                : "text-white/60 hover:text-white"
            )}
          >
            <Users className="h-3.5 w-3.5" />
            User Wise
          </button>
        </div>

        {/* Target Selector */}
        <Select value={targetId} onValueChange={setTargetId}>
          <SelectTrigger>
            <SelectValue placeholder={`Select ${targetType}...`} />
          </SelectTrigger>
          <SelectContent>
            {targetOptions.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Module & Search */}
      <div className="space-y-2 border-t border-white/10 pt-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-white/55">
            Catalog ({filteredPresets.length}/42)
          </span>
          <Select value={moduleId} onValueChange={setModuleId}>
            <SelectTrigger className="h-6 w-24 text-[10.5px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="HRIS">HRIS</SelectItem>
              <SelectItem value="SSP">SSP</SelectItem>
              <SelectItem value="PAYROLL">Payroll</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-3.5 text-white/45" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search 42 presets..."
            className="pl-8"
          />
        </div>

        <div className="flex flex-wrap gap-1">
          {["All", "Metric", "Chart", "Progress", "Shortcut"].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCatFilter(c)}
              className={cn(
                "rounded-lg px-2 py-0.5 text-[10px] font-medium cursor-pointer border",
                catFilter === c
                  ? "border-[var(--accent)]/80 bg-[var(--accent-soft)] text-white"
                  : "border-white/10 bg-white/[0.04] text-white/60 hover:text-white"
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Draggable Widget Preset List */}
      <div className="flex-1 overflow-y-auto space-y-1.5 pr-1">
        {filteredPresets.map((preset) => (
          <div
            key={preset.widgetKey}
            draggable
            onDragStart={(e) => onDragStartPreset(e, preset.widgetKey)}
            onClick={() => openCreateModal(preset.widgetKey)}
            className="glass-nested rounded-xl p-2.5 cursor-grab active:cursor-grabbing flex items-start justify-between gap-2 group"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-medium text-white truncate">{preset.title}</span>
              </div>
              <p className="mt-0.5 text-[10px] text-white/55 truncate">{preset.subtitle}</p>
              <div className="mt-1 flex items-center gap-1.5">
                <Badge variant="subtle" className="text-[9px] px-1.5 py-0">
                  {preset.category}
                </Badge>
                <span className="text-[9.5px] text-white/45">{preset.mode}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                openCreateModal(preset.widgetKey);
              }}
              aria-label={`Add ${preset.title}`}
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white/80 hover:bg-[var(--accent)] hover:text-white cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </aside>
  );
}
