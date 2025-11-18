import type { HRVData, SleepData, StepsData, PeriodType } from '../types';

const HRV_API_URL = 'https://backend-165170558637.us-central1.run.app/predict_hrv_status';
const SLEEP_API_URL = 'https://backend-165170558637.us-central1.run.app/sleep_analysis';
const STEPS_API_URL = 'https://backend-165170558637.us-central1.run.app/steps_analysis';

async function fetchData<T>(url: string, period: PeriodType, date: string): Promise<T> {
  const payload = {
    period_type: period,
    date: date,
  };

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      // Try to get more specific error from response body
      const errorBody = await response.text();
      console.error(`API Error: ${response.status} ${response.statusText}`, errorBody);
      throw new Error(`Request failed with status ${response.status}.`);
    }

    return await response.json() as T;
  } catch (error) {
    console.error(`Failed to fetch from ${url}:`, error);
    if (error instanceof TypeError) { // Often indicates a network error or CORS issue
        throw new Error('Failed to fetch data. This might be a network issue or a Cross-Origin (CORS) configuration problem on the server.');
    }
    // Re-throw other errors to be caught by the caller
    throw error;
  }
}

export const fetchHRVData = (period: PeriodType, date: string): Promise<HRVData> => {
  return fetchData<HRVData>(HRV_API_URL, period, date);
};

export const fetchSleepData = (period: PeriodType, date: string): Promise<SleepData> => {
  return fetchData<SleepData>(SLEEP_API_URL, period, date);
};

export const fetchStepsData = (period: PeriodType, date: string): Promise<StepsData> => {
  return fetchData<StepsData>(STEPS_API_URL, period, date);
};