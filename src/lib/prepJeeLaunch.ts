export const PREPJEE_URL = "https://prepjeetests.vercel.app/";
export const PREPJEE_MANUALLY_LAUNCHED = false;

// Nov 8, 2026 in India Standard Time (UTC+05:30), represented as UTC instants.
export const DIWALI_GREETING_START = Date.UTC(2026, 10, 7, 18, 0, 0);
export const DIWALI_GREETING_END = Date.UTC(2026, 10, 8, 6, 0, 0);

export const isDiwaliGreetingActive = (nowMs: number): boolean =>
  nowMs >= DIWALI_GREETING_START && nowMs < DIWALI_GREETING_END;

export const isPrepJeeLive = (manuallyLaunched = PREPJEE_MANUALLY_LAUNCHED): boolean =>
  manuallyLaunched;