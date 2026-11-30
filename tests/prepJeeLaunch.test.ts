import { describe, expect, test } from "bun:test";
import {
  DIWALI_GREETING_END,
  DIWALI_GREETING_START,
  getPrepJeeCountdown,
  isDiwaliGreetingActive,
  isPrepJeeLive,
  PREPJEE_COMEBACK_AT,
  PREPJEE_MANUALLY_LAUNCHED,
  PREPJEE_URL,
} from "../src/lib/prepJeeLaunch";

describe("Diwali greeting schedule", () => {
  test("starts at midnight IST on November 8, 2026", () => {
    expect(DIWALI_GREETING_START).toBe(Date.UTC(2026, 10, 7, 18, 0, 0));
    expect(isDiwaliGreetingActive(DIWALI_GREETING_START)).toBe(true);
  });

  test("ends at noon IST on November 8, 2026", () => {
    expect(DIWALI_GREETING_END).toBe(Date.UTC(2026, 10, 8, 6, 0, 0));
    expect(isDiwaliGreetingActive(DIWALI_GREETING_END - 1)).toBe(true);
    expect(isDiwaliGreetingActive(DIWALI_GREETING_END)).toBe(false);
  });
});

describe("PrepJee manual launch gate", () => {
  test("uses the requested PrepJee destination", () => {
    expect(PREPJEE_URL).toBe("https://prepjeetests.vercel.app/");
  });

  test("remains locked by default until explicitly released", () => {
    expect(PREPJEE_MANUALLY_LAUNCHED).toBe(false);
    expect(isPrepJeeLive()).toBe(false);
    expect(isPrepJeeLive(false)).toBe(false);
    expect(isPrepJeeLive(true)).toBe(true);
  });
});

describe("PrepJee comeback countdown", () => {
  test("targets December 2, 2026 at 8:00 PM IST", () => {
    expect(PREPJEE_COMEBACK_AT).toBe(Date.UTC(2026, 11, 2, 14, 30, 0));
  });

  test("shows hours, minutes, and seconds until the target", () => {
    const now = PREPJEE_COMEBACK_AT - (2 * 60 * 60 + 3 * 60 + 4) * 1000;
    expect(getPrepJeeCountdown(now)).toEqual({
      hours: 2,
      minutes: 3,
      seconds: 4,
      isComplete: false,
    });
  });

  test("reaches zero without automatically unlocking PrepJee", () => {
    expect(getPrepJeeCountdown(PREPJEE_COMEBACK_AT)).toEqual({
      hours: 0,
      minutes: 0,
      seconds: 0,
      isComplete: true,
    });
    expect(isPrepJeeLive()).toBe(false);
  });
});