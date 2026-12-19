import { describe, expect, it } from "vitest";

import { availabilityLabel } from "./availability";

describe("availabilityLabel", () => {
  it("maps open and selective to the approved copy", () => {
    expect(availabilityLabel("open")).toBe("Aberto a novas oportunidades");
    expect(availabilityLabel("selective")).toBe(
      "Aberto a propostas específicas",
    );
  });

  it("returns no label when availability is closed or missing", () => {
    expect(availabilityLabel("closed")).toBeNull();
    expect(availabilityLabel(null)).toBeNull();
    expect(availabilityLabel(undefined)).toBeNull();
  });
});
