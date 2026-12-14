"use client";

import React, { useId } from "react";
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Gauge,
  ServerCrash,
  Trash2,
} from "lucide-react";
import {
  ACTIVITY_KPI_CARDS,
  type ActivityLogFilters,
  type ActivitySparkKpi,
} from "@/data/activityLogData";
import { cn } from "@/lib/utils";

interface ActivityKpiGridProps {
  filters: ActivityLogFilters;
  onToggleFilter: (patch: Partial<ActivityLogFilters>) => void;
}

const TONE_COLOR: Record<NonNullable<ActivitySparkKpi["accentTone"]>, string> = {
  sky: "#60a5fa",
  emerald: "#34d399",
  amber: "#fbbf24",
  rose: "#fb7185",
  neutral: "#cbd5e1",
};

function KpiIcon({ icon, color }: { icon: ActivitySparkKpi["icon"]; color: string }) {
  const props = { className: "h-3.5 w-3.5", style: { color } };
  switch (icon) {
    case "activity":
      return <Activity {...props} />;
    case "check":
      return <CheckCircle2 {...props} />;
    case "alert":
      return <AlertTriangle {...props} />;
    case "server":
      return <ServerCrash {...props} />;
    case "trash":
      return <Trash2 {...props} />;
    case "gauge":
      return <Gauge {...props} />;
  }
}

function SparkCard({
  card,
  isSelected,
  onClick,
}: {
  card: ActivitySparkKpi;
  isSelected: boolean;
  onClick?: () => void;
}) {
  const gradId = useId();
  const color = TONE_COLOR[card.accentTone ?? "neutral"];
  const min = Math.min(...card.series);
  const max = Math.max(...card.series);
  const span = max - min || 1;
  const w = 160;
  const h = 34;

  const pts = card.series.map((v, idx) => ({
    x: 4 + (idx / Math.max(card.series.length - 1, 1)) * (w - 8),
    y: h - 5 - ((v - min) / span) * (h - 10),
  }));

  const linePath = pts
    .map((p, idx) => `${idx === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(" ");
  const areaPath = `${linePath} L${pts[pts.length - 1].x.toFixed(1)},${h} L${pts[0].x.toFixed(1)},${h} Z`;
  const last = pts[pts.length - 1];

  const clickable = Boolean(card.filterPatch);

  return (
    <div
      role={clickable ? "button" : undefined}
      tabIndex={clickable ? 0 : undefined}
      onClick={onClick}
      onKeyDown={(e) => {
        if (clickable && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onClick?.();
        }
      }}
      className={cn(
        "rounded-2xl border bg-white/[0.05] p-3.5 pb-2 backdrop-blur-md transition-all flex flex-col justify-between",
        clickable ? "cursor-pointer hover:bg-white/[0.09] hover:border-white/25" : "",
        isSelected
          ? "border-white/50 bg-white/[0.11] shadow-[0_0_24px_-6px_rgba(255,255,255,0.28)]"
          : "border-white/12"
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="text-[10px] font-semibold tracking-[0.06em] text-white/65 uppercase leading-tight">
          {card.title}
        </span>
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10">
          <KpiIcon icon={card.icon} color={color} />
        </span>
      </div>

      <div className="mt-1.5">
        <div className="text-xl sm:text-2xl font-bold tracking-tight text-white tabular-nums">
          {card.value}
        </div>
        <div className="mt-0.5 text-[10.5px] text-white/55 truncate">{card.subtitle}</div>
      </div>

      <svg viewBox={`0 0 ${w} ${h}`} className="mt-2 h-8 w-full overflow-visible">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.34" />
            <stop offset="100%" stopColor={color} stopOpacity="0.01" />
          </linearGradient>
        </defs>
        <path d={areaPath} fill={`url(#${gradId})`} />
        <path d={linePath} fill="none" stroke={color} strokeWidth="1.75" strokeLinecap="round" />
        <circle cx={last.x} cy={last.y} r="3" fill="#ffffff" stroke={color} strokeWidth="1.4" />
      </svg>
    </div>
  );
}

export function ActivityKpiGrid({ filters, onToggleFilter }: ActivityKpiGridProps) {
  return (
    <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
      {ACTIVITY_KPI_CARDS.map((card) => {
        const isSelected = Boolean(
          (card.filterPatch?.statusGroup &&
            filters.statusGroup === card.filterPatch.statusGroup) ||
            (card.filterPatch?.method && filters.method === card.filterPatch.method)
        );

        const handleClick = () => {
          if (!card.filterPatch) return;
          if (card.filterPatch.statusGroup) {
            onToggleFilter({
              statusGroup:
                filters.statusGroup === card.filterPatch.statusGroup
                  ? "all"
                  : card.filterPatch.statusGroup,
              page: 1,
            });
          } else if (card.filterPatch.method) {
            onToggleFilter({
              method:
                filters.method === card.filterPatch.method
                  ? "all"
                  : card.filterPatch.method,
              page: 1,
            });
          }
        };

        return (
          <SparkCard
            key={card.id}
            card={card}
            isSelected={isSelected}
            onClick={card.filterPatch ? handleClick : undefined}
          />
        );
      })}
    </section>
  );
}
