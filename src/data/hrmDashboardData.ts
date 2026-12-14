export interface DropdownOption {
  value: string;
  label: string;
  meta?: string;
  companyId?: string;
  departmentId?: string;
}

export const ROLES_OPTIONS: DropdownOption[] = [
  { value: "role-hr-admin", label: "HR Administrator", meta: "Full HRIS & Maker Access" },
  { value: "role-plant-head", label: "Plant Head", meta: "Unit Operations & OT Sign-off" },
  { value: "role-hod", label: "Department HOD", meta: "Attendance, Leave & KPI Layer" },
  { value: "role-payroll", label: "Payroll & Audit Lead", meta: "Salary, Earn Leave & Settlement" },
  { value: "role-employee", label: "General Employee", meta: "SSP Self-Service View" },
];

export const EMPLOYEES_OPTIONS: DropdownOption[] = [
  { value: "emp-101", label: "Sadia Rahman (PKZ-1042)", meta: "HR Administrator · HQ" },
  { value: "emp-102", label: "Tariqul Islam (PKZ-0891)", meta: "Plant Head · Unit 01" },
  { value: "emp-103", label: "Nusrat Jahan (PKZ-1184)", meta: "IE Lead · Quality" },
  { value: "emp-104", label: "Mahmudul Hasan (PKZ-1305)", meta: "Payroll Officer · Accounts" },
];

export const COMPANIES_OPTIONS: DropdownOption[] = [
  { value: "comp-1", label: "Pakiza Knit Composite Ltd." },
  { value: "comp-2", label: "Pakiza Apparels & Spinning" },
  { value: "comp-3", label: "Pakiza Technovation HQ" },
];

export const AREAS_OPTIONS: DropdownOption[] = [
  { value: "area-1", label: "Savar Industrial Zone", companyId: "comp-1" },
  { value: "area-2", label: "Gazipur Unit-B", companyId: "comp-1" },
  { value: "area-3", label: "Ashulia Spinning Complex", companyId: "comp-2" },
  { value: "area-4", label: "Dhanmondi Corporate Tower", companyId: "comp-3" },
];

export const EMPLOYEE_TYPES_OPTIONS: DropdownOption[] = [
  { value: "etype-staff", label: "Management & Staff" },
  { value: "etype-worker", label: "Production Worker" },
  { value: "etype-probation", label: "Probation" },
  { value: "etype-contract", label: "Contractual" },
];

export const DEPARTMENTS_OPTIONS: DropdownOption[] = [
  { value: "dept-prod", label: "Sewing & Production" },
  { value: "dept-qa", label: "Quality & IE" },
  { value: "dept-hr", label: "HR & Compliance" },
  { value: "dept-fin", label: "Accounts & Payroll" },
  { value: "dept-it", label: "Software & IT" },
  { value: "dept-log", label: "Supply Chain & VMS" },
];

export const SECTIONS_OPTIONS: DropdownOption[] = [
  { value: "sec-1", label: "Line A–F Floor", departmentId: "dept-prod" },
  { value: "sec-2", label: "Finishing & Packing", departmentId: "dept-prod" },
  { value: "sec-3", label: "Audit & Verification", departmentId: "dept-qa" },
  { value: "sec-4", label: "Talent & Welfare", departmentId: "dept-hr" },
  { value: "sec-5", label: "ERP Engineering", departmentId: "dept-it" },
];

export const UNITS_OPTIONS: DropdownOption[] = [
  { value: "unit-1", label: "Unit 01 · Knit", companyId: "comp-1" },
  { value: "unit-2", label: "Unit 02 · Dyeing", companyId: "comp-1" },
  { value: "unit-3", label: "Unit 03 · Spinning", companyId: "comp-2" },
  { value: "unit-4", label: "Corporate HQ", companyId: "comp-3" },
];

export interface HrisSparkKpi {
  id: string;
  label: string;
  value: string;
  subtitle: string;
  series: number[];
  labels: string[];
  icon: "users" | "check" | "clock" | "calendar" | "approval" | "flame";
}

export const ORG_SPARK_KPIS: HrisSparkKpi[] = [
  {
    id: "headcount",
    label: "TOTAL EMPLOYEES",
    value: "2,480",
    subtitle: "active workforce · 11-mo trend",
    series: [2290, 2315, 2340, 2368, 2390, 2405, 2420, 2438, 2455, 2469, 2480],
    labels: ["Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    icon: "users",
  },
  {
    id: "present",
    label: "TODAY PRESENT",
    value: "2,194",
    subtitle: "88.5% attendance · biometric",
    series: [2120, 2145, 2180, 2165, 2190, 2210, 2178, 2185, 2204, 2189, 2194],
    labels: ["D-10", "D-9", "D-8", "D-7", "D-6", "D-5", "D-4", "D-3", "D-2", "D-1", "Today"],
    icon: "check",
  },
  {
    id: "late",
    label: "LATE & ABSENT",
    value: "142 / 96",
    subtitle: "5.7% late · 3.8% absent",
    series: [280, 265, 258, 271, 249, 244, 252, 246, 239, 241, 238],
    labels: ["D-10", "D-9", "D-8", "D-7", "D-6", "D-5", "D-4", "D-3", "D-2", "D-1", "Today"],
    icon: "clock",
  },
  {
    id: "leave",
    label: "ON LEAVE / ML",
    value: "48 / yr+",
    subtitle: "34 CL/SL/EL · 14 maternity",
    series: [54, 51, 47, 45, 52, 58, 49, 44, 46, 50, 48],
    labels: ["D-10", "D-9", "D-8", "D-7", "D-6", "D-5", "D-4", "D-3", "D-2", "D-1", "Today"],
    icon: "calendar",
  },
  {
    id: "approvals",
    label: "PENDING APPROVALS",
    value: "34 req",
    subtitle: "SSP, KPI, transfer & OT queue",
    series: [49, 46, 42, 44, 39, 37, 41, 38, 36, 35, 34],
    labels: ["D-10", "D-9", "D-8", "D-7", "D-6", "D-5", "D-4", "D-3", "D-2", "D-1", "Today"],
    icon: "approval",
  },
  {
    id: "overtime",
    label: "OVERTIME HOURS",
    value: "1,840 h",
    subtitle: "87.6% of 2,100h monthly cap",
    series: [1520, 1590, 1640, 1610, 1720, 1760, 1790, 1810, 1785, 1825, 1840],
    labels: ["Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    icon: "flame",
  },
];

export interface MonthlyHrisStat {
  month: string;
  short: string;
  attendancePct: number;
  minPct: number;
  maxPct: number;
  overtimeHrs: number;
  turnoverPct: number;
  payrollK: number;
  newJoinings: number;
}

export const ORG_MONTHLY_STATS: MonthlyHrisStat[] = [
  { month: "January", short: "Jan", attendancePct: 87, minPct: 81, maxPct: 93, overtimeHrs: 1620, turnoverPct: 1.9, payrollK: 405, newJoinings: 38 },
  { month: "February", short: "Feb", attendancePct: 89, minPct: 83, maxPct: 94, overtimeHrs: 1580, turnoverPct: 1.7, payrollK: 410, newJoinings: 42 },
  { month: "March", short: "Mar", attendancePct: 88, minPct: 82, maxPct: 93, overtimeHrs: 1710, turnoverPct: 1.8, payrollK: 414, newJoinings: 51 },
  { month: "April", short: "Apr", attendancePct: 85, minPct: 78, maxPct: 91, overtimeHrs: 1690, turnoverPct: 1.5, payrollK: 419, newJoinings: 47 },
  { month: "May", short: "May", attendancePct: 90, minPct: 84, maxPct: 95, overtimeHrs: 1790, turnoverPct: 1.6, payrollK: 422, newJoinings: 56 },
  { month: "June", short: "Jun", attendancePct: 91, minPct: 86, maxPct: 96, overtimeHrs: 1810, turnoverPct: 1.4, payrollK: 425, newJoinings: 59 },
  { month: "July", short: "Jul", attendancePct: 89, minPct: 84, maxPct: 94, overtimeHrs: 1840, turnoverPct: 1.4, payrollK: 428, newJoinings: 64 },
  { month: "August", short: "Aug", attendancePct: 92, minPct: 87, maxPct: 96, overtimeHrs: 1890, turnoverPct: 1.3, payrollK: 431, newJoinings: 52 },
  { month: "September", short: "Sep", attendancePct: 90, minPct: 85, maxPct: 95, overtimeHrs: 1740, turnoverPct: 1.5, payrollK: 429, newJoinings: 49 },
  { month: "October", short: "Oct", attendancePct: 91, minPct: 86, maxPct: 96, overtimeHrs: 1920, turnoverPct: 1.2, payrollK: 436, newJoinings: 61 },
  { month: "November", short: "Nov", attendancePct: 89, minPct: 84, maxPct: 94, overtimeHrs: 1860, turnoverPct: 1.3, payrollK: 434, newJoinings: 45 },
  { month: "December", short: "Dec", attendancePct: 88, minPct: 82, maxPct: 94, overtimeHrs: 1840, turnoverPct: 1.4, payrollK: 438, newJoinings: 41 },
];

export interface DeptRankItem {
  name: string;
  attendancePct: number;
  headcount: number;
  otHours: number;
}

export const DEPT_RANKING_16: DeptRankItem[] = [
  { name: "ERP & IT", attendancePct: 96.4, headcount: 120, otHours: 42 },
  { name: "HR & Compliance", attendancePct: 95.1, headcount: 112, otHours: 36 },
  { name: "Accounts & Audit", attendancePct: 94.3, headcount: 150, otHours: 64 },
  { name: "IE & Planning", attendancePct: 93.2, headcount: 96, otHours: 78 },
  { name: "Quality Control", attendancePct: 92.4, headcount: 244, otHours: 195 },
  { name: "Merchandising", attendancePct: 91.6, headcount: 88, otHours: 55 },
  { name: "Supply Chain", attendancePct: 90.8, headcount: 134, otHours: 110 },
  { name: "VMS & Logistics", attendancePct: 90.1, headcount: 146, otHours: 142 },
  { name: "Sample Section", attendancePct: 89.4, headcount: 108, otHours: 98 },
  { name: "Cutting Floor", attendancePct: 88.7, headcount: 215, otHours: 210 },
  { name: "Knit Line A–C", attendancePct: 88.2, headcount: 340, otHours: 290 },
  { name: "Dyeing & Wash", attendancePct: 87.5, headcount: 190, otHours: 184 },
  { name: "Knit Line D–F", attendancePct: 86.9, headcount: 280, otHours: 225 },
  { name: "Spinning Unit", attendancePct: 85.4, headcount: 142, otHours: 72 },
  { name: "Finishing & Pack", attendancePct: 84.1, headcount: 75, otHours: 39 },
  { name: "Night Shift Crew", attendancePct: 81.8, headcount: 40, otHours: 20 },
];

export interface WorkforceVariancePoint {
  period: string;
  variancePct: number;
  rollingAvg: number;
}

export const WORKFORCE_VARIANCE_131: WorkforceVariancePoint[] = (() => {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const raw: number[] = [];
  for (let i = 0; i < 131; i++) {
    const t = i / 130;
    const val =
      Math.sin(i * 0.42) * 1.45 +
      Math.cos(i * 1.13) * 1.15 +
      Math.sin(i * 2.2) * 0.65 +
      (t - 0.35) * 1.6;
    raw.push(Number(val.toFixed(2)));
  }
  return raw.map((v, idx) => {
    const start = Math.max(0, idx - 11);
    const slice = raw.slice(start, idx + 1);
    const avg = slice.reduce((a, b) => a + b, 0) / slice.length;
    const yr = 2016 + Math.floor(idx / 12);
    const mo = months[idx % 12];
    return {
      period: `${mo} ${yr}`,
      variancePct: v,
      rollingAvg: Number(avg.toFixed(2)),
    };
  });
})();

export const MY_DASHBOARD_DATA = {
  stats: [
    { label: "WORK DAYS (DEC)", value: "22 / 23", note: "95.7% punctuality" },
    { label: "ON-TIME PUNCHES", value: "21", note: "1 grace late (4 min)" },
    { label: "LEAVE BALANCE", value: "21 days", note: "CL 6 · SL 8 · EL 7" },
    { label: "MY REQUISITIONS", value: "3 open", note: "1 ICT · 2 approved" },
  ],
  attendanceLog: [
    { day: "Sat", inTime: "08:52", outTime: "18:05", hours: 9.2, status: "On Time" },
    { day: "Sun", inTime: "08:48", outTime: "18:12", hours: 9.4, status: "On Time" },
    { day: "Mon", inTime: "08:57", outTime: "18:02", hours: 9.1, status: "On Time" },
    { day: "Tue", inTime: "09:04", outTime: "18:20", hours: 9.3, status: "Late (4m)" },
    { day: "Wed", inTime: "08:45", outTime: "18:10", hours: 9.4, status: "On Time" },
    { day: "Thu", inTime: "08:51", outTime: "18:15", hours: 9.4, status: "On Time" },
  ],
  notices: [
    {
      id: "n-1",
      title: "Year-End KPI Evaluation Window Open",
      date: "14 Dec 2026",
      tag: "KPI",
      summary: "Submit self-assessment in /kpi/assessment-workflow before 24 Dec.",
    },
    {
      id: "n-2",
      title: "Winter Shift Schedule & Tiffin Allowance Update",
      date: "11 Dec 2026",
      tag: "Shift",
      summary: "Updated night-card & tiffin eligibility effective next payroll cycle.",
    },
    {
      id: "n-3",
      title: "Victory Day Company Holiday Notice",
      date: "08 Dec 2026",
      tag: "Holiday",
      summary: "All corporate offices closed on 16 Dec; roster shifts apply for Plant A.",
    },
  ],
  leaveBalance: [
    { type: "Annual / Earn Leave", used: 7, total: 14, color: "#64b5f6" },
    { type: "Casual Leave (CL)", used: 4, total: 10, color: "#79dfbf" },
    { type: "Sick Leave (SL)", used: 6, total: 14, color: "#f7df6d" },
    { type: "Compensatory Off", used: 1, total: 3, color: "#ba8eff" },
  ],
  upcomingEvents: [
    { name: "Victory Day Holiday", date: "16 Dec", type: "Holiday" },
    { name: "Tariqul Islam · Birthday", date: "18 Dec", type: "Birthday" },
    { name: "Nusrat Jahan · 5th Anniversary", date: "21 Dec", type: "Milestone" },
    { name: "Q4 Payroll Lock Deadline", date: "26 Dec", type: "Payroll" },
  ],
};
