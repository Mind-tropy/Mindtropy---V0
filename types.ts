export type PeriodType = 'daily' | 'weekly' | 'monthly';

export interface HRVResult {
  average_heart_rate: number;
  date: string;
  hrv_status: "Low HRV" | "Optimal HRV" | "High HRV";
  predicted_rmssd: {
    predictions: [{
      value: number;
    }];
  };
  sleep_minutes: number;
  steps: number;
}

export interface HRVData {
  results: HRVResult[];
}

export interface SleepResult {
  date: string;
  sleep_status: "Good Sleep" | "Poor Sleep" | "Fair Sleep";
  total_minutes_asleep: number;
}

export interface SleepData {
  results: SleepResult[];
}

export interface StepsResult {
  activity_status: "Active" | "Sedentary" | "Lightly Active";
  date: string;
  steps: number;
}

export interface StepsData {
  results: StepsResult[];
}