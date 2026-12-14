"use client";

import React, { useId, useState } from "react";
import Link from "next/link";
import {
  Users,
  UserCheck,
  Clock,
  CalendarOff,
  CheckCircle2,
  Flame,
  ArrowUpRight,
  SlidersHorizontal,
} from "lucide-react";
import {
  DEPT_RANKING_16,
  ORG_MONTHLY_STATS,
  ORG_SPARK_KPIS,
  WORKFORCE_VARIANCE_131,
  type DeptRankItem,
  type HrisSparkKpi,
} from "@/data/hrmDashboardData";
import { PageHeader } from "@/components/reusable/PageHeader";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

function spectrumColor(pct: number): string {
  if (pct >= 93) return "#6ecde0";
  if (pct >= 91) return "#79dfbf";
  if (pct >= 89) return "#a8e68c";
  if (pct >= 87) return "#f7df6d";
  if (pct >= 85) return "#f9bc57";
  return "#f57649";
}

function KpiIcon({ icon }: { icon: HrisSparkKpi["icon"] }) {
  const cls = "h-3.5 w-3.5 text-white/90";
  switch (icon) {
    case "users":
      return <Users className={cls} />;
    case "check":
      return <UserCheck className={cls} />;
    case "clock":
      return <Clock className={cls} />;
    case "calendar":
      return <CalendarOff className={cls} />;
    case "approval":
      return <CheckCircle2 className={cls} />;
    case "flame":
      return <Flame className={cls} />;
  }
}

function DailyQuickStatsCard({ kpi }: { kpi: HrisSparkKpi }) {
  const gradId = useId();
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const series = kpi.series;
  const min = Math.min(...series);
  const max = Math.max(...series);
  const span = max - min || 1;
  const w = 180;
  const h = 38;
  const padX = 5;
  const padY = 6;

  const points = series.map((v, idx) => ({
    x: padX + (idx / Math.max(series.length - 1, 1)) * (w - padX * 2),
    y: h - padY - ((v - min) / span) * (h - padY * 2),
    v,
    label: kpi.labels[idx],
  }));

  const linePath = points
    .map((p, idx) => `${idx === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`)
    .join(" ");
  const areaPath = `${linePath} L${points[points.length - 1].x.toFixed(1)},${h} L${points[0].x.toFixed(1)},${h} Z`;
  const active = hoverIdx !== null ? points[hoverIdx] : points[points.length - 1];

  return (
    <Card className="glass-panel-interactive flex flex-col justify-between p-4 pb-2.5 overflow-hidden">
      <div className="flex items-start justify-between gap-2">
        <span className="text-[10px] font-semibold tracking-[0.09em] text-white/60 uppercase">
          {kpi.label}
        </span>
        <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10">
          <KpiIcon icon={kpi.icon} />
        </div>
      </div>

      <div className="mt-1.5">
        <div className="text-[25px] font-semibold leading-none tracking-tight text-white tabular-nums">
          {kpi.value}
        </div>
        <div className="mt-1.5 text-[11px] text-white/55 min-h-[16px] truncate">
          {hoverIdx !== null ? (
            <span className="font-medium text-white tabular-nums">
              {active.label}: {active.v.toLocaleString()}
            </span>
          ) : (
            kpi.subtitle
          )}
        </div>
      </div>

      <div className="relative mt-2 -mx-1">
        <svg
          viewBox={`0 0 ${w} ${h}`}
          className="h-10 w-full overflow-visible"
          onMouseLeave={() => setHoverIdx(null)}
        >
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--spark-fill-start)" />
              <stop offset="100%" stopColor="var(--spark-fill-end)" />
            </linearGradient>
          </defs>
          <path d={areaPath} fill={`url(#${gradId})`} />
          <path d={linePath} fill="none" stroke="var(--spark-stroke)" strokeWidth="1.75" />
          {hoverIdx !== null && (
            <line
              x1={active.x}
              y1={2}
              x2={active.x}
              y2={h}
              stroke="rgba(255,255,255,0.28)"
              strokeDasharray="2 2"
            />
          )}
          <circle
            cx={active.x}
            cy={active.y}
            r={3.5}
            fill="white"
            stroke="var(--spark-stroke)"
            strokeWidth="1.5"
          />
          {points.map((p, idx) => (
            <rect
              key={p.label}
              x={p.x - w / (points.length * 2)}
              y={0}
              width={w / points.length}
              height={h}
              fill="transparent"
              className="cursor-crosshair"
              onMouseEnter={() => setHoverIdx(idx)}
            />
          ))}
        </svg>
      </div>
    </Card>
  );
}

export function HrmOrgDashboard() {
  const [monthTab, setMonthTab] = useState<"attendance" | "overtime" | "turnover" | "payroll">(
    "attendance"
  );
  const [hoverClockMonth, setHoverClockMonth] = useState<number | null>(null);
  const [hoverBarMonth, setHoverBarMonth] = useState<number | null>(null);
  const [hoverAnomalyIdx, setHoverAnomalyIdx] = useState<number | null>(null);
  const [activeDept, setActiveDept] = useState<DeptRankItem>(DEPT_RANKING_16[10]); // Knit Line A-C 88.2%
  const [hoverDept, setHoverDept] = useState<DeptRankItem | null>(null);
  const [hoverRadarIdx, setHoverRadarIdx] = useState<number | null>(null);
  const [hoverDonutKey, setHoverDonutKey] = useState<string | null>(null);

  // Clock calculations
  const clockSize = 300;
  const cx = clockSize / 2;
  const cy = clockSize / 2;
  const outerRingR = 118;
  const mapPctToR = (p: number) => 38 + ((Math.max(74, Math.min(98, p)) - 74) / 24) * 72;
  const activeClock = hoverClockMonth !== null ? ORG_MONTHLY_STATS[hoverClockMonth] : null;

  // Monthly bars calculations
  const barValues = ORG_MONTHLY_STATS.map((m) => {
    if (monthTab === "attendance") return m.attendancePct;
    if (monthTab === "overtime") return m.overtimeHrs;
    if (monthTab === "turnover") return m.turnoverPct;
    return m.payrollK;
  });
  const barMax = Math.max(...barValues) * 1.08;
  const barMin = monthTab === "attendance" ? 70 : 0;
  const barSpan = barMax - barMin || 1;
  const hoveredMonthRow = hoverBarMonth !== null ? ORG_MONTHLY_STATS[hoverBarMonth] : null;

  // 131-period diverging anomaly calculations
  const anomW = 1100;
  const anomH = 144;
  const padX = 24;
  const padT = 18;
  const padB = 24;
  const plotH = anomH - padT - padB;
  const maxAbs = 3.2;
  const zeroY = padT + plotH / 2;
  const barStep = (anomW - padX * 2) / WORKFORCE_VARIANCE_131.length;
  const scaleAnomY = (v: number) => zeroY - (v / maxAbs) * (plotH / 2);
  const rollingLine = WORKFORCE_VARIANCE_131.map((d, idx) => {
    const x = padX + idx * barStep + barStep / 2;
    return `${idx === 0 ? "M" : "L"}${x.toFixed(1)},${scaleAnomY(d.rollingAvg).toFixed(1)}`;
  }).join(" ");
  const hoveredAnom = hoverAnomalyIdx !== null ? WORKFORCE_VARIANCE_131[hoverAnomalyIdx] : null;

  // Radar axes for activeDept
  const radarAxes = [
    { label: "Presence", val: Math.round(activeDept.attendancePct) },
    { label: "On-Time", val: Math.min(98, Math.round(activeDept.attendancePct + 2)) },
    { label: "Efficiency", val: 88 },
    { label: "Retention", val: 92 },
    { label: "KPI Score", val: 84 },
    { label: "OT Control", val: Math.max(45, 100 - Math.round(activeDept.otHours / 4)) },
  ];

  const donutSegments = [
    { key: "present", label: "Present", count: 2194, color: "#79dfbf" },
    { key: "late", label: "Late", count: 142, color: "#f9bc57" },
    { key: "absent", label: "Absent", count: 96, color: "#f57649" },
    { key: "leave", label: "Leave + ML", count: 48, color: "#6ecde0" },
  ];
  const donutTotal = 2480;
  const donutR = 54;
  const donutC = 2 * Math.PI * donutR;
  let cumOff = 0;
  const donutComputed = donutSegments.map((s) => {
    const dash = (s.count / donutTotal) * donutC;
    const off = -cumOff;
    cumOff += dash;
    return { ...s, dash, gap: donutC - dash, off };
  });
  const activeDonut = donutComputed.find((d) => d.key === hoverDonutKey) ?? donutComputed[0];

  return (
    <div className="space-y-4">
      <PageHeader
        title="Organization HRIS Overview"
        subtitle="Static section architecture: DailyQuickStats · TodayPresenceOvertime · HistoricalOverview · OperationsLogistics"
        actions={
          <>
            <Link href="/my-dashboard">
              <Button variant="glass" size="sm">
                My Dashboard
              </Button>
            </Link>
            <Link href="/custom-dashboard">
              <Button variant="glass" size="sm">
                Custom Dashboard
              </Button>
            </Link>
            <Link href="/user-management/dashboard-maker">
              <Button variant="accent" size="sm">
                <SlidersHorizontal className="h-3.5 w-3.5" />
                Open Dashboard Maker
              </Button>
            </Link>
          </>
        }
      />

      {/* Section 1: DailyQuickStats (6 KPI Sparkline Cards) */}
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3.5">
        {ORG_SPARK_KPIS.map((kpi) => (
          <DailyQuickStatsCard key={kpi.id} kpi={kpi} />
        ))}
      </section>

      {/* Section 2: TodayPresenceOvertime (01 Attendance Clock + 02 Month by Month) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <Card className="glass-panel-interactive lg:col-span-4 flex flex-col justify-between">
          <CardHeader className="pb-1">
            <div className="text-[10px] font-semibold tracking-[0.11em] text-white/55 uppercase">
              01 · ATTENDANCE CLOCK
            </div>
            <CardTitle className="text-xl">The year in one circle</CardTitle>
            <CardDescription>
              Monthly min → max presence band & overtime intensity
            </CardDescription>
          </CardHeader>

          <CardContent className="flex flex-col items-center pt-1 pb-4">
            <svg viewBox={`0 0 ${clockSize} ${clockSize}`} className="w-full max-w-[285px] h-auto select-none">
              {[78, 84, 90, 96].map((pct) => {
                const r = mapPctToR(pct);
                return (
                  <g key={pct}>
                    <circle
                      cx={cx}
                      cy={cy}
                      r={r}
                      fill="none"
                      stroke="rgba(255,255,255,0.08)"
                      strokeDasharray={pct === 84 ? "3 3" : undefined}
                    />
                    <text x={cx + 3} y={cy - r - 2} fontSize="7" fill="rgba(255,255,255,0.38)">
                      {pct}%
                    </text>
                  </g>
                );
              })}
              <circle
                cx={cx}
                cy={cy}
                r={outerRingR}
                fill="none"
                stroke="var(--accent)"
                strokeOpacity="0.45"
                strokeWidth="1.2"
              />

              {ORG_MONTHLY_STATS.map((m, idx) => {
                const rad = ((idx * 30 - 90) * Math.PI) / 180;
                const cos = Math.cos(rad);
                const sin = Math.sin(rad);
                const r1 = mapPctToR(m.minPct);
                const r2 = mapPctToR(m.maxPct);
                const rDrop = Math.min(outerRingR - 7, r2 + 8);
                const isHov = hoverClockMonth === idx;
                const color = spectrumColor(m.attendancePct);

                return (
                  <g
                    key={m.short}
                    className="cursor-pointer transition-opacity"
                    style={{ opacity: hoverClockMonth === null || isHov ? 1 : 0.45 }}
                    onMouseEnter={() => setHoverClockMonth(idx)}
                    onMouseLeave={() => setHoverClockMonth(null)}
                  >
                    <line
                      x1={cx + cos * 34}
                      y1={cy + sin * 34}
                      x2={cx + cos * outerRingR}
                      y2={cy + sin * outerRingR}
                      stroke="rgba(255,255,255,0.07)"
                      strokeWidth="1"
                    />
                    <line
                      x1={cx + cos * r1}
                      y1={cy + sin * r1}
                      x2={cx + cos * r2}
                      y2={cy + sin * r2}
                      stroke={color}
                      strokeWidth={isHov ? 8.5 : 6.5}
                      strokeLinecap="round"
                    />
                    <circle
                      cx={cx + cos * rDrop}
                      cy={cy + sin * rDrop}
                      r={Math.max(2.2, (m.overtimeHrs - 1500) / 110)}
                      fill="#62b4ff"
                      fillOpacity="0.88"
                    />
                    <text
                      x={cx + cos * (outerRingR + 13)}
                      y={cy + sin * (outerRingR + 13) + 3}
                      textAnchor="middle"
                      fontSize="9.5"
                      fontWeight={isHov ? "700" : "500"}
                      fill={isHov ? "#fff" : "rgba(255,255,255,0.6)"}
                    >
                      {m.short[0]}
                    </text>
                  </g>
                );
              })}

              <circle
                cx={cx}
                cy={cy}
                r={30}
                fill="rgba(255,255,255,0.09)"
                stroke="var(--accent)"
                strokeOpacity="0.6"
              />
              <text x={cx} y={cy + 3} textAnchor="middle" fill="#fff" fontSize="14.5" fontWeight="700" className="tabular-nums">
                {activeClock ? `${activeClock.attendancePct}%` : "88.5%"}
              </text>
              <text x={cx} y={cy + 14} textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="7">
                {activeClock ? activeClock.short.toUpperCase() : "HRIS AVG"}
              </text>
            </svg>

            <div className="mt-1 w-full rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-center text-[11px] text-white/70 tabular-nums">
              {activeClock ? (
                <span>
                  <strong className="text-white">{activeClock.month}:</strong>{" "}
                  {activeClock.minPct}%–{activeClock.maxPct}% · OT {activeClock.overtimeHrs}h · Join{" "}
                  +{activeClock.newJoinings}
                </span>
              ) : (
                "bar = min → max presence · drop = overtime volume"
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="glass-panel-interactive lg:col-span-8 flex flex-col justify-between">
          <CardHeader className="pb-2">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="text-[10px] font-semibold tracking-[0.11em] text-white/55 uppercase">
                  02 · MONTH BY MONTH
                </div>
                <CardTitle className="mt-0.5 text-xl">Today &amp; monthly workforce pulse</CardTitle>
                <CardDescription>
                  Switch metrics or hover bars for the monthly HRIS breakdown
                </CardDescription>
              </div>
              <Tabs value={monthTab} onValueChange={(v) => setMonthTab(v as typeof monthTab)}>
                <TabsList>
                  <TabsTrigger value="attendance">Attendance %</TabsTrigger>
                  <TabsTrigger value="overtime">Overtime</TabsTrigger>
                  <TabsTrigger value="turnover">Turnover</TabsTrigger>
                  <TabsTrigger value="payroll">Payroll $k</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </CardHeader>

          <CardContent className="pt-2 pb-4">
            {hoveredMonthRow && (
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/20 bg-black/35 px-3.5 py-2 text-xs backdrop-blur-xl tabular-nums">
                <span className="font-semibold text-white">{hoveredMonthRow.month}</span>
                <div className="flex flex-wrap items-center gap-3 text-[11px] text-white/80">
                  <span>Attendance: {hoveredMonthRow.attendancePct}%</span>
                  <span className="text-amber-200">OT: {hoveredMonthRow.overtimeHrs}h</span>
                  <span className="text-rose-200">Turnover: {hoveredMonthRow.turnoverPct}%</span>
                  <span className="text-sky-300">Payroll: ${hoveredMonthRow.payrollK}k</span>
                </div>
              </div>
            )}

            <div className="mt-5 grid grid-cols-12 gap-1.5 sm:gap-2.5 items-end h-[215px]">
              {ORG_MONTHLY_STATS.map((m, idx) => {
                const val = barValues[idx];
                const hPct = Math.max(8, ((val - barMin) / barSpan) * 100);
                const isHov = hoverBarMonth === idx;
                const color =
                  monthTab === "attendance"
                    ? spectrumColor(m.attendancePct)
                    : monthTab === "overtime"
                      ? "#f9bc57"
                      : monthTab === "turnover"
                        ? "#f57649"
                        : "#6ecde0";

                return (
                  <div
                    key={m.short}
                    className="flex h-full flex-col items-center justify-end cursor-pointer group"
                    onMouseEnter={() => setHoverBarMonth(idx)}
                    onMouseLeave={() => setHoverBarMonth(null)}
                  >
                    <span className="mb-1 text-[10.5px] font-semibold text-white/90 tabular-nums">
                      {val}
                    </span>
                    <div
                      className="w-[78%] rounded-t-[5px] transition-all duration-300"
                      style={{
                        height: `${hPct * 0.78}%`,
                        backgroundColor: color,
                        opacity: hoverBarMonth === null || isHov ? 0.95 : 0.42,
                        boxShadow: isHov ? `0 0 18px ${color}88` : undefined,
                      }}
                    />
                    <span className="mt-2 text-[11px] text-white/60 group-hover:text-white">
                      {m.short}
                    </span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Section 3: HistoricalOverview (131-Period Diverging Variance + Rolling Line) */}
      <Card className="glass-panel-interactive">
        <CardHeader className="pb-1">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="text-[10px] font-semibold tracking-[0.11em] text-white/55 uppercase">
                03 · HISTORICAL OVERVIEW (131 MONTHS)
              </div>
              <CardTitle className="mt-0.5 text-xl">
                Every month against its workforce attendance &amp; OT normal
              </CardTitle>
            </div>
            <div className="flex items-center gap-3 text-[11px] text-white/70 tabular-nums">
              {hoveredAnom ? (
                <div className="rounded-lg border border-white/20 bg-black/40 px-3 py-1">
                  <strong className="text-white">{hoveredAnom.period}</strong> ·{" "}
                  <span className={hoveredAnom.variancePct >= 0 ? "text-rose-300" : "text-sky-300"}>
                    {hoveredAnom.variancePct >= 0 ? "+" : ""}
                    {hoveredAnom.variancePct}%
                  </span>{" "}
                  · 12-mo avg: {hoveredAnom.rollingAvg}%
                </div>
              ) : (
                <>
                  <span>% above / below 10-year baseline</span>
                  <span className="inline-flex items-center gap-1.5 text-white">
                    <span className="h-0.5 w-4 rounded-full bg-white" />
                    12-month rolling average
                  </span>
                </>
              )}
            </div>
          </div>
        </CardHeader>

        <CardContent className="pt-1 pb-3">
          <svg
            viewBox={`0 0 ${anomW} ${anomH}`}
            className="w-full h-auto min-h-[120px] select-none"
            onMouseLeave={() => setHoverAnomalyIdx(null)}
          >
            <line x1={padX} y1={zeroY} x2={anomW - padX} y2={zeroY} stroke="rgba(255,255,255,0.2)" />
            {[2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026].map((yr, i) => {
              const x = padX + i * 12 * barStep;
              return (
                <g key={yr}>
                  <line x1={x} y1={padT} x2={x} y2={anomH - padB} stroke="rgba(255,255,255,0.06)" />
                  <text x={x + 2} y={anomH - 6} fontSize="9.5" fill="rgba(255,255,255,0.5)">
                    {yr}
                  </text>
                </g>
              );
            })}

            {WORKFORCE_VARIANCE_131.map((d, idx) => {
              const x = padX + idx * barStep;
              const yVal = scaleAnomY(d.variancePct);
              const isPos = d.variancePct >= 0;
              return (
                <g key={d.period}>
                  <rect
                    x={x}
                    y={isPos ? yVal : zeroY}
                    width={Math.max(3.5, barStep - 2)}
                    height={Math.max(1.5, Math.abs(yVal - zeroY))}
                    rx={1.2}
                    fill={isPos ? "var(--positive-bar)" : "var(--negative-bar)"}
                    fillOpacity={hoverAnomalyIdx === null || hoverAnomalyIdx === idx ? 0.9 : 0.32}
                  />
                  <rect
                    x={x - 1}
                    y={padT}
                    width={barStep}
                    height={plotH}
                    fill="transparent"
                    className="cursor-crosshair"
                    onMouseEnter={() => setHoverAnomalyIdx(idx)}
                  />
                </g>
              );
            })}

            <path d={rollingLine} fill="none" stroke="rgba(255,255,255,0.92)" strokeWidth="2" />
          </svg>
        </CardContent>
      </Card>

      {/* Section 4: OperationsLogistics (04 Department Ranking + 05 Operations Record Book) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <Card className="glass-panel-interactive lg:col-span-5 flex flex-col justify-between">
          <CardHeader className="pb-2">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-[10px] font-semibold tracking-[0.11em] text-white/55 uppercase">
                  04 · DEPARTMENT RANKING
                </div>
                <CardTitle className="mt-0.5 text-xl">Where each unit sits</CardTitle>
              </div>
              <div className="text-right tabular-nums">
                <span className="text-2xl font-semibold text-[var(--accent)]">
                  #{DEPT_RANKING_16.findIndex((d) => d.name === activeDept.name) + 1}
                </span>{" "}
                <span className="text-xs text-white/60">of 16 · highest presence</span>
              </div>
            </div>
          </CardHeader>

          <CardContent className="pt-4 pb-5">
            <div className="relative pt-8 pb-5 px-2">
              <div
                className="absolute top-0 -translate-x-1/2 whitespace-nowrap text-xs font-semibold text-white tabular-nums"
                style={{ left: `${((activeDept.attendancePct - 81) / 16) * 100}%` }}
              >
                {activeDept.name} · {activeDept.attendancePct}%
              </div>
              <div className="relative h-[2px] w-full rounded-full bg-white/25">
                {DEPT_RANKING_16.map((dept) => {
                  const pct = ((dept.attendancePct - 81) / 16) * 100;
                  const isSel = dept.name === activeDept.name;
                  return (
                    <button
                      key={dept.name}
                      type="button"
                      onClick={() => setActiveDept(dept)}
                      onMouseEnter={() => setHoverDept(dept)}
                      onMouseLeave={() => setHoverDept(null)}
                      style={{ left: `${pct}%` }}
                      className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                    >
                      <span
                        className={`block rounded-full transition-all ${
                          isSel
                            ? "h-4 w-4 border-2 border-white bg-[var(--accent)] shadow-[0_0_16px_var(--accent)]"
                            : "h-2.5 w-2.5 bg-white/55 hover:scale-125 hover:bg-white"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
              <div className="mt-4 flex items-center justify-between text-[11px] text-white/55 tabular-nums">
                <span>Night Crew · 81.8%</span>
                {hoverDept ? (
                  <Badge variant="default">
                    {hoverDept.name} · {hoverDept.attendancePct}% ({hoverDept.headcount} emp)
                  </Badge>
                ) : (
                  <span className="text-[10px] text-white/40 hidden sm:inline">
                    Click any dot to inspect unit radar
                  </span>
                )}
                <span>ERP &amp; IT · 96.4%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-panel-interactive lg:col-span-7 flex flex-col justify-between">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[10px] font-semibold tracking-[0.11em] text-white/55 uppercase">
                  05 · OPERATIONS &amp; LOGISTICS
                </div>
                <CardTitle className="mt-0.5 text-xl">Period extremes &amp; active queues</CardTitle>
              </div>
              <Link
                href="/approvals/all-pending-approval"
                className="inline-flex items-center gap-1 text-xs text-[var(--accent)] hover:underline"
              >
                All Approvals <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </CardHeader>

          <CardContent className="pt-1 pb-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
              {[
                { label: "PEAK PRESENCE", val: "94.8%", date: "14 Aug 2026" },
                { label: "HIGHEST OT DAY", val: "112 hrs", date: "19 Oct 2026" },
                { label: "NEW JOININGS", val: "64 emp", date: "This month" },
                { label: "PENDING SSP", val: "34 req", date: "14h avg SLA" },
                { label: "SEPARATIONS", val: "1.42%", date: "Monthly attrition" },
              ].map((rec) => (
                <div key={rec.label} className="glass-nested rounded-xl p-3 flex flex-col justify-between min-h-[84px]">
                  <span className="text-[9.5px] font-semibold tracking-[0.08em] text-white/55 uppercase">
                    {rec.label}
                  </span>
                  <div className="mt-2">
                    <div className="text-lg font-semibold text-white tabular-nums">{rec.val}</div>
                    <div className="text-[10.5px] text-white/55">{rec.date}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Section 5: Extended Glassmorphic HRIS Visual Varieties (Radar, Donut, Scatter) */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {/* 06 Unit Radar */}
        <Card className="glass-panel-interactive flex flex-col justify-between">
          <CardHeader className="pb-1">
            <div className="text-[10px] font-semibold tracking-[0.11em] text-white/55 uppercase">
              06 · UNIT FINGERPRINT RADAR
            </div>
            <CardTitle className="text-lg">{activeDept.name}</CardTitle>
            <CardDescription>Click a department in #04 to pivot this radar</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center pb-4">
            <svg viewBox="0 0 240 220" className="w-full max-w-[225px] h-auto select-none">
              {[25, 50, 75, 100].map((r) => {
                const pts = radarAxes
                  .map((_, i) => {
                    const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
                    const rr = (r / 100) * 76;
                    return `${(120 + Math.cos(a) * rr).toFixed(1)},${(110 + Math.sin(a) * rr).toFixed(1)}`;
                  })
                  .join(" ");
                return <polygon key={r} points={pts} fill="none" stroke="rgba(255,255,255,0.1)" />;
              })}
              {radarAxes.map((ax, i) => {
                const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
                const ex = 120 + Math.cos(a) * 76;
                const ey = 110 + Math.sin(a) * 76;
                const lx = 120 + Math.cos(a) * 95;
                const ly = 110 + Math.sin(a) * 95;
                return (
                  <g key={ax.label}>
                    <line x1={120} y1={110} x2={ex} y2={ey} stroke="rgba(255,255,255,0.12)" />
                    <text
                      x={lx}
                      y={ly + 3}
                      textAnchor="middle"
                      fontSize="8.5"
                      fill={hoverRadarIdx === i ? "#fff" : "rgba(255,255,255,0.65)"}
                    >
                      {ax.label}
                    </text>
                  </g>
                );
              })}
              <polygon
                points={radarAxes
                  .map((ax, i) => {
                    const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
                    const rr = (ax.val / 100) * 76;
                    return `${(120 + Math.cos(a) * rr).toFixed(1)},${(110 + Math.sin(a) * rr).toFixed(1)}`;
                  })
                  .join(" ")}
                fill="var(--accent)"
                fillOpacity="0.28"
                stroke="var(--accent)"
                strokeWidth="2"
              />
              {radarAxes.map((ax, i) => {
                const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
                const rr = (ax.val / 100) * 76;
                return (
                  <circle
                    key={ax.label}
                    cx={120 + Math.cos(a) * rr}
                    cy={110 + Math.sin(a) * rr}
                    r={hoverRadarIdx === i ? 5 : 3.4}
                    fill="#fff"
                    stroke="var(--accent)"
                    strokeWidth="1.6"
                    className="cursor-pointer"
                    onMouseEnter={() => setHoverRadarIdx(i)}
                    onMouseLeave={() => setHoverRadarIdx(null)}
                  />
                );
              })}
            </svg>
            <div className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-center text-[11px] text-white/75 tabular-nums">
              {hoverRadarIdx !== null
                ? `${radarAxes[hoverRadarIdx].label}: ${radarAxes[hoverRadarIdx].val}/100`
                : `${activeDept.headcount} Employees · ${activeDept.otHours} OT hrs`}
            </div>
          </CardContent>
        </Card>

        {/* 07 Today Attendance Donut */}
        <Card className="glass-panel-interactive flex flex-col justify-between">
          <CardHeader className="pb-1">
            <div className="text-[10px] font-semibold tracking-[0.11em] text-white/55 uppercase">
              07 · TODAY ATTENDANCE PIE
            </div>
            <CardTitle className="text-lg">2,480 workforce split</CardTitle>
            <CardDescription>Present, Late, Absent &amp; Leave distribution</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col sm:flex-row items-center gap-4 pt-2 pb-4">
            <div className="relative h-36 w-36 shrink-0">
              <svg viewBox="0 0 144 144" className="h-full w-full -rotate-90">
                <circle cx="72" cy="72" r={donutR} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="14" />
                {donutComputed.map((seg) => (
                  <circle
                    key={seg.key}
                    cx="72"
                    cy="72"
                    r={donutR}
                    fill="none"
                    stroke={seg.color}
                    strokeWidth={hoverDonutKey === seg.key ? 17 : 14}
                    strokeDasharray={`${Math.max(0, seg.dash - 2)} ${seg.gap + 2}`}
                    strokeDashoffset={seg.off}
                    className="cursor-pointer transition-all"
                    onMouseEnter={() => setHoverDonutKey(seg.key)}
                    onMouseLeave={() => setHoverDonutKey(null)}
                  />
                ))}
              </svg>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-lg font-semibold text-white tabular-nums">{activeDonut.count}</span>
                <span className="text-[10px] text-white/60">{activeDonut.label}</span>
              </div>
            </div>

            <div className="flex-1 w-full space-y-2">
              {donutComputed.map((seg) => {
                const pct = ((seg.count / donutTotal) * 100).toFixed(1);
                return (
                  <div
                    key={seg.key}
                    onMouseEnter={() => setHoverDonutKey(seg.key)}
                    onMouseLeave={() => setHoverDonutKey(null)}
                    className="rounded-lg bg-white/[0.04] px-2.5 py-1.5 hover:bg-white/[0.09] cursor-pointer"
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="flex items-center gap-1.5 text-white/90">
                        <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: seg.color }} />
                        {seg.label}
                      </span>
                      <span className="tabular-nums text-white/75">
                        {seg.count} ({pct}%)
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* 08 Headcount vs OT Scatter */}
        <Card className="glass-panel-interactive flex flex-col justify-between md:col-span-2 xl:col-span-1">
          <CardHeader className="pb-1">
            <div className="text-[10px] font-semibold tracking-[0.11em] text-white/55 uppercase">
              08 · HEADCOUNT VS OVERTIME
            </div>
            <CardTitle className="text-lg">16-department scatter</CardTitle>
            <CardDescription>Click any bubble to inspect unit attendance</CardDescription>
          </CardHeader>
          <CardContent className="pt-1 pb-4">
            <svg viewBox="0 0 340 195" className="w-full h-auto select-none">
              {[0, 100, 200, 300].map((ot) => {
                const y = 165 - (ot / 320) * 145;
                return (
                  <g key={ot}>
                    <line x1={34} y1={y} x2={324} y2={y} stroke="rgba(255,255,255,0.08)" />
                    <text x={28} y={y + 3} textAnchor="end" fontSize="8" fill="rgba(255,255,255,0.45)">
                      {ot}h
                    </text>
                  </g>
                );
              })}
              {DEPT_RANKING_16.map((d) => {
                const x = 34 + (d.headcount / 360) * 285;
                const y = 165 - (d.otHours / 320) * 145;
                const isAct = d.name === activeDept.name;
                const col = spectrumColor(d.attendancePct);
                return (
                  <g
                    key={d.name}
                    className="cursor-pointer"
                    onClick={() => setActiveDept(d)}
                  >
                    <circle
                      cx={x}
                      cy={y}
                      r={isAct ? 6.5 : 4.2}
                      fill={isAct ? "#fff" : col}
                      fillOpacity={isAct ? 1 : 0.8}
                      stroke={isAct ? "var(--accent)" : "rgba(255,255,255,0.35)"}
                      strokeWidth={isAct ? 2 : 0.8}
                    />
                    {isAct && (
                      <text x={x} y={y - 9} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#fff">
                        {d.name}
                      </text>
                    )}
                  </g>
                );
              })}
              <text x={180} y={187} textAnchor="middle" fontSize="8.5" fill="rgba(255,255,255,0.45)">
                Department Headcount (40 – 340)
              </text>
            </svg>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
