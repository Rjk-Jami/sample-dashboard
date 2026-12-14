"use client";

import type React from "react";
import { useCallback, useRef, useState } from "react";
import { useDashboardMakerStore } from "@/store/Hrm/dashboard/useDashboardMakerStore";

export function useWidgetResize(gridContainerRef: React.RefObject<HTMLDivElement | null>) {
  const { activeDevice, updateWidget } = useDashboardMakerStore();
  const canvasGuideRef = useRef<HTMLCanvasElement | null>(null);
  const [resizingWidgetId, setResizingWidgetId] = useState<string | null>(null);

  const drawGridGuide = useCallback((activeCols: number | null) => {
    const canvas = canvasGuideRef.current;
    const container = gridContainerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (activeCols === null) return;

    const colW = canvas.width / 12;
    for (let i = 0; i < 12; i++) {
      ctx.fillStyle =
        i < activeCols ? "rgba(255, 255, 255, 0.08)" : "rgba(255, 255, 255, 0.02)";
      ctx.fillRect(i * colW + 2, 0, colW - 4, canvas.height);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
      ctx.setLineDash([4, 4]);
      ctx.strokeRect(i * colW + 2, 0, colW - 4, canvas.height);
    }
  }, [gridContainerRef]);

  const startResize = useCallback(
    (
      e: React.PointerEvent,
      widgetId: string,
      currentSpan: number,
      currentColMap: Record<"desktop" | "tablet" | "mobile", number>
    ) => {
      e.preventDefault();
      e.stopPropagation();
      const container = gridContainerRef.current;
      if (!container) return;

      const startX = e.clientX;
      const containerWidth = container.getBoundingClientRect().width || 800;
      const colWidth = containerWidth / 12;

      setResizingWidgetId(widgetId);
      drawGridGuide(currentSpan);

      const onMove = (moveEvt: PointerEvent) => {
        const deltaCols = Math.round((moveEvt.clientX - startX) / colWidth);
        const nextSpan = Math.max(2, Math.min(12, currentSpan + deltaCols));
        drawGridGuide(nextSpan);
        updateWidget(widgetId, {
          colSpan: {
            ...currentColMap,
            [activeDevice]: nextSpan,
          },
        });
      };

      const onUp = () => {
        setResizingWidgetId(null);
        drawGridGuide(null);
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
      };

      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
    },
    [activeDevice, drawGridGuide, gridContainerRef, updateWidget]
  );

  return {
    canvasGuideRef,
    resizingWidgetId,
    startResize,
  };
}
