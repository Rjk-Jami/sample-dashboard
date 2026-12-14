"use client";

import React, { useMemo, useState } from "react";
import { CITIES } from "@/data/climateData";
import { GLASS_THEMES, type ThemeId } from "@/data/themes";
import { ControlDock, type ViewMode } from "./ControlDock";
import { KpiSparkCard } from "./KpiSparkCard";
import { ClimateClockCard } from "./ClimateClockCard";
import { MonthlyBarsCard } from "./MonthlyBarsCard";
import { AnomalyTimelineCard } from "./AnomalyTimelineCard";
import { WorldRankingCard } from "./WorldRankingCard";
import { RecordBookCard } from "./RecordBookCard";
import { RadarProfileCard } from "./RadarProfileCard";
import { SkyDonutCard } from "./SkyDonutCard";
import { WindRoseAreaCard } from "./WindRoseAreaCard";
import { GlobalScatterCard } from "./GlobalScatterCard";
import { HeatmapMatrixCard } from "./HeatmapMatrixCard";

export function ClimateDashboard() {
  const [cityId, setCityId] = useState<string>("beijing");
  const [themeId, setThemeId] = useState<ThemeId>("crimson");
  const [syncThemeToCity, setSyncThemeToCity] = useState<boolean>(true);
  const [unit, setUnit] = useState<"C" | "F">("C");
  const [glassBlur, setGlassBlur] = useState<number>(18);
  const [viewMode, setViewMode] = useState<ViewMode>("all");

  const selectedCity = useMemo(
    () => CITIES.find((c) => c.id === cityId) ?? CITIES[0],
    [cityId]
  );

  const activeTheme = GLASS_THEMES[themeId];

  const handleSelectCity = (nextCityId: string) => {
    setCityId(nextCityId);
    if (syncThemeToCity) {
      const next = CITIES.find((c) => c.id === nextCityId);
      if (next) setThemeId(next.defaultTheme);
    }
  };

  const handleSelectTheme = (nextThemeId: ThemeId) => {
    setThemeId(nextThemeId);
  };

  const handleToggleSync = (checked: boolean) => {
    setSyncThemeToCity(checked);
    if (checked) {
      setThemeId(selectedCity.defaultTheme);
    }
  };

  const themeStyleVars = {
    ...activeTheme.vars,
    "--glass-blur": `${glassBlur}px`,
  } as React.CSSProperties;

  return (
    <div className="atmosphere-canvas" style={themeStyleVars}>
      {/* Ambient floating light orbs for glass refraction depth */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div
          className="absolute -top-32 -left-24 h-[420px] w-[420px] rounded-full blur-[120px] transition-colors duration-700"
          style={{ background: "var(--bg-glow-2)" }}
        />
        <div
          className="absolute top-1/4 -right-28 h-[460px] w-[460px] rounded-full blur-[130px] transition-colors duration-700"
          style={{ background: "var(--bg-glow-1)" }}
        />
        <div
          className="absolute -bottom-36 left-1/3 h-[420px] w-[420px] rounded-full blur-[130px] transition-colors duration-700"
          style={{ background: "var(--bg-glow-3)" }}
        />
      </div>

      {/* Main Dashboard Container */}
      <main className="relative z-10 mx-auto max-w-[1440px] px-3.5 py-4 sm:px-6 sm:py-5 space-y-4">
        {/* Top Switchable Multi-Color & City Control Bar */}
        <ControlDock
          selectedCity={selectedCity}
          onSelectCity={handleSelectCity}
          activeThemeId={themeId}
          onSelectTheme={handleSelectTheme}
          syncThemeToCity={syncThemeToCity}
          onToggleSyncTheme={handleToggleSync}
          unit={unit}
          onToggleUnit={setUnit}
          glassBlur={glassBlur}
          onChangeGlassBlur={setGlassBlur}
          viewMode={viewMode}
          onChangeViewMode={setViewMode}
        />

        {/* Core Bento Grid (matches the 4-row reference layout) */}
        {(viewMode === "all" || viewMode === "overview") && (
          <section className="space-y-4">
            {/* Row 1: 6 KPI Sparkline Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3.5">
              {selectedCity.kpis.map((metric) => (
                <KpiSparkCard key={metric.id} metric={metric} unit={unit} />
              ))}
            </div>

            {/* Row 2: 01 Climate Clock + 02 Month by Month */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-4">
                <ClimateClockCard city={selectedCity} unit={unit} />
              </div>
              <div className="lg:col-span-8">
                <MonthlyBarsCard city={selectedCity} unit={unit} />
              </div>
            </div>

            {/* Row 3: 03 131 Months Diverging Anomaly + Rolling Average */}
            <AnomalyTimelineCard city={selectedCity} unit={unit} />

            {/* Row 4: 04 World Ranking + 05 Decade Record Book */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-5">
                <WorldRankingCard
                  city={selectedCity}
                  unit={unit}
                  onSelectCity={handleSelectCity}
                />
              </div>
              <div className="lg:col-span-7">
                <RecordBookCard city={selectedCity} unit={unit} />
              </div>
            </div>
          </section>
        )}

        {/* Extended Chart Varieties Section */}
        {(viewMode === "all" || viewMode === "extended") && (
          <section className="space-y-4 pt-1">
            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
              <div>
                <h2 className="text-sm font-semibold tracking-wide text-white/85 uppercase">
                  Extended Visual Variety · Multi-Chart Suite
                </h2>
                <p className="text-xs text-white/55">
                  Radar fingerprint, sky composition donut, polar wind rose / humidity area, global scatter, and decade heatmap
                </p>
              </div>
              <span className="glass-pill rounded-full px-3 py-1 text-[11px] text-white/75">
                Active Palette: <strong className="text-white">{activeTheme.name}</strong>
              </span>
            </div>

            {/* Extended Row A: Radar + Donut + Wind Rose/Humidity */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              <RadarProfileCard city={selectedCity} />
              <SkyDonutCard city={selectedCity} />
              <WindRoseAreaCard city={selectedCity} unit={unit} />
            </div>

            {/* Extended Row B: Global Scatter + 11-Year Heatmap Matrix */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-6">
                <GlobalScatterCard
                  city={selectedCity}
                  unit={unit}
                  onSelectCity={handleSelectCity}
                />
              </div>
              <div className="lg:col-span-6">
                <HeatmapMatrixCard city={selectedCity} unit={unit} />
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
