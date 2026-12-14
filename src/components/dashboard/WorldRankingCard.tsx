"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  WORLD_RANKING_32,
  formatTemp,
  type CityClimateData,
  type WorldRankCity,
} from "@/data/climateData";

interface WorldRankingCardProps {
  city: CityClimateData;
  unit: "C" | "F";
  onSelectCity: (cityId: string) => void;
}

export function WorldRankingCard({ city, unit, onSelectCity }: WorldRankingCardProps) {
  const [hoveredCity, setHoveredCity] = useState<WorldRankCity | null>(null);

  const minTemp = 3.2; // Anchorage
  const maxTemp = 28.2; // Bangkok
  const span = maxTemp - minTemp;

  const pct = (t: number) => ((t - minTemp) / span) * 100;

  return (
    <Card className="glass-panel-interactive flex flex-col justify-between h-full">
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="text-[10px] font-semibold tracking-[0.11em] text-white/55 uppercase">
              04 · WORLD RANKING
            </div>
            <CardTitle className="mt-0.5 text-xl">Where this city sits</CardTitle>
          </div>
          <div className="text-right tabular-nums">
            <span className="text-2xl font-semibold text-[var(--accent)]">
              #{city.rank}
            </span>{" "}
            <span className="text-xs text-white/60">of 32 · warmest first</span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-4 pb-5">
        <div className="relative pt-8 pb-6 px-2">
          {/* Active City Callout Above Track */}
          <div
            className="absolute top-0 -translate-x-1/2 whitespace-nowrap text-xs font-semibold text-white transition-all duration-300 tabular-nums"
            style={{ left: `${pct(city.meanTempC)}%` }}
          >
            {city.name} · {formatTemp(city.meanTempC, unit, 1)}
          </div>

          {/* Track Line */}
          <div className="relative h-[2px] w-full rounded-full bg-white/25">
            {WORLD_RANKING_32.map((item) => {
              const isSelected = item.name.toLowerCase() === city.name.toLowerCase();
              const isInteractiveCity = Boolean(item.id);
              const isHovered = hoveredCity?.name === item.name;

              return (
                <button
                  key={item.name}
                  type="button"
                  onMouseEnter={() => setHoveredCity(item)}
                  onMouseLeave={() => setHoveredCity(null)}
                  onClick={() => item.id && onSelectCity(item.id)}
                  aria-label={`${item.name} ${formatTemp(item.meanTempC, unit, 1)}`}
                  className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 group focus:outline-none"
                  style={{
                    left: `${pct(item.meanTempC)}%`,
                    cursor: isInteractiveCity ? "pointer" : "default",
                    zIndex: isSelected ? 20 : isHovered ? 15 : 10,
                  }}
                >
                  {isSelected ? (
                    <span className="block h-4 w-4 rounded-full border-[2.5px] border-white bg-[var(--accent)] shadow-[0_0_16px_var(--accent)] transition-transform scale-110" />
                  ) : (
                    <span
                      className={`block rounded-full transition-all ${
                        isHovered
                          ? "h-3 w-3 bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]"
                          : isInteractiveCity
                            ? "h-2.5 w-2.5 bg-white/75 hover:scale-125"
                            : "h-2 w-2 bg-white/40"
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Endpoints & Hover Pill */}
          <div className="mt-4 flex items-center justify-between text-[11px] text-white/55 tabular-nums">
            <span>Anchorage · {formatTemp(3.2, unit, 1)}</span>
            {hoveredCity ? (
              <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-md">
                {hoveredCity.name} · {formatTemp(hoveredCity.meanTempC, unit, 1)}
                {hoveredCity.id ? " (click to open)" : ""}
              </span>
            ) : (
              <span className="text-[10px] text-white/40 hidden sm:inline">
                Hover dots · click featured cities
              </span>
            )}
            <span>Bangkok · {formatTemp(28.2, unit, 1)}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
