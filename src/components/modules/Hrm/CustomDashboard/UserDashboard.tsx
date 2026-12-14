"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { LayoutGrid, RefreshCw, SlidersHorizontal } from "lucide-react";
import { useActiveUserDashboardTemplate } from "@/hooks/Hrm/dashboard/useDashboardMakerApi";
import {
  getRowFilters,
  groupWidgetsIntoRows,
  type DeviceViewport,
} from "@/store/Hrm/dashboard/useDashboardMakerStore";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { DashboardSkeleton } from "@/components/modules/Hrm/UserManagement/DashboardMaker/DashboardSkeleton";
import { WidgetItem } from "@/components/modules/Hrm/UserManagement/DashboardMaker/WidgetItem";

export function UserDashboard({ showEmptyState = false }: { showEmptyState?: boolean }) {
  const { data: template, isLoading, mutate } = useActiveUserDashboardTemplate();
  const [viewport, setViewport] = useState<DeviceViewport>("desktop");

  useEffect(() => {
    const syncViewport = () => {
      const w = window.innerWidth;
      if (w < 640) setViewport("mobile");
      else if (w < 1024) setViewport("tablet");
      else setViewport("desktop");
    };
    syncViewport();
    window.addEventListener("resize", syncViewport);
    return () => window.removeEventListener("resize", syncViewport);
  }, []);

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  if (!template || template.widgets.length === 0) {
    if (!showEmptyState) return null;
    return (
      <Card className="p-8 text-center">
        <CardContent className="flex flex-col items-center justify-center gap-3 p-0">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
            <LayoutGrid className="h-6 w-6 text-[var(--accent)]" />
          </div>
          <h2 className="text-base font-semibold text-white">No Custom Dashboard Assigned</h2>
          <p className="max-w-md text-xs text-white/65">
            No saved dashboard template was found for your active role or employee profile. Create
            and save one in Dashboard Maker.
          </p>
          <Link href="/user-management/dashboard-maker">
            <Button variant="accent" size="sm">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Open Dashboard Maker
            </Button>
          </Link>
        </CardContent>
      </Card>
    );
  }

  const rows = groupWidgetsIntoRows(template.widgets, viewport, template.rowCount);

  return (
    <div className="space-y-4">
      <div className="glass-panel rounded-2xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-white">{template.title}</span>
          <Badge variant="accent">{template.widgets.length} Widgets</Badge>
          <Badge variant="subtle" className="capitalize">
            Viewport: {viewport}
          </Badge>
        </div>

        <div className="flex items-center gap-2">
          <Button type="button" variant="glass" size="sm" onClick={mutate}>
            <RefreshCw className="h-3.5 w-3.5" />
            Refresh
          </Button>
          <Link href="/user-management/dashboard-maker">
            <Button type="button" variant="accent" size="sm">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Customize in Maker
            </Button>
          </Link>
        </div>
      </div>

      {rows.map((row) => {
        const rowFilters = getRowFilters(template.settings, row.rowIndex);
        if (row.widgets.length === 0) return null;

        return (
          <section key={row.rowIndex} className="space-y-2.5">
            <div className="flex items-center justify-between px-1">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-white/60">
                Layout {row.rowIndex + 1}
              </span>
              <span className="text-[11px] text-white/50">
                Date range: {rowFilters.defaultDateRange} · Auto refresh:{" "}
                {rowFilters.autoRefresh ? `${rowFilters.refreshIntervalMs / 1000}s` : "Off"}
              </span>
            </div>
            <div className="grid grid-cols-12 gap-3.5">
              {row.widgets.map((widget) => (
                <WidgetItem
                  key={widget.id}
                  widget={widget}
                  activeDevice={viewport}
                  rowFilters={rowFilters}
                  isEditable={false}
                />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
