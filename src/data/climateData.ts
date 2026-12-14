import type { ThemeId } from "./themes";

export const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

export interface MonthMetric {
  month: string;
  short: string;
  avgTemp: number; // °C
  avgLow: number;
  avgHigh: number;
  recordLow: number;
  recordHigh: number;
  rainMm: number;
  clearDays: number;
  windKmh: number;
  humidityPct: number;
}

export interface SparkMetric {
  id: string;
  label: string;
  valueC: string;
  valueF?: string;
  numericC?: number;
  unitKind: "temp" | "raw";
  subtitle: string;
  series: number[];
  years: string[];
  icon: "thermometer" | "sun" | "snowflake" | "droplet" | "sunrays" | "snow";
}

export interface MonthlyAnomaly {
  year: number;
  monthIndex: number; // 0-11
  label: string;
  anomalyC: number;
  rollingAvgC: number;
}

export interface RecordExtreme {
  label: string;
  valueC: string;
  valueF?: string;
  date: string;
  icon: "sun" | "snowflake" | "droplet" | "wind" | "snow";
}

export interface CityClimateData {
  id: string;
  name: string;
  country: string;
  coords: string;
  defaultTheme: ThemeId;
  rank: number; // 1 = warmest of 32
  meanTempC: number;
  kpis: SparkMetric[];
  monthly: MonthMetric[];
  anomalies: MonthlyAnomaly[]; // 131 months: Jan 2016 – Nov 2026
  records: RecordExtreme[];
  radar: {
    heatIndex: number; // 0-100
    sunshine: number;
    moisture: number;
    windiness: number;
    variability: number;
    clearSkies: number;
  };
  skyBreakdown: {
    clear: number;
    partlyCloudy: number;
    overcast: number;
    rainy: number;
    snowy: number;
  };
  windCompass: { dir: string; speed: number; frequency: number }[];
}

export interface WorldRankCity {
  name: string;
  meanTempC: number;
  annualRainMm: number;
  id?: string;
}

// 32 world cities sorted warmest-first (#1 Bangkok 28.2°C .. #32 Anchorage 3.2°C)
export const WORLD_RANKING_32: WorldRankCity[] = [
  { name: "Bangkok", meanTempC: 28.2, annualRainMm: 1648 },
  { name: "Singapore", meanTempC: 27.6, annualRainMm: 2166, id: "singapore" },
  { name: "Miami", meanTempC: 25.4, annualRainMm: 1572 },
  { name: "Dubai", meanTempC: 25.1, annualRainMm: 94 },
  { name: "Mumbai", meanTempC: 24.8, annualRainMm: 2213 },
  { name: "Rio de Janeiro", meanTempC: 24.1, annualRainMm: 1172 },
  { name: "Cairo", meanTempC: 23.5, annualRainMm: 33, id: "cairo" },
  { name: "Honolulu", meanTempC: 22.9, annualRainMm: 432 },
  { name: "Nairobi", meanTempC: 20.6, annualRainMm: 869 },
  { name: "Los Angeles", meanTempC: 19.4, annualRainMm: 377 },
  { name: "Sydney", meanTempC: 18.7, annualRainMm: 1212 },
  { name: "Athens", meanTempC: 18.2, annualRainMm: 398 },
  { name: "Lisbon", meanTempC: 17.5, annualRainMm: 774 },
  { name: "Buenos Aires", meanTempC: 17.1, annualRainMm: 1146 },
  { name: "Cape Town", meanTempC: 16.8, annualRainMm: 515 },
  { name: "Tokyo", meanTempC: 16.2, annualRainMm: 1598, id: "tokyo" },
  { name: "Rome", meanTempC: 15.8, annualRainMm: 798 },
  { name: "Madrid", meanTempC: 15.2, annualRainMm: 423 },
  { name: "Melbourne", meanTempC: 14.9, annualRainMm: 648 },
  { name: "Istanbul", meanTempC: 14.3, annualRainMm: 814 },
  { name: "Beijing", meanTempC: 13.4, annualRainMm: 653, id: "beijing" },
  { name: "New York", meanTempC: 12.9, annualRainMm: 1268 },
  { name: "Paris", meanTempC: 12.4, annualRainMm: 637 },
  { name: "Seoul", meanTempC: 12.1, annualRainMm: 1417 },
  { name: "London", meanTempC: 11.4, annualRainMm: 615 },
  { name: "Berlin", meanTempC: 10.9, annualRainMm: 599, id: "berlin" },
  { name: "Zurich", meanTempC: 9.8, annualRainMm: 1134 },
  { name: "Toronto", meanTempC: 9.2, annualRainMm: 831 },
  { name: "Stockholm", meanTempC: 7.4, annualRainMm: 546 },
  { name: "Moscow", meanTempC: 6.1, annualRainMm: 707 },
  { name: "Reykjavik", meanTempC: 4.8, annualRainMm: 843, id: "reykjavik" },
  { name: "Anchorage", meanTempC: 3.2, annualRainMm: 422 },
];

const YEARS_11 = [
  "2016",
  "2017",
  "2018",
  "2019",
  "2020",
  "2021",
  "2022",
  "2023",
  "2024",
  "2025",
  "2026",
];

// Deterministic realistic 131-month anomaly generator (Jan 2016 - Nov 2026)
function buildAnomalies(seed: number, warmingTrend: number, volatility: number): MonthlyAnomaly[] {
  const raw: number[] = [];
  for (let i = 0; i < 131; i++) {
    const yearOffset = i / 130;
    const wave1 = Math.sin((i + seed * 3) * 0.48) * 0.7;
    const wave2 = Math.cos((i * 1.17 + seed * 7) * 0.85) * 0.65;
    const wave3 = Math.sin((i * 2.31 + seed * 11) * 1.4) * 0.45;
    const val = (wave1 + wave2 + wave3) * volatility + (yearOffset - 0.45) * warmingTrend;
    raw.push(Number(val.toFixed(2)));
  }

  return raw.map((anomalyC, idx) => {
    const start = Math.max(0, idx - 11);
    const slice = raw.slice(start, idx + 1);
    const avg = slice.reduce((acc, v) => acc + v, 0) / slice.length;
    const year = 2016 + Math.floor(idx / 12);
    const monthIndex = idx % 12;
    return {
      year,
      monthIndex,
      label: `${MONTHS[monthIndex]} ${year}`,
      anomalyC,
      rollingAvgC: Number(avg.toFixed(2)),
    };
  });
}

export const CITIES: CityClimateData[] = [
  {
    id: "beijing",
    name: "Beijing",
    country: "China",
    coords: "39.90° N, 116.40° E",
    defaultTheme: "crimson",
    rank: 21,
    meanTempC: 13.4,
    kpis: [
      {
        id: "avgTemp",
        label: "AVERAGE TEMPERATURE",
        valueC: "13.4°C",
        valueF: "56.1°F",
        numericC: 13.4,
        unitKind: "temp",
        subtitle: "mean of every day · trend by year",
        series: [12.8, 13.1, 12.9, 13.2, 13.3, 13.0, 13.4, 13.8, 13.9, 13.7, 14.0],
        years: YEARS_11,
        icon: "thermometer",
      },
      {
        id: "hottest",
        label: "HOTTEST DAY",
        valueC: "41.7°C",
        valueF: "107.1°F",
        numericC: 41.7,
        unitKind: "temp",
        subtitle: "on 6 Jul 2023",
        series: [37.9, 39.2, 38.6, 39.4, 38.1, 37.5, 39.8, 41.7, 40.2, 39.5, 40.4],
        years: YEARS_11,
        icon: "sun",
      },
      {
        id: "coldest",
        label: "COLDEST NIGHT",
        valueC: "-20.0°C",
        valueF: "-4.0°F",
        numericC: -20.0,
        unitKind: "temp",
        subtitle: "on 7 Jan 2021",
        series: [-15.2, -13.8, -14.9, -12.6, -13.4, -20.0, -14.1, -17.3, -15.6, -13.1, -14.5],
        years: YEARS_11,
        icon: "snowflake",
      },
      {
        id: "rain",
        label: "RAIN PER YEAR",
        valueC: "653 mm",
        unitKind: "raw",
        subtitle: "62 rainy days a year",
        series: [690, 560, 610, 520, 640, 910, 620, 745, 670, 595, 625],
        years: YEARS_11,
        icon: "droplet",
      },
      {
        id: "clear",
        label: "CLEAR-SKY DAYS",
        valueC: "159 / yr",
        unitKind: "raw",
        subtitle: "days with cloud cover under 30%",
        series: [145, 154, 162, 168, 151, 149, 160, 156, 165, 169, 170],
        years: YEARS_11,
        icon: "sunrays",
      },
      {
        id: "snow",
        label: "SNOW DAYS",
        valueC: "9 / yr",
        unitKind: "raw",
        subtitle: "days with any snowfall",
        series: [8, 6, 9, 7, 11, 13, 8, 12, 9, 7, 9],
        years: YEARS_11,
        icon: "snow",
      },
    ],
    monthly: [
      { month: "January", short: "Jan", avgTemp: -3, avgLow: -8, avgHigh: 2, recordLow: -20, recordHigh: 12, rainMm: 3, clearDays: 19, windKmh: 13, humidityPct: 44 },
      { month: "February", short: "Feb", avgTemp: 0, avgLow: -5, avgHigh: 6, recordLow: -16, recordHigh: 18, rainMm: 6, clearDays: 16, windKmh: 14, humidityPct: 45 },
      { month: "March", short: "Mar", avgTemp: 8, avgLow: 1, avgHigh: 14, recordLow: -9, recordHigh: 26, rainMm: 10, clearDays: 15, windKmh: 16, humidityPct: 43 },
      { month: "April", short: "Apr", avgTemp: 16, avgLow: 9, avgHigh: 22, recordLow: -2, recordHigh: 33, rainMm: 24, clearDays: 14, windKmh: 16, humidityPct: 45 },
      { month: "May", short: "May", avgTemp: 21, avgLow: 15, avgHigh: 28, recordLow: 6, recordHigh: 38, rainMm: 38, clearDays: 13, windKmh: 14, humidityPct: 50 },
      { month: "June", short: "Jun", avgTemp: 26, avgLow: 20, avgHigh: 32, recordLow: 12, recordHigh: 41, rainMm: 78, clearDays: 10, windKmh: 12, humidityPct: 60 },
      { month: "July", short: "Jul", avgTemp: 27, avgLow: 22, avgHigh: 32, recordLow: 16, recordHigh: 42, rainMm: 205, clearDays: 7, windKmh: 10, humidityPct: 74 },
      { month: "August", short: "Aug", avgTemp: 26, avgLow: 21, avgHigh: 31, recordLow: 14, recordHigh: 38, rainMm: 176, clearDays: 9, windKmh: 10, humidityPct: 75 },
      { month: "September", short: "Sep", avgTemp: 22, avgLow: 15, avgHigh: 27, recordLow: 6, recordHigh: 35, rainMm: 58, clearDays: 13, windKmh: 11, humidityPct: 64 },
      { month: "October", short: "Oct", avgTemp: 13, avgLow: 7, avgHigh: 19, recordLow: -2, recordHigh: 29, rainMm: 31, clearDays: 15, windKmh: 12, humidityPct: 57 },
      { month: "November", short: "Nov", avgTemp: 5, avgLow: 0, avgHigh: 10, recordLow: -11, recordHigh: 21, rainMm: 18, clearDays: 14, windKmh: 13, humidityPct: 53 },
      { month: "December", short: "Dec", avgTemp: -2, avgLow: -7, avgHigh: 4, recordLow: -17, recordHigh: 14, rainMm: 6, clearDays: 14, windKmh: 14, humidityPct: 47 },
    ],
    anomalies: buildAnomalies(1.7, 1.35, 0.95),
    records: [
      { label: "HOTTEST", valueC: "41.7°C", valueF: "107.1°F", date: "6 Jul 2023", icon: "sun" },
      { label: "COLDEST", valueC: "-20.0°C", valueF: "-4.0°F", date: "7 Jan 2021", icon: "snowflake" },
      { label: "WETTEST", valueC: "180.2 mm", date: "20 Jul 2016", icon: "droplet" },
      { label: "WINDIEST", valueC: "54 km/h", date: "18 Mar 2020", icon: "wind" },
      { label: "SNOWIEST", valueC: "8.4 cm", date: "7 Nov 2021", icon: "snow" },
    ],
    radar: { heatIndex: 68, sunshine: 72, moisture: 54, windiness: 58, variability: 88, clearSkies: 64 },
    skyBreakdown: { clear: 159, partlyCloudy: 96, overcast: 39, rainy: 62, snowy: 9 },
    windCompass: [
      { dir: "N", speed: 15, frequency: 18 },
      { dir: "NE", speed: 11, frequency: 9 },
      { dir: "E", speed: 10, frequency: 8 },
      { dir: "SE", speed: 12, frequency: 13 },
      { dir: "S", speed: 13, frequency: 19 },
      { dir: "SW", speed: 12, frequency: 12 },
      { dir: "W", speed: 11, frequency: 7 },
      { dir: "NW", speed: 19, frequency: 14 },
    ],
  },
  {
    id: "cairo",
    name: "Cairo",
    country: "Egypt",
    coords: "30.04° N, 31.24° E",
    defaultTheme: "amber",
    rank: 7,
    meanTempC: 23.5,
    kpis: [
      {
        id: "avgTemp",
        label: "AVERAGE TEMPERATURE",
        valueC: "23.5°C",
        valueF: "74.3°F",
        numericC: 23.5,
        unitKind: "temp",
        subtitle: "mean of every day · trend by year",
        series: [22.9, 23.1, 23.3, 23.2, 23.4, 23.5, 23.3, 23.8, 24.1, 23.9, 24.0],
        years: YEARS_11,
        icon: "thermometer",
      },
      {
        id: "hottest",
        label: "HOTTEST DAY",
        valueC: "46.4°C",
        valueF: "115.5°F",
        numericC: 46.4,
        unitKind: "temp",
        subtitle: "on 14 Jun 2024",
        series: [43.2, 42.8, 43.9, 44.1, 43.6, 44.0, 44.5, 45.1, 46.4, 44.8, 45.2],
        years: YEARS_11,
        icon: "sun",
      },
      {
        id: "coldest",
        label: "COLDEST NIGHT",
        valueC: "3.5°C",
        valueF: "38.3°F",
        numericC: 3.5,
        unitKind: "temp",
        subtitle: "on 11 Jan 2019",
        series: [5.4, 4.8, 5.1, 3.5, 4.9, 5.2, 4.3, 6.1, 6.4, 5.8, 5.9],
        years: YEARS_11,
        icon: "snowflake",
      },
      {
        id: "rain",
        label: "RAIN PER YEAR",
        valueC: "33 mm",
        unitKind: "raw",
        subtitle: "8 rainy days a year",
        series: [26, 29, 34, 38, 51, 28, 31, 24, 22, 35, 33],
        years: YEARS_11,
        icon: "droplet",
      },
      {
        id: "clear",
        label: "CLEAR-SKY DAYS",
        valueC: "274 / yr",
        unitKind: "raw",
        subtitle: "days with cloud cover under 30%",
        series: [268, 271, 273, 269, 266, 276, 274, 279, 281, 277, 278],
        years: YEARS_11,
        icon: "sunrays",
      },
      {
        id: "snow",
        label: "SNOW DAYS",
        valueC: "0 / yr",
        unitKind: "raw",
        subtitle: "it never snows here",
        series: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        years: YEARS_11,
        icon: "snow",
      },
    ],
    monthly: [
      { month: "January", short: "Jan", avgTemp: 14, avgLow: 9, avgHigh: 19, recordLow: 3.5, recordHigh: 29, rainMm: 6, clearDays: 20, windKmh: 13, humidityPct: 59 },
      { month: "February", short: "Feb", avgTemp: 15, avgLow: 10, avgHigh: 21, recordLow: 5, recordHigh: 32, rainMm: 5, clearDays: 20, windKmh: 14, humidityPct: 54 },
      { month: "March", short: "Mar", avgTemp: 18, avgLow: 12, avgHigh: 24, recordLow: 7, recordHigh: 37, rainMm: 6, clearDays: 22, windKmh: 15, humidityPct: 49 },
      { month: "April", short: "Apr", avgTemp: 23, avgLow: 16, avgHigh: 29, recordLow: 10, recordHigh: 42, rainMm: 2, clearDays: 23, windKmh: 15, humidityPct: 43 },
      { month: "May", short: "May", avgTemp: 27, avgLow: 19, avgHigh: 33, recordLow: 14, recordHigh: 44, rainMm: 1, clearDays: 26, windKmh: 14, humidityPct: 41 },
      { month: "June", short: "Jun", avgTemp: 30, avgLow: 22, avgHigh: 36, recordLow: 17, recordHigh: 46.4, rainMm: 0, clearDays: 28, windKmh: 14, humidityPct: 45 },
      { month: "July", short: "Jul", avgTemp: 31, avgLow: 23, avgHigh: 37, recordLow: 19, recordHigh: 45, rainMm: 0, clearDays: 29, windKmh: 13, humidityPct: 52 },
      { month: "August", short: "Aug", avgTemp: 31, avgLow: 24, avgHigh: 36, recordLow: 20, recordHigh: 44, rainMm: 0, clearDays: 29, windKmh: 12, humidityPct: 56 },
      { month: "September", short: "Sep", avgTemp: 29, avgLow: 22, avgHigh: 34, recordLow: 17, recordHigh: 42, rainMm: 0, clearDays: 27, windKmh: 13, humidityPct: 55 },
      { month: "October", short: "Oct", avgTemp: 25, avgLow: 19, avgHigh: 30, recordLow: 13, recordHigh: 39, rainMm: 2, clearDays: 25, windKmh: 13, humidityPct: 56 },
      { month: "November", short: "Nov", avgTemp: 21, avgLow: 15, avgHigh: 26, recordLow: 8, recordHigh: 34, rainMm: 5, clearDays: 22, windKmh: 12, humidityPct: 59 },
      { month: "December", short: "Dec", avgTemp: 16, avgLow: 11, avgHigh: 21, recordLow: 5, recordHigh: 28, rainMm: 6, clearDays: 20, windKmh: 12, humidityPct: 60 },
    ],
    anomalies: buildAnomalies(4.2, 1.2, 0.78),
    records: [
      { label: "HOTTEST", valueC: "46.4°C", valueF: "115.5°F", date: "14 Jun 2024", icon: "sun" },
      { label: "COLDEST", valueC: "3.5°C", valueF: "38.3°F", date: "11 Jan 2019", icon: "snowflake" },
      { label: "WETTEST", valueC: "39.0 mm", date: "12 Mar 2020", icon: "droplet" },
      { label: "WINDIEST", valueC: "42 km/h", date: "16 Jan 2019", icon: "wind" },
      { label: "SNOWIEST", valueC: "none", date: "never in 11 years", icon: "snow" },
    ],
    radar: { heatIndex: 94, sunshine: 96, moisture: 18, windiness: 48, variability: 52, clearSkies: 95 },
    skyBreakdown: { clear: 274, partlyCloudy: 68, overcast: 15, rainy: 8, snowy: 0 },
    windCompass: [
      { dir: "N", speed: 16, frequency: 28 },
      { dir: "NE", speed: 15, frequency: 22 },
      { dir: "E", speed: 12, frequency: 9 },
      { dir: "SE", speed: 10, frequency: 6 },
      { dir: "S", speed: 11, frequency: 5 },
      { dir: "SW", speed: 14, frequency: 7 },
      { dir: "W", speed: 13, frequency: 8 },
      { dir: "NW", speed: 16, frequency: 15 },
    ],
  },
  {
    id: "berlin",
    name: "Berlin",
    country: "Germany",
    coords: "52.52° N, 13.40° E",
    defaultTheme: "cobalt",
    rank: 26,
    meanTempC: 10.9,
    kpis: [
      {
        id: "avgTemp",
        label: "AVERAGE TEMPERATURE",
        valueC: "10.9°C",
        valueF: "51.6°F",
        numericC: 10.9,
        unitKind: "temp",
        subtitle: "mean of every day · trend by year",
        series: [10.4, 10.6, 11.4, 11.2, 11.3, 10.2, 11.1, 11.3, 11.5, 10.8, 10.9],
        years: YEARS_11,
        icon: "thermometer",
      },
      {
        id: "hottest",
        label: "HOTTEST DAY",
        valueC: "39.8°C",
        valueF: "103.6°F",
        numericC: 39.8,
        unitKind: "temp",
        subtitle: "on 28 Jun 2026",
        series: [34.8, 33.9, 37.5, 38.6, 36.1, 35.4, 38.0, 36.9, 35.7, 36.4, 39.8],
        years: YEARS_11,
        icon: "sun",
      },
      {
        id: "coldest",
        label: "COLDEST NIGHT",
        valueC: "-15.0°C",
        valueF: "5.0°F",
        numericC: -15.0,
        unitKind: "temp",
        subtitle: "on 10 Feb 2021",
        series: [-11.5, -10.8, -13.1, -8.4, -7.2, -15.0, -9.6, -11.2, -10.4, -12.8, -9.9],
        years: YEARS_11,
        icon: "snowflake",
      },
      {
        id: "rain",
        label: "RAIN PER YEAR",
        valueC: "599 mm",
        unitKind: "raw",
        subtitle: "122 rainy days a year",
        series: [580, 745, 420, 540, 560, 610, 485, 690, 635, 620, 599],
        years: YEARS_11,
        icon: "droplet",
      },
      {
        id: "clear",
        label: "CLEAR-SKY DAYS",
        valueC: "47 / yr",
        unitKind: "raw",
        subtitle: "days with cloud cover under 30%",
        series: [42, 39, 58, 51, 53, 44, 52, 46, 48, 45, 49],
        years: YEARS_11,
        icon: "sunrays",
      },
      {
        id: "snow",
        label: "SNOW DAYS",
        valueC: "29 / yr",
        unitKind: "raw",
        subtitle: "days with any snowfall",
        series: [28, 31, 24, 19, 16, 39, 25, 33, 27, 35, 29],
        years: YEARS_11,
        icon: "snow",
      },
    ],
    monthly: [
      { month: "January", short: "Jan", avgTemp: 1, avgLow: -2, avgHigh: 4, recordLow: -14, recordHigh: 15, rainMm: 46, clearDays: 2, windKmh: 17, humidityPct: 84 },
      { month: "February", short: "Feb", avgTemp: 3, avgLow: -1, avgHigh: 6, recordLow: -15, recordHigh: 18, rainMm: 38, clearDays: 3, windKmh: 17, humidityPct: 80 },
      { month: "March", short: "Mar", avgTemp: 5, avgLow: 1, avgHigh: 10, recordLow: -9, recordHigh: 22, rainMm: 41, clearDays: 4, windKmh: 16, humidityPct: 75 },
      { month: "April", short: "Apr", avgTemp: 10, avgLow: 5, avgHigh: 15, recordLow: -4, recordHigh: 29, rainMm: 36, clearDays: 5, windKmh: 14, humidityPct: 68 },
      { month: "May", short: "May", avgTemp: 15, avgLow: 9, avgHigh: 20, recordLow: 1, recordHigh: 32, rainMm: 54, clearDays: 6, windKmh: 13, humidityPct: 66 },
      { month: "June", short: "Jun", avgTemp: 20, avgLow: 13, avgHigh: 25, recordLow: 6, recordHigh: 39.8, rainMm: 66, clearDays: 5, windKmh: 13, humidityPct: 65 },
      { month: "July", short: "Jul", avgTemp: 20, avgLow: 15, avgHigh: 26, recordLow: 9, recordHigh: 38, rainMm: 69, clearDays: 5, windKmh: 12, humidityPct: 67 },
      { month: "August", short: "Aug", avgTemp: 20, avgLow: 14, avgHigh: 26, recordLow: 8, recordHigh: 38, rainMm: 61, clearDays: 6, windKmh: 12, humidityPct: 68 },
      { month: "September", short: "Sep", avgTemp: 16, avgLow: 11, avgHigh: 21, recordLow: 3, recordHigh: 32, rainMm: 47, clearDays: 5, windKmh: 13, humidityPct: 74 },
      { month: "October", short: "Oct", avgTemp: 11, avgLow: 7, avgHigh: 15, recordLow: -2, recordHigh: 26, rainMm: 45, clearDays: 3, windKmh: 15, humidityPct: 80 },
      { month: "November", short: "Nov", avgTemp: 5, avgLow: 2, avgHigh: 8, recordLow: -7, recordHigh: 18, rainMm: 46, clearDays: 2, windKmh: 16, humidityPct: 85 },
      { month: "December", short: "Dec", avgTemp: 3, avgLow: 0, avgHigh: 5, recordLow: -12, recordHigh: 15, rainMm: 50, clearDays: 1, windKmh: 17, humidityPct: 86 },
    ],
    anomalies: buildAnomalies(7.9, 0.85, 1.15),
    records: [
      { label: "HOTTEST", valueC: "39.8°C", valueF: "103.6°F", date: "28 Jun 2026", icon: "sun" },
      { label: "COLDEST", valueC: "-15.0°C", valueF: "5.0°F", date: "10 Feb 2021", icon: "snowflake" },
      { label: "WETTEST", valueC: "108.2 mm", date: "29 Jun 2017", icon: "droplet" },
      { label: "WINDIEST", valueC: "60 km/h", date: "5 Oct 2017", icon: "wind" },
      { label: "SNOWIEST", valueC: "10.7 cm", date: "9 Jan 2025", icon: "snow" },
    ],
    radar: { heatIndex: 48, sunshine: 44, moisture: 74, windiness: 72, variability: 76, clearSkies: 28 },
    skyBreakdown: { clear: 47, partlyCloudy: 94, overcast: 73, rainy: 122, snowy: 29 },
    windCompass: [
      { dir: "N", speed: 13, frequency: 8 },
      { dir: "NE", speed: 12, frequency: 7 },
      { dir: "E", speed: 14, frequency: 11 },
      { dir: "SE", speed: 13, frequency: 9 },
      { dir: "S", speed: 14, frequency: 10 },
      { dir: "SW", speed: 18, frequency: 21 },
      { dir: "W", speed: 19, frequency: 22 },
      { dir: "NW", speed: 16, frequency: 12 },
    ],
  },
  {
    id: "tokyo",
    name: "Tokyo",
    country: "Japan",
    coords: "35.68° N, 139.77° E",
    defaultTheme: "emerald",
    rank: 16,
    meanTempC: 16.2,
    kpis: [
      {
        id: "avgTemp",
        label: "AVERAGE TEMPERATURE",
        valueC: "16.2°C",
        valueF: "61.2°F",
        numericC: 16.2,
        unitKind: "temp",
        subtitle: "mean of every day · trend by year",
        series: [15.7, 15.8, 16.1, 16.0, 16.2, 16.1, 16.3, 16.9, 17.0, 16.7, 16.8],
        years: YEARS_11,
        icon: "thermometer",
      },
      {
        id: "hottest",
        label: "HOTTEST DAY",
        valueC: "39.5°C",
        valueF: "103.1°F",
        numericC: 39.5,
        unitKind: "temp",
        subtitle: "on 23 Jul 2018",
        series: [36.2, 37.1, 39.5, 36.8, 37.2, 36.5, 37.9, 38.4, 39.1, 38.3, 38.6],
        years: YEARS_11,
        icon: "sun",
      },
      {
        id: "coldest",
        label: "COLDEST NIGHT",
        valueC: "-3.8°C",
        valueF: "25.2°F",
        numericC: -3.8,
        unitKind: "temp",
        subtitle: "on 26 Jan 2018",
        series: [-2.4, -2.1, -3.8, -1.9, -1.5, -2.9, -3.2, -2.5, -1.8, -2.2, -2.0],
        years: YEARS_11,
        icon: "snowflake",
      },
      {
        id: "rain",
        label: "RAIN PER YEAR",
        valueC: "1,598 mm",
        unitKind: "raw",
        subtitle: "114 rainy days a year",
        series: [1520, 1680, 1490, 1870, 1590, 1640, 1460, 1510, 1720, 1560, 1598],
        years: YEARS_11,
        icon: "droplet",
      },
      {
        id: "clear",
        label: "CLEAR-SKY DAYS",
        valueC: "136 / yr",
        unitKind: "raw",
        subtitle: "days with cloud cover under 30%",
        series: [130, 134, 141, 128, 133, 138, 142, 139, 135, 137, 136],
        years: YEARS_11,
        icon: "sunrays",
      },
      {
        id: "snow",
        label: "SNOW DAYS",
        valueC: "4 / yr",
        unitKind: "raw",
        subtitle: "days with any snowfall",
        series: [5, 2, 7, 3, 2, 3, 6, 4, 5, 3, 4],
        years: YEARS_11,
        icon: "snow",
      },
    ],
    monthly: [
      { month: "January", short: "Jan", avgTemp: 6, avgLow: 2, avgHigh: 10, recordLow: -3.8, recordHigh: 19, rainMm: 59, clearDays: 17, windKmh: 13, humidityPct: 52 },
      { month: "February", short: "Feb", avgTemp: 7, avgLow: 3, avgHigh: 11, recordLow: -3, recordHigh: 22, rainMm: 66, clearDays: 14, windKmh: 14, humidityPct: 54 },
      { month: "March", short: "Mar", avgTemp: 10, avgLow: 6, avgHigh: 15, recordLow: -1, recordHigh: 25, rainMm: 121, clearDays: 12, windKmh: 15, humidityPct: 60 },
      { month: "April", short: "Apr", avgTemp: 15, avgLow: 11, avgHigh: 19, recordLow: 3, recordHigh: 29, rainMm: 134, clearDays: 11, windKmh: 15, humidityPct: 64 },
      { month: "May", short: "May", avgTemp: 19, avgLow: 15, avgHigh: 24, recordLow: 8, recordHigh: 33, rainMm: 157, clearDays: 10, windKmh: 14, humidityPct: 69 },
      { month: "June", short: "Jun", avgTemp: 23, avgLow: 19, avgHigh: 27, recordLow: 13, recordHigh: 36, rainMm: 173, clearDays: 6, windKmh: 13, humidityPct: 76 },
      { month: "July", short: "Jul", avgTemp: 27, avgLow: 23, avgHigh: 31, recordLow: 17, recordHigh: 39.5, rainMm: 162, clearDays: 8, windKmh: 13, humidityPct: 78 },
      { month: "August", short: "Aug", avgTemp: 28, avgLow: 24, avgHigh: 32, recordLow: 19, recordHigh: 39, rainMm: 165, clearDays: 10, windKmh: 13, humidityPct: 77 },
      { month: "September", short: "Sep", avgTemp: 24, avgLow: 20, avgHigh: 28, recordLow: 14, recordHigh: 36, rainMm: 224, clearDays: 8, windKmh: 13, humidityPct: 75 },
      { month: "October", short: "Oct", avgTemp: 18, avgLow: 15, avgHigh: 22, recordLow: 8, recordHigh: 32, rainMm: 215, clearDays: 10, windKmh: 13, humidityPct: 70 },
      { month: "November", short: "Nov", avgTemp: 13, avgLow: 9, avgHigh: 17, recordLow: 2, recordHigh: 27, rainMm: 94, clearDays: 14, windKmh: 12, humidityPct: 63 },
      { month: "December", short: "Dec", avgTemp: 8, avgLow: 4, avgHigh: 12, recordLow: -2, recordHigh: 22, rainMm: 58, clearDays: 16, windKmh: 13, humidityPct: 55 },
    ],
    anomalies: buildAnomalies(11.3, 1.15, 0.85),
    records: [
      { label: "HOTTEST", valueC: "39.5°C", valueF: "103.1°F", date: "23 Jul 2018", icon: "sun" },
      { label: "COLDEST", valueC: "-3.8°C", valueF: "25.2°F", date: "26 Jan 2018", icon: "snowflake" },
      { label: "WETTEST", valueC: "212.5 mm", date: "12 Oct 2019", icon: "droplet" },
      { label: "WINDIEST", valueC: "78 km/h", date: "9 Sep 2019", icon: "wind" },
      { label: "SNOWIEST", valueC: "23.0 cm", date: "22 Jan 2018", icon: "snow" },
    ],
    radar: { heatIndex: 72, sunshine: 64, moisture: 86, windiness: 68, variability: 65, clearSkies: 56 },
    skyBreakdown: { clear: 136, partlyCloudy: 74, overcast: 37, rainy: 114, snowy: 4 },
    windCompass: [
      { dir: "N", speed: 15, frequency: 19 },
      { dir: "NE", speed: 14, frequency: 16 },
      { dir: "E", speed: 13, frequency: 14 },
      { dir: "SE", speed: 12, frequency: 11 },
      { dir: "S", speed: 16, frequency: 17 },
      { dir: "SW", speed: 14, frequency: 9 },
      { dir: "W", speed: 11, frequency: 5 },
      { dir: "NW", speed: 14, frequency: 9 },
    ],
  },
  {
    id: "reykjavik",
    name: "Reykjavik",
    country: "Iceland",
    coords: "64.15° N, 21.94° W",
    defaultTheme: "violet",
    rank: 31,
    meanTempC: 4.8,
    kpis: [
      {
        id: "avgTemp",
        label: "AVERAGE TEMPERATURE",
        valueC: "4.8°C",
        valueF: "40.6°F",
        numericC: 4.8,
        unitKind: "temp",
        subtitle: "mean of every day · trend by year",
        series: [5.1, 4.9, 4.6, 4.8, 4.5, 4.7, 4.6, 4.9, 5.0, 5.1, 5.2],
        years: YEARS_11,
        icon: "thermometer",
      },
      {
        id: "hottest",
        label: "HOTTEST DAY",
        valueC: "24.8°C",
        valueF: "76.6°F",
        numericC: 24.8,
        unitKind: "temp",
        subtitle: "on 24 Jul 2021",
        series: [21.4, 20.8, 19.6, 22.9, 21.5, 24.8, 22.1, 21.9, 23.0, 22.4, 23.1],
        years: YEARS_11,
        icon: "sun",
      },
      {
        id: "coldest",
        label: "COLDEST NIGHT",
        valueC: "-13.6°C",
        valueF: "7.5°F",
        numericC: -13.6,
        unitKind: "temp",
        subtitle: "on 29 Dec 2022",
        series: [-10.2, -11.4, -12.1, -9.8, -11.9, -12.4, -13.6, -11.8, -10.5, -11.1, -10.6],
        years: YEARS_11,
        icon: "snowflake",
      },
      {
        id: "rain",
        label: "RAIN PER YEAR",
        valueC: "843 mm",
        unitKind: "raw",
        subtitle: "178 rainy days a year",
        series: [890, 810, 920, 805, 860, 795, 830, 855, 875, 820, 843],
        years: YEARS_11,
        icon: "droplet",
      },
      {
        id: "clear",
        label: "CLEAR-SKY DAYS",
        valueC: "34 / yr",
        unitKind: "raw",
        subtitle: "days with cloud cover under 30%",
        series: [31, 35, 28, 36, 33, 39, 34, 32, 35, 37, 34],
        years: YEARS_11,
        icon: "sunrays",
      },
      {
        id: "snow",
        label: "SNOW DAYS",
        valueC: "58 / yr",
        unitKind: "raw",
        subtitle: "days with any snowfall",
        series: [54, 60, 62, 51, 64, 55, 61, 57, 53, 59, 58],
        years: YEARS_11,
        icon: "snow",
      },
    ],
    monthly: [
      { month: "January", short: "Jan", avgTemp: 0, avgLow: -3, avgHigh: 2, recordLow: -13, recordHigh: 10, rainMm: 86, clearDays: 2, windKmh: 24, humidityPct: 79 },
      { month: "February", short: "Feb", avgTemp: 0, avgLow: -3, avgHigh: 3, recordLow: -12, recordHigh: 10, rainMm: 82, clearDays: 2, windKmh: 24, humidityPct: 78 },
      { month: "March", short: "Mar", avgTemp: 1, avgLow: -2, avgHigh: 4, recordLow: -11, recordHigh: 11, rainMm: 79, clearDays: 3, windKmh: 23, humidityPct: 76 },
      { month: "April", short: "Apr", avgTemp: 4, avgLow: 1, avgHigh: 7, recordLow: -8, recordHigh: 14, rainMm: 56, clearDays: 4, windKmh: 20, humidityPct: 74 },
      { month: "May", short: "May", avgTemp: 7, avgLow: 4, avgHigh: 10, recordLow: -3, recordHigh: 18, rainMm: 47, clearDays: 4, windKmh: 18, humidityPct: 73 },
      { month: "June", short: "Jun", avgTemp: 10, avgLow: 7, avgHigh: 13, recordLow: 1, recordHigh: 22, rainMm: 44, clearDays: 4, windKmh: 16, humidityPct: 75 },
      { month: "July", short: "Jul", avgTemp: 12, avgLow: 9, avgHigh: 15, recordLow: 4, recordHigh: 24.8, rainMm: 52, clearDays: 4, windKmh: 15, humidityPct: 77 },
      { month: "August", short: "Aug", avgTemp: 11, avgLow: 8, avgHigh: 14, recordLow: 2, recordHigh: 23, rainMm: 62, clearDays: 4, windKmh: 16, humidityPct: 78 },
      { month: "September", short: "Sep", avgTemp: 8, avgLow: 5, avgHigh: 11, recordLow: -2, recordHigh: 18, rainMm: 74, clearDays: 3, windKmh: 19, humidityPct: 78 },
      { month: "October", short: "Oct", avgTemp: 5, avgLow: 2, avgHigh: 7, recordLow: -7, recordHigh: 14, rainMm: 83, clearDays: 2, windKmh: 21, humidityPct: 79 },
      { month: "November", short: "Nov", avgTemp: 2, avgLow: -1, avgHigh: 4, recordLow: -10, recordHigh: 11, rainMm: 86, clearDays: 2, windKmh: 22, humidityPct: 80 },
      { month: "December", short: "Dec", avgTemp: 0, avgLow: -3, avgHigh: 2, recordLow: -13.6, recordHigh: 10, rainMm: 92, clearDays: 2, windKmh: 24, humidityPct: 80 },
    ],
    anomalies: buildAnomalies(15.4, 0.72, 1.05),
    records: [
      { label: "HOTTEST", valueC: "24.8°C", valueF: "76.6°F", date: "24 Jul 2021", icon: "sun" },
      { label: "COLDEST", valueC: "-13.6°C", valueF: "7.5°F", date: "29 Dec 2022", icon: "snowflake" },
      { label: "WETTEST", valueC: "64.8 mm", date: "14 Nov 2018", icon: "droplet" },
      { label: "WINDIEST", valueC: "96 km/h", date: "14 Feb 2020", icon: "wind" },
      { label: "SNOWIEST", valueC: "31.2 cm", date: "26 Feb 2017", icon: "snow" },
    ],
    radar: { heatIndex: 22, sunshine: 29, moisture: 84, windiness: 92, variability: 58, clearSkies: 21 },
    skyBreakdown: { clear: 34, partlyCloudy: 55, overcast: 40, rainy: 178, snowy: 58 },
    windCompass: [
      { dir: "N", speed: 20, frequency: 14 },
      { dir: "NE", speed: 19, frequency: 13 },
      { dir: "E", speed: 25, frequency: 24 },
      { dir: "SE", speed: 24, frequency: 17 },
      { dir: "S", speed: 19, frequency: 11 },
      { dir: "SW", speed: 21, frequency: 10 },
      { dir: "W", speed: 17, frequency: 6 },
      { dir: "NW", speed: 18, frequency: 5 },
    ],
  },
  {
    id: "singapore",
    name: "Singapore",
    country: "Singapore",
    coords: "1.35° N, 103.82° E",
    defaultTheme: "rose",
    rank: 2,
    meanTempC: 27.6,
    kpis: [
      {
        id: "avgTemp",
        label: "AVERAGE TEMPERATURE",
        valueC: "27.6°C",
        valueF: "81.7°F",
        numericC: 27.6,
        unitKind: "temp",
        subtitle: "mean of every day · trend by year",
        series: [27.5, 27.3, 27.4, 27.8, 27.6, 27.4, 27.5, 27.9, 28.1, 27.8, 27.9],
        years: YEARS_11,
        icon: "thermometer",
      },
      {
        id: "hottest",
        label: "HOTTEST DAY",
        valueC: "37.0°C",
        valueF: "98.6°F",
        numericC: 37.0,
        unitKind: "temp",
        subtitle: "on 13 May 2023",
        series: [36.4, 35.8, 35.9, 36.6, 36.1, 35.7, 36.3, 37.0, 36.8, 36.5, 36.7],
        years: YEARS_11,
        icon: "sun",
      },
      {
        id: "coldest",
        label: "COLDEST NIGHT",
        valueC: "21.1°C",
        valueF: "70.0°F",
        numericC: 21.1,
        unitKind: "temp",
        subtitle: "on 14 Jan 2018",
        series: [22.0, 21.8, 21.1, 22.1, 21.9, 21.4, 21.7, 22.2, 22.4, 22.0, 22.1],
        years: YEARS_11,
        icon: "snowflake",
      },
      {
        id: "rain",
        label: "RAIN PER YEAR",
        valueC: "2,166 mm",
        unitKind: "raw",
        subtitle: "171 rainy days a year",
        series: [2040, 2180, 2110, 1920, 2280, 2410, 2260, 2140, 2090, 2195, 2166],
        years: YEARS_11,
        icon: "droplet",
      },
      {
        id: "clear",
        label: "CLEAR-SKY DAYS",
        valueC: "52 / yr",
        unitKind: "raw",
        subtitle: "days with cloud cover under 30%",
        series: [48, 51, 49, 58, 46, 44, 50, 54, 57, 53, 52],
        years: YEARS_11,
        icon: "sunrays",
      },
      {
        id: "snow",
        label: "SNOW DAYS",
        valueC: "0 / yr",
        unitKind: "raw",
        subtitle: "equatorial climate · never snows",
        series: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        years: YEARS_11,
        icon: "snow",
      },
    ],
    monthly: [
      { month: "January", short: "Jan", avgTemp: 27, avgLow: 24, avgHigh: 31, recordLow: 21.1, recordHigh: 35, rainMm: 222, clearDays: 4, windKmh: 12, humidityPct: 84 },
      { month: "February", short: "Feb", avgTemp: 27, avgLow: 24, avgHigh: 32, recordLow: 22, recordHigh: 36, rainMm: 112, clearDays: 6, windKmh: 12, humidityPct: 80 },
      { month: "March", short: "Mar", avgTemp: 28, avgLow: 25, avgHigh: 32, recordLow: 22, recordHigh: 36, rainMm: 158, clearDays: 5, windKmh: 10, humidityPct: 81 },
      { month: "April", short: "Apr", avgTemp: 28, avgLow: 25, avgHigh: 32, recordLow: 22, recordHigh: 36, rainMm: 165, clearDays: 4, windKmh: 8, humidityPct: 83 },
      { month: "May", short: "May", avgTemp: 29, avgLow: 26, avgHigh: 32, recordLow: 23, recordHigh: 37, rainMm: 171, clearDays: 4, windKmh: 8, humidityPct: 82 },
      { month: "June", short: "Jun", avgTemp: 28, avgLow: 25, avgHigh: 32, recordLow: 22, recordHigh: 36, rainMm: 145, clearDays: 5, windKmh: 9, humidityPct: 81 },
      { month: "July", short: "Jul", avgTemp: 28, avgLow: 25, avgHigh: 31, recordLow: 22, recordHigh: 35, rainMm: 146, clearDays: 5, windKmh: 10, humidityPct: 81 },
      { month: "August", short: "Aug", avgTemp: 28, avgLow: 25, avgHigh: 31, recordLow: 22, recordHigh: 35, rainMm: 154, clearDays: 5, windKmh: 10, humidityPct: 81 },
      { month: "September", short: "Sep", avgTemp: 28, avgLow: 25, avgHigh: 31, recordLow: 22, recordHigh: 35, rainMm: 152, clearDays: 4, windKmh: 9, humidityPct: 82 },
      { month: "October", short: "Oct", avgTemp: 28, avgLow: 25, avgHigh: 32, recordLow: 22, recordHigh: 36, rainMm: 184, clearDays: 4, windKmh: 8, humidityPct: 83 },
      { month: "November", short: "Nov", avgTemp: 27, avgLow: 24, avgHigh: 31, recordLow: 22, recordHigh: 35, rainMm: 248, clearDays: 3, windKmh: 8, humidityPct: 86 },
      { month: "December", short: "Dec", avgTemp: 27, avgLow: 24, avgHigh: 30, recordLow: 21.5, recordHigh: 34, rainMm: 309, clearDays: 3, windKmh: 10, humidityPct: 87 },
    ],
    anomalies: buildAnomalies(19.1, 0.9, 0.55),
    records: [
      { label: "HOTTEST", valueC: "37.0°C", valueF: "98.6°F", date: "13 May 2023", icon: "sun" },
      { label: "COLDEST", valueC: "21.1°C", valueF: "70.0°F", date: "14 Jan 2018", icon: "snowflake" },
      { label: "WETTEST", valueC: "210.6 mm", date: "2 Jan 2021", icon: "droplet" },
      { label: "WINDIEST", valueC: "51 km/h", date: "17 Sep 2024", icon: "wind" },
      { label: "SNOWIEST", valueC: "none", date: "equatorial zone", icon: "snow" },
    ],
    radar: { heatIndex: 91, sunshine: 60, moisture: 96, windiness: 38, variability: 18, clearSkies: 32 },
    skyBreakdown: { clear: 52, partlyCloudy: 95, overcast: 47, rainy: 171, snowy: 0 },
    windCompass: [
      { dir: "N", speed: 12, frequency: 18 },
      { dir: "NE", speed: 13, frequency: 24 },
      { dir: "E", speed: 10, frequency: 10 },
      { dir: "SE", speed: 11, frequency: 14 },
      { dir: "S", speed: 12, frequency: 16 },
      { dir: "SW", speed: 11, frequency: 9 },
      { dir: "W", speed: 8, frequency: 4 },
      { dir: "NW", speed: 9, frequency: 5 },
    ],
  },
];

export function formatTemp(c: number, unit: "C" | "F", decimals = 1): string {
  const val = unit === "C" ? c : c * 1.8 + 32;
  return `${val.toFixed(decimals)}°${unit}`;
}

export function formatTempShort(c: number, unit: "C" | "F"): string {
  const val = unit === "C" ? c : c * 1.8 + 32;
  return `${Math.round(val)}`;
}

// Smooth temperature spectrum color matching the screenshots (blue -> cyan -> mint -> yellow -> orange -> coral)
export function tempToSpectrumColor(tempC: number): string {
  if (tempC <= 0) return "#5eb8ef";
  if (tempC <= 5) return "#6ecde0";
  if (tempC <= 10) return "#79dfbf";
  if (tempC <= 15) return "#a8e68c";
  if (tempC <= 20) return "#f7df6d";
  if (tempC <= 24) return "#f9bc57";
  if (tempC <= 28) return "#f99949";
  return "#f57649";
}
