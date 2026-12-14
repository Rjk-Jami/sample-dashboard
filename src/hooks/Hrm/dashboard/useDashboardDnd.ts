"use client";

import type React from "react";
import { useCallback } from "react";
import { useDashboardMakerStore } from "@/store/Hrm/dashboard/useDashboardMakerStore";

export const PRESET_MIME = "application/x-dashboard-preset";
export const WIDGET_MIME = "application/x-dashboard-widget";

export function useDashboardDnd() {
  const { addWidgetFromPreset, reorderWidgets, moveWidgetToRow } = useDashboardMakerStore();

  const onDragStartPreset = useCallback((e: React.DragEvent, presetKey: string) => {
    e.dataTransfer.setData(PRESET_MIME, presetKey);
    e.dataTransfer.effectAllowed = "copy";
  }, []);

  const onDragStartWidget = useCallback(
    (e: React.DragEvent, widgetId: string, rowIndex: number) => {
      e.dataTransfer.setData(WIDGET_MIME, JSON.stringify({ widgetId, rowIndex }));
      e.dataTransfer.effectAllowed = "move";
    },
    []
  );

  const onDropOnRow = useCallback(
    (e: React.DragEvent, targetRowIndex: number) => {
      e.preventDefault();
      e.stopPropagation();
      const presetKey = e.dataTransfer.getData(PRESET_MIME);
      if (presetKey) {
        addWidgetFromPreset(presetKey, targetRowIndex);
        return;
      }
      const rawWidget = e.dataTransfer.getData(WIDGET_MIME);
      if (rawWidget) {
        try {
          const { widgetId, rowIndex } = JSON.parse(rawWidget);
          if (rowIndex !== targetRowIndex) {
            moveWidgetToRow(widgetId, targetRowIndex);
          }
        } catch {
          // ignore malformed drag payload
        }
      }
    },
    [addWidgetFromPreset, moveWidgetToRow]
  );

  const onDropOnWidget = useCallback(
    (e: React.DragEvent, targetWidgetId: string, targetRowIndex: number) => {
      e.preventDefault();
      e.stopPropagation();
      const presetKey = e.dataTransfer.getData(PRESET_MIME);
      if (presetKey) {
        addWidgetFromPreset(presetKey, targetRowIndex);
        return;
      }
      const rawWidget = e.dataTransfer.getData(WIDGET_MIME);
      if (rawWidget) {
        try {
          const { widgetId, rowIndex } = JSON.parse(rawWidget);
          if (rowIndex === targetRowIndex) {
            reorderWidgets(targetRowIndex, widgetId, targetWidgetId);
          } else {
            moveWidgetToRow(widgetId, targetRowIndex);
          }
        } catch {
          // ignore
        }
      }
    },
    [addWidgetFromPreset, moveWidgetToRow, reorderWidgets]
  );

  return {
    onDragStartPreset,
    onDragStartWidget,
    onDropOnRow,
    onDropOnWidget,
  };
}
