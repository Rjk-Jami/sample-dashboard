"use client";

import React from "react";
import { AUDIT_EXTREMES } from "@/data/activityLogData";

export function AuditExtremesCard() {
  return (
    <div className="rounded-2xl border border-white/12 bg-white/[0.05] p-4 backdrop-blur-md flex flex-col justify-between h-full">
      <div className="mb-3">
        <div className="text-[10px] font-semibold tracking-[0.11em] text-white/55 uppercase">
          05 • AUDIT EXTREMES &amp; ALERTS
        </div>
        <h3 className="mt-0.5 text-base font-semibold text-white">
          Operational anomalies &amp; thresholds
        </h3>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
        {AUDIT_EXTREMES.map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-white/12 bg-white/[0.04] p-2.5 flex flex-col justify-between min-h-[84px] hover:bg-white/[0.08] transition-colors"
          >
            <span className="text-[9.5px] font-semibold uppercase tracking-wider text-white/55 leading-tight">
              {item.label}
            </span>
            <div className="mt-2">
              <div className="text-sm font-bold text-white tabular-nums truncate">
                {item.value}
              </div>
              <div
                className="mt-0.5 text-[10px] font-mono text-white/60 truncate"
                title={item.meta}
              >
                {item.meta}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
