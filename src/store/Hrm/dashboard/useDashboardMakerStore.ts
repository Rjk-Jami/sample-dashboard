"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { HRIS_WIDGET_PRESET_MAP, type ChartVariant, type WidgetVisualMode } from "@/config/dashboard/hrisWidgetPresets";

export type DeviceViewport = "desktop" | "tablet" | "mobile";
export type TargetType = "role" | "user";
export type ColumnLayoutOption = "1" | "2" | "3" | "4" | "1/2" | "1/3";
export type CardSizeOption = "small" | "medium" | "large";
export type DateRangePreset =
  | "today"
  | "last_7_days"
  | "this_month"
  | "last_30_days"
  | "this_year";

export interface FilterLabels {
  companyNames?: string[];
  employeeTypeNames?: string[];
  departmentNames?: string[];
  sectionNames?: string[];
  unitNames?: string[];
}

export interface RowFilterConfig {
  autoRefresh: boolean;
  refreshIntervalMs: number;
  defaultDateRange: DateRangePreset;
  visibleCompanyIds: string[];
  visibleEmployeeTypeIds: string[];
  visibleDepartmentIds: string[];
  visibleSectionIds: string[];
  visibleUnitIds: string[];
  filterLabels?: FilterLabels;
}

export interface DeviceLayoutSettings {
  columns: ColumnLayoutOption;
  cardSize: CardSizeOption;
}

export interface DashboardSettings {
  deviceSettings: Record<DeviceViewport, DeviceLayoutSettings>;
  rowFilters: Record<number, RowFilterConfig>;
}

export interface DashboardWidgetConfig {
  id: string;
  widgetKey: string;
  title: string;
  subtitle: string;
  mode: WidgetVisualMode;
  chartType: ChartVariant;
  route?: string;
  rowIndex: number;
  order: number;
  colSpan: Record<DeviceViewport, number>;
  cardSize: Record<DeviceViewport, CardSizeOption>;
}

export interface DashboardTemplatePayload {
  title: string;
  module_id: string;
  targetType: TargetType;
  targetId: string;
  rowCount: number;
  settings: DashboardSettings;
  widgets: DashboardWidgetConfig[];
}

export const DEFAULT_ROW_FILTER: RowFilterConfig = {
  autoRefresh: true,
  refreshIntervalMs: 60000,
  defaultDateRange: "this_month",
  visibleCompanyIds: ["comp-1"],
  visibleEmployeeTypeIds: [],
  visibleDepartmentIds: [],
  visibleSectionIds: [],
  visibleUnitIds: [],
  filterLabels: {
    companyNames: ["Pakiza Knit Composite Ltd."],
  },
};

export const DEFAULT_SETTINGS: DashboardSettings = {
  deviceSettings: {
    desktop: { columns: "4", cardSize: "medium" },
    tablet: { columns: "2", cardSize: "medium" },
    mobile: { columns: "1", cardSize: "small" },
  },
  rowFilters: {
    0: { ...DEFAULT_ROW_FILTER },
    1: { ...DEFAULT_ROW_FILTER, defaultDateRange: "last_7_days" },
  },
};

export function columnLayoutToSpan(col: ColumnLayoutOption): number {
  switch (col) {
    case "1":
      return 12;
    case "2":
      return 6;
    case "3":
      return 4;
    case "4":
      return 3;
    case "1/2":
      return 6;
    case "1/3":
      return 4;
    default:
      return 4;
  }
}

export function columnSizeToSpan(col: ColumnLayoutOption): number {
  switch (col) {
    case "1":
      return 3;
    case "2":
      return 6;
    case "3":
      return 9;
    case "4":
      return 12;
    case "1/2":
      return 6;
    case "1/3":
      return 4;
    default:
      return 6;
  }
}

export function getRowFilters(settings: DashboardSettings, rowIndex: number): RowFilterConfig {
  const row = settings.rowFilters[rowIndex];
  return {
    ...DEFAULT_ROW_FILTER,
    ...row,
  };
}

export function groupWidgetsIntoRows(
  widgets: DashboardWidgetConfig[],
  _device: DeviceViewport,
  minRowCount = 1
): { rowIndex: number; widgets: DashboardWidgetConfig[] }[] {
  const maxRow = Math.max(
    minRowCount - 1,
    ...widgets.map((w) => w.rowIndex),
    0
  );
  const rows: { rowIndex: number; widgets: DashboardWidgetConfig[] }[] = [];
  for (let r = 0; r <= maxRow; r++) {
    const items = widgets
      .filter((w) => w.rowIndex === r)
      .sort((a, b) => a.order - b.order);
    rows.push({ rowIndex: r, widgets: items });
  }
  return rows;
}

function makeSeedWidget(
  id: string,
  widgetKey: string,
  rowIndex: number,
  order: number,
  desktopCols: number
): DashboardWidgetConfig {
  const preset = HRIS_WIDGET_PRESET_MAP[widgetKey];
  return {
    id,
    widgetKey,
    title: preset?.title ?? widgetKey,
    subtitle: preset?.subtitle ?? "",
    mode: preset?.mode ?? "card",
    chartType: preset?.chartType ?? "bar",
    route: preset?.defaultRoute,
    rowIndex,
    order,
    colSpan: {
      desktop: desktopCols,
      tablet: Math.min(12, desktopCols * 2),
      mobile: 12,
    },
    cardSize: {
      desktop: "medium",
      tablet: "medium",
      mobile: "small",
    },
  };
}

export const SEED_TEMPLATES: Record<string, DashboardTemplatePayload> = {
  "role:role-hr-admin": {
    title: "HR Administrator Executive Grid",
    module_id: "HRIS",
    targetType: "role",
    targetId: "role-hr-admin",
    rowCount: 3,
    settings: DEFAULT_SETTINGS,
    widgets: [
      makeSeedWidget("w-1", "total_employee", 0, 0, 3),
      makeSeedWidget("w-2", "total_present", 0, 1, 3),
      makeSeedWidget("w-3", "total_late", 0, 2, 3),
      makeSeedWidget("w-4", "pending_requisitions", 0, 3, 3),
      makeSeedWidget("w-5", "weekly_attendance_trends", 1, 0, 6),
      makeSeedWidget("w-6", "today_attendance_pie", 1, 1, 3),
      makeSeedWidget("w-7", "ontime_vs_late", 1, 2, 3),
      makeSeedWidget("w-8", "department_split", 2, 0, 6),
      makeSeedWidget("w-9", "ot_consumption", 2, 1, 6),
    ],
  },
  "role:role-plant-head": {
    title: "Plant Head Floor Operations",
    module_id: "HRIS",
    targetType: "role",
    targetId: "role-plant-head",
    rowCount: 2,
    settings: DEFAULT_SETTINGS,
    widgets: [
      makeSeedWidget("pw-1", "total_worker_present", 0, 0, 3),
      makeSeedWidget("pw-2", "total_worker_late", 0, 1, 3),
      makeSeedWidget("pw-3", "total_absent", 0, 2, 3),
      makeSeedWidget("pw-4", "ot_budget", 0, 3, 3),
      makeSeedWidget("pw-5", "date_wise_ot_summary", 1, 0, 8),
      makeSeedWidget("pw-6", "today_late_absent_status", 1, 1, 4),
    ],
  },
  "user:emp-101": {
    title: "Sadia Rahman Custom Workspace",
    module_id: "HRIS",
    targetType: "user",
    targetId: "emp-101",
    rowCount: 2,
    settings: DEFAULT_SETTINGS,
    widgets: [
      makeSeedWidget("uw-1", "total_present", 0, 0, 4),
      makeSeedWidget("uw-2", "new_joining", 0, 1, 4),
      makeSeedWidget("uw-3", "approval_shortcut", 0, 2, 4),
      makeSeedWidget("uw-4", "notice_board", 1, 0, 6),
      makeSeedWidget("uw-5", "performance_goals", 1, 1, 6),
    ],
  },
};

export function normalizeTemplatePayload(
  raw: unknown,
  fallback: { targetType: TargetType; targetId: string; module_id: string }
): DashboardTemplatePayload {
  if (!raw || typeof raw !== "object") {
    return {
      title: "Custom Dashboard",
      module_id: fallback.module_id,
      targetType: fallback.targetType,
      targetId: fallback.targetId,
      rowCount: 1,
      settings: DEFAULT_SETTINGS,
      widgets: [],
    };
  }
  const obj = raw as Partial<DashboardTemplatePayload>;
  return {
    title: obj.title ?? "Custom Dashboard",
    module_id: obj.module_id ?? fallback.module_id,
    targetType: obj.targetType ?? fallback.targetType,
    targetId: obj.targetId ?? fallback.targetId,
    rowCount: obj.rowCount ?? 1,
    settings: obj.settings ?? DEFAULT_SETTINGS,
    widgets: Array.isArray(obj.widgets) ? obj.widgets : [],
  };
}

export interface WidgetModalState {
  open: boolean;
  mode: "create" | "edit";
  presetKey?: string;
  widgetId?: string;
}

interface DashboardMakerContextValue {
  title: string;
  setTitle: (t: string) => void;
  targetType: TargetType;
  setTargetType: (t: TargetType) => void;
  targetId: string;
  setTargetId: (id: string) => void;
  moduleId: string;
  setModuleId: (m: string) => void;
  hideComponents: boolean;
  toggleHideComponents: () => void;
  activeDevice: DeviceViewport;
  setActiveDevice: (d: DeviceViewport) => void;
  selectedRowIndex: number;
  setSelectedRowIndex: (idx: number) => void;
  rowCount: number;
  addRow: () => void;
  settings: DashboardSettings;
  setDeviceColumns: (cols: ColumnLayoutOption) => void;
  setDeviceCardSize: (size: CardSizeOption) => void;
  updateRowFilter: (rowIndex: number, patch: Partial<RowFilterConfig>) => void;
  widgets: DashboardWidgetConfig[];
  addWidgetFromPreset: (presetKey: string, rowIndex?: number, insertOrder?: number) => void;
  updateWidget: (id: string, patch: Partial<DashboardWidgetConfig>) => void;
  removeWidget: (id: string) => void;
  reorderWidgets: (rowIndex: number, fromId: string, toId: string) => void;
  moveWidgetToRow: (widgetId: string, targetRowIndex: number, targetOrder?: number) => void;
  modalState: WidgetModalState;
  openCreateModal: (presetKey: string) => void;
  openEditModal: (widgetId: string) => void;
  closeModal: () => void;
  isTemplateLoading: boolean;
  setIsTemplateLoading: (v: boolean) => void;
  loadTemplate: (tpl: DashboardTemplatePayload) => void;
  resetWidgetsForTarget: () => void;
  getPayload: () => {
    module_id: string;
    role_id: string | null;
    employe_id: string | null;
    widgets: string;
  };
  snapshotTemplate: () => DashboardTemplatePayload;
}

const DashboardMakerContext = createContext<DashboardMakerContextValue | null>(null);

export function DashboardMakerProvider({ children }: { children: React.ReactNode }) {
  const initialSeed = SEED_TEMPLATES["role:role-hr-admin"];
  const [title, setTitle] = useState<string>(initialSeed.title);
  const [targetType, setTargetType] = useState<TargetType>("role");
  const [targetId, setTargetId] = useState<string>("role-hr-admin");
  const [moduleId, setModuleId] = useState<string>("HRIS");
  const [hideComponents, setHideComponents] = useState<boolean>(false);
  const [activeDevice, setActiveDevice] = useState<DeviceViewport>("desktop");
  const [selectedRowIndex, setSelectedRowIndex] = useState<number>(0);
  const [rowCount, setRowCount] = useState<number>(initialSeed.rowCount);
  const [settings, setSettings] = useState<DashboardSettings>(initialSeed.settings);
  const [widgets, setWidgets] = useState<DashboardWidgetConfig[]>(initialSeed.widgets);
  const [isTemplateLoading, setIsTemplateLoading] = useState<boolean>(false);
  const [modalState, setModalState] = useState<WidgetModalState>({
    open: false,
    mode: "create",
  });

  const addRow = useCallback(() => {
    setRowCount((prev) => {
      const next = prev + 1;
      setSelectedRowIndex(next - 1);
      return next;
    });
  }, []);

  const setDeviceColumns = useCallback(
    (cols: ColumnLayoutOption) => {
      const span = columnLayoutToSpan(cols);
      setSettings((prev) => ({
        ...prev,
        deviceSettings: {
          ...prev.deviceSettings,
          [activeDevice]: { ...prev.deviceSettings[activeDevice], columns: cols },
        },
      }));
      setWidgets((prev) =>
        prev.map((w) => ({
          ...w,
          colSpan: { ...w.colSpan, [activeDevice]: span },
        }))
      );
    },
    [activeDevice]
  );

  const setDeviceCardSize = useCallback(
    (size: CardSizeOption) => {
      setSettings((prev) => ({
        ...prev,
        deviceSettings: {
          ...prev.deviceSettings,
          [activeDevice]: { ...prev.deviceSettings[activeDevice], cardSize: size },
        },
      }));
      setWidgets((prev) =>
        prev.map((w) => ({
          ...w,
          cardSize: { ...w.cardSize, [activeDevice]: size },
        }))
      );
    },
    [activeDevice]
  );

  const updateRowFilter = useCallback((rowIdx: number, patch: Partial<RowFilterConfig>) => {
    setSettings((prev) => {
      const current = getRowFilters(prev, rowIdx);
      return {
        ...prev,
        rowFilters: {
          ...prev.rowFilters,
          [rowIdx]: {
            ...current,
            ...patch,
            filterLabels: {
              ...current.filterLabels,
              ...patch.filterLabels,
            },
          },
        },
      };
    });
  }, []);

  const addWidgetFromPreset = useCallback(
    (presetKey: string, rowIdx?: number, insertOrder?: number) => {
      const preset = HRIS_WIDGET_PRESET_MAP[presetKey];
      if (!preset) return;
      const targetRow = rowIdx ?? selectedRowIndex;
      setWidgets((prev) => {
        const rowWidgets = prev.filter((w) => w.rowIndex === targetRow);
        const order = insertOrder ?? rowWidgets.length;
        const nextWidget: DashboardWidgetConfig = {
          id: `w-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          widgetKey: preset.widgetKey,
          title: preset.title,
          subtitle: preset.subtitle,
          mode: preset.mode,
          chartType: preset.chartType,
          route: preset.defaultRoute,
          rowIndex: targetRow,
          order,
          colSpan: {
            desktop: preset.defaultColSpan,
            tablet: Math.min(12, preset.defaultColSpan * 2),
            mobile: 12,
          },
          cardSize: {
            desktop: settings.deviceSettings.desktop.cardSize,
            tablet: settings.deviceSettings.tablet.cardSize,
            mobile: settings.deviceSettings.mobile.cardSize,
          },
        };
        return [...prev, nextWidget];
      });
      setRowCount((prev) => Math.max(prev, targetRow + 1));
    },
    [selectedRowIndex, settings.deviceSettings]
  );

  const updateWidget = useCallback((id: string, patch: Partial<DashboardWidgetConfig>) => {
    setWidgets((prev) => prev.map((w) => (w.id === id ? { ...w, ...patch } : w)));
  }, []);

  const removeWidget = useCallback((id: string) => {
    setWidgets((prev) => prev.filter((w) => w.id !== id));
  }, []);

  const reorderWidgets = useCallback((rowIdx: number, fromId: string, toId: string) => {
    if (fromId === toId) return;
    setWidgets((prev) => {
      const rowItems = prev
        .filter((w) => w.rowIndex === rowIdx)
        .sort((a, b) => a.order - b.order);
      const fromIdx = rowItems.findIndex((w) => w.id === fromId);
      const toIdx = rowItems.findIndex((w) => w.id === toId);
      if (fromIdx === -1 || toIdx === -1) return prev;
      const copy = [...rowItems];
      const [moved] = copy.splice(fromIdx, 1);
      copy.splice(toIdx, 0, moved);
      const orderMap = new Map(copy.map((item, idx) => [item.id, idx]));
      return prev.map((w) =>
        orderMap.has(w.id) ? { ...w, order: orderMap.get(w.id)! } : w
      );
    });
  }, []);

  const moveWidgetToRow = useCallback(
    (widgetId: string, targetRowIndex: number, targetOrder?: number) => {
      setWidgets((prev) => {
        const rowLen = prev.filter((w) => w.rowIndex === targetRowIndex).length;
        const order = targetOrder ?? rowLen;
        return prev.map((w) =>
          w.id === widgetId ? { ...w, rowIndex: targetRowIndex, order } : w
        );
      });
      setRowCount((prev) => Math.max(prev, targetRowIndex + 1));
    },
    []
  );

  const loadTemplate = useCallback((tpl: DashboardTemplatePayload) => {
    setTitle(tpl.title);
    setRowCount(Math.max(1, tpl.rowCount));
    setSettings(tpl.settings ?? DEFAULT_SETTINGS);
    setWidgets(tpl.widgets ?? []);
    setSelectedRowIndex(0);
  }, []);

  const resetWidgetsForTarget = useCallback(() => {
    setRowCount(1);
    setWidgets([]);
    setSelectedRowIndex(0);
  }, []);

  const snapshotTemplate = useCallback(
    (): DashboardTemplatePayload => ({
      title,
      module_id: moduleId,
      targetType,
      targetId,
      rowCount,
      settings,
      widgets,
    }),
    [moduleId, rowCount, settings, targetId, targetType, title, widgets]
  );

  const getPayload = useCallback(() => {
    const cleanFilters: Record<number, Omit<RowFilterConfig, "filterLabels">> = {};
    for (const [k, v] of Object.entries(settings.rowFilters)) {
      const { filterLabels: _omit, ...rest } = v;
      void _omit;
      cleanFilters[Number(k)] = rest;
    }
    const serialized = {
      title,
      rowCount,
      settings: {
        deviceSettings: settings.deviceSettings,
        rowFilters: cleanFilters,
      },
      widgets,
    };
    return {
      module_id: moduleId,
      role_id: targetType === "role" ? targetId : null,
      employe_id: targetType === "user" ? targetId : null,
      widgets: JSON.stringify(serialized),
    };
  }, [moduleId, rowCount, settings, targetId, targetType, title, widgets]);

  return React.createElement(
    DashboardMakerContext.Provider,
    {
      value: {
        title,
        setTitle,
        targetType,
        setTargetType,
        targetId,
        setTargetId,
        moduleId,
        setModuleId,
        hideComponents,
        toggleHideComponents: () => setHideComponents((h) => !h),
        activeDevice,
        setActiveDevice,
        selectedRowIndex,
        setSelectedRowIndex,
        rowCount,
        addRow,
        settings,
        setDeviceColumns,
        setDeviceCardSize,
        updateRowFilter,
        widgets,
        addWidgetFromPreset,
        updateWidget,
        removeWidget,
        reorderWidgets,
        moveWidgetToRow,
        modalState,
        openCreateModal: (presetKey) =>
          setModalState({ open: true, mode: "create", presetKey }),
        openEditModal: (widgetId) =>
          setModalState({ open: true, mode: "edit", widgetId }),
        closeModal: () => setModalState({ open: false, mode: "create" }),
        isTemplateLoading,
        setIsTemplateLoading,
        loadTemplate,
        resetWidgetsForTarget,
        getPayload,
        snapshotTemplate,
      },
    },
    children
  );
}

export function useDashboardMakerStore() {
  const ctx = useContext(DashboardMakerContext);
  if (!ctx) throw new Error("useDashboardMakerStore must be inside DashboardMakerProvider");
  return ctx;
}
