import Image from "next/image";

import forceEdge from "@/assets/images/hero/force-edge.png";
import redOrb from "@/assets/images/hero/red-orb.png";

import { ProjectsBreakRoot } from "./ProjectsBreak.styles";

export function ProjectsBreak({ id = "break16" }: { id?: string }) {
  return (
    <ProjectsBreakRoot id={id} aria-hidden="true">
      <i />
      <Image
        src={redOrb}
        data-orb="dante"
        alt=""
        width={42}
        height={42}
        sizes="42px"
      />
      <Image
        src={forceEdge}
        data-orb="vergil"
        alt=""
        width={51}
        height={51}
        sizes="51px"
      />
      <i />
    </ProjectsBreakRoot>
  );
}
