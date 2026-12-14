"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  formatTemp,
  tempToSpectrumColor,
  type CityClimateData,
} from "@/data/climateData";

type MonthlyTab = "temp" | "rain" | "clear" | "wind";

interface MonthlyBarsCardProps {
  city: CityClimateData;
  unit: "C" | "F";
}

export function MonthlyBarsCard({ city, unit }: MonthlyBarsCardProps) {
  const [tab, setTab] = useState<MonthlyTab>("temp");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const values = city.monthly.map((m) => {
    if (tab === "temp") return unit === "C" ? m.avgTemp : Math.round(m.avgTemp * 1.8 + 32);
    if (tab === "rain") return m.rainMm;
    if (tab === "clear") return m.clearDays;
    return m.windKmh;
  });

  const minVal = Math.min(0, ...values);
  const maxVal = Math.max(10, ...values);
  const range = maxVal - minVal || 1;

  // Baseline ratio from bottom (0 to 1)
  const zeroRatio = (0 - minVal) / range;
  const chartHeight = 195;
  const zeroY = chartHeight - zeroRatio * (chartHeight - 24) - 10;

  const getBarColor = (idx: number) => {
    const m = city.monthly[idx];
    if (tab === "temp") return tempToSpectrumColor(m.avgTemp);
    if (tab === "rain") return "#64b5f6";
    if (tab === "clear") return "#f6d365";
    return "#6ce5c8";
  };

  const tabMeta: Record<MonthlyTab, { subtitle: string; unitLabel: string }> = {
    temp: {
      subtitle: `Average temperature, °${unit} · hover a bar for the month card`,
      unitLabel: `°${unit}`,
    },
    rain: {
      subtitle: "Monthly precipitation total, mm · hover a bar for details",
      unitLabel: "mm",
    },
    clear: {
      subtitle: "Clear-sky days per month (<30% cloud cover)",
      unitLabel: "days",
    },
    wind: {
      subtitle: "Mean monthly wind speed, km/h",
      unitLabel: "km/h",
    },
  };

  const hoveredMonth = hoveredIdx !== null ? city.monthly[hoveredIdx] : null;

  return (
    <Card className="glass-panel-interactive flex flex-col justify-between h-full">
      <CardHeader className="pb-2">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="text-[10px] font-semibold tracking-[0.11em] text-white/55 uppercase">
              02 · MONTH BY MONTH
            </div>
            <CardTitle className="mt-0.5 text-xl">What each month feels like</CardTitle>
            <CardDescription className="mt-0.5">{tabMeta[tab].subtitle}</CardDescription>
          </div>

          <Tabs value={tab} onValueChange={(v) => setTab(v as MonthlyTab)}>
            <TabsList>
              <TabsTrigger value="temp">Temperature</TabsTrigger>
              <TabsTrigger value="rain">Rain</TabsTrigger>
              <TabsTrigger value="clear">Clear sky</TabsTrigger>
              <TabsTrigger value="wind">Wind</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </CardHeader>

      <CardContent className="relative pt-2 pb-4">
        {/* Floating Month Detail Card when hovering a bar */}
        {hoveredMonth && (
          <div className="pointer-events-none mb-2 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/20 bg-black/35 px-3.5 py-2 text-xs backdrop-blur-xl shadow-lg">
            <div className="flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: tempToSpectrumColor(hoveredMonth.avgTemp) }}
              />
              <span className="font-semibold text-white">{hoveredMonth.month}</span>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-[11px] text-white/80 tabular-nums">
              <span>
                Mean: <strong className="text-white">{formatTemp(hoveredMonth.avgTemp, unit, 0)}</strong>
              </span>
              <span>
                Range: {formatTemp(hoveredMonth.avgLow, unit, 0)} to{" "}
                {formatTemp(hoveredMonth.avgHigh, unit, 0)}
              </span>
              <span className="text-sky-300">Rain: {hoveredMonth.rainMm} mm</span>
              <span className="text-amber-200">Clear: {hoveredMonth.clearDays} d</span>
              <span className="text-emerald-200">Wind: {hoveredMonth.windKmh} km/h</span>
            </div>
          </div>
        )}

        <div className="relative mt-4">
          {/* Zero baseline */}
          <div
            className="pointer-events-none absolute left-0 right-0 border-t border-white/20"
            style={{ top: `${zeroY}px` }}
          />

          <div
            className="grid grid-cols-12 gap-1.5 sm:gap-2.5 items-end"
            style={{ height: `${chartHeight + 28}px` }}
          >
            {city.monthly.map((m, idx) => {
              const val = values[idx];
              const pxPerUnit = (chartHeight - 36) / range;
              const barH = Math.max(val === 0 ? 2 : 5, Math.abs(val) * pxPerUnit);
              const isNeg = val < 0;
              const topPos = isNeg ? zeroY : zeroY - barH;
              const isHovered = hoveredIdx === idx;
              const barColor = getBarColor(idx);

              return (
                <div
                  key={m.short}
                  className="relative h-full cursor-pointer group"
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                >
                  {/* Value Label */}
                  <div
                    className="absolute left-0 right-0 text-center text-[11px] font-semibold tabular-nums transition-transform duration-200 group-hover:scale-110"
                    style={{
                      top: isNeg ? `${zeroY + barH + 5}px` : `${topPos - 19}px`,
                      color: isHovered ? "#ffffff" : "rgba(255,255,255,0.88)",
                    }}
                  >
                    {val}
                  </div>

                  {/* Bar */}
                  <div
                    className="absolute left-[10%] right-[10%] rounded-t-[4px] rounded-b-[3px] transition-all duration-300"
                    style={{
                      top: `${topPos}px`,
                      height: `${barH}px`,
                      background: barColor,
                      opacity: hoveredIdx === null || isHovered ? 0.96 : 0.45,
                      boxShadow: isHovered
                        ? `0 0 18px ${barColor}99, inset 0 1px 0 rgba(255,255,255,0.5)`
                        : "inset 0 1px 0 rgba(255,255,255,0.32)",
                    }}
                  />

                  {/* Month Name at Bottom */}
                  <div
                    className="absolute bottom-0 left-0 right-0 text-center text-[11px] font-medium transition-colors"
                    style={{
                      color: isHovered ? "#ffffff" : "rgba(255,255,255,0.62)",
                    }}
                  >
                    {m.short}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
