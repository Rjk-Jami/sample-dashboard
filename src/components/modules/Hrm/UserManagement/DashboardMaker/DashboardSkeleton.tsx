import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

export function DashboardSkeleton() {
  return (
    <div className="space-y-4">
      <div className="glass-panel rounded-2xl p-4 space-y-3">
        <Skeleton className="h-5 w-40" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="glass-nested rounded-xl p-4 space-y-2.5">
              <Skeleton className="h-3.5 w-24" />
              <Skeleton className="h-7 w-20" />
              <Skeleton className="h-9 w-full" />
            </div>
          ))}
        </div>
      </div>

      <div className="glass-panel rounded-2xl p-4 space-y-3">
        <Skeleton className="h-5 w-44" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
          {[1, 2].map((i) => (
            <div key={i} className="glass-nested rounded-xl p-4 space-y-3">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-36 w-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
