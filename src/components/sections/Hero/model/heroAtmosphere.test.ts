import { describe, expect, it } from "vitest";

import { impactOpacity } from "./heroAtmosphere";

describe("Hero atmospheric lighting", () => {
  it("keeps both pulses off at rest and before the attack", () => {
    for (const theme of ["dante", "vergil"] as const)
      for (const t of [-1, 0, 0.24, 1, 2, Number.NaN])
        expect(impactOpacity(theme, t)).toBe(0);
  });
  it("peaks during the Yamato cut independently from the ambient light", () => {
    expect(impactOpacity("vergil", 0.325)).toBeCloseTo(0.55 * 0.9 ** 1.55);
    expect(impactOpacity("vergil", 0.8)).toBeLessThan(
      impactOpacity("vergil", 0.325),
    );
  });
  it("preserves the existing Dante timing", () => {
    expect(impactOpacity("dante", 0.425)).toBe(0);
    expect(impactOpacity("dante", 0.471)).toBeCloseTo(0.92 ** 1.55);
  });
});
