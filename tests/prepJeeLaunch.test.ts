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

describe("PrepJee live release", () => {
  test("uses the newly announced live PrepJee destination", () => {
    expect(PREPJEE_URL).toBe("https://prepjeemocks.vercel.app/");
  });

  test("is open after the owner announces its return", () => {
    expect(PREPJEE_MANUALLY_LAUNCHED).toBe(true);
    expect(isPrepJeeLive()).toBe(true);
    expect(isPrepJeeLive(false)).toBe(false);
  });
});