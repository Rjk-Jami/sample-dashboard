"use client";

import React from "react";
import Link from "next/link";
import {
  Cake,
  CalendarCheck,
  Clock,
  FileSpreadsheet,
  Megaphone,
  UserCheck,
} from "lucide-react";
import { MY_DASHBOARD_DATA } from "@/data/hrmDashboardData";
import { PageHeader } from "@/components/reusable/PageHeader";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function MyAttendanceSummary({ compact = false }: { compact?: boolean }) {
  return (
    <Card className="glass-panel-interactive h-full">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[10px] font-semibold tracking-[0.11em] text-white/55 uppercase">
              MY ATTENDANCE SUMMARY
            </div>
            <CardTitle className="text-lg">Weekly punch &amp; work hours</CardTitle>
          </div>
          <Badge variant="accent">95.7% On Time</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3 pb-4">
        <div className="grid grid-cols-6 gap-2 items-end h-28 pt-3">
          {MY_DASHBOARD_DATA.attendanceLog.map((d) => {
            const hPct = Math.round((d.hours / 10) * 100);
            const isLate = d.status.startsWith("Late");
            return (
              <div key={d.day} className="flex h-full flex-col items-center justify-end gap-1">
                <span className="text-[10px] text-white/80 tabular-nums">{d.hours}h</span>
                <div
                  className="w-full max-w-[34px] rounded-t-md transition-all"
                  style={{
                    height: `${hPct * 0.72}%`,
                    backgroundColor: isLate ? "#f9bc57" : "#79dfbf",
                  }}
                />
                <span className="text-[10px] text-white/60">{d.day}</span>
              </div>
            );
          })}
        </div>

        {!compact && (
          <div className="space-y-1.5 pt-1">
            {MY_DASHBOARD_DATA.attendanceLog.slice(0, 4).map((d) => (
              <div
                key={d.day}
                className="glass-nested flex items-center justify-between rounded-xl px-3 py-1.5 text-xs"
              >
                <span className="font-medium text-white">{d.day}</span>
                <span className="text-white/70 tabular-nums">
                  {d.inTime} → {d.outTime}
                </span>
                <Badge variant={d.status.startsWith("Late") ? "default" : "accent"}>
                  {d.status}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function DashboardNoticeBoard() {
  return (
    <Card className="glass-panel-interactive h-full">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[10px] font-semibold tracking-[0.11em] text-white/55 uppercase">
              DASHBOARD NOTICE BOARD
            </div>
            <CardTitle className="text-lg">HR Circulars &amp; Updates</CardTitle>
          </div>
          <Megaphone className="h-4 w-4 text-[var(--accent)]" />
        </div>
      </CardHeader>
      <CardContent className="space-y-2 pb-4">
        {MY_DASHBOARD_DATA.notices.map((n) => (
          <div key={n.id} className="glass-nested rounded-xl p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-white">{n.title}</span>
              <Badge variant="subtle">{n.tag}</Badge>
            </div>
            <p className="mt-1 text-[11px] text-white/65">{n.summary}</p>
            <span className="mt-1.5 block text-[10px] text-white/45">{n.date}</span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

export function MyDashboardOntimeVsLate() {
  const onTimePct = 95.7;
  const r = 46;
  const c = 2 * Math.PI * r;
  const dash = (onTimePct / 100) * c;

  return (
    <Card className="glass-panel-interactive h-full flex flex-col justify-between">
      <CardHeader className="pb-1">
        <div className="text-[10px] font-semibold tracking-[0.11em] text-white/55 uppercase">
          PUNCTUALITY GAUGE
        </div>
        <CardTitle className="text-lg">On-Time vs Late</CardTitle>
        <CardDescription>21 on-time punches · 1 grace late (4 min)</CardDescription>
      </CardHeader>
      <CardContent className="flex items-center justify-center gap-5 pb-4">
        <div className="relative h-32 w-32">
          <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
            <circle cx="60" cy="60" r={r} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="12" />
            <circle
              cx="60"
              cy="60"
              r={r}
              fill="none"
              stroke="#79dfbf"
              strokeWidth="12"
              strokeDasharray={`${dash} ${c - dash}`}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-lg font-bold text-white tabular-nums">{onTimePct}%</span>
            <span className="text-[10px] text-white/60">On Time</span>
          </div>
        </div>
        <div className="space-y-2 text-xs">
          <div className="glass-nested rounded-xl px-3 py-2">
            <span className="text-white/60 block text-[10px]">On Time</span>
            <span className="font-semibold text-emerald-300 tabular-nums">21 Days</span>
          </div>
          <div className="glass-nested rounded-xl px-3 py-2">
            <span className="text-white/60 block text-[10px]">Grace Late</span>
            <span className="font-semibold text-amber-300 tabular-nums">1 Day</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function MyDashboardLeaveBalance() {
  return (
    <Card className="glass-panel-interactive h-full">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[10px] font-semibold tracking-[0.11em] text-white/55 uppercase">
              MY LEAVE BALANCE
            </div>
            <CardTitle className="text-lg">Entitlement &amp; Utilization</CardTitle>
          </div>
          <CalendarCheck className="h-4 w-4 text-[var(--accent)]" />
        </div>
      </CardHeader>
      <CardContent className="space-y-2.5 pb-4">
        {MY_DASHBOARD_DATA.leaveBalance.map((lb) => {
          const remaining = lb.total - lb.used;
          const pct = Math.round((remaining / lb.total) * 100);
          return (
            <div key={lb.type} className="glass-nested rounded-xl p-2.5">
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-medium text-white">{lb.type}</span>
                <span className="text-white/75 tabular-nums">
                  {remaining} / {lb.total} left
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${pct}%`, backgroundColor: lb.color }}
                />
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}

export function MyDashboardUpcomingEvents() {
  return (
    <Card className="glass-panel-interactive h-full">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[10px] font-semibold tracking-[0.11em] text-white/55 uppercase">
              UPCOMING EVENTS
            </div>
            <CardTitle className="text-lg">Holidays, Birthdays &amp; Milestones</CardTitle>
          </div>
          <Cake className="h-4 w-4 text-[var(--accent)]" />
        </div>
      </CardHeader>
      <CardContent className="space-y-2 pb-4">
        {MY_DASHBOARD_DATA.upcomingEvents.map((ev) => (
          <div
            key={ev.name}
            className="glass-nested flex items-center justify-between rounded-xl px-3 py-2 text-xs"
          >
            <div>
              <div className="font-medium text-white">{ev.name}</div>
              <div className="text-[10.5px] text-white/55">{ev.date}</div>
            </div>
            <Badge variant="subtle">{ev.type}</Badge>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

export function MyDashboardView() {
  return (
    <div className="space-y-4">
      <PageHeader
        title="My Self-Service Dashboard"
        subtitle="Personal HRIS workspace: MyDashboardStatsCards · MyAttendanceSummary · NoticeBoard · LeaveBalance · UpcomingEvents"
        actions={
          <>
            <Link href="/ssp/new-requisition">
              <Button variant="glass" size="sm">
                <FileSpreadsheet className="h-3.5 w-3.5" />
                New Requisition
              </Button>
            </Link>
            <Link href="/ssp/attendance/request-manual-attendance">
              <Button variant="accent" size="sm">
                <Clock className="h-3.5 w-3.5" />
                Manual Attendance
              </Button>
            </Link>
          </>
        }
      />

      {/* MyDashboardStatsCards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {MY_DASHBOARD_DATA.stats.map((st) => (
          <Card key={st.label} className="glass-panel-interactive p-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold tracking-[0.09em] text-white/60 uppercase">
                {st.label}
              </span>
              <UserCheck className="h-4 w-4 text-[var(--accent)]" />
            </div>
            <div className="mt-2 text-2xl font-semibold text-white tabular-nums">{st.value}</div>
            <div className="mt-1 text-xs text-white/60">{st.note}</div>
          </Card>
        ))}
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7">
          <MyAttendanceSummary />
        </div>
        <div className="lg:col-span-5">
          <DashboardNoticeBoard />
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <MyDashboardOntimeVsLate />
        <MyDashboardLeaveBalance />
        <MyDashboardUpcomingEvents />
      </section>
    </div>
  );
}
