"use client";

import React, { createContext, useContext, useState } from "react";
import { GLASS_THEMES, type ThemeId } from "@/data/themes";

export type ActiveModule = "HRIS" | "VMS" | "Accounts" | "Inventory";

interface ShellContextValue {
  themeId: ThemeId;
  setThemeId: (id: ThemeId) => void;
  glassBlur: number;
  setGlassBlur: (blur: number) => void;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (v: boolean) => void;
  toggleSidebar: () => void;
  mobileSidebarOpen: boolean;
  setMobileSidebarOpen: (v: boolean) => void;
  fontSize: number;
  setFontSize: (s: number) => void;
  language: "EN" | "BN";
  setLanguage: (lang: "EN" | "BN") => void;
  activeModule: ActiveModule;
  setActiveModule: (mod: ActiveModule) => void;
  userName: string;
  userRole: string;
  defaultCompanyId: string;
  defaultAreaId: string;
}

const ShellContext = createContext<ShellContextValue | null>(null);

export function ShellProvider({ children }: { children: React.ReactNode }) {
  const [themeId, setThemeId] = useState<ThemeId>("crimson");
  const [glassBlur, setGlassBlur] = useState<number>(18);
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState<boolean>(false);
  const [fontSize, setFontSize] = useState<number>(14);
  const [language, setLanguage] = useState<"EN" | "BN">("EN");
  const [activeModule, setActiveModule] = useState<ActiveModule>("HRIS");

  const activeTheme = GLASS_THEMES[themeId];
  const themeVars = {
    ...activeTheme.vars,
    "--glass-blur": `${glassBlur}px`,
    fontSize: `${fontSize}px`,
  } as React.CSSProperties;

  return (
    <ShellContext.Provider
      value={{
        themeId,
        setThemeId,
        glassBlur,
        setGlassBlur,
        sidebarCollapsed,
        setSidebarCollapsed,
        toggleSidebar: () => setSidebarCollapsed((c) => !c),
        mobileSidebarOpen,
        setMobileSidebarOpen,
        fontSize,
        setFontSize,
        language,
        setLanguage,
        activeModule,
        setActiveModule,
        userName: "Jami Khan",
        userRole: "Dev",
        defaultCompanyId: "comp-1",
        defaultAreaId: "area-1",
      }}
    >
      <div className="atmosphere-canvas" style={themeVars}>
        {/* Ambient floating light orbs for glass refraction depth */}
        <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
          <div
            className="absolute -top-32 -left-24 h-[430px] w-[430px] rounded-full blur-[125px] transition-colors duration-700"
            style={{ background: "var(--bg-glow-2)" }}
          />
          <div
            className="absolute top-1/4 -right-28 h-[480px] w-[480px] rounded-full blur-[135px] transition-colors duration-700"
            style={{ background: "var(--bg-glow-1)" }}
          />
          <div
            className="absolute -bottom-36 left-1/3 h-[430px] w-[430px] rounded-full blur-[135px] transition-colors duration-700"
            style={{ background: "var(--bg-glow-3)" }}
          />
        </div>
        {children}
      </div>
    </ShellContext.Provider>
  );
}

export function useShell() {
  const ctx = useContext(ShellContext);
  if (!ctx) throw new Error("useShell must be used inside ShellProvider");
  return ctx;
}
