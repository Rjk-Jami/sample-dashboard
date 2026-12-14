export type ErpModule =
  | "Inventory"
  | "Accounting"
  | "Sales"
  | "HR & Payroll"
  | "Procurement"
  | "Settings";

export type HttpMethod = "POST" | "PUT" | "PATCH" | "DELETE";
export type StatusGroupFilter = "all" | "2xx" | "4xx" | "5xx" | "errors";
export type DateRangeFilter = "today" | "7d" | "30d" | "quarter";
export type HealthThemeMode = "auto" | "healthy" | "warnings" | "critical";
export type ResolvedHealthTheme = "healthy" | "warnings" | "critical";

export interface ActivityLogFilters {
  search: string;
  module: ErpModule | "all";
  method: HttpMethod | "all";
  statusGroup: StatusGroupFilter;
  dateRange: DateRangeFilter;
  employeeId: string | "all";
  page: number;
}

export interface FieldChange {
  field: string;
  before: string;
  after: string;
}

export interface ActivityLogEntry {
  id: string;
  timestampIso: string;
  relativeTime: string;
  formattedTime: string;
  dateBucket: DateRangeFilter;
  employeeId: string;
  employeeName: string;
  employeeInitials: string;
  employeeRole: string;
  method: HttpMethod;
  summary: string;
  endpoint: string;
  module: ErpModule;
  recordId: string;
  statusCode: number;
  statusText: string;
  latencyMs: number;
  ipAddress: string;
  userAgent: string;
  changes?: FieldChange[];
  errorMessage?: string;
  requestPayload: Record<string, unknown>;
  responsePayload: Record<string, unknown>;
}

export interface ActivitySparkKpi {
  id: string;
  title: string;
  value: string;
  subtitle: string;
  icon: "activity" | "check" | "alert" | "server" | "trash" | "gauge";
  series: number[];
  filterPatch?: Partial<ActivityLogFilters>;
  accentTone?: "neutral" | "emerald" | "amber" | "rose" | "sky";
}

export interface HourlyAuditSlot {
  hour: number;
  label: string;
  total: number;
  postCount: number;
  updateCount: number;
  deleteCount: number;
  errorCount: number;
  offHoursFlag?: boolean;
}

export interface ModuleMetricRow {
  module: ErpModule;
  all: number;
  post: number;
  update: number;
  del: number;
  errors: number;
}

export interface AnomalyDayPoint {
  dayLabel: string;
  healthyMutations: number;
  errorSpikes: number; // negative value for diverging bar
  rollingAvg: number;
}

export interface EmployeeActivityPoint {
  employeeId: string;
  name: string;
  role: string;
  actions: number;
  rank: number;
}

export const ERP_MODULES: ErpModule[] = [
  "Inventory",
  "Accounting",
  "Sales",
  "HR & Payroll",
  "Procurement",
  "Settings",
];

export const ACTIVITY_KPI_CARDS: ActivitySparkKpi[] = [
  {
    id: "total_actions",
    title: "Total Actions (24h)",
    value: "1,089",
    subtitle: "+12.4% vs yesterday",
    icon: "activity",
    series: [840, 895, 920, 960, 945, 990, 1025, 1040, 1012, 1068, 1089],
    accentTone: "sky",
  },
  {
    id: "success_rate",
    title: "Success Rate (2xx)",
    value: "90.4%",
    subtitle: "984 ok",
    icon: "check",
    series: [89.1, 90.2, 88.7, 91.0, 90.8, 89.5, 91.2, 90.9, 89.8, 90.1, 90.4],
    filterPatch: { statusGroup: "2xx", page: 1 },
    accentTone: "emerald",
  },
  {
    id: "client_errors",
    title: "Client Errors (4xx)",
    value: "79",
    subtitle: "Click to filter 4xx",
    icon: "alert",
    series: [54, 62, 58, 71, 66, 74, 69, 83, 76, 81, 79],
    filterPatch: { statusGroup: "4xx", page: 1 },
    accentTone: "amber",
  },
  {
    id: "server_errors",
    title: "Server Errors (5xx)",
    value: "26",
    subtitle: "Click to filter 5xx",
    icon: "server",
    series: [12, 14, 18, 11, 15, 22, 19, 24, 21, 28, 26],
    filterPatch: { statusGroup: "5xx", page: 1 },
    accentTone: "rose",
  },
  {
    id: "deletions",
    title: "Deletions (DELETE)",
    value: "34 / day",
    subtitle: "Click to filter DELETE",
    icon: "trash",
    series: [19, 24, 22, 28, 25, 31, 27, 29, 36, 32, 34],
    filterPatch: { method: "DELETE", page: 1 },
    accentTone: "rose",
  },
  {
    id: "avg_latency",
    title: "Avg Latency",
    value: "142 ms",
    subtitle: "p95: 310ms",
    icon: "gauge",
    series: [158, 151, 148, 162, 144, 139, 149, 145, 138, 144, 142],
    accentTone: "neutral",
  },
];

export const AUDIT_CLOCK_24H: HourlyAuditSlot[] = [
  { hour: 0, label: "00:00", total: 14, postCount: 6, updateCount: 4, deleteCount: 4, errorCount: 2, offHoursFlag: true },
  { hour: 1, label: "01:00", total: 9, postCount: 4, updateCount: 3, deleteCount: 2, errorCount: 1, offHoursFlag: true },
  { hour: 2, label: "02:00", total: 18, postCount: 3, updateCount: 5, deleteCount: 10, errorCount: 6, offHoursFlag: true },
  { hour: 3, label: "03:00", total: 6, postCount: 3, updateCount: 2, deleteCount: 1, errorCount: 0, offHoursFlag: true },
  { hour: 4, label: "04:00", total: 5, postCount: 2, updateCount: 3, deleteCount: 0, errorCount: 0, offHoursFlag: true },
  { hour: 5, label: "05:00", total: 11, postCount: 7, updateCount: 4, deleteCount: 0, errorCount: 1 },
  { hour: 6, label: "06:00", total: 22, postCount: 12, updateCount: 9, deleteCount: 1, errorCount: 1 },
  { hour: 7, label: "07:00", total: 34, postCount: 19, updateCount: 13, deleteCount: 2, errorCount: 2 },
  { hour: 8, label: "08:00", total: 52, postCount: 30, updateCount: 19, deleteCount: 3, errorCount: 4 },
  { hour: 9, label: "09:00", total: 74, postCount: 44, updateCount: 26, deleteCount: 4, errorCount: 5 },
  { hour: 10, label: "10:00", total: 86, postCount: 48, updateCount: 34, deleteCount: 4, errorCount: 6 },
  { hour: 11, label: "11:00", total: 92, postCount: 52, updateCount: 36, deleteCount: 4, errorCount: 7 },
  { hour: 12, label: "12:00", total: 78, postCount: 42, updateCount: 31, deleteCount: 5, errorCount: 5 },
  { hour: 13, label: "13:00", total: 69, postCount: 37, updateCount: 28, deleteCount: 4, errorCount: 4 },
  { hour: 14, label: "14:00", total: 95, postCount: 54, updateCount: 35, deleteCount: 6, errorCount: 8 },
  { hour: 15, label: "15:00", total: 118, postCount: 68, updateCount: 42, deleteCount: 8, errorCount: 11 },
  { hour: 16, label: "16:00", total: 104, postCount: 59, updateCount: 38, deleteCount: 7, errorCount: 9 },
  { hour: 17, label: "17:00", total: 82, postCount: 45, updateCount: 31, deleteCount: 6, errorCount: 7 },
  { hour: 18, label: "18:00", total: 48, postCount: 26, updateCount: 19, deleteCount: 3, errorCount: 4 },
  { hour: 19, label: "19:00", total: 29, postCount: 15, updateCount: 12, deleteCount: 2, errorCount: 2 },
  { hour: 20, label: "20:00", total: 19, postCount: 10, updateCount: 8, deleteCount: 1, errorCount: 2 },
  { hour: 21, label: "21:00", total: 14, postCount: 7, updateCount: 6, deleteCount: 1, errorCount: 1 },
  { hour: 22, label: "22:00", total: 11, postCount: 5, updateCount: 5, deleteCount: 1, errorCount: 1 },
  { hour: 23, label: "23:00", total: 9, postCount: 4, updateCount: 4, deleteCount: 1, errorCount: 1 },
];

export const MODULE_BREAKDOWN_DATA: ModuleMetricRow[] = [
  { module: "Inventory", all: 312, post: 168, update: 118, del: 12, errors: 14 },
  { module: "Accounting", all: 218, post: 104, update: 92, del: 4, errors: 18 },
  { module: "Sales", all: 196, post: 112, update: 68, del: 6, errors: 24 },
  { module: "HR & Payroll", all: 164, post: 78, update: 58, del: 5, errors: 29 },
  { module: "Procurement", all: 128, post: 72, update: 44, del: 5, errors: 12 },
  { module: "Settings", all: 71, post: 24, update: 37, del: 2, errors: 8 },
];

export const ANOMALY_TIMELINE_30D: AnomalyDayPoint[] = Array.from({ length: 30 }, (_, idx) => {
  const day = idx + 1;
  const healthy = Math.round(52 + Math.sin(idx * 0.55) * 18 + (idx > 20 ? 12 : 0));
  const errRaw =
    idx === 6 || idx === 14 || idx === 23 || idx === 28
      ? -(18 + (idx % 5) * 4)
      : -(4 + ((idx * 3) % 9));
  const net = healthy + errRaw;
  return {
    dayLabel: `D${day}`,
    healthyMutations: healthy,
    errorSpikes: errRaw,
    rollingAvg: Math.round(net * 0.72),
  };
});

export const EMPLOYEE_BENCHMARK_42: EmployeeActivityPoint[] = [
  { employeeId: "EMP-104", name: "Rahim Ahmed", role: "Inventory Controller", actions: 184, rank: 1 },
  { employeeId: "EMP-112", name: "Sadia Islam", role: "Procurement Lead", actions: 162, rank: 2 },
  { employeeId: "EMP-088", name: "Jami Khan", role: "Dev", actions: 149, rank: 3 },
  { employeeId: "EMP-205", name: "Tariqul Islam", role: "Sales Operations", actions: 128, rank: 4 },
  { employeeId: "EMP-319", name: "Nusrat Jahan", role: "Payroll Officer", actions: 114, rank: 5 },
  { employeeId: "EMP-147", name: "Mahmudul Hasan", role: "Senior Accountant", actions: 96, rank: 6 },
  { employeeId: "EMP-271", name: "Farhana Kabir", role: "HR Compliance", actions: 72, rank: 11 },
  { employeeId: "EMP-409", name: "Tanvir Hossain", role: "Warehouse Clerk", actions: 48, rank: 22 },
  { employeeId: "EMP-512", name: "Mehedi Hassan", role: "Junior Auditor", actions: 26, rank: 34 },
  { employeeId: "EMP-618", name: "Anika Chowdhury", role: "Trainee Analyst", actions: 11, rank: 42 },
];

export const AUDIT_EXTREMES = [
  { label: "Busiest Module", value: "Inventory", meta: "312 ops" },
  { label: "Most Denied Endpoint", value: "19x 403", meta: "/api/v1/hr/payroll/override" },
  { label: "Slowest Endpoint", value: "1,820 ms", meta: "/api/v1/sales/invoices/bulk" },
  { label: "Latest Deletion", value: "PR-2094", meta: "Sadia Islam" },
  { label: "Peak Traffic Hour", value: "15:00 – 16:00", meta: "118 mutations/hr" },
];

export const MOCK_ACTIVITY_LOGS: ActivityLogEntry[] = [
  {
    id: "LOG-94821",
    timestampIso: "2026-12-15T00:22:00+06:00",
    relativeTime: "5 mins ago",
    formattedTime: "Dec 15, 2026 • 12:22 AM",
    dateBucket: "today",
    employeeId: "EMP-104",
    employeeName: "Rahim Ahmed",
    employeeInitials: "RA",
    employeeRole: "Inventory Controller",
    method: "PUT",
    summary: "Adjusted warehouse safety stock & reorder threshold",
    endpoint: "/api/v1/inventory/skus/SKU-409",
    module: "Inventory",
    recordId: "SKU-409",
    statusCode: 200,
    statusText: "200 OK",
    latencyMs: 118,
    ipAddress: "10.24.18.42",
    userAgent: "Chrome 132.0 • Windows 11",
    changes: [
      { field: "safetyStockQty", before: "120", after: "200" },
      { field: "reorderPoint", before: "180", after: "260" },
      { field: "binLocation", before: "WH-A-04", after: "WH-A-09" },
    ],
    requestPayload: {
      sku: "SKU-409",
      safetyStockQty: 200,
      reorderPoint: 260,
      binLocation: "WH-A-09",
    },
    responsePayload: {
      ok: true,
      recordId: "SKU-409",
      updatedAt: "2026-12-15T00:22:00+06:00",
    },
  },
  {
    id: "LOG-94820",
    timestampIso: "2026-12-15T00:14:00+06:00",
    relativeTime: "13 mins ago",
    formattedTime: "Dec 15, 2026 • 12:14 AM",
    dateBucket: "today",
    employeeId: "EMP-319",
    employeeName: "Nusrat Jahan",
    employeeInitials: "NJ",
    employeeRole: "Payroll Officer",
    method: "POST",
    summary: "Attempted manual payroll grade override without MD token",
    endpoint: "/api/v1/hr/payroll/override",
    module: "HR & Payroll",
    recordId: "PAY-8821",
    statusCode: 403,
    statusText: "403 Forbidden",
    latencyMs: 64,
    ipAddress: "10.24.19.105",
    userAgent: "Chrome 132.0 • macOS",
    errorMessage: "Permission denied: Missing 'hr.payroll.override.approve' elevation claim.",
    requestPayload: {
      payrollBatchId: "PAY-8821",
      employeeCode: "PKZ-1102",
      accountNo: "********4821",
      overrideAmount: 14500,
    },
    responsePayload: {
      error: "FORBIDDEN",
      code: "ERR_ROLE_ELEVATION_REQUIRED",
      statusCode: 403,
    },
  },
  {
    id: "LOG-94819",
    timestampIso: "2026-12-14T23:58:00+06:00",
    relativeTime: "29 mins ago",
    formattedTime: "Dec 14, 2026 • 11:58 PM",
    dateBucket: "today",
    employeeId: "EMP-112",
    employeeName: "Sadia Islam",
    employeeInitials: "SI",
    employeeRole: "Procurement Lead",
    method: "DELETE",
    summary: "Purged duplicate draft purchase requisition PR-2094",
    endpoint: "/api/v1/procurement/requisitions/PR-2094",
    module: "Procurement",
    recordId: "PR-2094",
    statusCode: 200,
    statusText: "200 OK",
    latencyMs: 149,
    ipAddress: "10.24.14.88",
    userAgent: "Edge 131.0 • Windows 11",
    changes: [
      { field: "status", before: "DRAFT", after: "DELETED" },
      { field: "totalEstimatedCost", before: "$12,480.00", after: "null" },
    ],
    requestPayload: {
      requisitionId: "PR-2094",
      reason: "Duplicate entry from import batch",
      softDelete: false,
    },
    responsePayload: {
      deleted: true,
      recordId: "PR-2094",
      archivedAuditRef: "ARC-4410",
    },
  },
  {
    id: "LOG-94818",
    timestampIso: "2026-12-14T23:41:00+06:00",
    relativeTime: "46 mins ago",
    formattedTime: "Dec 14, 2026 • 11:41 PM",
    dateBucket: "today",
    employeeId: "EMP-205",
    employeeName: "Tariqul Islam",
    employeeInitials: "TI",
    employeeRole: "Sales Operations",
    method: "POST",
    summary: "Generated bulk export batch of 420 commercial invoices",
    endpoint: "/api/v1/sales/invoices/bulk",
    module: "Sales",
    recordId: "INV-BATCH-92",
    statusCode: 500,
    statusText: "500 Server Error",
    latencyMs: 1820,
    ipAddress: "10.24.21.19",
    userAgent: "Chrome 132.0 • Windows 11",
    errorMessage: "PDF ledger worker timed out after 1800ms during tax aggregation.",
    requestPayload: {
      batchId: "INV-BATCH-92",
      invoiceCount: 420,
      currency: "USD",
      taxProfile: "EXPORT-ZERO",
    },
    responsePayload: {
      error: "INTERNAL_SERVER_ERROR",
      traceId: "tr-991a-882b",
      latencyMs: 1820,
    },
  },
  {
    id: "LOG-94817",
    timestampIso: "2026-12-14T23:15:00+06:00",
    relativeTime: "1 hr ago",
    formattedTime: "Dec 14, 2026 • 11:15 PM",
    dateBucket: "today",
    employeeId: "EMP-147",
    employeeName: "Mahmudul Hasan",
    employeeInitials: "MH",
    employeeRole: "Senior Accountant",
    method: "POST",
    summary: "Posted vendor payment voucher VPV-7741 to general ledger",
    endpoint: "/api/v1/accounting/vouchers",
    module: "Accounting",
    recordId: "VPV-7741",
    statusCode: 201,
    statusText: "201 Created",
    latencyMs: 134,
    ipAddress: "10.24.18.14",
    userAgent: "Chrome 132.0 • Windows 11",
    requestPayload: {
      voucherNo: "VPV-7741",
      vendorId: "VND-304",
      accountNo: "********4821",
      amount: 48500,
      fiscalPeriod: "2026-Q4",
    },
    responsePayload: {
      created: true,
      voucherNo: "VPV-7741",
      glBatch: "GL-2026-1214",
    },
  },
  {
    id: "LOG-94816",
    timestampIso: "2026-12-14T22:40:00+06:00",
    relativeTime: "1 hr ago",
    formattedTime: "Dec 14, 2026 • 10:40 PM",
    dateBucket: "today",
    employeeId: "EMP-088",
    employeeName: "Jami Khan",
    employeeInitials: "JK",
    employeeRole: "Dev",
    method: "PATCH",
    summary: "Updated SSO token TTL & webhook retry policy",
    endpoint: "/api/v1/settings/security-policy",
    module: "Settings",
    recordId: "POL-SEC-01",
    statusCode: 200,
    statusText: "200 OK",
    latencyMs: 88,
    ipAddress: "10.24.10.5",
    userAgent: "Firefox 134.0 • Linux",
    changes: [
      { field: "tokenTtlMinutes", before: "45", after: "60" },
      { field: "webhookMaxRetries", before: "3", after: "5" },
    ],
    requestPayload: {
      policyId: "POL-SEC-01",
      apiSecret: "********9f3a",
      tokenTtlMinutes: 60,
      webhookMaxRetries: 5,
    },
    responsePayload: {
      updated: true,
      policyVersion: "v4.12",
    },
  },
  {
    id: "LOG-94815",
    timestampIso: "2026-12-14T21:55:00+06:00",
    relativeTime: "2 hrs ago",
    formattedTime: "Dec 14, 2026 • 09:55 PM",
    dateBucket: "today",
    employeeId: "EMP-104",
    employeeName: "Rahim Ahmed",
    employeeInitials: "RA",
    employeeRole: "Inventory Controller",
    method: "POST",
    summary: "Received inbound yarn shipment GRN-5502 at Savar Unit",
    endpoint: "/api/v1/inventory/grn",
    module: "Inventory",
    recordId: "GRN-5502",
    statusCode: 201,
    statusText: "201 Created",
    latencyMs: 162,
    ipAddress: "10.24.18.42",
    userAgent: "Chrome 132.0 • Windows 11",
    requestPayload: {
      grnNo: "GRN-5502",
      poRef: "PO-8834",
      weightKg: 3400,
    },
    responsePayload: {
      id: "GRN-5502",
      qcStatus: "PENDING_INSPECTION",
    },
  },
  {
    id: "LOG-94814",
    timestampIso: "2026-12-14T20:30:00+06:00",
    relativeTime: "3 hrs ago",
    formattedTime: "Dec 14, 2026 • 08:30 PM",
    dateBucket: "today",
    employeeId: "EMP-271",
    employeeName: "Farhana Kabir",
    employeeInitials: "FK",
    employeeRole: "HR Compliance",
    method: "PATCH",
    summary: "Approved maternity welfare verification batch MW-104",
    endpoint: "/api/v1/hr/maternity-welfare/MW-104",
    module: "HR & Payroll",
    recordId: "MW-104",
    statusCode: 200,
    statusText: "200 OK",
    latencyMs: 109,
    ipAddress: "10.24.16.71",
    userAgent: "Chrome 132.0 • Windows 11",
    changes: [
      { field: "verificationState", before: "PENDING_WELFARE", after: "APPROVED" },
      { field: "installmentStage", before: "0", after: "1" },
    ],
    requestPayload: {
      batchCode: "MW-104",
      beneficiaryBank: "********1104",
      verificationState: "APPROVED",
    },
    responsePayload: {
      ok: true,
      approvedCount: 14,
    },
  },
  {
    id: "LOG-94813",
    timestampIso: "2026-12-14T18:10:00+06:00",
    relativeTime: "6 hrs ago",
    formattedTime: "Dec 14, 2026 • 06:10 PM",
    dateBucket: "today",
    employeeId: "EMP-409",
    employeeName: "Tanvir Hossain",
    employeeInitials: "TH",
    employeeRole: "Warehouse Clerk",
    method: "PUT",
    summary: "Failed stock transfer validation: negative bin quantity",
    endpoint: "/api/v1/inventory/transfers/TRF-902",
    module: "Inventory",
    recordId: "TRF-902",
    statusCode: 422,
    statusText: "422 Unprocessable",
    latencyMs: 74,
    ipAddress: "10.24.18.93",
    userAgent: "Mobile Scanner • Android 14",
    errorMessage: "Validation failed: Source bin WH-B-11 contains 40 units; requested 95.",
    requestPayload: {
      transferId: "TRF-902",
      fromBin: "WH-B-11",
      toBin: "WH-C-02",
      qty: 95,
    },
    responsePayload: {
      error: "VALIDATION_ERROR",
      availableQty: 40,
      statusCode: 422,
    },
  },
  {
    id: "LOG-94812",
    timestampIso: "2026-12-14T15:42:00+06:00",
    relativeTime: "8 hrs ago",
    formattedTime: "Dec 14, 2026 • 03:42 PM",
    dateBucket: "today",
    employeeId: "EMP-205",
    employeeName: "Tariqul Islam",
    employeeInitials: "TI",
    employeeRole: "Sales Operations",
    method: "POST",
    summary: "Confirmed export sales order SO-3391 for Nordic Apparel",
    endpoint: "/api/v1/sales/orders",
    module: "Sales",
    recordId: "SO-3391",
    statusCode: 201,
    statusText: "201 Created",
    latencyMs: 152,
    ipAddress: "10.24.21.19",
    userAgent: "Chrome 132.0 • Windows 11",
    requestPayload: {
      orderNo: "SO-3391",
      buyer: "Nordic Apparel AB",
      totalUsd: 92400,
    },
    responsePayload: {
      created: true,
      orderNo: "SO-3391",
    },
  },
  {
    id: "LOG-94811",
    timestampIso: "2026-12-14T15:18:00+06:00",
    relativeTime: "9 hrs ago",
    formattedTime: "Dec 14, 2026 • 03:18 PM",
    dateBucket: "today",
    employeeId: "EMP-147",
    employeeName: "Mahmudul Hasan",
    employeeInitials: "MH",
    employeeRole: "Senior Accountant",
    method: "DELETE",
    summary: "Attempted deletion of locked fiscal journal JE-1182",
    endpoint: "/api/v1/accounting/journals/JE-1182",
    module: "Accounting",
    recordId: "JE-1182",
    statusCode: 403,
    statusText: "403 Forbidden",
    latencyMs: 58,
    ipAddress: "10.24.18.14",
    userAgent: "Chrome 132.0 • Windows 11",
    errorMessage: "Period Lock Active: Closed ledger journals cannot be deleted; post a reversal instead.",
    requestPayload: {
      journalId: "JE-1182",
      fiscalPeriod: "2026-Q3",
    },
    responsePayload: {
      error: "PERIOD_LOCKED",
      statusCode: 403,
    },
  },
  {
    id: "LOG-94810",
    timestampIso: "2026-12-14T02:14:00+06:00",
    relativeTime: "22 hrs ago",
    formattedTime: "Dec 14, 2026 • 02:14 AM",
    dateBucket: "today",
    employeeId: "EMP-088",
    employeeName: "Jami Khan",
    employeeInitials: "JK",
    employeeRole: "Dev",
    method: "DELETE",
    summary: "Off-hours cleanup of expired staging webhook tokens",
    endpoint: "/api/v1/settings/webhooks/WH-TMP-09",
    module: "Settings",
    recordId: "WH-TMP-09",
    statusCode: 200,
    statusText: "200 OK",
    latencyMs: 91,
    ipAddress: "10.24.10.5",
    userAgent: "CLI / Node 24",
    changes: [
      { field: "tokenState", before: "EXPIRED", after: "REVOKED" },
    ],
    requestPayload: {
      webhookId: "WH-TMP-09",
      apiSecret: "********2d11",
    },
    responsePayload: {
      revoked: true,
    },
  },
  {
    id: "LOG-94790",
    timestampIso: "2026-12-12T16:40:00+06:00",
    relativeTime: "2 days ago",
    formattedTime: "Dec 12, 2026 • 04:40 PM",
    dateBucket: "7d",
    employeeId: "EMP-112",
    employeeName: "Sadia Islam",
    employeeInitials: "SI",
    employeeRole: "Procurement Lead",
    method: "PUT",
    summary: "Updated supplier unit pricing on PO-8810",
    endpoint: "/api/v1/procurement/orders/PO-8810",
    module: "Procurement",
    recordId: "PO-8810",
    statusCode: 200,
    statusText: "200 OK",
    latencyMs: 131,
    ipAddress: "10.24.14.88",
    userAgent: "Edge 131.0 • Windows 11",
    changes: [
      { field: "unitPriceUsd", before: "$4.85", after: "$4.62" },
      { field: "paymentTerms", before: "NET_30", after: "NET_45" },
    ],
    requestPayload: {
      poNo: "PO-8810",
      unitPriceUsd: 4.62,
      paymentTerms: "NET_45",
    },
    responsePayload: {
      updated: true,
    },
  },
  {
    id: "LOG-94765",
    timestampIso: "2026-12-11T11:20:00+06:00",
    relativeTime: "3 days ago",
    formattedTime: "Dec 11, 2026 • 11:20 AM",
    dateBucket: "7d",
    employeeId: "EMP-319",
    employeeName: "Nusrat Jahan",
    employeeInitials: "NJ",
    employeeRole: "Payroll Officer",
    method: "POST",
    summary: "Processed monthly salary sheet for Unit 02",
    endpoint: "/api/v1/hr/payroll/process",
    module: "HR & Payroll",
    recordId: "SAL-2026-11",
    statusCode: 502,
    statusText: "502 Bad Gateway",
    latencyMs: 960,
    ipAddress: "10.24.19.105",
    userAgent: "Chrome 132.0 • macOS",
    errorMessage: "Upstream banking disbursement gateway did not respond within timeout.",
    requestPayload: {
      cycle: "2026-11",
      unitCode: "UNIT-02",
      accountNo: "********7719",
    },
    responsePayload: {
      error: "BAD_GATEWAY",
      upstream: "bank-eft-connector",
    },
  },
  {
    id: "LOG-94712",
    timestampIso: "2026-12-09T14:05:00+06:00",
    relativeTime: "5 days ago",
    formattedTime: "Dec 09, 2026 • 02:05 PM",
    dateBucket: "7d",
    employeeId: "EMP-104",
    employeeName: "Rahim Ahmed",
    employeeInitials: "RA",
    employeeRole: "Inventory Controller",
    method: "PATCH",
    summary: "Reconciled physical cycle count for Dyeing Store",
    endpoint: "/api/v1/inventory/cycle-counts/CC-412",
    module: "Inventory",
    recordId: "CC-412",
    statusCode: 200,
    statusText: "200 OK",
    latencyMs: 124,
    ipAddress: "10.24.18.42",
    userAgent: "Chrome 132.0 • Windows 11",
    changes: [
      { field: "countedQty", before: "1,420", after: "1,405" },
      { field: "varianceNote", before: "UNCHECKED", after: "MOISTURE_LOSS" },
    ],
    requestPayload: {
      cycleCountId: "CC-412",
      countedQty: 1405,
    },
    responsePayload: {
      reconciled: true,
    },
  },
  {
    id: "LOG-94640",
    timestampIso: "2026-11-28T10:30:00+06:00",
    relativeTime: "16 days ago",
    formattedTime: "Nov 28, 2026 • 10:30 AM",
    dateBucket: "30d",
    employeeId: "EMP-512",
    employeeName: "Mehedi Hassan",
    employeeInitials: "MH",
    employeeRole: "Junior Auditor",
    method: "PATCH",
    summary: "Requested nonexistent cost center ledger mapping",
    endpoint: "/api/v1/accounting/cost-centers/CC-999",
    module: "Accounting",
    recordId: "CC-999",
    statusCode: 404,
    statusText: "404 Not Found",
    latencyMs: 42,
    ipAddress: "10.24.22.17",
    userAgent: "Chrome 131.0 • Windows 11",
    errorMessage: "Cost center CC-999 does not exist or has been archived.",
    requestPayload: {
      costCenterCode: "CC-999",
    },
    responsePayload: {
      error: "NOT_FOUND",
      statusCode: 404,
    },
  },
  {
    id: "LOG-94580",
    timestampIso: "2026-11-19T16:12:00+06:00",
    relativeTime: "25 days ago",
    formattedTime: "Nov 19, 2026 • 04:12 PM",
    dateBucket: "30d",
    employeeId: "EMP-205",
    employeeName: "Tariqul Islam",
    employeeInitials: "TI",
    employeeRole: "Sales Operations",
    method: "PUT",
    summary: "Updated buyer credit limit for EuroTex GmbH",
    endpoint: "/api/v1/sales/customers/CUST-214",
    module: "Sales",
    recordId: "CUST-214",
    statusCode: 200,
    statusText: "200 OK",
    latencyMs: 112,
    ipAddress: "10.24.21.19",
    userAgent: "Chrome 131.0 • Windows 11",
    changes: [
      { field: "creditLimitUsd", before: "$150,000", after: "$225,000" },
      { field: "riskTier", before: "STANDARD", after: "PREFERRED" },
    ],
    requestPayload: {
      customerId: "CUST-214",
      creditLimitUsd: 225000,
      riskTier: "PREFERRED",
    },
    responsePayload: {
      ok: true,
    },
  },
  {
    id: "LOG-94410",
    timestampIso: "2026-10-18T13:20:00+06:00",
    relativeTime: "58 days ago",
    formattedTime: "Oct 18, 2026 • 01:20 PM",
    dateBucket: "quarter",
    employeeId: "EMP-271",
    employeeName: "Farhana Kabir",
    employeeInitials: "FK",
    employeeRole: "HR Compliance",
    method: "DELETE",
    summary: "Removed obsolete shift exception rule SHF-OLD-3",
    endpoint: "/api/v1/hr/shift-rules/SHF-OLD-3",
    module: "HR & Payroll",
    recordId: "SHF-OLD-3",
    statusCode: 200,
    statusText: "200 OK",
    latencyMs: 96,
    ipAddress: "10.24.16.71",
    userAgent: "Chrome 131.0 • Windows 11",
    changes: [
      { field: "active", before: "true", after: "false (deleted)" },
    ],
    requestPayload: {
      ruleId: "SHF-OLD-3",
    },
    responsePayload: {
      deleted: true,
    },
  },
];

export function matchesDateRange(bucket: DateRangeFilter, filter: DateRangeFilter): boolean {
  const rank: Record<DateRangeFilter, number> = {
    today: 1,
    "7d": 2,
    "30d": 3,
    quarter: 4,
  };
  return rank[bucket] <= rank[filter];
}

export function filterActivityLogs(
  logs: ActivityLogEntry[],
  filters: ActivityLogFilters
): ActivityLogEntry[] {
  const q = filters.search.trim().toLowerCase();
  return logs.filter((log) => {
    if (!matchesDateRange(log.dateBucket, filters.dateRange)) return false;
    if (filters.module !== "all" && log.module !== filters.module) return false;
    if (filters.method !== "all" && log.method !== filters.method) return false;
    if (filters.employeeId !== "all" && log.employeeId !== filters.employeeId) return false;

    if (filters.statusGroup === "2xx" && (log.statusCode < 200 || log.statusCode >= 300)) {
      return false;
    }
    if (filters.statusGroup === "4xx" && (log.statusCode < 400 || log.statusCode >= 500)) {
      return false;
    }
    if (filters.statusGroup === "5xx" && log.statusCode < 500) {
      return false;
    }
    if (filters.statusGroup === "errors" && log.statusCode < 400) {
      return false;
    }

    if (q) {
      const hay = [
        log.id,
        log.employeeName,
        log.employeeId,
        log.recordId,
        log.summary,
        log.endpoint,
        log.module,
      ]
        .join(" ")
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}
