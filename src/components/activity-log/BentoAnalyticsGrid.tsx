"use client";

import React from "react";
import type { ActivityLogFilters, ErpModule } from "@/data/activityLogData";
import { AuditClockCard } from "./AuditClockCard";
import { ModuleBreakdownCard } from "./ModuleBreakdownCard";
import { AnomalyTimelineCard } from "./AnomalyTimelineCard";
import { TopEmployeesCard } from "./TopEmployeesCard";
import { AuditExtremesCard } from "./AuditExtremesCard";

interface BentoAnalyticsGridProps {
  filters: ActivityLogFilters;
  onPatchFilters: (patch: Partial<ActivityLogFilters>) => void;
}

export function BentoAnalyticsGrid({ filters, onPatchFilters }: BentoAnalyticsGridProps) {
  return (
    <section className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-4">
          <AuditClockCard />
        </div>
        <div className="lg:col-span-8">
          <ModuleBreakdownCard
            selectedModule={filters.module}
            onSelectModule={(mod: ErpModule | "all") =>
              onPatchFilters({ module: mod, page: 1 })
            }
          />
        </div>
      </div>

      <AnomalyTimelineCard />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-6">
          <TopEmployeesCard
            selectedEmployeeId={filters.employeeId}
            onSelectEmployee={(employeeId) => onPatchFilters({ employeeId, page: 1 })}
          />
        </div>
        <div className="lg:col-span-6">
          <AuditExtremesCard />
        </div>
      </div>
    </section>
  );
}
