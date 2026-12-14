"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Check,
  Eye,
  EyeOff,
  Laptop,
  Save,
  Smartphone,
  Tablet,
} from "lucide-react";
import { useDashboardMakerApi } from "@/hooks/Hrm/dashboard/useDashboardMakerApi";
import {
  DashboardMakerProvider,
  useDashboardMakerStore,
  type DeviceViewport,
} from "@/store/Hrm/dashboard/useDashboardMakerStore";
import { PageHeader } from "@/components/reusable/PageHeader";
import { Button } from "@/components/ui/button";
import { WidgetSidebar } from "./WidgetSidebar";
import { DashboardCanvas } from "./DashboardCanvas";
import { QuickSettingsPanel } from "./QuickSettingsPanel";
import { WidgetFormModal } from "./WidgetFormModal";
import { cn } from "@/lib/utils";

const VIEWPORT_BUTTONS: { id: DeviceViewport; label: string; icon: React.ReactNode }[] = [
  { id: "desktop", label: "Desktop", icon: <Laptop className="h-3.5 w-3.5" /> },
  { id: "tablet", label: "Tablet", icon: <Tablet className="h-3.5 w-3.5" /> },
  { id: "mobile", label: "Mobile", icon: <Smartphone className="h-3.5 w-3.5" /> },
];

function DashboardMakerInner() {
  const {
    targetId,
    hideComponents,
    toggleHideComponents,
    activeDevice,
    setActiveDevice,
    getPayload,
    snapshotTemplate,
  } = useDashboardMakerStore();

  const { saveTemplate, isSaving } = useDashboardMakerApi();
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSave = async () => {
    if (!targetId) return;
    await saveTemplate(getPayload(), snapshotTemplate());
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2600);
  };

  return (
    <div className="space-y-4">
      <PageHeader
        title="Dashboard Maker"
        subtitle="Build & persist multi-layout 12-column dashboards per Role or Employee"
        actions={
          <>
            <Button type="button" variant="glass" size="sm" onClick={toggleHideComponents}>
              {hideComponents ? (
                <>
                  <Eye className="h-3.5 w-3.5" /> Show Components
                </>
              ) : (
                <>
                  <EyeOff className="h-3.5 w-3.5" /> Hide Components
                </>
              )}
            </Button>

            {/* Viewport Preview Switcher */}
            <div className="flex items-center rounded-xl border border-white/15 bg-white/[0.05] p-0.5">
              {VIEWPORT_BUTTONS.map((vp) => (
                <button
                  key={vp.id}
                  type="button"
                  onClick={() => setActiveDevice(vp.id)}
                  className={cn(
                    "flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-medium cursor-pointer transition-all",
                    activeDevice === vp.id
                      ? "bg-white/18 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]"
                      : "text-white/60 hover:text-white"
                  )}
                >
                  {vp.icon}
                  <span className="hidden sm:inline">{vp.label}</span>
                </button>
              ))}
            </div>

            <Link href="/custom-dashboard">
              <Button type="button" variant="glass" size="sm">
                View Live Runtime
              </Button>
            </Link>

            <Button
              type="button"
              variant="accent"
              size="sm"
              disabled={!targetId || isSaving}
              onClick={handleSave}
            >
              {savedNotice ? (
                <>
                  <Check className="h-3.5 w-3.5" /> Saved!
                </>
              ) : (
                <>
                  <Save className="h-3.5 w-3.5" />{" "}
                  {isSaving ? "Saving..." : "Save Dashboard"}
                </>
              )}
            </Button>
          </>
        }
      />

      {/* 3-Column Builder Workspace */}
      <div
        className={cn(
          "grid grid-cols-1 gap-4 items-start",
          hideComponents
            ? "lg:grid-cols-1"
            : "lg:grid-cols-[260px_minmax(0,1fr)_270px]"
        )}
      >
        {!hideComponents && <WidgetSidebar />}
        <DashboardCanvas />
        {!hideComponents && <QuickSettingsPanel />}
      </div>

      <WidgetFormModal />
    </div>
  );
}

export function DashboardMaker() {
  return (
    <DashboardMakerProvider>
      <DashboardMakerInner />
    </DashboardMakerProvider>
  );
}
