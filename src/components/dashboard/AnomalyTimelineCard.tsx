"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { CityClimateData } from "@/data/climateData";

interface AnomalyTimelineCardProps {
  city: CityClimateData;
  unit: "C" | "F";
}

export function AnomalyTimelineCard({ city, unit }: AnomalyTimelineCardProps) {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const data = city.anomalies;
  const width = 1120;
  const height = 148;
  const padX = 24;
  const padTop = 18;
  const padBottom = 26;
  const plotH = height - padTop - padBottom;

  const maxAbs = Math.max(
    2.6,
    ...data.map((d) => Math.abs(d.anomalyC))
  );
  const zeroY = padTop + plotH / 2;
  const barStep = (width - padX * 2) / data.length;
  const barW = Math.max(3.5, barStep - 2.2);

  const scaleY = (val: number) => zeroY - (val / maxAbs) * (plotH / 2);

  const rollingPoints = data
    .map((d, idx) => {
      const x = padX + idx * barStep + barW / 2;
      const y = scaleY(d.rollingAvgC);
      return `${idx === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  const yearMarkers = [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];
  const hovered = hoverIdx !== null ? data[hoverIdx] : null;

  const formatDelta = (deltaC: number) => {
    const val = unit === "C" ? deltaC : deltaC * 1.8;
    const sign = val >= 0 ? "+" : "";
    return `${sign}${val.toFixed(2)}°${unit}`;
  };

  return (
    <Card className="glass-panel-interactive">
      <CardHeader className="pb-1">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="text-[10px] font-semibold tracking-[0.11em] text-white/55 uppercase">
              03 · {data.length} MONTHS
            </div>
            <CardTitle className="mt-0.5 text-xl">
              Every month against its own 10-year normal
            </CardTitle>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[11px] text-white/70">
            {hovered ? (
              <div className="flex items-center gap-3 rounded-lg border border-white/20 bg-black/35 px-3 py-1 backdrop-blur-md tabular-nums">
                <span className="font-semibold text-white">{hovered.label}</span>
                <span
                  className={
                    hovered.anomalyC >= 0 ? "text-rose-300 font-medium" : "text-sky-300 font-medium"
                  }
                >
                  {formatDelta(hovered.anomalyC)} vs normal
                </span>
                <span className="text-white/75">
                  12-mo avg: {formatDelta(hovered.rollingAvgC)}
                </span>
              </div>
            ) : (
              <>
                <span>°{unit} warmer / colder than that month&apos;s normal</span>
                <span className="inline-flex items-center gap-1.5 text-white/85">
                  <span className="inline-block h-0.5 w-4 rounded-full bg-white" />
                  12-month rolling average
                </span>
              </>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-1 pb-3">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto min-h-[125px] select-none"
          onMouseLeave={() => setHoverIdx(null)}
        >
          {/* Y-axis labels */}
          <text x={8} y={zeroY + 3} fill="rgba(255,255,255,0.45)" fontSize="9">
            0
          </text>
          <text x={4} y={height - padBottom - 2} fill="rgba(255,255,255,0.4)" fontSize="8.5">
            -{unit === "C" ? maxAbs.toFixed(1) : (maxAbs * 1.8).toFixed(1)}
          </text>

          {/* Zero line */}
          <line
            x1={padX}
            y1={zeroY}
            x2={width - padX}
            y2={zeroY}
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="1"
          />

          {/* Year tick guides */}
          {yearMarkers.map((yr, i) => {
            const idx = i * 12;
            const x = padX + idx * barStep;
            return (
              <g key={yr}>
                <line
                  x1={x}
                  y1={padTop}
                  x2={x}
                  y2={height - padBottom}
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth="1"
                />
                <text
                  x={x + 2}
                  y={height - 7}
                  fill="rgba(255,255,255,0.5)"
                  fontSize="9.5"
                >
                  {yr}
                </text>
              </g>
            );
          })}

          {/* 131 Diverging Monthly Bars */}
          {data.map((d, idx) => {
            const x = padX + idx * barStep;
            const yVal = scaleY(d.anomalyC);
            const isPos = d.anomalyC >= 0;
            const y = isPos ? yVal : zeroY;
            const h = Math.max(1.5, Math.abs(yVal - zeroY));
            const isHovered = hoverIdx === idx;

            return (
              <g key={d.label}>
                <rect
                  x={x}
                  y={y}
                  width={barW}
                  height={h}
                  rx={1.2}
                  fill={isPos ? "var(--positive-bar)" : "var(--negative-bar)"}
                  fillOpacity={hoverIdx === null ? 0.88 : isHovered ? 1 : 0.35}
                />
                <rect
                  x={x - 1}
                  y={padTop}
                  width={barStep}
                  height={plotH}
                  fill="transparent"
                  className="cursor-crosshair"
                  onMouseEnter={() => setHoverIdx(idx)}
                />
              </g>
            );
          })}

          {/* 12-Month Rolling Average Smooth Line */}
          <path
            d={rollingPoints}
            fill="none"
            stroke="rgba(255,255,255,0.92)"
            strokeWidth="2"
            strokeLinejoin="round"
            strokeLinecap="round"
            className="pointer-events-none"
          />

          {/* Hover crosshair dot */}
          {hoverIdx !== null && hovered && (
            <g className="pointer-events-none">
              <line
                x1={padX + hoverIdx * barStep + barW / 2}
                y1={padTop}
                x2={padX + hoverIdx * barStep + barW / 2}
                y2={height - padBottom}
                stroke="rgba(255,255,255,0.35)"
                strokeDasharray="3 3"
              />
              <circle
                cx={padX + hoverIdx * barStep + barW / 2}
                cy={scaleY(hovered.rollingAvgC)}
                r={3.5}
                fill="#ffffff"
              />
            </g>
          )}
        </svg>
      </CardContent>
    </Card>
  );
}
