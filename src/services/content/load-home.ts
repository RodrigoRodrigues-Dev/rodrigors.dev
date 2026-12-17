import { cache } from "react";

import type { Experience, Profile, Project } from "@/types/content";

import { readProjects, sanityEnv, type ReadResult } from "./read-projects";
import { sampleExperiences, sampleProfile } from "./samples";

export type HomeContent = {
  profile: Profile;
  experiences: Experience[];
  projects: ReadResult<Project>;
};

export const loadHomeContent = cache(async (): Promise<HomeContent> => {
  return {
    profile: sampleProfile,
    experiences: sampleExperiences,
    projects: await readProjects(sanityEnv()),
  };
});
