"use client";

import React, { useState } from "react";
import {
  MODULE_BREAKDOWN_DATA,
  type ErpModule,
} from "@/data/activityLogData";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

type ModuleTab = "all" | "post" | "update" | "del" | "errors";

interface ModuleBreakdownCardProps {
  selectedModule: ErpModule | "all";
  onSelectModule: (mod: ErpModule | "all") => void;
}

function barIntensityColor(ratio: number, tab: ModuleTab): string {
  if (tab === "errors") return ratio > 0.65 ? "#fb7185" : "#fbbf24";
  if (tab === "del") return ratio > 0.6 ? "#f43f5e" : "#fb7185";
  if (ratio > 0.8) return "#38bdf8";
  if (ratio > 0.55) return "#60a5fa";
  if (ratio > 0.35) return "#818cf8";
  return "#94a3b8";
}

export function ModuleBreakdownCard({
  selectedModule,
  onSelectModule,
}: ModuleBreakdownCardProps) {
  const [tab, setTab] = useState<ModuleTab>("all");
  const [hoveredMod, setHoveredMod] = useState<ErpModule | null>(null);

  const values = MODULE_BREAKDOWN_DATA.map((r) => r[tab]);
  const maxVal = Math.max(1, ...values);

  return (
    <div className="rounded-2xl border border-white/12 bg-white/[0.05] p-4 backdrop-blur-md flex flex-col justify-between h-full">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="text-[10px] font-semibold tracking-[0.11em] text-white/55 uppercase">
            02 • MODULE BREAKDOWN
          </div>
          <h3 className="mt-0.5 text-base font-semibold text-white">
            ERP module mutation intensity
          </h3>
          <p className="text-[11px] text-white/55">
            Click any bar to filter the audit table below{" "}
            {selectedModule !== "all" && (
              <span className="text-sky-300 font-medium">
                (Filtered: {selectedModule})
              </span>
            )}
          </p>
        </div>

        <Tabs value={tab} onValueChange={(v) => setTab(v as ModuleTab)}>
          <TabsList className="flex-wrap">
            <TabsTrigger value="all">All Actions</TabsTrigger>
            <TabsTrigger value="post">POST</TabsTrigger>
            <TabsTrigger value="update">PUT/PATCH</TabsTrigger>
            <TabsTrigger value="del">DELETE</TabsTrigger>
            <TabsTrigger value="errors">Errors (4xx/5xx)</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="mt-5 grid grid-cols-6 gap-2.5 sm:gap-4 items-end h-[215px] pt-4">
        {MODULE_BREAKDOWN_DATA.map((row) => {
          const val = row[tab];
          const ratio = val / maxVal;
          const hPct = Math.max(10, ratio * 100);
          const color = barIntensityColor(ratio, tab);
          const isSelected = selectedModule === row.module;
          const isHov = hoveredMod === row.module;
          const dimmed =
            (selectedModule !== "all" && !isSelected) ||
            (hoveredMod !== null && !isHov);

          return (
            <button
              key={row.module}
              type="button"
              onClick={() =>
                onSelectModule(selectedModule === row.module ? "all" : row.module)
              }
              onMouseEnter={() => setHoveredMod(row.module)}
              onMouseLeave={() => setHoveredMod(null)}
              className="flex h-full flex-col items-center justify-end cursor-pointer group focus:outline-none"
            >
              <span className="mb-1.5 text-xs font-semibold text-white tabular-nums transition-transform group-hover:scale-110">
                {val}
              </span>
              <div
                className={cn(
                  "w-full max-w-[68px] rounded-t-lg transition-all duration-300",
                  isSelected && "ring-2 ring-white/80"
                )}
                style={{
                  height: `${hPct * 0.76}%`,
                  background: `linear-gradient(180deg, ${color} 0%, ${color}99 100%)`,
                  opacity: dimmed ? 0.38 : 0.96,
                  boxShadow:
                    isSelected || isHov
                      ? `0 0 22px -4px ${color}`
                      : "inset 0 1px 0 rgba(255,255,255,0.35)",
                }}
              />
              <span
                className={cn(
                  "mt-2 text-[11px] font-medium truncate max-w-full",
                  isSelected ? "text-white font-semibold" : "text-white/65 group-hover:text-white"
                )}
              >
                {row.module}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
