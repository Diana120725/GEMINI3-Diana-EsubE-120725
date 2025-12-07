import { ChartDataPoint, TimelineEvent, FutureUpgrade } from './types';

// Page 1: Key Stats
export const KEY_STATS = [
  { label: 'Users', value: 753, color: 'text-[var(--theme-accent)]' },
  { label: 'Applications', value: 4225, color: 'text-[var(--theme-accent)]' },
  { label: 'E-sub Proportion', value: 43, suffix: '%', color: 'text-[var(--theme-accent)]' },
];

// Page 1: Timeline
export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    year: '2022',
    title: 'Service Launch',
    description: 'Launched Class II and Class III E-sub services.',
    completed: true,
  },
  {
    year: '2023',
    title: 'Offline Mode',
    description: 'Introduced offline application mode for better accessibility.',
    completed: true,
  },
  {
    year: '2024',
    title: 'System Upgrade',
    description: 'Comprehensive upgrade of the review process and user interface.',
    completed: true,
  },
  {
    year: '2025',
    title: 'Expansion',
    description: 'Extend to Class I registrations and introduce smart application mode.',
    completed: false,
  },
];

// Page 1: Future Upgrades
export const FUTURE_UPGRADES: FutureUpgrade[] = [
  {
    date: 'January 1, 2025',
    description: 'Supplemental documents will not require original copies and accompanying cover letters.',
    isImportant: false,
  },
  {
    date: 'July 1, 2025',
    description: 'Electronic submission will become mandatory for certain Class II and Class III applications.',
    isImportant: true,
  },
];

// Page 2: Charts
// Chart 1: E-sub vs Paper Comparison
export const SUBMISSION_MODE_DATA: ChartDataPoint[] = [
  { name: 'Change', Esubmission: 1322, Paper: 1928 },
  { name: 'New', Esubmission: 1160, Paper: 4146 },
  { name: 'Extend', Esubmission: 1211, Paper: 3282 },
];

// Chart 2: Annual Caseload Growth - Updated with 2025 data
export const ANNUAL_GROWTH_DATA: ChartDataPoint[] = [
  { name: '2022', Cases: 709 },
  { name: '2023', Cases: 1434 },
  { name: '2024', Cases: 2082 },
  { name: '2025', Cases: 2415 },
];

// Chart 3: Distribution (Donut)
export const DISTRIBUTION_DATA = [
  { name: 'New', value: 39.17 }, 
  { name: 'Change', value: 32.00 },
  { name: 'Extend', value: 28.83 },
];

// Chart 4: Quarterly Trends (Mock data generated to fit the trend)
export const QUARTERLY_TREND_DATA: ChartDataPoint[] = [
  { name: 'Q1 22', New: 20, Change: 30, Extend: 10 },
  { name: 'Q2 22', New: 40, Change: 50, Extend: 20 },
  { name: 'Q3 22', New: 60, Change: 70, Extend: 40 },
  { name: 'Q4 22', New: 80, Change: 90, Extend: 60 },
  { name: 'Q1 23', New: 100, Change: 110, Extend: 80 },
  { name: 'Q2 23', New: 120, Change: 130, Extend: 100 },
  { name: 'Q3 23', New: 140, Change: 150, Extend: 120 },
  { name: 'Q4 23', New: 160, Change: 170, Extend: 140 },
  { name: 'Q1 24', New: 180, Change: 190, Extend: 160 },
  { name: 'Q2 24', New: 200, Change: 210, Extend: 180 },
  { name: 'Q3 24', New: 220, Change: 230, Extend: 200 },
  { name: 'Q4 24', New: 250, Change: 260, Extend: 220 },
];

// 20 Flower Themes
export const FLOWER_THEMES = [
  { name: 'Blue Iris', primary: '#1e3a8a', secondary: '#1d4ed8', accent: '#facc15', light: '#eff6ff' },
  { name: 'Red Rose', primary: '#881337', secondary: '#be123c', accent: '#fbbf24', light: '#fff1f2' },
  { name: 'Pink Lily', primary: '#831843', secondary: '#db2777', accent: '#fde047', light: '#fdf2f8' },
  { name: 'Orange Tulip', primary: '#7c2d12', secondary: '#ea580c', accent: '#fde047', light: '#fff7ed' },
  { name: 'Purple Orchid', primary: '#4c1d95', secondary: '#7c3aed', accent: '#a78bfa', light: '#f5f3ff' },
  { name: 'Yellow Sunflower', primary: '#713f12', secondary: '#ca8a04', accent: '#fef08a', light: '#fefce8' },
  { name: 'White Daisy', primary: '#0f172a', secondary: '#334155', accent: '#facc15', light: '#f8fafc' }, // Slate with yellow center
  { name: 'Cherry Blossom', primary: '#9d174d', secondary: '#ec4899', accent: '#fbcfe8', light: '#fff1f2' },
  { name: 'Lavender', primary: '#5b21b6', secondary: '#8b5cf6', accent: '#ddd6fe', light: '#f5f3ff' },
  { name: 'Jasmine', primary: '#14532d', secondary: '#16a34a', accent: '#fef08a', light: '#f0fdf4' },
  { name: 'Hibiscus', primary: '#9f1239', secondary: '#fb7185', accent: '#fde047', light: '#fff1f2' },
  { name: 'Lotus', primary: '#064e3b', secondary: '#10b981', accent: '#f9a8d4', light: '#ecfdf5' },
  { name: 'Violet', primary: '#2e1065', secondary: '#6d28d9', accent: '#fde047', light: '#f5f3ff' },
  { name: 'Marigold', primary: '#c2410c', secondary: '#f97316', accent: '#fde047', light: '#fff7ed' },
  { name: 'Peony', primary: '#be185d', secondary: '#f472b6', accent: '#fce7f3', light: '#fdf2f8' },
  { name: 'Daffodil', primary: '#854d0e', secondary: '#eab308', accent: '#fef08a', light: '#fefce8' },
  { name: 'Carnation', primary: '#be123c', secondary: '#fb7185', accent: '#fecdd3', light: '#fff1f2' },
  { name: 'Black Poppy', primary: '#18181b', secondary: '#ef4444', accent: '#4ade80', light: '#fafafa' },
  { name: 'Magnolia', primary: '#374151', secondary: '#9ca3af', accent: '#f9a8d4', light: '#f9fafb' },
  { name: 'Chrysanthemum', primary: '#a16207', secondary: '#d97706', accent: '#fcd34d', light: '#fffbeb' },
];