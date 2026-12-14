"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  formatTemp,
  tempToSpectrumColor,
  type CityClimateData,
} from "@/data/climateData";

interface ClimateClockCardProps {
  city: CityClimateData;
  unit: "C" | "F";
}

export function ClimateClockCard({ city, unit }: ClimateClockCardProps) {
  const [hoveredMonth, setHoveredMonth] = useState<number | null>(null);

  const size = 310;
  const cx = size / 2;
  const cy = size / 2;
  const outerRingR = 122;
  const innerHubR = 30;

  // Map temperatures (-22°C to 48°C) into radial distance [38 .. 114]
  const minScale = -22;
  const maxScale = 48;
  const mapTempToR = (t: number) => {
    const clamped = Math.max(minScale, Math.min(maxScale, t));
    return 38 + ((clamped - minScale) / (maxScale - minScale)) * 74;
  };

  const ringTemps = [0, 10, 20, 30, 40];
  const active = hoveredMonth !== null ? city.monthly[hoveredMonth] : null;

  return (
    <Card className="glass-panel-interactive flex flex-col justify-between h-full">
      <CardHeader className="pb-1">
        <div className="text-[10px] font-semibold tracking-[0.11em] text-white/55 uppercase">
          01 · CLIMATE CLOCK
        </div>
        <CardTitle className="text-xl">The year in one circle</CardTitle>
        <CardDescription>
          Radial temperature range, monthly means, and precipitation drops
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col items-center justify-center pt-1 pb-4">
        <div className="relative w-full max-w-[300px]">
          <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-auto select-none">
            <defs>
              <radialGradient id="clockHubGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.6" />
                <stop offset="70%" stopColor="var(--accent)" stopOpacity="0.18" />
                <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Concentric scale circles */}
            {ringTemps.map((t) => {
              const r = mapTempToR(t);
              return (
                <g key={t}>
                  <circle
                    cx={cx}
                    cy={cy}
                    r={r}
                    fill="none"
                    stroke="rgba(255,255,255,0.08)"
                    strokeDasharray={t === 0 ? "3 3" : undefined}
                    strokeWidth="1"
                  />
                  <text
                    x={cx + 2}
                    y={cy - r - 2}
                    fill="rgba(255,255,255,0.38)"
                    fontSize="7"
                    textAnchor="start"
                  >
                    {unit === "C" ? `${t}°` : `${Math.round(t * 1.8 + 32)}°`}
                  </text>
                </g>
              );
            })}

            {/* Outer clock circle */}
            <circle
              cx={cx}
              cy={cy}
              r={outerRingR}
              fill="none"
              stroke="var(--accent)"
              strokeOpacity="0.45"
              strokeWidth="1.3"
            />

            {/* 12 Monthly Spokes */}
            {city.monthly.map((m, idx) => {
              const angleDeg = idx * 30 - 90;
              const rad = (angleDeg * Math.PI) / 180;
              const cos = Math.cos(rad);
              const sin = Math.sin(rad);

              const rRecMin = mapTempToR(m.recordLow);
              const rRecMax = mapTempToR(m.recordHigh);
              const rAvgLow = mapTempToR(m.avgLow);
              const rAvgHigh = mapTempToR(m.avgHigh);
              const rLetter = outerRingR + 14;
              const rainRadius = Math.max(1.8, Math.min(5.2, Math.sqrt(m.rainMm) * 0.36));
              const rDrop = Math.min(outerRingR - 7, rRecMax + 8);

              const isHovered = hoveredMonth === idx;
              const color = tempToSpectrumColor(m.avgTemp);

              return (
                <g
                  key={m.short}
                  className="cursor-pointer transition-opacity"
                  style={{ opacity: hoveredMonth === null || isHovered ? 1 : 0.45 }}
                  onMouseEnter={() => setHoveredMonth(idx)}
                  onMouseLeave={() => setHoveredMonth(null)}
                >
                  {/* Wide transparent hit spoke */}
                  <line
                    x1={cx + cos * 32}
                    y1={cy + sin * 32}
                    x2={cx + cos * (outerRingR + 18)}
                    y2={cy + sin * (outerRingR + 18)}
                    stroke="transparent"
                    strokeWidth="18"
                  />

                  {/* Subtle radial guide */}
                  <line
                    x1={cx + cos * 34}
                    y1={cy + sin * 34}
                    x2={cx + cos * outerRingR}
                    y2={cy + sin * outerRingR}
                    stroke={isHovered ? "rgba(255,255,255,0.28)" : "rgba(255,255,255,0.06)"}
                    strokeWidth="1"
                  />

                  {/* Record min -> record max thin whisker */}
                  <line
                    x1={cx + cos * rRecMin}
                    y1={cy + sin * rRecMin}
                    x2={cx + cos * rRecMax}
                    y2={cy + sin * rRecMax}
                    stroke="rgba(255,255,255,0.42)"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />

                  {/* Avg low -> avg high colored pill */}
                  <line
                    x1={cx + cos * rAvgLow}
                    y1={cy + sin * rAvgLow}
                    x2={cx + cos * rAvgHigh}
                    y2={cy + sin * rAvgHigh}
                    stroke={color}
                    strokeWidth={isHovered ? 8.5 : 6.5}
                    strokeLinecap="round"
                  />

                  {/* Rain droplet marker */}
                  {m.rainMm > 0 && (
                    <circle
                      cx={cx + cos * rDrop}
                      cy={cy + sin * rDrop}
                      r={rainRadius}
                      fill="#62b4ff"
                      fillOpacity="0.88"
                      stroke="rgba(255,255,255,0.45)"
                      strokeWidth="0.7"
                    />
                  )}

                  {/* Outer Month Initial */}
                  <text
                    x={cx + cos * rLetter}
                    y={cy + sin * rLetter + 3}
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight={isHovered ? "700" : "500"}
                    fill={isHovered ? "#ffffff" : "rgba(255,255,255,0.58)"}
                  >
                    {m.short[0]}
                  </text>
                </g>
              );
            })}

            {/* Center Glowing Hub */}
            <circle cx={cx} cy={cy} r={innerHubR + 14} fill="url(#clockHubGlow)" />
            <circle
              cx={cx}
              cy={cy}
              r={innerHubR}
              fill="rgba(255,255,255,0.09)"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1"
            />
            <text
              x={cx}
              y={cy + 3}
              textAnchor="middle"
              fill="#ffffff"
              fontSize="16"
              fontWeight="700"
              className="tabular-nums"
            >
              {active
                ? formatTemp(active.avgTemp, unit, 0)
                : formatTemp(city.meanTempC, unit, 1).replace(/[CF]/, "")}
            </text>
            <text
              x={cx}
              y={cy + 15}
              textAnchor="middle"
              fill="rgba(255,255,255,0.62)"
              fontSize="7.5"
              fontWeight="500"
            >
              {active ? active.short.toUpperCase() : "2016–2026"}
            </text>
          </svg>
        </div>

        {/* Footer legend or live hover detail */}
        <div className="mt-1 w-full rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] text-white/65 flex items-center justify-between gap-2 min-h-[30px]">
          {active ? (
            <>
              <span className="font-semibold text-white">{active.month}</span>
              <span className="tabular-nums text-white/85">
                Avg {formatTemp(active.avgLow, unit, 0)}–{formatTemp(active.avgHigh, unit, 0)} · Rec{" "}
                {formatTemp(active.recordLow, unit, 0)}–{formatTemp(active.recordHigh, unit, 0)} ·{" "}
                <span className="text-sky-300">{active.rainMm} mm</span>
              </span>
            </>
          ) : (
            <span className="mx-auto text-center text-[10.5px] text-white/55">
              bar = avg low → high · line = record range · drop = rain
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
