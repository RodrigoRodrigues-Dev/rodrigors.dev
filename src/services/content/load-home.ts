import { cache } from "react";

import type {
  Experience,
  OpeningHighlight,
  OpeningTechnology,
  Profile,
} from "@/types/content";

import {
  sampleExperiences,
  sampleOpeningHighlights,
  sampleOpeningTechnologies,
  sampleProfile,
} from "./samples";

export type HomeContent = {
  profile: Profile;
  experiences: Experience[];
  openingTechnologies: OpeningTechnology[];
  openingHighlights: OpeningHighlight[];
};

export const loadHomeContent = cache(async (): Promise<HomeContent> => {
  return {
    profile: sampleProfile,
    experiences: sampleExperiences,
    openingTechnologies: sampleOpeningTechnologies,
    openingHighlights: sampleOpeningHighlights,
  };
});
