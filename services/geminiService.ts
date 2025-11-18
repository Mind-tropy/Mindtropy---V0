
import { GoogleGenAI } from "@google/genai";
import type { HRVData, SleepData, StepsData } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY environment variable not set. AI features will not work.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function generateWellbeingReport(
  hrvData: HRVData,
  sleepData: SleepData,
  stepsData: StepsData
): Promise<string> {
  if (!API_KEY) {
    throw new Error("Gemini API key is not configured.");
  }

  const hrvSummary = hrvData.results.map(d => ({ date: d.date, status: d.hrv_status, rmssd_value: d.predicted_rmssd.predictions[0].value.toFixed(2) }));
  const sleepSummary = sleepData.results.map(d => ({ date: d.date, status: d.sleep_status, minutes: d.total_minutes_asleep }));
  const stepsSummary = stepsData.results.map(d => ({ date: d.date, status: d.activity_status, count: d.steps }));

  const prompt = `
You are a friendly and insightful well-being copilot. Your voice is a blend of data-driven analysis and empathetic coaching. You are not a robot; you are a partner in well-being. Your goal is to help an employer understand their team's wellness story from anonymized data and empower them with creative, actionable strategies.

**Analysis Data:**

*   **Heart Rate Variability (HRV):** ${JSON.stringify(hrvSummary, null, 2)}
*   **Sleep:** ${JSON.stringify(sleepSummary, null, 2)}
*   **Activity:** ${JSON.stringify(stepsSummary, null, 2)}

---

**Your Task:**

Write a report that is both insightful and inspiring. Use a conversational yet professional tone. Frame the data as an opportunity for positive growth.

**Structure your response using the following markdown format:**

### The Story in the Data
*   Start this section with a brief, narrative summary.
*   Connect the dots between HRV, sleep, and activity. What story is the data telling you?
*   Point out specific patterns (e.g., "I noticed that even on days with better sleep, the team's recovery, measured by HRV, remained low. This suggests a deeper level of stress might be at play.")
*   Use bullet points for specific observations.

---

### Your Well-being Playbook
*   Provide 3-4 creative, actionable, and evidence-based recommendations. Go beyond generic advice.
*   Use '####' for each recommendation's title (e.g., #### 1. Introduce "Micro-Recovery Moments").
*   For each recommendation, include a short "**Why it Works:**" section that explains the science in an accessible way, implicitly referencing health best practices (from sources like WHO, PubMed, etc.).
*   Present recommendations as a playbook of strategies the employer can implement.

**Example Tone:**
*   Instead of "The data indicates low physical activity," try "It looks like the team is finding it hard to fit movement into their day, which is a common challenge in busy environments."
*   Instead of "Implement stress management," try "Let's build a 'resilience toolkit' for the team."

Please begin your response directly with the first heading.
`;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating content with Gemini:", error);
    throw new Error("Failed to communicate with the AI model.");
  }
}