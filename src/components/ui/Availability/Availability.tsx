import Image from "next/image";
import type { ReactNode } from "react";

import type { Availability as AvailabilityStatus } from "@/types/content";

import indicator from "@/assets/icons/indicator.svg";
import { AvailabilityRoot } from "./Availability.styles";

type AvailabilityProps = {
  status: AvailabilityStatus | null | undefined;
  children: ReactNode;
};

export function Availability({ status, children }: AvailabilityProps) {
  if (status === "closed" || status == null) {
    return null;
  }

  return (
    <AvailabilityRoot>
      <Image src={indicator} width={8} height={8} alt="" />
      {children}
    </AvailabilityRoot>
  );
}
