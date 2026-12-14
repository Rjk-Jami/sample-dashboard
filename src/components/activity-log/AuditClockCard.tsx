"use client";

import React, { useState } from "react";
import { AUDIT_CLOCK_24H } from "@/data/activityLogData";

export function AuditClockCard() {
  const [hoveredHour, setHoveredHour] = useState<number | null>(null);

  const size = 290;
  const cx = size / 2;
  const cy = size / 2;
  const outerR = 114;
  const minR = 40;
  const maxTotal = Math.max(...AUDIT_CLOCK_24H.map((h) => h.total));

  const active = hoveredHour !== null ? AUDIT_CLOCK_24H[hoveredHour] : null;

  return (
    <div className="rounded-2xl border border-white/12 bg-white/[0.05] p-4 backdrop-blur-md flex flex-col justify-between h-full">
      <div>
        <div className="text-[10px] font-semibold tracking-[0.11em] text-white/55 uppercase">
          01 • 24-HOUR AUDIT CLOCK
        </div>
        <h3 className="mt-0.5 text-base font-semibold text-white">
          Hourly mutation &amp; off-hours radar
        </h3>
        <p className="text-[11px] text-white/55">
          Hover spokes to inspect POST / PUT / DELETE counts per hour
        </p>
      </div>

      <div className="relative my-2 flex flex-col items-center">
        <svg viewBox={`0 0 ${size} ${size}`} className="w-full max-w-[270px] h-auto select-none">
          {[0.33, 0.66, 1].map((f) => (
            <circle
              key={f}
              cx={cx}
              cy={cy}
              r={minR + f * (outerR - minR)}
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeDasharray={f < 1 ? "2 3" : undefined}
            />
          ))}

          {/* 24 hourly spokes */}
          {AUDIT_CLOCK_24H.map((slot) => {
            const angle = (slot.hour / 24) * Math.PI * 2 - Math.PI / 2;
            const cos = Math.cos(angle);
            const sin = Math.sin(angle);
            const spokeR = minR + (slot.total / maxTotal) * (outerR - minR - 8);
            const postR = minR + (slot.postCount / maxTotal) * (outerR - minR - 8);
            const updR = minR + ((slot.postCount + slot.updateCount) / maxTotal) * (outerR - minR - 8);
            const isHov = hoveredHour === slot.hour;
            const showLabel = slot.hour % 3 === 0;

            return (
              <g
                key={slot.hour}
                className="cursor-pointer transition-opacity"
                style={{ opacity: hoveredHour === null || isHov ? 1 : 0.4 }}
                onMouseEnter={() => setHoveredHour(slot.hour)}
                onMouseLeave={() => setHoveredHour(null)}
              >
                <line
                  x1={cx + cos * minR}
                  y1={cy + sin * minR}
                  x2={cx + cos * outerR}
                  y2={cy + sin * outerR}
                  stroke={isHov ? "rgba(255,255,255,0.28)" : "rgba(255,255,255,0.05)"}
                  strokeWidth={isHov ? 6 : 4}
                />

                {/* Volume spoke */}
                <line
                  x1={cx + cos * minR}
                  y1={cy + sin * minR}
                  x2={cx + cos * spokeR}
                  y2={cy + sin * spokeR}
                  stroke={slot.offHoursFlag && slot.deleteCount >= 4 ? "#fb7185" : "rgba(255,255,255,0.38)"}
                  strokeWidth={isHov ? 3.5 : 2.2}
                  strokeLinecap="round"
                />

                {/* POST dot (blue) */}
                {slot.postCount > 0 && (
                  <circle cx={cx + cos * postR} cy={cy + sin * postR} r={2.3} fill="#60a5fa" />
                )}
                {/* PUT/PATCH dot (amber) */}
                {slot.updateCount > 0 && (
                  <circle cx={cx + cos * updR} cy={cy + sin * updR} r={2.3} fill="#fbbf24" />
                )}
                {/* DELETE dot (rose) */}
                {slot.deleteCount > 0 && (
                  <circle
                    cx={cx + cos * spokeR}
                    cy={cy + sin * spokeR}
                    r={slot.deleteCount >= 4 ? 3.4 : 2.2}
                    fill="#fb7185"
                  />
                )}

                {showLabel && (
                  <text
                    x={cx + cos * (outerR + 13)}
                    y={cy + sin * (outerR + 13) + 3}
                    textAnchor="middle"
                    fontSize="8.5"
                    fontWeight={isHov ? "700" : "500"}
                    fill={isHov ? "#ffffff" : "rgba(255,255,255,0.55)"}
                  >
                    {String(slot.hour).padStart(2, "0")}
                  </text>
                )}
              </g>
            );
          })}

          {/* Center readout */}
          <circle
            cx={cx}
            cy={cy}
            r={31}
            fill="rgba(255,255,255,0.08)"
            stroke="rgba(255,255,255,0.22)"
          />
          <text x={cx} y={cy + 2} textAnchor="middle" fill="#fff" fontSize="15" fontWeight="700" className="tabular-nums">
            {active ? active.total : "1,089"}
          </text>
          <text x={cx} y={cy + 14} textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="7.5">
            {active ? active.label : "24H TOTAL"}
          </text>
        </svg>
      </div>

      {/* Legend / Hover Tooltip Footer */}
      <div className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] text-white/75 flex items-center justify-between gap-2 min-h-[30px]">
        {active ? (
          <>
            <span className="font-semibold text-white">
              {active.label} {active.offHoursFlag ? "· Off-Hours" : ""}
            </span>
            <span className="tabular-nums">
              <span className="text-sky-300">POST {active.postCount}</span> ·{" "}
              <span className="text-amber-300">UPD {active.updateCount}</span> ·{" "}
              <span className="text-rose-300">DEL {active.deleteCount}</span>
            </span>
          </>
        ) : (
          <div className="flex w-full items-center justify-center gap-3 text-[10.5px]">
            <span className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-sky-400" /> POST
            </span>
            <span className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-amber-400" /> PUT/PATCH
            </span>
            <span className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-rose-400" /> DELETE
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
