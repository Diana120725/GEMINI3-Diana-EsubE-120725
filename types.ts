export interface Metric {
  label: string;
  value: number;
  suffix?: string;
  color: string;
}

export interface ChartDataPoint {
  name: string;
  [key: string]: string | number;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  completed: boolean;
}

export interface FutureUpgrade {
  date: string;
  description: string;
  isImportant: boolean;
}
