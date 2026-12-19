import type {
  Experience,
  OpeningHighlight,
  OpeningTechnology,
  Profile,
  Project,
} from "@/types/content";

export const sampleProfile: Profile = {
  displayName: "Rodrigo Rodrigues",
  professionalTitle: "Desenvolvedor Front-end",
  description:
    "Desenvolvo sistemas de vendas na web e aplicativos com sincronização offline usando React, Next.js e React Native.",
  compactDescription:
    "Crio sistemas de vendas e apps com sincronização offline.",
  regularDescription:
    "Crio interfaces para vendas na web e em apps com sincronização offline.",
  biography: "",
  availability: "open",
  resumeUrl: null,
  contact: {
    email: null,
    github: null,
    linkedin: null,
  },
};

const baseExperience = {
  companyUrl: null,
  highlights: [],
  technologies: [],
} satisfies Pick<Experience, "companyUrl" | "highlights" | "technologies">;

export const employedExperience: Experience = {
  ...baseExperience,
  id: "ecatalogos",
  company: "eCatálogos",
  position: "Desenvolvedor Front-end Júnior",
  shortPosition: "Front-end Júnior",
  compactPosition: "Front-end Jr.",
  startDate: "2026-05-01",
  endDate: null,
  isPrimary: true,
  employmentType: "employment",
};

export const sampleExperiences: Experience[] = [employedExperience];

export const sampleOpeningTechnologies: OpeningTechnology[] = [
  { id: "react", name: "React", showInCompact: true },
  { id: "nextjs", name: "Next.js", showInCompact: true },
  { id: "react-native", name: "React Native", showInCompact: true },
  { id: "typescript", name: "TypeScript", showInCompact: false },
];

export const sampleOpeningHighlights: OpeningHighlight[] = [
  {
    id: "web-b2b",
    label: "Web B2B",
    title: "React · Next.js",
    detail: "Catálogos e pedidos",
  },
  {
    id: "mobile",
    label: "Mobile",
    title: "React Native · Expo",
    detail: "Aplicativos de vendas",
  },
  {
    id: "local-data",
    label: "Dados locais",
    title: "APIs REST · SQLite",
    detail: "Cache e sincronização offline",
  },
];

export const sampleProjects: Project[] = [
  {
    id: "1",
    title: "Cooks Delight",
    routeName: "Cooks Delight",
    sortOrder: 1,
    year: 2024,
    category: "Web",
    description: "Aplicação de receitas usada como amostra de desenvolvimento.",
    highlights: [],
    technologies: [{ name: "React", icon: null }],
    media: {
      imageUrl: null,
      imageAlt: null,
      pageImageUrl: null,
      pageImageWidth: null,
      pageImageHeight: null,
      logoUrl: null,
      videoUrl: null,
    },
    featured: false,
    archived: false,
    demoUrl: null,
    repositoryUrl: null,
    caseStudy: null,
  },
];

export function experienceFixture(
  overrides: Partial<Experience> & Pick<Experience, "id">,
): Experience {
  return {
    ...employedExperience,
    ...overrides,
  };
}
