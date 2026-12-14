"use client";

import React from "react";

interface TableWidgetProps {
  title: string;
  subtitle: string;
  series: { label: string; value: number; secondary?: number }[];
}

export function TableWidget({ title, subtitle, series }: TableWidgetProps) {
  const rows = series.length > 0 ? series : [{ label: "Current Period", value: 0 }];

  return (
    <div className="flex flex-col justify-between h-full">
      <div className="pr-14 mb-2">
        <div className="text-[10.5px] font-semibold tracking-wider text-white/55 uppercase truncate">
          {title}
        </div>
        <div className="text-[11px] text-white/60 truncate">{subtitle}</div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-white/12 bg-white/[0.03]">
        <table className="w-full text-left text-[11px]">
          <thead>
            <tr className="border-b border-white/10 text-white/55">
              <th className="px-2.5 py-1.5 font-medium">Segment</th>
              <th className="px-2.5 py-1.5 font-medium text-right">Value</th>
              <th className="px-2.5 py-1.5 font-medium text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.07]">
            {rows.slice(0, 5).map((r) => (
              <tr key={r.label} className="hover:bg-white/[0.05]">
                <td className="px-2.5 py-1.5 text-white/90">{r.label}</td>
                <td className="px-2.5 py-1.5 text-right font-medium text-white tabular-nums">
                  {r.value.toLocaleString()}
                </td>
                <td className="px-2.5 py-1.5 text-right text-[var(--accent)]">Active</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
