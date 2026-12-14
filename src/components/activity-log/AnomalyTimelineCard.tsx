"use client";

import React, { useState } from "react";
import { ANOMALY_TIMELINE_30D } from "@/data/activityLogData";

export function AnomalyTimelineCard() {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const w = 1080;
  const h = 148;
  const padX = 28;
  const padT = 16;
  const padB = 24;
  const plotH = h - padT - padB;
  const maxPos = 90;
  const zeroY = padT + plotH * 0.64; // positive spans top 64%, negative error spikes drop below

  const barStep = (w - padX * 2) / ANOMALY_TIMELINE_30D.length;
  const barW = Math.max(8, barStep - 8);

  const scalePosY = (v: number) => zeroY - (v / maxPos) * (zeroY - padT);
  const scaleNegY = (v: number) => zeroY + (Math.abs(v) / 36) * (h - padB - zeroY);

  const rollingPath = ANOMALY_TIMELINE_30D.map((d, idx) => {
    const x = padX + idx * barStep + barStep / 2;
    const y = scalePosY(d.rollingAvg);
    return `${idx === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");

  const active = hoverIdx !== null ? ANOMALY_TIMELINE_30D[hoverIdx] : null;

  return (
    <div className="rounded-2xl border border-white/12 bg-white/[0.05] p-4 backdrop-blur-md">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between mb-2">
        <div>
          <div className="text-[10px] font-semibold tracking-[0.11em] text-white/55 uppercase">
            03 • ERROR &amp; MUTATION ANOMALY TIMELINE
          </div>
          <h3 className="mt-0.5 text-base font-semibold text-white">
            30-day diverging baseline &amp; rolling average
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-[11px] text-white/70 tabular-nums">
          {active ? (
            <div className="rounded-xl border border-white/20 bg-black/45 px-3 py-1 backdrop-blur-md">
              <strong className="text-white">{active.dayLabel}</strong> ·{" "}
              <span className="text-sky-300">+{active.healthyMutations} healthy</span> ·{" "}
              <span className="text-rose-300">{active.errorSpikes} errors</span> · rolling{" "}
              {active.rollingAvg}
            </div>
          ) : (
            <>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-sky-400" />
                Healthy Mutations
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-rose-400" />
                4xx / 5xx Spikes
              </span>
              <span className="inline-flex items-center gap-1.5 text-white">
                <span className="h-0.5 w-4 rounded-full bg-white" />
                Rolling Avg
              </span>
            </>
          )}
        </div>
      </div>

      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="w-full h-auto min-h-[125px] select-none"
        onMouseLeave={() => setHoverIdx(null)}
      >
        <line x1={padX} y1={zeroY} x2={w - padX} y2={zeroY} stroke="rgba(255,255,255,0.22)" />
        <text x={8} y={zeroY + 3} fontSize="9" fill="rgba(255,255,255,0.45)">
          0
        </text>

        {ANOMALY_TIMELINE_30D.map((d, idx) => {
          const x = padX + idx * barStep + (barStep - barW) / 2;
          const posTop = scalePosY(d.healthyMutations);
          const posH = Math.max(2, zeroY - posTop);
          const negBottom = scaleNegY(d.errorSpikes);
          const negH = Math.max(2, negBottom - zeroY);
          const isHov = hoverIdx === idx;
          const isSpike = Math.abs(d.errorSpikes) >= 15;

          return (
            <g key={d.dayLabel}>
              {/* Positive healthy bar */}
              <rect
                x={x}
                y={posTop}
                width={barW}
                height={posH}
                rx={2}
                fill="#60a5fa"
                fillOpacity={hoverIdx === null || isHov ? 0.85 : 0.3}
              />

              {/* Negative error spike bar */}
              <rect
                x={x}
                y={zeroY}
                width={barW}
                height={negH}
                rx={2}
                fill={isSpike ? "#fb7185" : "#fbbf24"}
                fillOpacity={hoverIdx === null || isHov ? 0.92 : 0.3}
              />

              {idx % 5 === 0 && (
                <text
                  x={x + barW / 2}
                  y={h - 6}
                  textAnchor="middle"
                  fontSize="9"
                  fill="rgba(255,255,255,0.48)"
                >
                  {d.dayLabel}
                </text>
              )}

              {/* Hit zone */}
              <rect
                x={padX + idx * barStep}
                y={padT}
                width={barStep}
                height={plotH}
                fill="transparent"
                className="cursor-crosshair"
                onMouseEnter={() => setHoverIdx(idx)}
              />
            </g>
          );
        })}

        <path
          d={rollingPath}
          fill="none"
          stroke="rgba(255,255,255,0.92)"
          strokeWidth="2"
          strokeLinecap="round"
          className="pointer-events-none"
        />
      </svg>
    </div>
  );
}
