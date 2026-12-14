"use client";

import React from "react";
import { Sun, Snowflake, Droplet, Wind, CloudSnow } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatTemp, type CityClimateData, type RecordExtreme } from "@/data/climateData";

interface RecordBookCardProps {
  city: CityClimateData;
  unit: "C" | "F";
}

function RecordIcon({ icon }: { icon: RecordExtreme["icon"] }) {
  const cls = "h-3 w-3 text-white/90";
  switch (icon) {
    case "sun":
      return <Sun className={cls} />;
    case "snowflake":
      return <Snowflake className={cls} />;
    case "droplet":
      return <Droplet className={cls} />;
    case "wind":
      return <Wind className={cls} />;
    case "snow":
      return <CloudSnow className={cls} />;
  }
}

export function RecordBookCard({ city, unit }: RecordBookCardProps) {
  const displayValue = (rec: RecordExtreme) => {
    if (unit === "F" && rec.valueF) {
      return rec.valueF;
    }
    if (unit === "F" && (rec.label === "HOTTEST" || rec.label === "COLDEST")) {
      const parsed = parseFloat(rec.valueC);
      if (!Number.isNaN(parsed)) return formatTemp(parsed, "F", 1);
    }
    return rec.valueC;
  };

  return (
    <Card className="glass-panel-interactive flex flex-col justify-between h-full">
      <CardHeader className="pb-2">
        <div className="text-[10px] font-semibold tracking-[0.11em] text-white/55 uppercase">
          05 · RECORD BOOK
        </div>
        <CardTitle className="mt-0.5 text-xl">Extremes of the decade</CardTitle>
      </CardHeader>

      <CardContent className="pt-1 pb-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
          {city.records.map((rec) => (
            <div
              key={rec.label}
              className="glass-nested rounded-xl p-3 flex flex-col justify-between min-h-[88px]"
            >
              <div className="flex items-center gap-1.5">
                <span className="flex h-5 w-5 items-center justify-center rounded-full border border-white/20 bg-white/10">
                  <RecordIcon icon={rec.icon} />
                </span>
                <span className="text-[9.5px] font-semibold tracking-[0.08em] text-white/60 uppercase">
                  {rec.label}
                </span>
              </div>

              <div className="mt-2">
                <div className="text-lg font-semibold leading-tight text-white tabular-nums">
                  {displayValue(rec)}
                </div>
                <div className="mt-0.5 text-[10.5px] text-white/55 truncate">{rec.date}</div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
