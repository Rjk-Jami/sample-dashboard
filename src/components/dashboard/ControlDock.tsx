"use client";

import React from "react";
import { MapPin, Palette, Sparkles, SlidersHorizontal, Layers } from "lucide-react";
import { CITIES, type CityClimateData } from "@/data/climateData";
import { THEME_LIST, type ThemeId } from "@/data/themes";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

export type ViewMode = "all" | "overview" | "extended";

interface ControlDockProps {
  selectedCity: CityClimateData;
  onSelectCity: (cityId: string) => void;
  activeThemeId: ThemeId;
  onSelectTheme: (themeId: ThemeId) => void;
  syncThemeToCity: boolean;
  onToggleSyncTheme: (val: boolean) => void;
  unit: "C" | "F";
  onToggleUnit: (unit: "C" | "F") => void;
  glassBlur: number;
  onChangeGlassBlur: (blur: number) => void;
  viewMode: ViewMode;
  onChangeViewMode: (mode: ViewMode) => void;
}

export function ControlDock({
  selectedCity,
  onSelectCity,
  activeThemeId,
  onSelectTheme,
  syncThemeToCity,
  onToggleSyncTheme,
  unit,
  onToggleUnit,
  glassBlur,
  onChangeGlassBlur,
  viewMode,
  onChangeViewMode,
}: ControlDockProps) {
  return (
    <TooltipProvider delayDuration={180}>
      <header className="glass-panel rounded-2xl px-4 py-3 sm:px-5">
        <div className="flex flex-col gap-3.5 xl:flex-row xl:items-center xl:justify-between">
          {/* Left: Title + City Selector Pills */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2.5 pr-1">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]">
                <Sparkles className="h-4 w-4 text-[var(--accent)]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-sm font-semibold tracking-tight text-white">
                    {selectedCity.name} Climate Observatory
                  </h1>
                  <Badge variant="accent" className="hidden sm:inline-flex">
                    2016–2026
                  </Badge>
                </div>
                <p className="flex items-center gap-1 text-[11px] text-white/60">
                  <MapPin className="h-3 w-3 text-white/50" />
                  {selectedCity.country} · {selectedCity.coords}
                </p>
              </div>
            </div>

            <div className="h-6 w-px bg-white/15 hidden sm:block" />

            {/* City Switcher Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              {CITIES.map((city) => {
                const isActive = city.id === selectedCity.id;
                return (
                  <button
                    key={city.id}
                    type="button"
                    onClick={() => onSelectCity(city.id)}
                    className={cn(
                      "rounded-xl px-2.5 py-1 text-xs font-medium transition-all cursor-pointer border",
                      isActive
                        ? "border-[var(--accent)]/80 bg-white/15 text-white shadow-[0_0_16px_-4px_var(--accent-glow),inset_0_1px_0_rgba(255,255,255,0.28)]"
                        : "border-white/10 bg-white/[0.04] text-white/65 hover:bg-white/10 hover:text-white"
                    )}
                  >
                    {city.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Multi-Color Theme Switcher + Glass & Unit Controls */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Multi-Color Swatches */}
            <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-2.5 py-1.5">
              <Palette className="h-3.5 w-3.5 text-white/65" />
              <span className="text-[11px] font-medium text-white/65 hidden md:inline">
                Theme
              </span>
              <div className="flex items-center gap-1.5">
                {THEME_LIST.map((theme) => {
                  const active = theme.id === activeThemeId;
                  return (
                    <Tooltip key={theme.id}>
                      <TooltipTrigger asChild>
                        <button
                          type="button"
                          aria-label={`Switch to ${theme.name} theme`}
                          onClick={() => onSelectTheme(theme.id)}
                          className={cn(
                            "relative h-5 w-5 rounded-full transition-all cursor-pointer border",
                            active
                              ? "scale-115 border-white shadow-[0_0_12px_rgba(255,255,255,0.55)]"
                              : "border-white/25 opacity-75 hover:opacity-100 hover:scale-105"
                          )}
                          style={{
                            background: `linear-gradient(135deg, ${theme.swatch} 0%, ${theme.swatchSecondary} 100%)`,
                          }}
                        />
                      </TooltipTrigger>
                      <TooltipContent>
                        <div className="font-medium">{theme.name}</div>
                        <div className="text-[10px] text-white/65">{theme.tagline}</div>
                      </TooltipContent>
                    </Tooltip>
                  );
                })}
              </div>
              <div className="h-4 w-px bg-white/15 mx-0.5" />
              <label className="flex items-center gap-1.5 text-[11px] text-white/70 cursor-pointer">
                <span>Sync</span>
                <Switch checked={syncThemeToCity} onCheckedChange={onToggleSyncTheme} />
              </label>
            </div>

            {/* Glass Blur Intensity */}
            <div className="hidden lg:flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-2.5 py-1.5">
              <SlidersHorizontal className="h-3.5 w-3.5 text-white/65" />
              <span className="text-[11px] text-white/65">Frost</span>
              <div className="flex items-center gap-1">
                {[
                  { label: "Subtle", value: 10 },
                  { label: "Glass", value: 18 },
                  { label: "Deep", value: 28 },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => onChangeGlassBlur(preset.value)}
                    className={cn(
                      "rounded-lg px-2 py-0.5 text-[10px] font-medium transition-all cursor-pointer",
                      glassBlur === preset.value
                        ? "bg-white/18 text-white border border-white/25"
                        : "text-white/60 hover:text-white"
                    )}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Unit Toggle (°C / °F) */}
            <div className="flex items-center rounded-xl border border-white/15 bg-white/[0.05] p-0.5">
              {(["C", "F"] as const).map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => onToggleUnit(u)}
                  className={cn(
                    "rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-all cursor-pointer",
                    unit === u
                      ? "bg-white/18 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]"
                      : "text-white/55 hover:text-white"
                  )}
                >
                  °{u}
                </button>
              ))}
            </div>

            {/* Section View Mode */}
            <div className="flex items-center gap-1 rounded-xl border border-white/15 bg-white/[0.05] p-0.5">
              <Layers className="ml-1.5 mr-0.5 h-3.5 w-3.5 text-white/55 hidden sm:block" />
              {(
                [
                  { id: "all", label: "Full Suite" },
                  { id: "overview", label: "Core Grid" },
                  { id: "extended", label: "Extra Charts" },
                ] as const
              ).map((m) => (
                <Button
                  key={m.id}
                  type="button"
                  size="sm"
                  variant={viewMode === m.id ? "accent" : "ghost"}
                  className="h-6 rounded-lg px-2.5 text-[11px]"
                  onClick={() => onChangeViewMode(m.id)}
                >
                  {m.label}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </header>
    </TooltipProvider>
  );
}
