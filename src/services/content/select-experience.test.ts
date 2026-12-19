import { describe, expect, it } from "vitest";

import { experienceFixture } from "./samples";
import {
  employmentLine,
  selectExperience,
  summaryContext,
  summaryLabel,
} from "./select-experience";

const today = "2026-12-16";

describe("selectExperience", () => {
  it("uses the only active role", () => {
    const active = experienceFixture({ id: "current", endDate: null });
    const previous = experienceFixture({
      id: "previous",
      endDate: "2025-12-31",
      isPrimary: false,
    });

    expect(selectExperience([previous, active], today)).toEqual({
      experience: active,
      showHeroLine: true,
    });
  });

  it("prefers the single primary role when two are active", () => {
    const primary = experienceFixture({ id: "primary", isPrimary: true });
    const other = experienceFixture({
      id: "other",
      isPrimary: false,
      startDate: "2026-08-01",
    });

    expect(selectExperience([other, primary], today).experience?.id).toBe(
      "primary",
    );
  });

  it("uses the latest start when more than one active role is primary", () => {
    const older = experienceFixture({
      id: "b",
      isPrimary: true,
      startDate: "2024-01-01",
    });
    const newer = experienceFixture({
      id: "a",
      isPrimary: true,
      startDate: "2026-06-01",
    });

    expect(selectExperience([older, newer], today).experience?.id).toBe("a");
  });

  it("hides the hero line and keeps the last closed role", () => {
    const older = experienceFixture({
      id: "old",
      startDate: "2023-01-01",
      endDate: "2024-01-31",
      isPrimary: false,
    });
    const newer = experienceFixture({
      id: "new",
      startDate: "2024-02-01",
      endDate: "2025-11-30",
      isPrimary: false,
    });

    expect(selectExperience([older, newer], today)).toEqual({
      experience: newer,
      showHeroLine: false,
    });
  });

  it("ignores a future role and an invalid period", () => {
    const future = experienceFixture({
      id: "future",
      startDate: "2027-01-01",
    });
    const invalid = experienceFixture({
      id: "invalid",
      startDate: "2026-08-01",
      endDate: "2026-01-01",
    });

    expect(selectExperience([future, invalid], today)).toEqual({
      experience: null,
      showHeroLine: false,
    });
  });

  it("allows freelance work without a company", () => {
    const freelance = experienceFixture({
      id: "freelance",
      company: null,
      employmentType: "freelance",
      shortPosition: "Desenvolvedor Front-end freelancer",
    });

    expect(employmentLine(freelance)).toBe(
      "Desenvolvedor Front-end freelancer",
    );
  });

  it("formats the summary from the same role", () => {
    const current = experienceFixture({ id: "current" });

    expect(employmentLine(current)).toBe("Front-end Júnior na eCatálogos");
    expect(summaryContext(current, today)).toBe(
      "Front-end Jr. · desde mai/2026",
    );
  });

  it("keeps a role active when the end date is still in the future", () => {
    const ending = experienceFixture({
      id: "ending",
      endDate: "2026-12-31",
    });

    expect(selectExperience([ending], today)).toEqual({
      experience: ending,
      showHeroLine: true,
    });
    expect(summaryContext(ending, today)).toBe(
      "Front-end Jr. · desde mai/2026",
    );
  });

  it("returns no role when the history is empty", () => {
    expect(selectExperience([], today)).toEqual({
      experience: null,
      showHeroLine: false,
    });
  });

  it("labels the summary from the selection without treating a closed role as current", () => {
    const current = experienceFixture({ id: "current" });
    const closed = experienceFixture({
      id: "closed",
      startDate: "2024-02-01",
      endDate: "2025-11-30",
    });

    expect(summaryLabel({ experience: current, showHeroLine: true })).toBe(
      "Em produção",
    );
    expect(summaryLabel({ experience: closed, showHeroLine: false })).toBe(
      "Última experiência",
    );
    expect(summaryLabel({ experience: null, showHeroLine: false })).toBeNull();
    expect(summaryContext(closed, today)).toBe(
      "Front-end Jr. · fev/2024 – nov/2025",
    );
  });
});
