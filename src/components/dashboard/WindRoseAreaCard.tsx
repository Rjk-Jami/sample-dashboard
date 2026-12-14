"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatTemp, type CityClimateData } from "@/data/climateData";

interface WindRoseAreaCardProps {
  city: CityClimateData;
  unit: "C" | "F";
}

export function WindRoseAreaCard({ city, unit }: WindRoseAreaCardProps) {
  const [mode, setMode] = useState<"rose" | "humidity">("rose");
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  // Polar Wind Rose geometry
  const maxFreq = Math.max(...city.windCompass.map((w) => w.frequency), 25);
  const cx = 115;
  const cy = 105;
  const maxR = 72;

  // Humidity + Comfort Area Chart geometry
  const w = 320;
  const h = 165;
  const padX = 24;
  const padY = 18;
  const plotW = w - padX * 2;
  const plotH = h - padY * 2;

  const humidityPts = city.monthly.map((m, idx) => {
    const x = padX + (idx / 11) * plotW;
    const y = padY + (1 - m.humidityPct / 100) * plotH;
    return { x, y, m };
  });

  const humidityLine = humidityPts
    .map((p, idx) => `${idx === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(" ");
  const humidityArea = `${humidityLine} L${humidityPts[11].x.toFixed(1)},${padY + plotH} L${humidityPts[0].x.toFixed(1)},${padY + plotH} Z`;

  return (
    <Card className="glass-panel-interactive flex flex-col justify-between h-full">
      <CardHeader className="pb-1">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="text-[10px] font-semibold tracking-[0.11em] text-white/55 uppercase">
              08 · ATMOSPHERE DYNAMICS
            </div>
            <CardTitle className="mt-0.5 text-lg">
              {mode === "rose" ? "Wind polar rose" : "Humidity curve"}
            </CardTitle>
            <CardDescription>
              {mode === "rose"
                ? "Prevailing direction frequency & speed"
                : "Monthly relative humidity (%)"}
            </CardDescription>
          </div>
          <Tabs value={mode} onValueChange={(v) => setMode(v as "rose" | "humidity")}>
            <TabsList>
              <TabsTrigger value="rose">Wind</TabsTrigger>
              <TabsTrigger value="humidity">Humidity</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </CardHeader>

      <CardContent className="flex flex-col items-center justify-center pt-1 pb-4">
        {mode === "rose" ? (
          <>
            <svg viewBox="0 0 230 210" className="w-full max-w-[235px] h-auto select-none">
              {[0.33, 0.66, 1].map((frac) => (
                <circle
                  key={frac}
                  cx={cx}
                  cy={cy}
                  r={maxR * frac}
                  fill="none"
                  stroke="rgba(255,255,255,0.1)"
                  strokeDasharray={frac < 1 ? "2 3" : undefined}
                />
              ))}

              {city.windCompass.map((wItem, idx) => {
                const angleCenter = (idx * 45 - 90) * (Math.PI / 180);
                const halfSpread = 16 * (Math.PI / 180);
                const r = (wItem.frequency / maxFreq) * maxR;
                const x1 = cx + Math.cos(angleCenter - halfSpread) * r;
                const y1 = cy + Math.sin(angleCenter - halfSpread) * r;
                const x2 = cx + Math.cos(angleCenter + halfSpread) * r;
                const y2 = cy + Math.sin(angleCenter + halfSpread) * r;
                const lx = cx + Math.cos(angleCenter) * (maxR + 15);
                const ly = cy + Math.sin(angleCenter) * (maxR + 15);
                const isHov = hoverIdx === idx;

                return (
                  <g
                    key={wItem.dir}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoverIdx(idx)}
                    onMouseLeave={() => setHoverIdx(null)}
                  >
                    <path
                      d={`M ${cx},${cy} L ${x1.toFixed(1)},${y1.toFixed(1)} A ${r.toFixed(1)},${r.toFixed(1)} 0 0,1 ${x2.toFixed(1)},${y2.toFixed(1)} Z`}
                      fill="var(--accent)"
                      fillOpacity={isHov ? 0.72 : 0.42}
                      stroke="rgba(255,255,255,0.55)"
                      strokeWidth={isHov ? 1.5 : 0.8}
                    />
                    <text
                      x={lx}
                      y={ly + 3}
                      textAnchor="middle"
                      fontSize="9"
                      fontWeight={isHov ? "700" : "500"}
                      fill={isHov ? "#fff" : "rgba(255,255,255,0.65)"}
                    >
                      {wItem.dir}
                    </text>
                  </g>
                );
              })}

              <circle cx={cx} cy={cy} r={8} fill="rgba(255,255,255,0.16)" stroke="white" strokeWidth="1" />
            </svg>
            <div className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-center text-[11px] text-white/75 tabular-nums">
              {hoverIdx !== null ? (
                <span>
                  <strong className="text-white">{city.windCompass[hoverIdx].dir}</strong> ·{" "}
                  {city.windCompass[hoverIdx].frequency}% frequency ·{" "}
                  {city.windCompass[hoverIdx].speed} km/h avg
                </span>
              ) : (
                <span className="text-white/55">Hover compass petals for direction stats</span>
              )}
            </div>
          </>
        ) : (
          <>
            <svg
              viewBox={`0 0 ${w} ${h}`}
              className="w-full h-auto select-none"
              onMouseLeave={() => setHoverIdx(null)}
            >
              <defs>
                <linearGradient id="humidGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#64c8ff" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#64c8ff" stopOpacity="0.02" />
                </linearGradient>
              </defs>
              {[25, 50, 75, 100].map((pct) => {
                const y = padY + (1 - pct / 100) * plotH;
                return (
                  <g key={pct}>
                    <line
                      x1={padX}
                      y1={y}
                      x2={w - padX}
                      y2={y}
                      stroke="rgba(255,255,255,0.08)"
                    />
                    <text x={4} y={y + 3} fontSize="8" fill="rgba(255,255,255,0.45)">
                      {pct}%
                    </text>
                  </g>
                );
              })}
              <path d={humidityArea} fill="url(#humidGrad)" />
              <path d={humidityLine} fill="none" stroke="#7fd4ff" strokeWidth="2.2" strokeLinejoin="round" />

              {humidityPts.map((p, idx) => (
                <g
                  key={p.m.short}
                  className="cursor-pointer"
                  onMouseEnter={() => setHoverIdx(idx)}
                >
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={hoverIdx === idx ? 4.5 : 2.5}
                    fill="#ffffff"
                    stroke="#64c8ff"
                    strokeWidth="1.5"
                  />
                  <text
                    x={p.x}
                    y={h - 3}
                    textAnchor="middle"
                    fontSize="8"
                    fill="rgba(255,255,255,0.55)"
                  >
                    {p.m.short[0]}
                  </text>
                </g>
              ))}
            </svg>
            <div className="mt-1 w-full rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-center text-[11px] text-white/75 tabular-nums">
              {hoverIdx !== null && city.monthly[hoverIdx] ? (
                <span>
                  <strong className="text-white">{city.monthly[hoverIdx].month}:</strong>{" "}
                  {city.monthly[hoverIdx].humidityPct}% RH ·{" "}
                  {formatTemp(city.monthly[hoverIdx].avgTemp, unit, 0)}
                </span>
              ) : (
                <span className="text-white/55">Hover monthly points to inspect humidity</span>
              )}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
