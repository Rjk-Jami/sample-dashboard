"use client";

import React, { useId } from "react";
import { Skeleton } from "@/components/ui/skeleton";

const TINT_COLORS: Record<string, string> = {
  emerald: "#46dfad",
  amber: "#f1b74c",
  rose: "#ef6e60",
  sky: "#6cb2ff",
  violet: "#ba8eff",
  cyan: "#64d8e8",
};

interface StatWidgetProps {
  title: string;
  subtitle: string;
  value: string;
  delta: string;
  tint: string;
  series: { label: string; value: number }[];
  isLoading?: boolean;
  cardSize?: "small" | "medium" | "large";
}

export function StatWidget({
  title,
  subtitle,
  value,
  delta,
  tint,
  series,
  isLoading,
  cardSize = "medium",
}: StatWidgetProps) {
  const gradId = useId();
  const color = TINT_COLORS[tint] ?? "#ef6e60";

  if (isLoading) {
    return (
      <div className="space-y-2 pt-1">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-7 w-28" />
        <Skeleton className="h-9 w-full" />
      </div>
    );
  }

  const pts = series.length > 0 ? series : [{ label: "Now", value: 1 }];
  const min = Math.min(...pts.map((p) => p.value));
  const max = Math.max(...pts.map((p) => p.value));
  const span = max - min || 1;
  const w = 180;
  const h = cardSize === "small" ? 28 : 38;

  const coords = pts.map((p, idx) => ({
    x: 4 + (idx / Math.max(pts.length - 1, 1)) * (w - 8),
    y: h - 5 - ((p.value - min) / span) * (h - 10),
  }));

  const linePath = coords
    .map((c, idx) => `${idx === 0 ? "M" : "L"}${c.x.toFixed(1)},${c.y.toFixed(1)}`)
    .join(" ");
  const areaPath = `${linePath} L${coords[coords.length - 1].x.toFixed(1)},${h} L${coords[0].x.toFixed(1)},${h} Z`;
  const last = coords[coords.length - 1];

  return (
    <div className="flex flex-col justify-between h-full">
      <div>
        <div className="text-[10.5px] font-semibold tracking-wider text-white/60 uppercase pr-14 truncate">
          {title}
        </div>
        <div
          className={`mt-1.5 font-semibold tracking-tight text-white tabular-nums ${
            cardSize === "large" ? "text-3xl" : cardSize === "small" ? "text-xl" : "text-2xl"
          }`}
        >
          {value}
        </div>
        <div className="mt-1 flex items-center justify-between gap-2 text-[11px] text-white/60">
          <span className="truncate">{subtitle}</span>
          {delta && (
            <span className="shrink-0 font-medium" style={{ color }}>
              {delta}
            </span>
          )}
        </div>
      </div>

      {pts.length > 1 && (
        <svg viewBox={`0 0 ${w} ${h}`} className="mt-2 w-full h-9 overflow-visible">
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity="0.38" />
              <stop offset="100%" stopColor={color} stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <path d={areaPath} fill={`url(#${gradId})`} />
          <path d={linePath} fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
          <circle cx={last.x} cy={last.y} r="3.2" fill="#fff" stroke={color} strokeWidth="1.5" />
        </svg>
      )}
    </div>
  );
}
