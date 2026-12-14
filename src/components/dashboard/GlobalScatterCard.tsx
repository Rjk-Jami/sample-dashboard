"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  WORLD_RANKING_32,
  formatTemp,
  tempToSpectrumColor,
  type CityClimateData,
  type WorldRankCity,
} from "@/data/climateData";

interface GlobalScatterCardProps {
  city: CityClimateData;
  unit: "C" | "F";
  onSelectCity: (cityId: string) => void;
}

export function GlobalScatterCard({ city, unit, onSelectCity }: GlobalScatterCardProps) {
  const [hovered, setHovered] = useState<WorldRankCity | null>(null);

  const w = 520;
  const h = 215;
  const padL = 44;
  const padR = 20;
  const padT = 18;
  const padB = 30;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const minT = 2;
  const maxT = 30;
  const maxRain = 2400;

  const xOf = (t: number) => padL + ((t - minT) / (maxT - minT)) * plotW;
  const yOf = (r: number) => padT + (1 - r / maxRain) * plotH;

  return (
    <Card className="glass-panel-interactive flex flex-col justify-between h-full">
      <CardHeader className="pb-1">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <div className="text-[10px] font-semibold tracking-[0.11em] text-white/55 uppercase">
              09 · GLOBAL SCATTER MATRIX
            </div>
            <CardTitle className="mt-0.5 text-lg">Temperature vs. annual rainfall</CardTitle>
            <CardDescription>
              32 global cities plotted by mean °{unit} and yearly precipitation (mm)
            </CardDescription>
          </div>
          {hovered && (
            <div className="rounded-xl border border-white/20 bg-black/40 px-3 py-1 text-[11px] text-white backdrop-blur-md tabular-nums">
              <strong>{hovered.name}</strong> · {formatTemp(hovered.meanTempC, unit, 1)} ·{" "}
              <span className="text-sky-300">{hovered.annualRainMm} mm</span>
            </div>
          )}
        </div>
      </CardHeader>

      <CardContent className="pt-1 pb-4">
        <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto select-none">
          {/* Y grid lines (Rainfall) */}
          {[0, 600, 1200, 1800, 2400].map((rain) => {
            const y = yOf(rain);
            return (
              <g key={rain}>
                <line
                  x1={padL}
                  y1={y}
                  x2={w - padR}
                  y2={y}
                  stroke="rgba(255,255,255,0.08)"
                />
                <text x={padL - 6} y={y + 3} textAnchor="end" fontSize="8.5" fill="rgba(255,255,255,0.45)">
                  {rain}
                </text>
              </g>
            );
          })}

          {/* X grid lines (Temp) */}
          {[5, 10, 15, 20, 25, 30].map((t) => {
            const x = xOf(t);
            return (
              <g key={t}>
                <line
                  x1={x}
                  y1={padT}
                  x2={x}
                  y2={h - padB}
                  stroke="rgba(255,255,255,0.06)"
                />
                <text x={x} y={h - 10} textAnchor="middle" fontSize="8.5" fill="rgba(255,255,255,0.5)">
                  {unit === "C" ? `${t}°C` : `${Math.round(t * 1.8 + 32)}°F`}
                </text>
              </g>
            );
          })}

          {/* Active city crosshairs */}
          <line
            x1={xOf(city.meanTempC)}
            y1={padT}
            x2={xOf(city.meanTempC)}
            y2={h - padB}
            stroke="var(--accent)"
            strokeOpacity="0.4"
            strokeDasharray="3 3"
          />

          {/* 32 city bubbles */}
          {WORLD_RANKING_32.map((item) => {
            const x = xOf(item.meanTempC);
            const y = yOf(item.annualRainMm);
            const isActive = item.name.toLowerCase() === city.name.toLowerCase();
            const isHovered = hovered?.name === item.name;
            const color = tempToSpectrumColor(item.meanTempC);

            return (
              <g
                key={item.name}
                style={{ cursor: item.id ? "pointer" : "default" }}
                onMouseEnter={() => setHovered(item)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => item.id && onSelectCity(item.id)}
              >
                {isActive && (
                  <circle
                    cx={x}
                    cy={y}
                    r={12}
                    fill="var(--accent)"
                    fillOpacity="0.22"
                    stroke="var(--accent)"
                    strokeWidth="1"
                  />
                )}
                <circle
                  cx={x}
                  cy={y}
                  r={isActive ? 6 : isHovered ? 5.5 : item.id ? 4.3 : 3.2}
                  fill={isActive ? "#ffffff" : color}
                  fillOpacity={isActive ? 1 : item.id ? 0.9 : 0.55}
                  stroke={isActive ? "var(--accent)" : "rgba(255,255,255,0.35)"}
                  strokeWidth={isActive ? 2 : 0.8}
                />
                {(isActive || item.name === "Cairo" || item.name === "Beijing" || item.name === "Berlin" || item.name === "Singapore" || item.name === "Reykjavik") && (
                  <text
                    x={x}
                    y={y - 9}
                    textAnchor="middle"
                    fontSize="8.5"
                    fontWeight={isActive ? "700" : "500"}
                    fill={isActive ? "#ffffff" : "rgba(255,255,255,0.7)"}
                  >
                    {item.name}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </CardContent>
    </Card>
  );
}
