"use client";

import React, { useId, useState } from "react";
import type { ChartVariant } from "@/config/dashboard/hrisWidgetPresets";
import { Skeleton } from "@/components/ui/skeleton";

const PALETTE = ["#79dfbf", "#f9bc57", "#6ecde0", "#f57649", "#ba8eff", "#f273ad"];

interface ChartWidgetProps {
  title: string;
  subtitle: string;
  chartType: ChartVariant;
  series: { label: string; value: number; secondary?: number }[];
  value: string;
  delta: string;
  isLoading?: boolean;
}

export function ChartWidget({
  title,
  subtitle,
  chartType,
  series,
  value,
  delta,
  isLoading,
}: ChartWidgetProps) {
  const gradId = useId();
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  if (isLoading) {
    return (
      <div className="space-y-2 pt-1">
        <Skeleton className="h-4 w-36" />
        <Skeleton className="h-36 w-full" />
      </div>
    );
  }

  const pts = series.length > 0 ? series : [{ label: "0", value: 0 }];
  const maxVal = Math.max(1, ...pts.map((p) => p.value));

  return (
    <div className="flex flex-col justify-between h-full">
      <div className="pr-14">
        <div className="text-[10.5px] font-semibold tracking-wider text-white/55 uppercase truncate">
          {title}
        </div>
        <div className="mt-0.5 flex items-baseline gap-2">
          <span className="text-lg font-semibold text-white tabular-nums">{value}</span>
          <span className="text-[11px] text-white/60 truncate">{delta || subtitle}</span>
        </div>
      </div>

      {/* Bar Chart */}
      {chartType === "bar" && (
        <div className="mt-3 grid gap-1.5 items-end h-32" style={{ gridTemplateColumns: `repeat(${pts.length}, minmax(0, 1fr))` }}>
          {pts.map((p, idx) => {
            const hPct = Math.max(10, (p.value / maxVal) * 100);
            const col = PALETTE[idx % PALETTE.length];
            const isHov = hoverIdx === idx;
            return (
              <div
                key={p.label}
                onMouseEnter={() => setHoverIdx(idx)}
                onMouseLeave={() => setHoverIdx(null)}
                className="flex h-full flex-col items-center justify-end gap-1 cursor-pointer"
              >
                <span className="text-[9.5px] font-medium text-white/85 tabular-nums">
                  {p.value}
                </span>
                <div
                  className="w-[78%] rounded-t-[4px] transition-all"
                  style={{
                    height: `${hPct * 0.72}%`,
                    backgroundColor: col,
                    opacity: hoverIdx === null || isHov ? 0.95 : 0.45,
                  }}
                />
                <span className="text-[9.5px] text-white/55 truncate max-w-full">{p.label}</span>
              </div>
            );
          })}
        </div>
      )}

      {/* Line & Area Chart */}
      {(chartType === "line" || chartType === "area") && (
        <div className="mt-2">
          <svg viewBox="0 0 280 112" className="w-full h-28 overflow-visible">
            <defs>
              <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--spark-stroke)" stopOpacity="0.4" />
                <stop offset="100%" stopColor="var(--spark-stroke)" stopOpacity="0.02" />
              </linearGradient>
            </defs>
            {[0.25, 0.5, 0.75].map((f) => (
              <line
                key={f}
                x1={10}
                y1={12 + f * 76}
                x2={270}
                y2={12 + f * 76}
                stroke="rgba(255,255,255,0.08)"
              />
            ))}
            {(() => {
              const coords = pts.map((p, idx) => ({
                x: 14 + (idx / Math.max(pts.length - 1, 1)) * 252,
                y: 88 - (p.value / maxVal) * 72,
                ...p,
              }));
              const linePath = coords
                .map((c, idx) => `${idx === 0 ? "M" : "L"}${c.x.toFixed(1)},${c.y.toFixed(1)}`)
                .join(" ");
              const areaPath = `${linePath} L${coords[coords.length - 1].x.toFixed(1)},92 L${coords[0].x.toFixed(1)},92 Z`;

              return (
                <>
                  {chartType === "area" && <path d={areaPath} fill={`url(#${gradId})`} />}
                  <path
                    d={linePath}
                    fill="none"
                    stroke="var(--spark-stroke)"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                  {coords.map((c, idx) => (
                    <g
                      key={c.label}
                      className="cursor-pointer"
                      onMouseEnter={() => setHoverIdx(idx)}
                      onMouseLeave={() => setHoverIdx(null)}
                    >
                      <circle
                        cx={c.x}
                        cy={c.y}
                        r={hoverIdx === idx ? 4.5 : 2.8}
                        fill="#fff"
                        stroke="var(--spark-stroke)"
                        strokeWidth="1.5"
                      />
                      <text x={c.x} y={107} textAnchor="middle" fontSize="8" fill="rgba(255,255,255,0.55)">
                        {c.label}
                      </text>
                    </g>
                  ))}
                </>
              );
            })()}
          </svg>
        </div>
      )}

      {/* Pie / Donut Chart */}
      {chartType === "pie" && (() => {
        const total = pts.reduce((a, b) => a + b.value, 0) || 1;
        const r = 38;
        const circ = 2 * Math.PI * r;
        let offsetAcc = 0;
        const segs = pts.map((p, idx) => {
          const dash = (p.value / total) * circ;
          const off = -offsetAcc;
          offsetAcc += dash;
          return { ...p, dash, gap: circ - dash, off, color: PALETTE[idx % PALETTE.length] };
        });
        return (
          <div className="mt-2 flex items-center gap-3">
            <svg viewBox="0 0 104 104" className="h-24 w-24 shrink-0 -rotate-90">
              {segs.map((s, idx) => (
                <circle
                  key={s.label}
                  cx="52"
                  cy="52"
                  r={r}
                  fill="none"
                  stroke={s.color}
                  strokeWidth={hoverIdx === idx ? 14 : 11}
                  strokeDasharray={`${Math.max(0, s.dash - 2)} ${s.gap + 2}`}
                  strokeDashoffset={s.off}
                  className="cursor-pointer"
                  onMouseEnter={() => setHoverIdx(idx)}
                  onMouseLeave={() => setHoverIdx(null)}
                />
              ))}
            </svg>
            <div className="flex-1 space-y-1 text-[10.5px] min-w-0">
              {segs.slice(0, 4).map((s) => (
                <div key={s.label} className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 truncate text-white/80">
                    <span className="h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: s.color }} />
                    {s.label}
                  </span>
                  <span className="tabular-nums text-white/70">{s.value}</span>
                </div>
              ))}
            </div>
          </div>
        );
      })()}

      {/* Radial Gauge Chart */}
      {chartType === "radial" && (() => {
        const mainPct = Math.min(100, Math.round((pts[0].value / Math.max(1, pts.reduce((a, b) => a + b.value, 0))) * 100)) || 84;
        const r = 40;
        const circ = 2 * Math.PI * r;
        const dash = (mainPct / 100) * circ;
        return (
          <div className="mt-2 flex items-center justify-around gap-3">
            <div className="relative h-24 w-24 shrink-0">
              <svg viewBox="0 0 104 104" className="h-full w-full -rotate-90">
                <circle cx="52" cy="52" r={r} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="10" />
                <circle
                  cx="52"
                  cy="52"
                  r={r}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="10"
                  strokeDasharray={`${dash} ${circ - dash}`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white tabular-nums">
                {value}
              </div>
            </div>
            <div className="space-y-1 text-[11px] flex-1">
              {pts.slice(0, 3).map((p, idx) => (
                <div key={p.label} className="flex items-center justify-between text-white/75">
                  <span className="flex items-center gap-1.5">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: PALETTE[idx % PALETTE.length] }}
                    />
                    {p.label}
                  </span>
                  <span className="tabular-nums">{p.value}</span>
                </div>
              ))}
            </div>
          </div>
        );
      })()}
    </div>
  );
}
