"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import type { CityClimateData } from "@/data/climateData";

interface RadarProfileCardProps {
  city: CityClimateData;
}

export function RadarProfileCard({ city }: RadarProfileCardProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const axes = [
    { key: "heatIndex", label: "Heat Index", value: city.radar.heatIndex },
    { key: "sunshine", label: "Sunshine", value: city.radar.sunshine },
    { key: "clearSkies", label: "Clear Skies", value: city.radar.clearSkies },
    { key: "moisture", label: "Humidity", value: city.radar.moisture },
    { key: "windiness", label: "Windiness", value: city.radar.windiness },
    { key: "variability", label: "Season Swing", value: city.radar.variability },
  ];

  const size = 250;
  const cx = size / 2;
  const cy = size / 2;
  const maxR = 82;
  const rings = [25, 50, 75, 100];

  const pointAt = (idx: number, val: number) => {
    const angle = (idx / axes.length) * Math.PI * 2 - Math.PI / 2;
    const r = (val / 100) * maxR;
    return {
      x: cx + Math.cos(angle) * r,
      y: cy + Math.sin(angle) * r,
    };
  };

  const polygonPoints = axes
    .map((a, i) => {
      const p = pointAt(i, a.value);
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <Card className="glass-panel-interactive flex flex-col justify-between h-full">
      <CardHeader className="pb-1">
        <div className="text-[10px] font-semibold tracking-[0.11em] text-white/55 uppercase">
          06 · CLIMATE FINGERPRINT
        </div>
        <CardTitle className="text-lg">6-axis radar profile</CardTitle>
        <CardDescription>Normalized 0–100 index across atmospheric traits</CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col items-center pt-0 pb-4">
        <svg viewBox={`0 0 ${size} ${size}`} className="w-full max-w-[235px] h-auto select-none">
          {/* Concentric hex rings */}
          {rings.map((ring) => {
            const pts = axes
              .map((_, i) => {
                const p = pointAt(i, ring);
                return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
              })
              .join(" ");
            return (
              <polygon
                key={ring}
                points={pts}
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="1"
              />
            );
          })}

          {/* Spokes & Labels */}
          {axes.map((a, i) => {
            const end = pointAt(i, 100);
            const labelPos = pointAt(i, 122);
            const isHovered = hoveredIdx === i;
            return (
              <g key={a.key}>
                <line
                  x1={cx}
                  y1={cy}
                  x2={end.x}
                  y2={end.y}
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="1"
                />
                <text
                  x={labelPos.x}
                  y={labelPos.y + 3}
                  textAnchor="middle"
                  fontSize="8.5"
                  fontWeight={isHovered ? "700" : "500"}
                  fill={isHovered ? "#ffffff" : "rgba(255,255,255,0.68)"}
                >
                  {a.label}
                </text>
              </g>
            );
          })}

          {/* Data Polygon */}
          <polygon
            points={polygonPoints}
            fill="var(--accent)"
            fillOpacity="0.26"
            stroke="var(--accent)"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* Interactive Vertices */}
          {axes.map((a, i) => {
            const p = pointAt(i, a.value);
            const isHovered = hoveredIdx === i;
            return (
              <g
                key={a.key}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                <circle cx={p.x} cy={p.y} r={12} fill="transparent" />
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={isHovered ? 5 : 3.4}
                  fill="#ffffff"
                  stroke="var(--accent)"
                  strokeWidth="1.8"
                />
              </g>
            );
          })}
        </svg>

        <div className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-center text-[11px] text-white/75 tabular-nums">
          {hoveredIdx !== null ? (
            <span>
              <strong className="text-white">{axes[hoveredIdx].label}:</strong>{" "}
              {axes[hoveredIdx].value} / 100
            </span>
          ) : (
            <span className="text-white/55">Hover radar vertices to inspect indices</span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
