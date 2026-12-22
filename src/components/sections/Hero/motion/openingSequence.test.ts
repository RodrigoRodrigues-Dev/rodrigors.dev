import { describe, expect, it } from "vitest";

import { openingGroupDelay, openingGroupDuration } from "./openingSequence";

describe("Hero opening copy timing", () => {
  it("matches the Dante strike schedule", () => {
    expect(openingGroupDuration(false)).toBe(400);
    expect(openingGroupDelay(0, false, true)).toBe(45);
    expect(openingGroupDelay(5, false, true)).toBe(45 + 5 * 60);
  });

  it("matches the Vergil strike schedule", () => {
    expect(openingGroupDuration(true)).toBe(182);
    expect(openingGroupDelay(3, true, false)).toBe(60);
  });
});
