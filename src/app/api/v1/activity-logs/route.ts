import { NextResponse } from "next/server";
import {
  MOCK_ACTIVITY_LOGS,
  filterActivityLogs,
  type DateRangeFilter,
  type ErpModule,
  type HttpMethod,
  type StatusGroupFilter,
} from "@/data/activityLogData";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search") ?? "";
  const mod = (searchParams.get("module") ?? "all") as ErpModule | "all";
  const method = (searchParams.get("method") ?? "all") as HttpMethod | "all";
  const statusGroup = (searchParams.get("statusGroup") ?? "all") as StatusGroupFilter;
  const dateRange = (searchParams.get("dateRange") ?? "quarter") as DateRangeFilter;
  const employeeId = searchParams.get("employeeId") ?? "all";
  const page = Math.max(1, Number(searchParams.get("page") ?? "1") || 1);
  const pageSize = Math.max(1, Math.min(50, Number(searchParams.get("pageSize") ?? "8") || 8));

  const filtered = filterActivityLogs(MOCK_ACTIVITY_LOGS, {
    search,
    module: mod,
    method,
    statusGroup,
    dateRange,
    employeeId,
    page,
  });

  const total = filtered.length;
  const start = (page - 1) * pageSize;
  const items = filtered.slice(start, start + pageSize);

  return NextResponse.json({
    data: items,
    meta: {
      total,
      page,
      pageSize,
      totalPages: Math.max(1, Math.ceil(total / pageSize)),
    },
  });
}
