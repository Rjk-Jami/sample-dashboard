"use client";

import React from "react";
import { GripVertical, Pencil, Trash2 } from "lucide-react";
import { HRIS_WIDGET_PRESET_MAP } from "@/config/dashboard/hrisWidgetPresets";
import { useDashboardWidgetData } from "@/hooks/Hrm/dashboard/useDashboardWidgetData";
import type {
  DashboardWidgetConfig,
  DeviceViewport,
  RowFilterConfig,
} from "@/store/Hrm/dashboard/useDashboardMakerStore";
import {
  DashboardNoticeBoard,
  MyAttendanceSummary,
  MyDashboardLeaveBalance,
  MyDashboardUpcomingEvents,
} from "@/components/modules/Hrm/MyDashboard/MyDashboardView";
import {
  WidgetFilterActions,
  useCardRegionFilterState,
} from "./WidgetFilterActions";
import { StatWidget } from "./views/StatWidget";
import { ChartWidget } from "./views/ChartWidget";
import { ShortcutWidget } from "./views/ShortcutWidget";
import { TableWidget } from "./views/TableWidget";
import { cn } from "@/lib/utils";

interface WidgetItemProps {
  widget: DashboardWidgetConfig;
  activeDevice: DeviceViewport;
  rowFilters: RowFilterConfig;
  isEditable?: boolean;
  onEdit?: (widgetId: string) => void;
  onDelete?: (widgetId: string) => void;
  onDragStart?: (e: React.DragEvent, widgetId: string, rowIndex: number) => void;
  onDropOnWidget?: (e: React.DragEvent, targetWidgetId: string, rowIndex: number) => void;
  onStartResize?: (
    e: React.PointerEvent,
    widgetId: string,
    currentSpan: number,
    colMap: Record<DeviceViewport, number>
  ) => void;
  isResizing?: boolean;
}

const SPAN_CLASSES: Record<number, string> = {
  2: "col-span-12 sm:col-span-6 lg:col-span-2",
  3: "col-span-12 sm:col-span-6 lg:col-span-3",
  4: "col-span-12 sm:col-span-6 lg:col-span-4",
  5: "col-span-12 sm:col-span-6 lg:col-span-5",
  6: "col-span-12 lg:col-span-6",
  7: "col-span-12 lg:col-span-7",
  8: "col-span-12 lg:col-span-8",
  9: "col-span-12 lg:col-span-9",
  10: "col-span-12 lg:col-span-10",
  11: "col-span-12 lg:col-span-11",
  12: "col-span-12",
};

export function WidgetItem({
  widget,
  activeDevice,
  rowFilters,
  isEditable = false,
  onEdit,
  onDelete,
  onDragStart,
  onDropOnWidget,
  onStartResize,
  isResizing,
}: WidgetItemProps) {
  const preset = HRIS_WIDGET_PRESET_MAP[widget.widgetKey];
  const colSpan =
    activeDevice === "mobile"
      ? 12
      : Math.max(2, Math.min(12, widget.colSpan[activeDevice] ?? 4));
  const cardSize = widget.cardSize?.[activeDevice] ?? "medium";

  const regionState = useCardRegionFilterState(rowFilters.visibleCompanyIds);
  const { value, delta, series, isLoading, dateRange } = useDashboardWidgetData(
    widget.widgetKey,
    rowFilters,
    regionState.companyId,
    regionState.areaId
  );

  // Embedded MyDashboard Components
  if (preset?.embeddedComponent) {
    return (
      <div
        draggable={isEditable}
        onDragStart={(e) => isEditable && onDragStart?.(e, widget.id, widget.rowIndex)}
        onDragOver={(e) => isEditable && e.preventDefault()}
        onDrop={(e) => isEditable && onDropOnWidget?.(e, widget.id, widget.rowIndex)}
        className={cn(
          "relative group",
          activeDevice === "desktop" ? SPAN_CLASSES[colSpan] : colSpan >= 8 ? "col-span-12" : "col-span-6",
          isResizing && "ring-2 ring-[var(--accent)] rounded-2xl"
        )}
      >
        {isEditable && (
          <div className="absolute right-3 top-3 z-20 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              type="button"
              onClick={() => onEdit?.(widget.id)}
              className="flex h-6 w-6 items-center justify-center rounded-lg border border-white/20 bg-black/60 text-white hover:bg-black/80 cursor-pointer"
            >
              <Pencil className="h-3 w-3" />
            </button>
            <button
              type="button"
              onClick={() => onDelete?.(widget.id)}
              className="flex h-6 w-6 items-center justify-center rounded-lg border border-white/20 bg-black/60 text-rose-300 hover:bg-rose-500/30 cursor-pointer"
            >
              <Trash2 className="h-3 w-3" />
            </button>
          </div>
        )}
        {preset.embeddedComponent === "my_attendance_summary" && <MyAttendanceSummary compact />}
        {preset.embeddedComponent === "notice_board" && <DashboardNoticeBoard />}
        {preset.embeddedComponent === "leave_balance" && <MyDashboardLeaveBalance />}
        {preset.embeddedComponent === "upcoming_birthdays" && <MyDashboardUpcomingEvents />}
      </div>
    );
  }

  return (
    <div
      draggable={isEditable}
      onDragStart={(e) => isEditable && onDragStart?.(e, widget.id, widget.rowIndex)}
      onDragOver={(e) => isEditable && e.preventDefault()}
      onDrop={(e) => isEditable && onDropOnWidget?.(e, widget.id, widget.rowIndex)}
      className={cn(
        "glass-panel glass-panel-interactive relative rounded-2xl p-4 flex flex-col justify-between group",
        activeDevice === "desktop"
          ? SPAN_CLASSES[colSpan]
          : activeDevice === "mobile"
            ? "col-span-12"
            : colSpan >= 8
              ? "col-span-12"
              : "col-span-6",
        isResizing && "ring-2 ring-[var(--accent)]"
      )}
    >
      {/* Top-right Action Controls: Live Filter Popovers + Edit/Delete */}
      <div className="absolute right-3 top-3 z-20 flex items-center gap-1">
        {widget.mode !== "shortcut" && (
          <WidgetFilterActions
            rowFilters={rowFilters}
            dateRange={dateRange}
            regionState={regionState}
          />
        )}
        {isEditable && (
          <>
            <span
              className="flex h-6 w-5 items-center justify-center rounded-lg text-white/45 hover:text-white cursor-grab active:cursor-grabbing"
              title="Drag to reorder"
            >
              <GripVertical className="h-3.5 w-3.5" />
            </span>
            <button
              type="button"
              onClick={() => onEdit?.(widget.id)}
              title="Edit widget"
              className="flex h-6 w-6 items-center justify-center rounded-lg border border-white/15 bg-white/[0.08] text-white/80 hover:bg-white/20 cursor-pointer"
            >
              <Pencil className="h-3 w-3" />
            </button>
            <button
              type="button"
              onClick={() => onDelete?.(widget.id)}
              title="Remove widget"
              className="flex h-6 w-6 items-center justify-center rounded-lg border border-white/15 bg-white/[0.08] text-rose-300 hover:bg-rose-500/25 cursor-pointer"
            >
              <Trash2 className="h-3 w-3" />
            </button>
          </>
        )}
      </div>

      {/* Render Widget View by Mode */}
      {widget.mode === "card" && (
        <StatWidget
          title={widget.title}
          subtitle={widget.subtitle}
          value={value}
          delta={delta}
          tint={preset?.tint ?? "crimson"}
          series={series}
          isLoading={isLoading}
          cardSize={cardSize}
        />
      )}

      {widget.mode === "chart" && (
        <ChartWidget
          title={widget.title}
          subtitle={widget.subtitle}
          chartType={widget.chartType}
          series={series}
          value={value}
          delta={delta}
          isLoading={isLoading}
        />
      )}

      {widget.mode === "shortcut" && (
        <ShortcutWidget
          title={widget.title}
          subtitle={widget.subtitle}
          route={widget.route}
          value={value}
          isEditable={isEditable}
        />
      )}

      {widget.mode === "table" && (
        <TableWidget
          title={widget.title}
          subtitle={widget.subtitle}
          series={series}
        />
      )}

      {/* Right-Edge Pointer Resize Handle */}
      {isEditable && (
        <div
          onPointerDown={(e) => onStartResize?.(e, widget.id, colSpan, widget.colSpan)}
          title={`Drag to resize (${colSpan}/12 cols)`}
          className="absolute right-0 top-3 bottom-3 w-2 cursor-ew-resize opacity-0 group-hover:opacity-100 flex items-center justify-center"
        >
          <span className="h-8 w-1 rounded-full bg-[var(--accent)]" />
        </div>
      )}
    </div>
  );
}
