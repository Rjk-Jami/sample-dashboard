"use client";

import React, { useEffect, useState } from "react";
import {
  HRIS_WIDGET_PRESET_MAP,
  type ChartVariant,
  type WidgetVisualMode,
} from "@/config/dashboard/hrisWidgetPresets";
import { HRM_DOMAINS, formatRouteTitle } from "@/config/hrmDomains";
import {
  columnSizeToSpan,
  useDashboardMakerStore,
  type ColumnLayoutOption,
} from "@/store/Hrm/dashboard/useDashboardMakerStore";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function WidgetFormModal() {
  const {
    modalState,
    closeModal,
    widgets,
    rowCount,
    selectedRowIndex,
    activeDevice,
    addWidgetFromPreset,
    updateWidget,
    addRow,
  } = useDashboardMakerStore();

  const existing = modalState.widgetId
    ? widgets.find((w) => w.id === modalState.widgetId)
    : undefined;
  const presetKey = existing?.widgetKey ?? modalState.presetKey ?? "total_employee";
  const preset = HRIS_WIDGET_PRESET_MAP[presetKey];

  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [mode, setMode] = useState<WidgetVisualMode>("card");
  const [chartType, setChartType] = useState<ChartVariant>("area");
  const [route, setRoute] = useState("/dashboard");
  const [colOption, setColOption] = useState<ColumnLayoutOption>("2");
  const [targetRow, setTargetRow] = useState<string>(String(selectedRowIndex));

  useEffect(() => {
    if (!modalState.open) return;
    if (existing) {
      setTitle(existing.title);
      setSubtitle(existing.subtitle);
      setMode(existing.mode);
      setChartType(existing.chartType);
      setRoute(existing.route ?? "/dashboard");
      const span = existing.colSpan[activeDevice] ?? 6;
      setColOption(span <= 3 ? "1" : span <= 6 ? "2" : span <= 9 ? "3" : "4");
      setTargetRow(String(existing.rowIndex));
    } else if (preset) {
      setTitle(preset.title);
      setSubtitle(preset.subtitle);
      setMode(preset.mode);
      setChartType(preset.chartType);
      setRoute(preset.defaultRoute ?? "/dashboard");
      setColOption(preset.defaultColSpan <= 3 ? "1" : preset.defaultColSpan <= 6 ? "2" : "4");
      setTargetRow(String(selectedRowIndex));
    }
  }, [modalState.open, existing, preset, activeDevice, selectedRowIndex]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let finalRowIdx = Number(targetRow);
    if (targetRow === "new") {
      finalRowIdx = rowCount;
      addRow();
    }
    const nextSpan = columnSizeToSpan(colOption);

    if (modalState.mode === "edit" && existing) {
      updateWidget(existing.id, {
        title,
        subtitle,
        mode,
        chartType,
        route,
        rowIndex: finalRowIdx,
        colSpan: { ...existing.colSpan, [activeDevice]: nextSpan },
      });
    } else {
      addWidgetFromPreset(presetKey, finalRowIdx);
    }
    closeModal();
  };

  return (
    <Dialog open={modalState.open} onOpenChange={(o) => !o && closeModal()}>
      <DialogContent onClose={closeModal}>
        <DialogHeader>
          <DialogTitle>
            {modalState.mode === "edit" ? "Edit Widget" : "Configure New Widget"}
          </DialogTitle>
          <DialogDescription>
            Customize title, visualization mode, grid span ({activeDevice}), and target layout row.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="space-y-1">
            <label className="text-[11px] font-medium text-white/80">Widget Title</label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} required />
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-medium text-white/80">Subtitle</label>
            <Input value={subtitle} onChange={(e) => setSubtitle(e.target.value)} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[11px] font-medium text-white/80">Visual Mode</label>
              <Select value={mode} onValueChange={(v) => setMode(v as WidgetVisualMode)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="card">Card (Stat + Sparkline)</SelectItem>
                  <SelectItem value="chart">Chart (Multi-Type)</SelectItem>
                  <SelectItem value="table">Table View</SelectItem>
                  <SelectItem value="shortcut">Shortcut Tile</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {mode === "chart" ? (
              <div className="space-y-1">
                <label className="text-[11px] font-medium text-white/80">Chart Variant</label>
                <Select value={chartType} onValueChange={(v) => setChartType(v as ChartVariant)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="area">Area Chart</SelectItem>
                    <SelectItem value="line">Line Chart</SelectItem>
                    <SelectItem value="bar">Bar Chart</SelectItem>
                    <SelectItem value="pie">Pie / Donut</SelectItem>
                    <SelectItem value="radial">Radial Gauge</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            ) : (
              <div className="space-y-1">
                <label className="text-[11px] font-medium text-white/80">
                  Columns Size ({activeDevice})
                </label>
                <Select
                  value={colOption}
                  onValueChange={(v) => setColOption(v as ColumnLayoutOption)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 (3 cols)</SelectItem>
                    <SelectItem value="2">2 (6 cols)</SelectItem>
                    <SelectItem value="3">3 (9 cols)</SelectItem>
                    <SelectItem value="4">4 (12 cols)</SelectItem>
                    <SelectItem value="1/2">1/2 (6 cols)</SelectItem>
                    <SelectItem value="1/3">1/3 (4 cols)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>

          {mode === "shortcut" && (
            <div className="space-y-1">
              <label className="text-[11px] font-medium text-white/80">
                Route Name (ModuleGroupedSelect)
              </label>
              <Select value={route} onValueChange={setRoute}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {HRM_DOMAINS.slice(0, 14).map((domain) => (
                    <SelectGroup key={domain.key}>
                      <div className="px-2 py-1 text-[10px] font-semibold uppercase text-white/45">
                        {domain.label}
                      </div>
                      {domain.routes.slice(0, 6).map((r) => (
                        <SelectItem key={r} value={r}>
                          {formatRouteTitle(r)} ({r})
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-[11px] font-medium text-white/80">Layout Row</label>
            <Select value={targetRow} onValueChange={setTargetRow}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Array.from({ length: rowCount }, (_, i) => (
                  <SelectItem key={i} value={String(i)}>
                    Layout {i + 1}
                  </SelectItem>
                ))}
                <SelectItem value="new">+ New Layout</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="ghost" onClick={closeModal}>
              Cancel
            </Button>
            <Button type="submit" variant="accent">
              {modalState.mode === "edit" ? "Update Widget" : "Add to Canvas"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
