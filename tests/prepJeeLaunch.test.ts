import { describe, expect, test } from "bun:test";
import {
  DIWALI_GREETING_END,
  DIWALI_GREETING_START,
  isDiwaliGreetingActive,
  isPrepJeeLive,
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