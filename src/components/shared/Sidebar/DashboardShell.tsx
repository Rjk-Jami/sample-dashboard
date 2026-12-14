"use client";

import React from "react";
import { TopNav } from "@/components/shared/Nav/TopNav";
import { Sidebar } from "@/components/shared/Sidebar/Sidebar";

export function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative z-10 min-h-screen flex flex-col">
      <TopNav />
      <div className="flex flex-1 min-w-0">
        <Sidebar />
        <main className="flex-1 min-w-0 p-3.5 sm:p-5 space-y-4">{children}</main>
      </div>
    </div>
  );
}
