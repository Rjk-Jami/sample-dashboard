"use client";

import React, { useState } from "react";
import { EMPLOYEE_BENCHMARK_42, type EmployeeActivityPoint } from "@/data/activityLogData";

interface TopEmployeesCardProps {
  selectedEmployeeId: string | "all";
  onSelectEmployee: (employeeId: string | "all") => void;
}

export function TopEmployeesCard({
  selectedEmployeeId,
  onSelectEmployee,
}: TopEmployeesCardProps) {
  const [hoveredEmp, setHoveredEmp] = useState<EmployeeActivityPoint | null>(null);

  const minAct = 11;
  const maxAct = 184;
  const span = maxAct - minAct;
  const pct = (a: number) => ((a - minAct) / span) * 100;

  const activeEmp =
    EMPLOYEE_BENCHMARK_42.find((e) => e.employeeId === selectedEmployeeId) ??
    EMPLOYEE_BENCHMARK_42[0];

  return (
    <div className="rounded-2xl border border-white/12 bg-white/[0.05] p-4 backdrop-blur-md flex flex-col justify-between h-full">
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="text-[10px] font-semibold tracking-[0.11em] text-white/55 uppercase">
            04 • TOP ACTIVE EMPLOYEES
          </div>
          <h3 className="mt-0.5 text-base font-semibold text-white">
            Staff mutation benchmark
          </h3>
        </div>
        <div className="text-right tabular-nums">
          <span className="text-lg font-bold text-sky-300">#{activeEmp.rank}</span>{" "}
          <span className="text-[11px] text-white/60">of 42 staff</span>
        </div>
      </div>

      <div className="relative pt-9 pb-5 px-3 my-2">
        <div
          className="absolute top-1 -translate-x-1/2 whitespace-nowrap text-xs font-semibold text-white tabular-nums transition-all duration-300"
          style={{ left: `${pct(activeEmp.actions)}%` }}
        >
          {activeEmp.name} — {activeEmp.actions} actions
        </div>

        <div className="relative h-[2px] w-full rounded-full bg-white/25">
          {EMPLOYEE_BENCHMARK_42.map((emp) => {
            const isSel = selectedEmployeeId === emp.employeeId || (selectedEmployeeId === "all" && emp.rank === 1);
            const isHov = hoveredEmp?.employeeId === emp.employeeId;

            return (
              <button
                key={emp.employeeId}
                type="button"
                onClick={() =>
                  onSelectEmployee(
                    selectedEmployeeId === emp.employeeId ? "all" : emp.employeeId
                  )
                }
                onMouseEnter={() => setHoveredEmp(emp)}
                onMouseLeave={() => setHoveredEmp(null)}
                aria-label={`${emp.name} (${emp.actions} actions)`}
                style={{ left: `${pct(emp.actions)}%` }}
                className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none"
              >
                <span
                  className={`block rounded-full transition-all ${
                    isSel
                      ? "h-4 w-4 border-2 border-white bg-sky-400 shadow-[0_0_16px_rgba(56,189,248,0.85)]"
                      : isHov
                        ? "h-3 w-3 bg-white shadow-[0_0_10px_rgba(255,255,255,0.75)]"
                        : "h-2.5 w-2.5 bg-white/55 hover:scale-125"
                  }`}
                />
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex items-center justify-between text-[11px] text-white/55 tabular-nums">
          <span>11 ops (Lowest)</span>
          {hoveredEmp ? (
            <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-white">
              {hoveredEmp.name} · {hoveredEmp.actions} ops (#{hoveredEmp.rank})
            </span>
          ) : (
            <span className="text-[10px] text-white/45 hidden sm:inline">
              Click any dot to filter logs by employee
            </span>
          )}
          <span>184 ops (#1)</span>
        </div>
      </div>
    </div>
  );
}
