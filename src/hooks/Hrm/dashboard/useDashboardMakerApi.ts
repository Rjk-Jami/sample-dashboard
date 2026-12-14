"use client";

import { useCallback, useEffect, useState } from "react";
import {
  SEED_TEMPLATES,
  normalizeTemplatePayload,
  type DashboardTemplatePayload,
  type TargetType,
} from "@/store/Hrm/dashboard/useDashboardMakerStore";

export const HRM_API_PATH = {
  DASHBOARD_MAKER_SAVE_TEMPLATE: "hrm/dashboard/maker/save",
  DASHBOARD_MAKER_GET_TEMPLATE: "hrm/dashboard/maker/template",
  DASHBOARD_MAKER_ACTIVE_USER: "hrm/dashboard/maker/active",
} as const;

const STORAGE_KEY_TEMPLATES = "pakiza_hrm_dashboard_templates_v1";
const STORAGE_KEY_ACTIVE = "pakiza_hrm_active_dashboard_v1";

function readStoredMap(): Record<string, DashboardTemplatePayload> {
  if (typeof window === "undefined") return { ...SEED_TEMPLATES };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_TEMPLATES);
    if (!raw) return { ...SEED_TEMPLATES };
    return { ...SEED_TEMPLATES, ...JSON.parse(raw) };
  } catch {
    return { ...SEED_TEMPLATES };
  }
}

export function useDashboardMakerApi() {
  const [isSaving, setIsSaving] = useState(false);

  const saveTemplate = useCallback(
    async (
      payload: {
        module_id: string;
        role_id: string | null;
        employe_id: string | null;
        widgets: string;
      },
      snapshot: DashboardTemplatePayload
    ) => {
      setIsSaving(true);
      await new Promise((r) => setTimeout(r, 320));
      try {
        if (typeof window !== "undefined") {
          const map = readStoredMap();
          const key = `${snapshot.targetType}:${snapshot.targetId}`;
          map[key] = snapshot;
          window.localStorage.setItem(STORAGE_KEY_TEMPLATES, JSON.stringify(map));
          window.localStorage.setItem(STORAGE_KEY_ACTIVE, JSON.stringify(snapshot));
        }
        return { ok: true, endpoint: HRM_API_PATH.DASHBOARD_MAKER_SAVE_TEMPLATE, payload };
      } finally {
        setIsSaving(false);
      }
    },
    []
  );

  const fetchTemplateByTarget = useCallback(
    async (targetType: TargetType, targetId: string, moduleId: string) => {
      const map = readStoredMap();
      const hit = map[`${targetType}:${targetId}`];
      return hit
        ? normalizeTemplatePayload(hit, { targetType, targetId, module_id: moduleId })
        : null;
    },
    []
  );

  return { saveTemplate, fetchTemplateByTarget, isSaving };
}

export function useTargetDashboardTemplate(
  targetType: TargetType,
  targetId: string,
  moduleId: string
) {
  const [data, setData] = useState<DashboardTemplatePayload | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!targetId) {
      setData(null);
      return;
    }
    let cancelled = false;
    setIsLoading(true);
    const timer = setTimeout(() => {
      if (cancelled) return;
      const map = readStoredMap();
      const hit = map[`${targetType}:${targetId}`];
      setData(
        hit
          ? normalizeTemplatePayload(hit, { targetType, targetId, module_id: moduleId })
          : null
      );
      setIsLoading(false);
    }, 240);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [targetType, targetId, moduleId]);

  return { data, isLoading };
}

export function useActiveUserDashboardTemplate() {
  const [data, setData] = useState<DashboardTemplatePayload | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const mutate = useCallback(() => {
    setIsLoading(true);
    setTimeout(() => {
      if (typeof window !== "undefined") {
        try {
          const activeRaw = window.localStorage.getItem(STORAGE_KEY_ACTIVE);
          if (activeRaw) {
            setData(
              normalizeTemplatePayload(JSON.parse(activeRaw), {
                targetType: "role",
                targetId: "role-hr-admin",
                module_id: "HRIS",
              })
            );
            setIsLoading(false);
            return;
          }
        } catch {
          // fallback to seed
        }
      }
      setData(SEED_TEMPLATES["role:role-hr-admin"]);
      setIsLoading(false);
    }, 220);
  }, []);

  useEffect(() => {
    mutate();
  }, [mutate]);

  return { data, isLoading, mutate };
}
