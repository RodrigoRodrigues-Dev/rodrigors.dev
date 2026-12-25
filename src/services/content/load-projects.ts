import { cache } from "react";

import type { Project } from "@/types/content";

import { readProjects, sanityEnv, type ReadResult } from "./read-projects";

export const loadProjects = cache(async (): Promise<ReadResult<Project>> =>
  readProjects(sanityEnv()),
);
