"use client";

import React, { useEffect, useState } from "react";
import { AlertOctagon, Check, Copy, X } from "lucide-react";
import type { ActivityLogEntry, HttpMethod } from "@/data/activityLogData";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ActivityDetailDrawerProps {
  entry: ActivityLogEntry | null;
  onClose: () => void;
}

const METHOD_BADGE: Record<HttpMethod, string> = {
  POST: "border-sky-400/45 bg-sky-500/20 text-sky-200",
  PUT: "border-amber-400/45 bg-amber-500/20 text-amber-200",
  PATCH: "border-purple-400/45 bg-purple-500/20 text-purple-200",
  DELETE: "border-rose-400/50 bg-rose-500/22 text-rose-200",
};

export function ActivityDetailDrawer({ entry, onClose }: ActivityDetailDrawerProps) {
  const [copiedTarget, setCopiedTarget] = useState<"req" | "res" | null>(null);

  useEffect(() => {
    if (!entry) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [entry, onClose]);

  if (!entry) return null;

  const copyJson = async (target: "req" | "res", payload: Record<string, unknown>) => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
      setCopiedTarget(target);
      setTimeout(() => setCopiedTarget(null), 1800);
    } catch {
      setCopiedTarget(target);
      setTimeout(() => setCopiedTarget(null), 1800);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/65 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Slide-over Panel (max-w-xl) */}
      <aside className="relative z-10 flex h-full w-full max-w-xl flex-col border-l border-white/20 bg-slate-950/92 text-white shadow-2xl backdrop-blur-2xl">
        {/* Drawer Header */}
        <div className="border-b border-white/12 px-5 py-4 flex items-start justify-between gap-3">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-semibold text-white/75">
                {entry.id}
              </span>
              <span
                className={cn(
                  "rounded-md border px-1.5 py-0.5 text-[10px] font-bold",
                  METHOD_BADGE[entry.method]
                )}
              >
                {entry.method}
              </span>
              <Badge
                variant="subtle"
                className={cn(
                  "border",
                  entry.statusCode >= 500
                    ? "border-rose-400/50 bg-rose-500/20 text-rose-200"
                    : entry.statusCode >= 400
                      ? "border-amber-400/50 bg-amber-500/20 text-amber-200"
                      : "border-emerald-400/45 bg-emerald-500/20 text-emerald-200"
                )}
              >
                {entry.statusText}
              </Badge>
            </div>
            <h2 className="text-base font-semibold leading-snug text-white">
              {entry.summary}
            </h2>
            <p className="text-[11px] text-white/55">
              {entry.relativeTime} · {entry.formattedTime}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="rounded-xl border border-white/15 bg-white/[0.06] p-1.5 text-white/70 hover:bg-white/15 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* Error Alert Box if statusCode >= 400 */}
          {entry.statusCode >= 400 && (
            <div className="rounded-xl border border-rose-400/45 bg-rose-500/15 p-3.5 flex items-start gap-2.5">
              <AlertOctagon className="h-4 w-4 shrink-0 text-rose-300 mt-0.5" />
              <div className="text-xs">
                <div className="font-semibold text-rose-200">
                  Request Failed ({entry.statusText})
                </div>
                <p className="mt-0.5 text-rose-100/85">
                  {entry.errorMessage ??
                    "The server rejected this mutation. Inspect the response payload below."}
                </p>
              </div>
            </div>
          )}

          {/* 2x2 Metadata Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-xl border border-white/12 bg-white/[0.04] p-3">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-white/50">
                Employee &amp; Role
              </div>
              <div className="mt-1 text-xs font-semibold text-white">
                {entry.employeeName} ({entry.employeeId})
              </div>
              <div className="text-[11px] text-white/60">{entry.employeeRole}</div>
            </div>

            <div className="rounded-xl border border-white/12 bg-white/[0.04] p-3">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-white/50">
                Module &amp; Record ID
              </div>
              <div className="mt-1 text-xs font-semibold text-white">{entry.module}</div>
              <div className="font-mono text-[11px] text-sky-300">{entry.recordId}</div>
            </div>

            <div className="rounded-xl border border-white/12 bg-white/[0.04] p-3">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-white/50">
                IP Address &amp; User-Agent
              </div>
              <div className="mt-1 font-mono text-xs font-semibold text-white">
                {entry.ipAddress}
              </div>
              <div className="text-[11px] text-white/60 truncate">{entry.userAgent}</div>
            </div>

            <div className="rounded-xl border border-white/12 bg-white/[0.04] p-3">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-white/50">
                Latency &amp; Full Endpoint
              </div>
              <div className="mt-1 text-xs font-semibold text-white tabular-nums">
                {entry.latencyMs} ms
              </div>
              <div className="font-mono text-[11px] text-white/70 break-all">
                {entry.endpoint}
              </div>
            </div>
          </div>

          {/* Field-Level Data Changes (Before -> After Diff Table) */}
          {entry.changes && entry.changes.length > 0 && (
            <div className="space-y-2">
              <div className="text-[10.5px] font-semibold uppercase tracking-wider text-white/60">
                Field-Level Data Changes (Before → After)
              </div>
              <div className="overflow-x-auto rounded-xl border border-white/12 bg-white/[0.03]">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-white/10 text-[10.5px] text-white/55">
                      <th className="px-3 py-2 font-medium">Field</th>
                      <th className="px-3 py-2 font-medium">Before</th>
                      <th className="px-3 py-2 font-medium">After</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.07]">
                    {entry.changes.map((c) => (
                      <tr key={c.field}>
                        <td className="px-3 py-2 font-mono text-[11px] text-white/85">
                          {c.field}
                        </td>
                        <td className="px-3 py-2 font-mono text-[11px] text-rose-300 line-through">
                          {c.before}
                        </td>
                        <td className="px-3 py-2 font-mono text-[11px] font-medium text-emerald-300">
                          {c.after}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Raw Request JSON */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10.5px] font-semibold uppercase tracking-wider text-white/60">
                Raw Request Payload (Masked)
              </span>
              <Button
                type="button"
                variant="glass"
                size="sm"
                onClick={() => copyJson("req", entry.requestPayload)}
              >
                {copiedTarget === "req" ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-300" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" /> Copy JSON
                  </>
                )}
              </Button>
            </div>
            <pre className="overflow-x-auto rounded-xl border border-white/12 bg-black/55 p-3.5 font-mono text-[11px] leading-relaxed text-sky-200">
              {JSON.stringify(entry.requestPayload, null, 2)}
            </pre>
          </div>

          {/* Raw Response JSON */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10.5px] font-semibold uppercase tracking-wider text-white/60">
                Raw Response Payload
              </span>
              <Button
                type="button"
                variant="glass"
                size="sm"
                onClick={() => copyJson("res", entry.responsePayload)}
              >
                {copiedTarget === "res" ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-300" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" /> Copy JSON
                  </>
                )}
              </Button>
            </div>
            <pre className="overflow-x-auto rounded-xl border border-white/12 bg-black/55 p-3.5 font-mono text-[11px] leading-relaxed text-emerald-200">
              {JSON.stringify(entry.responsePayload, null, 2)}
            </pre>
          </div>
        </div>
      </aside>
    </div>
  );
}
