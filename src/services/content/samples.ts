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
    github: "https://github.com/RodrigoRodrigues-Dev",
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

const emptyMedia = {
  imageUrl: null,
  imageAlt: null,
  pageImageUrl: null,
  pageImageWidth: null,
  pageImageHeight: null,
  logoUrl: null,
  videoUrl: null,
} satisfies Project["media"];

export const sampleProjects: Project[] = [
  {
    id: "1",
    title: "Cooks Delight",
    routeName: "Cooks Delight",
    sortOrder: 1,
    year: 2025,
    category: "Web / Receitas",
    description:
      "Da busca ao preparo, com ingredientes e medidas organizados por receita.",
    highlights: [],
    technologies: [
      { name: "React", icon: null },
      { name: "TypeScript", icon: null },
      { name: "RTK Query", icon: null },
    ],
    media: emptyMedia,
    featured: true,
    archived: false,
    demoUrl: null,
    repositoryUrl: null,
    caseStudy: null,
  },
  {
    id: "2",
    title: "CoinPulse",
    routeName: "CoinPulse",
    sortOrder: 2,
    year: 2024,
    category: "Web / Dashboard",
    description:
      "Compare cotações e salve favoritos por mercado e par de moedas.",
    highlights: [],
    technologies: [
      { name: "Vue", icon: null },
      { name: "Pinia", icon: null },
      { name: "Firebase", icon: null },
    ],
    media: emptyMedia,
    featured: true,
    archived: false,
    demoUrl: null,
    repositoryUrl: null,
    caseStudy: null,
  },
  {
    id: "3",
    title: "Nike Vibe Shop",
    routeName: "Nike",
    sortOrder: 3,
    year: 2024,
    category: "Web / E-commerce + CMS",
    description:
      "Catálogo em Nuxt com edição no Sanity e imagens no Cloudinary.",
    highlights: [],
    technologies: [
      { name: "Nuxt 3", icon: null },
      { name: "TypeScript", icon: null },
      { name: "Sanity", icon: null },
      { name: "Cloudinary", icon: null },
    ],
    media: emptyMedia,
    featured: true,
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
