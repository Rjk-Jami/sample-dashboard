export type ThemeId =
  | "crimson"
  | "amber"
  | "cobalt"
  | "emerald"
  | "violet"
  | "rose";

export interface GlassTheme {
  id: ThemeId;
  name: string;
  tagline: string;
  swatch: string;
  swatchSecondary: string;
  vars: {
    "--bg-base": string;
    "--bg-mid": string;
    "--bg-glow-1": string;
    "--bg-glow-2": string;
    "--bg-glow-3": string;
    "--glass-bg": string;
    "--glass-bg-hover": string;
    "--glass-bg-nested": string;
    "--glass-border": string;
    "--glass-border-strong": string;
    "--glass-highlight": string;
    "--accent": string;
    "--accent-soft": string;
    "--accent-glow": string;
    "--spark-stroke": string;
    "--spark-fill-start": string;
    "--spark-fill-end": string;
    "--positive-bar": string;
    "--negative-bar": string;
  };
}

export const GLASS_THEMES: Record<ThemeId, GlassTheme> = {
  crimson: {
    id: "crimson",
    name: "Crimson Ember",
    tagline: "Warm terracotta & rose glass",
    swatch: "#e45c4f",
    swatchSecondary: "#5d2127",
    vars: {
      "--bg-base": "#2b1217",
      "--bg-mid": "#5c2227",
      "--bg-glow-1": "rgba(214, 72, 58, 0.45)",
      "--bg-glow-2": "rgba(128, 38, 62, 0.38)",
      "--bg-glow-3": "rgba(232, 108, 72, 0.25)",
      "--glass-bg": "rgba(255, 255, 255, 0.068)",
      "--glass-bg-hover": "rgba(255, 255, 255, 0.108)",
      "--glass-bg-nested": "rgba(255, 255, 255, 0.055)",
      "--glass-border": "rgba(255, 255, 255, 0.145)",
      "--glass-border-strong": "rgba(255, 255, 255, 0.28)",
      "--glass-highlight": "rgba(255, 255, 255, 0.22)",
      "--accent": "#ef6e60",
      "--accent-soft": "rgba(239, 110, 96, 0.24)",
      "--accent-glow": "rgba(239, 110, 96, 0.5)",
      "--spark-stroke": "#f1796c",
      "--spark-fill-start": "rgba(241, 121, 108, 0.35)",
      "--spark-fill-end": "rgba(241, 121, 108, 0.01)",
      "--positive-bar": "#f08578",
      "--negative-bar": "#7cb5ef",
    },
  },
  amber: {
    id: "amber",
    name: "Golden Amber",
    tagline: "Sunlit ochre & desert glass",
    swatch: "#e9ac45",
    swatchSecondary: "#5c451d",
    vars: {
      "--bg-base": "#2a2011",
      "--bg-mid": "#5b441c",
      "--bg-glow-1": "rgba(224, 166, 56, 0.44)",
      "--bg-glow-2": "rgba(153, 104, 34, 0.38)",
      "--bg-glow-3": "rgba(245, 194, 86, 0.24)",
      "--glass-bg": "rgba(255, 255, 255, 0.072)",
      "--glass-bg-hover": "rgba(255, 255, 255, 0.112)",
      "--glass-bg-nested": "rgba(255, 255, 255, 0.058)",
      "--glass-border": "rgba(255, 255, 255, 0.15)",
      "--glass-border-strong": "rgba(255, 255, 255, 0.3)",
      "--glass-highlight": "rgba(255, 248, 224, 0.22)",
      "--accent": "#f1b74c",
      "--accent-soft": "rgba(241, 183, 76, 0.24)",
      "--accent-glow": "rgba(241, 183, 76, 0.5)",
      "--spark-stroke": "#f4bf57",
      "--spark-fill-start": "rgba(244, 191, 87, 0.35)",
      "--spark-fill-end": "rgba(244, 191, 87, 0.01)",
      "--positive-bar": "#f08669",
      "--negative-bar": "#79b5ee",
    },
  },
  cobalt: {
    id: "cobalt",
    name: "Cobalt Frost",
    tagline: "Deep oceanic & steel-blue glass",
    swatch: "#63a8ff",
    swatchSecondary: "#1c3760",
    vars: {
      "--bg-base": "#122139",
      "--bg-mid": "#223f6a",
      "--bg-glow-1": "rgba(74, 140, 232, 0.42)",
      "--bg-glow-2": "rgba(44, 92, 168, 0.4)",
      "--bg-glow-3": "rgba(96, 178, 255, 0.24)",
      "--glass-bg": "rgba(255, 255, 255, 0.068)",
      "--glass-bg-hover": "rgba(255, 255, 255, 0.108)",
      "--glass-bg-nested": "rgba(255, 255, 255, 0.055)",
      "--glass-border": "rgba(255, 255, 255, 0.155)",
      "--glass-border-strong": "rgba(255, 255, 255, 0.3)",
      "--glass-highlight": "rgba(220, 238, 255, 0.22)",
      "--accent": "#6cb2ff",
      "--accent-soft": "rgba(108, 178, 255, 0.24)",
      "--accent-glow": "rgba(108, 178, 255, 0.5)",
      "--spark-stroke": "#7bbaff",
      "--spark-fill-start": "rgba(123, 186, 255, 0.34)",
      "--spark-fill-end": "rgba(123, 186, 255, 0.01)",
      "--positive-bar": "#ef8376",
      "--negative-bar": "#69aef7",
    },
  },
  emerald: {
    id: "emerald",
    name: "Emerald Aurora",
    tagline: "Botanical pine & mint glass",
    swatch: "#3cd6a4",
    swatchSecondary: "#15443a",
    vars: {
      "--bg-base": "#0d231f",
      "--bg-mid": "#17483d",
      "--bg-glow-1": "rgba(48, 200, 152, 0.36)",
      "--bg-glow-2": "rgba(24, 118, 108, 0.36)",
      "--bg-glow-3": "rgba(92, 230, 178, 0.2)",
      "--glass-bg": "rgba(255, 255, 255, 0.065)",
      "--glass-bg-hover": "rgba(255, 255, 255, 0.105)",
      "--glass-bg-nested": "rgba(255, 255, 255, 0.052)",
      "--glass-border": "rgba(255, 255, 255, 0.145)",
      "--glass-border-strong": "rgba(255, 255, 255, 0.28)",
      "--glass-highlight": "rgba(218, 255, 242, 0.22)",
      "--accent": "#46dfad",
      "--accent-soft": "rgba(70, 223, 173, 0.22)",
      "--accent-glow": "rgba(70, 223, 173, 0.45)",
      "--spark-stroke": "#56e6b6",
      "--spark-fill-start": "rgba(86, 230, 182, 0.32)",
      "--spark-fill-end": "rgba(86, 230, 182, 0.01)",
      "--positive-bar": "#f28e79",
      "--negative-bar": "#64c6ee",
    },
  },
  violet: {
    id: "violet",
    name: "Violet Nebula",
    tagline: "Cosmic amethyst & twilight glass",
    swatch: "#b384ff",
    swatchSecondary: "#37225e",
    vars: {
      "--bg-base": "#1a1330",
      "--bg-mid": "#35225c",
      "--bg-glow-1": "rgba(164, 108, 255, 0.42)",
      "--bg-glow-2": "rgba(104, 62, 188, 0.36)",
      "--bg-glow-3": "rgba(214, 126, 255, 0.22)",
      "--glass-bg": "rgba(255, 255, 255, 0.068)",
      "--glass-bg-hover": "rgba(255, 255, 255, 0.108)",
      "--glass-bg-nested": "rgba(255, 255, 255, 0.055)",
      "--glass-border": "rgba(255, 255, 255, 0.15)",
      "--glass-border-strong": "rgba(255, 255, 255, 0.29)",
      "--glass-highlight": "rgba(238, 224, 255, 0.22)",
      "--accent": "#ba8eff",
      "--accent-soft": "rgba(186, 142, 255, 0.24)",
      "--accent-glow": "rgba(186, 142, 255, 0.5)",
      "--spark-stroke": "#c49eff",
      "--spark-fill-start": "rgba(196, 158, 255, 0.34)",
      "--spark-fill-end": "rgba(196, 158, 255, 0.01)",
      "--positive-bar": "#f3848e",
      "--negative-bar": "#7cb5f4",
    },
  },
  rose: {
    id: "rose",
    name: "Obsidian Rose",
    tagline: "Smoked graphite & magenta glass",
    swatch: "#f273ad",
    swatchSecondary: "#3e2235",
    vars: {
      "--bg-base": "#16141a",
      "--bg-mid": "#341e2e",
      "--bg-glow-1": "rgba(232, 92, 156, 0.36)",
      "--bg-glow-2": "rgba(116, 48, 96, 0.34)",
      "--bg-glow-3": "rgba(244, 134, 178, 0.2)",
      "--glass-bg": "rgba(255, 255, 255, 0.062)",
      "--glass-bg-hover": "rgba(255, 255, 255, 0.102)",
      "--glass-bg-nested": "rgba(255, 255, 255, 0.05)",
      "--glass-border": "rgba(255, 255, 255, 0.14)",
      "--glass-border-strong": "rgba(255, 255, 255, 0.28)",
      "--glass-highlight": "rgba(255, 226, 240, 0.2)",
      "--accent": "#f478b2",
      "--accent-soft": "rgba(244, 120, 178, 0.22)",
      "--accent-glow": "rgba(244, 120, 178, 0.45)",
      "--spark-stroke": "#f687bc",
      "--spark-fill-start": "rgba(246, 135, 188, 0.32)",
      "--spark-fill-end": "rgba(246, 135, 188, 0.01)",
      "--positive-bar": "#f58296",
      "--negative-bar": "#7cb6f0",
    },
  },
};

export const THEME_LIST = Object.values(GLASS_THEMES);
