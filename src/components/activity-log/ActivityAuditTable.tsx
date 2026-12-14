"use client";

import React from "react";
import { ChevronLeft, ChevronRight, Eye } from "lucide-react";
import type { ActivityLogEntry, HttpMethod } from "@/data/activityLogData";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ActivityAuditTableProps {
  logs: ActivityLogEntry[];
  totalCount: number;
  page: number;
  totalPages: number;
  onChangePage: (nextPage: number) => void;
  onInspect: (entry: ActivityLogEntry) => void;
}

const METHOD_STYLE: Record<HttpMethod, string> = {
  POST: "border-sky-400/40 bg-sky-500/20 text-sky-200",
  PUT: "border-amber-400/40 bg-amber-500/20 text-amber-200",
  PATCH: "border-purple-400/40 bg-purple-500/20 text-purple-200",
  DELETE: "border-rose-400/45 bg-rose-500/22 text-rose-200",
};

function statusBadgeStyle(code: number): string {
  if (code >= 500) return "border-rose-400/45 bg-rose-500/20 text-rose-200";
  if (code >= 400) return "border-amber-400/45 bg-amber-500/20 text-amber-200";
  return "border-emerald-400/40 bg-emerald-500/20 text-emerald-200";
}

export function ActivityAuditTable({
  logs,
  totalCount,
  page,
  totalPages,
  onChangePage,
  onInspect,
}: ActivityAuditTableProps) {
  return (
    <div className="rounded-2xl border border-white/12 bg-white/[0.05] backdrop-blur-md overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-white/12 bg-white/[0.03] text-[10.5px] font-semibold uppercase tracking-wider text-white/55">
              <th className="px-4 py-3">Timestamp</th>
              <th className="px-4 py-3">User / Employee</th>
              <th className="px-4 py-3">Method &amp; Action</th>
              <th className="px-4 py-3">Module</th>
              <th className="px-4 py-3">Status Code</th>
              <th className="px-4 py-3 text-right">Inspect</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-white/[0.08]">
            {logs.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-12 text-center text-white/60">
                  No activity logs match your current filters. Try clearing one or more filters.
                </td>
              </tr>
            ) : (
              logs.map((log) => (
                <tr
                  key={log.id}
                  onClick={() => onInspect(log)}
                  className="hover:bg-white/[0.07] transition-colors cursor-pointer"
                >
                  {/* 1. Timestamp */}
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="font-medium text-white">{log.relativeTime}</div>
                    <div className="text-[10.5px] text-white/50 tabular-nums">
                      {log.formattedTime}
                    </div>
                  </td>

                  {/* 2. User / Employee */}
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[11px] font-semibold text-white">
                        {log.employeeInitials}
                      </span>
                      <div>
                        <div className="font-medium text-white">{log.employeeName}</div>
                        <div className="text-[10.5px] text-white/55">
                          {log.employeeId} · {log.employeeRole}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* 3. Method & Action */}
                  <td className="px-4 py-3 min-w-[260px]">
                    <div className="flex items-start gap-2">
                      <span
                        className={cn(
                          "mt-0.5 inline-flex shrink-0 items-center rounded-md border px-1.5 py-0.5 text-[10px] font-bold tracking-wide",
                          METHOD_STYLE[log.method]
                        )}
                      >
                        {log.method}
                      </span>
                      <div className="min-w-0">
                        <div className="font-medium text-white/95 leading-snug">
                          {log.summary}
                        </div>
                        <div className="mt-0.5 font-mono text-[10.5px] text-white/55 truncate">
                          {log.endpoint}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* 4. Module & Record Reference */}
                  <td className="px-4 py-3 whitespace-nowrap">
                    <Badge variant="subtle">{log.module}</Badge>
                    <div className="mt-1 font-mono text-[10.5px] text-white/60">
                      {log.recordId}
                    </div>
                  </td>

                  {/* 5. Status Code & Latency */}
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span
                      className={cn(
                        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium",
                        statusBadgeStyle(log.statusCode)
                      )}
                    >
                      {log.statusText}
                    </span>
                    <div className="mt-1 text-[10.5px] text-white/50 tabular-nums">
                      {log.latencyMs} ms
                    </div>
                  </td>

                  {/* 6. Inspect */}
                  <td className="px-4 py-3 text-right whitespace-nowrap">
                    <Button
                      type="button"
                      size="sm"
                      variant="glass"
                      onClick={(e) => {
                        e.stopPropagation();
                        onInspect(log);
                      }}
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Inspect
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-white/[0.02] px-4 py-3 text-xs text-white/65">
        <span className="tabular-nums">
          Showing {logs.length} of {totalCount} audit entries · Page {page} of {totalPages}
        </span>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="glass"
            size="sm"
            disabled={page <= 1}
            onClick={() => onChangePage(page - 1)}
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            Previous
          </Button>
          <Button
            type="button"
            variant="glass"
            size="sm"
            disabled={page >= totalPages}
            onClick={() => onChangePage(page + 1)}
          >
            Next
            <ChevronRight className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
