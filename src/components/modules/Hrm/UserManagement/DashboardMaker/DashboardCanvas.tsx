"use client";

import React, { useRef } from "react";
import { Plus, Layers } from "lucide-react";
import { useDashboardDnd } from "@/hooks/Hrm/dashboard/useDashboardDnd";
import { useWidgetResize } from "@/hooks/Hrm/dashboard/useWidgetResize";
import {
  getRowFilters,
  groupWidgetsIntoRows,
  useDashboardMakerStore,
  type DeviceViewport,
} from "@/store/Hrm/dashboard/useDashboardMakerStore";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DashboardSkeleton } from "./DashboardSkeleton";
import { WidgetItem } from "./WidgetItem";
import { cn } from "@/lib/utils";

const VIEWPORT_WIDTH_CLASS: Record<DeviceViewport, string> = {
  desktop: "w-full",
  tablet: "max-w-[768px] mx-auto",
  mobile: "max-w-[390px] mx-auto",
};

export function DashboardCanvas() {
  const {
    activeDevice,
    rowCount,
    addRow,
    selectedRowIndex,
    setSelectedRowIndex,
    settings,
    widgets,
    openEditModal,
    removeWidget,
    isTemplateLoading,
  } = useDashboardMakerStore();

  const gridRef = useRef<HTMLDivElement | null>(null);
  const { onDragStartWidget, onDropOnRow, onDropOnWidget } = useDashboardDnd();
  const { canvasGuideRef, resizingWidgetId, startResize } = useWidgetResize(gridRef);

  const rows = groupWidgetsIntoRows(widgets, activeDevice, rowCount);

  return (
    <div className="space-y-3 min-w-0">
      {/* Canvas Header Strip */}
      <div className="glass-panel rounded-2xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-[var(--accent)]" />
          <span className="text-xs font-semibold text-white">Live Preview Canvas</span>
          <Badge variant="accent">{widgets.length} Active Widgets</Badge>
          <Badge variant="subtle" className="capitalize">
            {activeDevice}
          </Badge>
        </div>
        <Button type="button" size="sm" variant="glass" onClick={addRow}>
          <Plus className="h-3.5 w-3.5" />
          Add Layout
        </Button>
      </div>

      {/* Responsive Preview Width Container */}
      <div ref={gridRef} className={cn("relative transition-all duration-300", VIEWPORT_WIDTH_CLASS[activeDevice])}>
        {/* 12-Column Blueprint Guide Canvas Overlay during pointer resize */}
        <canvas
          ref={canvasGuideRef}
          className="pointer-events-none absolute inset-0 z-30 h-full w-full"
        />

        {isTemplateLoading ? (
          <DashboardSkeleton />
        ) : (
          <div className="space-y-4">
            {rows.map((row) => {
              const isSelected = selectedRowIndex === row.rowIndex;
              const rowFilters = getRowFilters(settings, row.rowIndex);

              return (
                <div
                  key={row.rowIndex}
                  onClick={() => setSelectedRowIndex(row.rowIndex)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => onDropOnRow(e, row.rowIndex)}
                  className={cn(
                    "glass-panel rounded-2xl p-3.5 transition-all",
                    isSelected
                      ? "border-[var(--accent)]/80 shadow-[0_0_24px_-8px_var(--accent-glow)]"
                      : "border-white/12 opacity-95 hover:opacity-100"
                  )}
                >
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-white">
                        Layout {row.rowIndex + 1}
                      </span>
                      {isSelected && <Badge variant="accent">Editing Filters</Badge>}
                    </div>
                    <div className="flex items-center gap-2 text-[10.5px] text-white/55">
                      <span>Range: {rowFilters.defaultDateRange}</span>
                      <span>·</span>
                      <span>
                        Refresh: {rowFilters.autoRefresh ? `${rowFilters.refreshIntervalMs / 1000}s` : "Off"}
                      </span>
                    </div>
                  </div>

                  {row.widgets.length === 0 ? (
                    <div className="flex h-28 flex-col items-center justify-center rounded-xl border border-dashed border-white/20 bg-white/[0.02] text-center text-xs text-white/50">
                      <p>Drag &amp; drop presets from the sidebar or click + to add into Layout {row.rowIndex + 1}</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-12 gap-3.5">
                      {row.widgets.map((widget) => (
                        <WidgetItem
                          key={widget.id}
                          widget={widget}
                          activeDevice={activeDevice}
                          rowFilters={rowFilters}
                          isEditable
                          onEdit={openEditModal}
                          onDelete={removeWidget}
                          onDragStart={onDragStartWidget}
                          onDropOnWidget={onDropOnWidget}
                          onStartResize={startResize}
                          isResizing={resizingWidgetId === widget.id}
                        />
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
