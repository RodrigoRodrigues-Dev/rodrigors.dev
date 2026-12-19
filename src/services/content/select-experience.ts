import type { Experience, IsoDate } from "@/types/content";

import { formatMonthYear, normalizeDate } from "./dates";

export type ExperienceSelection = {
  experience: Experience | null;
  showHeroLine: boolean;
};

type DatedExperience = {
  experience: Experience;
  start: IsoDate;
  end: IsoDate | null;
};

function dated(experience: Experience): DatedExperience | null {
  const start = normalizeDate(experience.startDate, "start");

  if (!start) {
    return null;
  }

  if (experience.endDate === null) {
    return { experience, start, end: null };
  }

  const end = normalizeDate(experience.endDate, "end");

  if (!end || end < start) {
    return null;
  }

  return { experience, start, end };
}

function byRecentStart(left: DatedExperience, right: DatedExperience): number {
  if (left.start !== right.start) {
    return right.start.localeCompare(left.start);
  }

  return left.experience.id.localeCompare(right.experience.id);
}

export function selectExperience(
  experiences: Experience[],
  today: IsoDate,
): ExperienceSelection {
  const visible = experiences
    .map(dated)
    .filter((experience): experience is DatedExperience => experience !== null)
    .filter((experience) => experience.start <= today);

  const active = visible.filter(
    (experience) => experience.end === null || experience.end >= today,
  );

  if (active.length === 1) {
    return { experience: active[0].experience, showHeroLine: true };
  }

  if (active.length > 1) {
    const primaries = active.filter((item) => item.experience.isPrimary);
    const chosen =
      primaries.length === 1
        ? primaries[0]
        : [...active].sort(byRecentStart)[0];

    return { experience: chosen.experience, showHeroLine: true };
  }

  const closed = visible.filter(
    (experience) => experience.end !== null && experience.end < today,
  );

  if (closed.length === 0) {
    return { experience: null, showHeroLine: false };
  }

  const latest = [...closed].sort((left, right) => {
    if (left.end !== right.end) {
      return (right.end ?? "").localeCompare(left.end ?? "");
    }

    return left.experience.id.localeCompare(right.experience.id);
  })[0];

  return { experience: latest.experience, showHeroLine: false };
}

export function employmentLine(experience: Experience): string {
  const role = experience.shortPosition ?? experience.position;

  if (!experience.company) {
    return role;
  }

  return `${role} na ${experience.company}`;
}

export function summaryLabel(
  selection: ExperienceSelection,
): "Em produção" | "Última experiência" | null {
  if (!selection.experience) {
    return null;
  }

  return selection.showHeroLine ? "Em produção" : "Última experiência";
}

export function summaryContext(experience: Experience, today: IsoDate): string {
  const role =
    experience.compactPosition ??
    experience.shortPosition ??
    experience.position;
  const start = normalizeDate(experience.startDate, "start");
  const end =
    experience.endDate === null
      ? null
      : normalizeDate(experience.endDate, "end");
  const period =
    end === null || (end !== null && end >= today)
      ? `desde ${formatMonthYear(start ?? experience.startDate)}`
      : `${formatMonthYear(start ?? experience.startDate)} – ${formatMonthYear(end)}`;

  return `${role} · ${period}`;
}
