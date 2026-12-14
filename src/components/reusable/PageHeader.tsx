"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { deriveBreadcrumbs } from "@/config/hrmDomains";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  title?: string;
  subtitle?: string;
  actions?: React.ReactNode;
  className?: string;
}

export function PageHeader({ title, subtitle, actions, className }: PageHeaderProps) {
  const pathname = usePathname() || "/dashboard";
  const crumbs = deriveBreadcrumbs(pathname);
  const resolvedTitle = title ?? crumbs[crumbs.length - 1] ?? "Dashboard";

  return (
    <div
      className={cn(
        "glass-panel rounded-2xl px-4 py-3 sm:px-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
        className
      )}
    >
      <div className="min-w-0">
        {/* Breadcrumb trail */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-[11px] text-white/55">
          {crumbs.map((crumb, idx) => {
            const isLast = idx === crumbs.length - 1;
            return (
              <React.Fragment key={`${crumb}-${idx}`}>
                {idx > 0 && <ChevronRight className="h-3 w-3 text-white/35" />}
                {idx === 0 ? (
                  <Link href="/dashboard" className="hover:text-white transition-colors">
                    {crumb}
                  </Link>
                ) : (
                  <span className={isLast ? "text-white/85 font-medium" : ""}>{crumb}</span>
                )}
              </React.Fragment>
            );
          })}
        </nav>

        <div className="mt-0.5 flex flex-wrap items-baseline gap-2.5">
          <h1 className="text-lg font-semibold tracking-tight text-white">{resolvedTitle}</h1>
          {subtitle && <p className="text-xs text-white/60">{subtitle}</p>}
        </div>
      </div>

      {actions && <div className="flex flex-wrap items-center gap-2 shrink-0">{actions}</div>}
    </div>
  );
}
