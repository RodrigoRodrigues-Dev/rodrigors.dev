export type Availability = "open" | "selective" | "closed";

export type EmploymentType = "employment" | "freelance";

export type EducationStatus = "completed" | "in-progress";

/** Civil date, `YYYY-MM-DD`, interpreted in America/Sao_Paulo by the future reader. */
export type IsoDate = string;

export type Technology = {
  name: string;
  icon: string | null;
};

export type Profile = {
  /** Professional display name. Separate from the brand identity rodrigors.dev. */
  displayName: string;
  professionalTitle: string;
  description: string;
  /** Narrow opening copy, 320–389 px. Falls back to `description`. */
  compactDescription?: string | null;
  /** Opening copy from 390 px until the tablet. Falls back to `description`. */
  regularDescription?: string | null;
  biography: string;
  availability: Availability | null;
  resumeUrl: string | null;
  contact: {
    email: string | null;
    github: string | null;
    linkedin: string | null;
  };
};

export type OpeningTechnology = {
  id: string;
  name: string;
  /** When true, the name also appears in the compact mobile line. */
  showInCompact: boolean;
};

export type OpeningHighlight = {
  id: string;
  label: string;
  title: string;
  detail: string;
};

export type Experience = {
  id: string;
  company: string | null;
  companyUrl: string | null;
  position: string;
  shortPosition: string | null;
  /** Shorter label used only in the professional summary. */
  compactPosition?: string | null;
  startDate: IsoDate;
  endDate: IsoDate | null;
  isPrimary: boolean;
  employmentType: EmploymentType;
  highlights: string[];
  technologies: Technology[];
};

export type Education = {
  id: string;
  course: string;
  institution: string;
  startDate: IsoDate;
  endDate: IsoDate | null;
  status: EducationStatus;
};

export type SkillCategory = {
  id: string;
  name: string;
  technologies: Technology[];
  projectIds: string[];
};

export type ProjectMedia = {
  imageUrl: string | null;
  imageAlt: string | null;
  pageImageUrl: string | null;
  pageImageWidth: number | null;
  pageImageHeight: number | null;
  logoUrl: string | null;
  videoUrl: string | null;
};

export type ProjectHighlight = {
  title: string;
  description: string;
};

export type ProjectCaseStudy = {
  context: string;
  contribution: string;
  decisions: ProjectHighlight[];
  screens: Array<{
    imageUrl: string;
    alt: string;
  }>;
  evidence: string[];
};

/**
 * Domain project. Public URLs are optional.
 * The current Sanity `project` still requires vercelUrl and githubUrl for the Nuxt app.
 * A future mapper must drop private or unpublished destinations before they reach the client.
 */
export type Project = {
  id: string;
  title: string;
  routeName: string;
  sortOrder: number;
  year: number;
  category: string;
  description: string;
  highlights: ProjectHighlight[];
  technologies: Technology[];
  media: ProjectMedia;
  featured: boolean;
  archived: boolean;
  demoUrl: string | null;
  repositoryUrl: string | null;
  caseStudy: ProjectCaseStudy | null;
};
