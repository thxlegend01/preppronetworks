export const PREPJEE_URL = "https://prepjeetests.vercel.app/";
export const PREPJEE_MANUALLY_LAUNCHED = false;

// December 2, 2026 at 8:00 PM IST.
export const PREPJEE_COMEBACK_AT = Date.UTC(2026, 11, 2, 14, 30, 0);

export type PrepJeeCountdown = {
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
};

export const getPrepJeeCountdown = (nowMs: number): PrepJeeCountdown => {
  const remainingMs = Math.max(0, PREPJEE_COMEBACK_AT - nowMs);
  const totalSeconds = Math.ceil(remainingMs / 1000);

  return {
    hours: Math.floor(totalSeconds / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    isComplete: remainingMs === 0,
  };
};

// Nov 8, 2026 in India Standard Time (UTC+05:30), represented as UTC instants.
export const DIWALI_GREETING_START = Date.UTC(2026, 10, 7, 18, 0, 0);
export const DIWALI_GREETING_END = Date.UTC(2026, 10, 8, 6, 0, 0);

export const isDiwaliGreetingActive = (nowMs: number): boolean =>
  nowMs >= DIWALI_GREETING_START && nowMs < DIWALI_GREETING_END;

export const isPrepJeeLive = (manuallyLaunched = PREPJEE_MANUALLY_LAUNCHED): boolean =>
  manuallyLaunched;