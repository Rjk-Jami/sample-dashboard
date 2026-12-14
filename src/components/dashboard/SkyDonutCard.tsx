"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import type { CityClimateData } from "@/data/climateData";

interface SkyDonutCardProps {
  city: CityClimateData;
}

export function SkyDonutCard({ city }: SkyDonutCardProps) {
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);

  const segments = [
    { key: "clear", label: "Clear Sky", days: city.skyBreakdown.clear, color: "#f6d365" },
    { key: "partly", label: "Partly Cloudy", days: city.skyBreakdown.partlyCloudy, color: "#89d4cf" },
    { key: "overcast", label: "Overcast", days: city.skyBreakdown.overcast, color: "#9ba7c2" },
    { key: "rainy", label: "Rainy", days: city.skyBreakdown.rainy, color: "#5fa8ff" },
    { key: "snowy", label: "Snowy", days: city.skyBreakdown.snowy, color: "#e3ecff" },
  ].filter((s) => s.days > 0);

  const total = segments.reduce((acc, s) => acc + s.days, 0) || 365;
  const radius = 58;
  const strokeW = 15;
  const circumference = 2 * Math.PI * radius;

  let cumulativeOffset = 0;
  const computed = segments.map((seg) => {
    const frac = seg.days / total;
    const dashLen = frac * circumference;
    const gapLen = circumference - dashLen;
    const offset = -cumulativeOffset;
    cumulativeOffset += dashLen;
    return { ...seg, frac, dashLen, gapLen, offset };
  });

  const activeSeg = computed.find((s) => s.key === hoveredKey) || computed[0];

  return (
    <Card className="glass-panel-interactive flex flex-col justify-between h-full">
      <CardHeader className="pb-1">
        <div className="text-[10px] font-semibold tracking-[0.11em] text-white/55 uppercase">
          07 · SKY COMPOSITION
        </div>
        <CardTitle className="text-lg">365-day weather donut</CardTitle>
        <CardDescription>Annual distribution by sky & precipitation condition</CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col sm:flex-row items-center gap-4 pt-2 pb-4">
        <div className="relative h-40 w-40 shrink-0">
          <svg viewBox="0 0 156 156" className="h-full w-full -rotate-90">
            <circle
              cx="78"
              cy="78"
              r={radius}
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth={strokeW}
            />
            {computed.map((seg) => {
              const isActive = hoveredKey === seg.key;
              return (
                <circle
                  key={seg.key}
                  cx="78"
                  cy="78"
                  r={radius}
                  fill="none"
                  stroke={seg.color}
                  strokeWidth={isActive ? strokeW + 3 : strokeW}
                  strokeDasharray={`${Math.max(0, seg.dashLen - 2)} ${seg.gapLen + 2}`}
                  strokeDashoffset={seg.offset}
                  strokeLinecap="butt"
                  className="cursor-pointer transition-all duration-200"
                  style={{
                    opacity: hoveredKey === null || isActive ? 0.95 : 0.4,
                  }}
                  onMouseEnter={() => setHoveredKey(seg.key)}
                  onMouseLeave={() => setHoveredKey(null)}
                />
              );
            })}
          </svg>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-xl font-semibold text-white tabular-nums">
              {activeSeg.days}d
            </span>
            <span className="text-[10px] font-medium text-white/65 max-w-[76px] leading-tight">
              {activeSeg.label}
            </span>
          </div>
        </div>

        {/* Interactive Legend */}
        <div className="flex-1 w-full space-y-2">
          {computed.map((seg) => {
            const pct = Math.round(seg.frac * 100);
            const isActive = hoveredKey === seg.key;
            return (
              <div
                key={seg.key}
                onMouseEnter={() => setHoveredKey(seg.key)}
                onMouseLeave={() => setHoveredKey(null)}
                className={`rounded-lg px-2.5 py-1.5 transition-colors cursor-pointer ${
                  isActive ? "bg-white/12" : "bg-white/[0.04] hover:bg-white/[0.08]"
                }`}
              >
                <div className="flex items-center justify-between text-[11px]">
                  <span className="flex items-center gap-2 font-medium text-white/90">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: seg.color }}
                    />
                    {seg.label}
                  </span>
                  <span className="tabular-nums text-white/75">
                    {seg.days} d ({pct}%)
                  </span>
                </div>
                <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${pct}%`, backgroundColor: seg.color }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
