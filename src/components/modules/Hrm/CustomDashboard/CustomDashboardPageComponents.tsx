"use client";

import React from "react";
import { PageHeader } from "@/components/reusable/PageHeader";
import { UserDashboard } from "./UserDashboard";

export function CustomDashboardPageComponents() {
  return (
    <div className="space-y-4">
      <PageHeader
        title="Custom Dashboard"
        subtitle="Role- and employee-targeted dynamic 12-column workspace with live per-card scope filtering"
      />
      <UserDashboard showEmptyState />
    </div>
  );
}
