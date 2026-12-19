import type { Availability } from "@/types/content";

export function availabilityLabel(
  status: Availability | null | undefined,
): string | null {
  if (status === "open") {
    return "Aberto a novas oportunidades";
  }

  if (status === "selective") {
    return "Aberto a propostas específicas";
  }

  return null;
}
