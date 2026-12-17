import type { IsoDate } from "@/types/content";

const DATE = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/;

export function todayInSaoPaulo(now: Date = new Date()): IsoDate {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function normalizeDate(
  value: string,
  bound: "start" | "end",
): IsoDate | null {
  const match = DATE.exec(value);

  if (!match) {
    return null;
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = match[3] ? Number(match[3]) : null;

  if (month < 1 || month > 12) {
    return null;
  }

  const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const resolvedDay = day ?? (bound === "start" ? 1 : lastDay);

  if (resolvedDay < 1 || resolvedDay > lastDay) {
    return null;
  }

  return `${match[1]}-${match[2]}-${String(resolvedDay).padStart(2, "0")}`;
}

export function formatMonthYear(value: IsoDate): string {
  const date = normalizeDate(value, "start");

  if (!date) {
    return value;
  }

  const [year, month, day] = date.split("-").map(Number);
  const formatted = new Intl.DateTimeFormat("pt-BR", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));

  return formatted.replace(".", "").replace(" de ", "/").toLowerCase();
}
