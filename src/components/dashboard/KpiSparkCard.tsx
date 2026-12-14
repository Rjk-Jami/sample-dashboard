"use client";

import React, { useId, useState } from "react";
import {
  Thermometer,
  Sun,
  Snowflake,
  Droplet,
  Sparkles,
  CloudSnow,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { formatTemp, type SparkMetric } from "@/data/climateData";

interface KpiSparkCardProps {
  metric: SparkMetric;
  unit: "C" | "F";
}

function MetricIcon({ icon }: { icon: SparkMetric["icon"] }) {
  const cls = "h-3.5 w-3.5 text-white/90";
  switch (icon) {
    case "thermometer":
      return <Thermometer className={cls} />;
    case "sun":
      return <Sun className={cls} />;
    case "snowflake":
      return <Snowflake className={cls} />;
    case "droplet":
      return <Droplet className={cls} />;
    case "sunrays":
      return <Sparkles className={cls} />;
    case "snow":
      return <CloudSnow className={cls} />;
  }
}

export function KpiSparkCard({ metric, unit }: KpiSparkCardProps) {
  const gradId = useId();
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const series = metric.series;
  const min = Math.min(...series);
  const max = Math.max(...series);
  const span = max - min || 1;

  const width = 180;
  const height = 38;
  const padX = 5;
  const padY = 6;

  const points = series.map((val, idx) => {
    const x = padX + (idx / Math.max(series.length - 1, 1)) * (width - padX * 2);
    const y =
      max === min
        ? height - padY - 4
        : height - padY - ((val - min) / span) * (height - padY * 2);
    return { x, y, val, year: metric.years[idx] };
  });

  const linePath = points
    .map((p, idx) => `${idx === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(" ");

  const areaPath = `${linePath} L${points[points.length - 1].x.toFixed(1)},${height} L${points[0].x.toFixed(1)},${height} Z`;
  const activePoint = hoverIdx !== null ? points[hoverIdx] : points[points.length - 1];

  const mainValue =
    metric.unitKind === "temp" && metric.numericC !== undefined
      ? formatTemp(metric.numericC, unit, 1)
      : metric.valueC;

  const formatHoverVal = (val: number) => {
    if (metric.unitKind === "temp") {
      return formatTemp(val, unit, 1);
    }
    if (metric.id === "rain") return `${Math.round(val)} mm`;
    return `${Math.round(val)} days`;
  };

  return (
    <Card className="glass-panel-interactive group flex flex-col justify-between p-4 pb-2.5 overflow-hidden">
      {/* Top Row: Label + Icon */}
      <div className="flex items-start justify-between gap-2">
        <span className="text-[10px] font-semibold tracking-[0.09em] text-white/60 uppercase">
          {metric.label}
        </span>
        <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]">
          <MetricIcon icon={metric.icon} />
        </div>
      </div>

      {/* Main Number & Subtitle */}
      <div className="mt-1.5">
        <div className="text-[26px] font-semibold leading-none tracking-tight text-white tabular-nums">
          {mainValue}
        </div>
        <div className="mt-1.5 flex items-center justify-between text-[11px] text-white/55 min-h-[16px]">
          {hoverIdx !== null ? (
            <span className="font-medium text-white/90 tabular-nums">
              {activePoint.year}: {formatHoverVal(activePoint.val)}
            </span>
          ) : (
            <span className="truncate">{metric.subtitle}</span>
          )}
        </div>
      </div>

      {/* Sparkline SVG */}
      <div className="relative mt-2 -mx-1">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-10 w-full overflow-visible"
          onMouseLeave={() => setHoverIdx(null)}
        >
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--spark-fill-start)" />
              <stop offset="100%" stopColor="var(--spark-fill-end)" />
            </linearGradient>
          </defs>
          <path d={areaPath} fill={`url(#${gradId})`} />
          <path
            d={linePath}
            fill="none"
            stroke="var(--spark-stroke)"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Hover vertical guide */}
          {hoverIdx !== null && (
            <line
              x1={activePoint.x}
              y1={2}
              x2={activePoint.x}
              y2={height}
              stroke="rgba(255,255,255,0.28)"
              strokeDasharray="2 2"
              strokeWidth="1"
            />
          )}

          {/* Active / End glowing dot */}
          <circle
            cx={activePoint.x}
            cy={activePoint.y}
            r={3.5}
            fill="white"
            stroke="var(--spark-stroke)"
            strokeWidth="1.5"
          />

          {/* Invisible hit targets for smooth scrubbing */}
          {points.map((p, idx) => (
            <rect
              key={p.year}
              x={p.x - width / (points.length * 2)}
              y={0}
              width={width / points.length}
              height={height}
              fill="transparent"
              className="cursor-crosshair"
              onMouseEnter={() => setHoverIdx(idx)}
            />
          ))}
        </svg>
      </div>
    </Card>
  );
}
