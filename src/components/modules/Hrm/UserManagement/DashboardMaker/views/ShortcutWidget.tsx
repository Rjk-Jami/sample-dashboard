"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Zap } from "lucide-react";

interface ShortcutWidgetProps {
  title: string;
  subtitle: string;
  route?: string;
  value: string;
  isEditable?: boolean;
}

export function ShortcutWidget({
  title,
  subtitle,
  route = "/dashboard",
  value,
  isEditable,
}: ShortcutWidgetProps) {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => {
        if (!isEditable && route) {
          router.push(route.replace(/\[[^\]]+\]/g, "1"));
        }
      }}
      className="flex h-full w-full flex-col justify-between text-left cursor-pointer group"
    >
      <div className="flex items-start justify-between gap-2 pr-12">
        <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/20 bg-[var(--accent-soft)]">
          <Zap className="h-4 w-4 text-[var(--accent)]" />
        </div>
        <ArrowUpRight className="h-4 w-4 text-white/45 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
      </div>

      <div className="mt-3">
        <div className="text-sm font-semibold text-white">{title}</div>
        <div className="mt-0.5 text-[11px] text-white/60 truncate">{subtitle}</div>
        <div className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-0.5 text-[10.5px] text-white/80">
          <span>{value}</span>
          <span className="text-white/40">·</span>
          <span className="truncate max-w-[140px] text-[var(--accent)]">{route}</span>
        </div>
      </div>
    </button>
  );
}
