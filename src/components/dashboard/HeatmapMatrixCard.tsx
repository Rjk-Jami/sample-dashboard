"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { MONTHS, type CityClimateData, type MonthlyAnomaly } from "@/data/climateData";

interface HeatmapMatrixCardProps {
  city: CityClimateData;
  unit: "C" | "F";
}

export function HeatmapMatrixCard({ city, unit }: HeatmapMatrixCardProps) {
  const [hovered, setHovered] = useState<MonthlyAnomaly | null>(null);
  const years = [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];

  const cellMap = new Map<string, MonthlyAnomaly>();
  for (const a of city.anomalies) {
    cellMap.set(`${a.year}-${a.monthIndex}`, a);
  }

  const colorForAnomaly = (val: number) => {
    const intensity = Math.min(1, Math.abs(val) / 2.4);
    if (val >= 0) {
      return `rgba(242, 118, 102, ${0.18 + intensity * 0.72})`;
    }
    return `rgba(108, 178, 255, ${0.18 + intensity * 0.72})`;
  };

  const formatDelta = (deltaC: number) => {
    const val = unit === "C" ? deltaC : deltaC * 1.8;
    const sign = val >= 0 ? "+" : "";
    return `${sign}${val.toFixed(2)}°${unit}`;
  };

  return (
    <Card className="glass-panel-interactive flex flex-col justify-between h-full">
      <CardHeader className="pb-1">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <div className="text-[10px] font-semibold tracking-[0.11em] text-white/55 uppercase">
              10 · DECADE HEATMAP MATRIX
            </div>
            <CardTitle className="mt-0.5 text-lg">Monthly anomaly grid (2016–2026)</CardTitle>
            <CardDescription>
              Warm coral vs. cool frost shifts by calendar month
            </CardDescription>
          </div>
          {hovered && (
            <div className="rounded-xl border border-white/20 bg-black/40 px-3 py-1 text-[11px] text-white backdrop-blur-md tabular-nums">
              <strong>{hovered.label}</strong>:{" "}
              <span className={hovered.anomalyC >= 0 ? "text-rose-300" : "text-sky-300"}>
                {formatDelta(hovered.anomalyC)}
              </span>
            </div>
          )}
        </div>
      </CardHeader>

      <CardContent className="pt-2 pb-4 overflow-x-auto">
        <div className="min-w-[440px]">
          <div className="grid grid-cols-[44px_repeat(12,minmax(0,1fr))] gap-1 text-[10px] text-white/55 mb-1">
            <div />
            {MONTHS.map((m) => (
              <div key={m} className="text-center font-medium">
                {m[0]}
              </div>
            ))}
          </div>

          <div className="space-y-1">
            {years.map((yr) => (
              <div
                key={yr}
                className="grid grid-cols-[44px_repeat(12,minmax(0,1fr))] gap-1 items-center"
              >
                <span className="text-[10px] font-medium text-white/60 tabular-nums">
                  {yr}
                </span>
                {MONTHS.map((m, mIdx) => {
                  const item = cellMap.get(`${yr}-${mIdx}`);
                  if (!item) {
                    return (
                      <div
                        key={m}
                        className="h-4 rounded-[4px] border border-dashed border-white/10 bg-white/[0.02]"
                      />
                    );
                  }
                  const isHov = hovered?.label === item.label;
                  return (
                    <div
                      key={m}
                      onMouseEnter={() => setHovered(item)}
                      onMouseLeave={() => setHovered(null)}
                      className={`h-4 rounded-[4px] border transition-transform cursor-crosshair ${
                        isHov ? "scale-125 border-white z-10" : "border-white/10"
                      }`}
                      style={{ backgroundColor: colorForAnomaly(item.anomalyC) }}
                      title={`${item.label}: ${formatDelta(item.anomalyC)}`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
