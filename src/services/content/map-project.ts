import type { Project, ProjectHighlight, Technology } from "@/types/content";

function text(value: unknown): string | null {
  return typeof value === "string" && value.trim().length > 0 ? value : null;
}

function number(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

export function publicHttpsUrl(value: unknown): string | null {
  if (typeof value !== "string") {
    return null;
  }

  try {
    const url = new URL(value);

    if (url.protocol !== "https:" || url.username || url.password) {
      return null;
    }

    return url.toString();
  } catch {
    return null;
  }
}

function highlights(value: unknown): ProjectHighlight[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.flatMap((item) => {
    if (typeof item !== "object" || item === null) {
      return [];
    }

    const record = item as Record<string, unknown>;
    const title = text(record.title);
    const description = text(record.description);

    if (!title || !description) {
      return [];
    }

    return [{ title, description }];
  });
}

function technologies(value: unknown): Technology[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.flatMap((item) => {
    if (typeof item !== "object" || item === null) {
      return [];
    }

    const record = item as Record<string, unknown>;
    const name = text(record.name);

    if (!name) {
      return [];
    }

    return [{ name, icon: text(record.icon) }];
  });
}

export function mapProject(value: unknown): Project | null {
  if (typeof value !== "object" || value === null) {
    return null;
  }

  const record = value as Record<string, unknown>;
  const id = number(record.id);
  const title = text(record.title);
  const routeName = text(record.routeName);
  const sortOrder = number(record.sortOrder);
  const year = number(record.year);
  const category = text(record.category);
  const description = text(record.description);

  if (
    id === null ||
    !title ||
    !routeName ||
    sortOrder === null ||
    year === null ||
    !category ||
    !description
  ) {
    return null;
  }

  const width = number(record.imagePageWidth);
  const height = number(record.imagePageHeight);

  return {
    id: String(id),
    title,
    routeName,
    sortOrder,
    year,
    category,
    description,
    highlights: highlights(record.highlights),
    technologies: technologies(record.technologies),
    media: {
      imageUrl: publicHttpsUrl(record.imageUrl),
      imageAlt: text(record.imageAlt),
      pageImageUrl: publicHttpsUrl(record.imagePageUrl),
      pageImageWidth: width !== null && width > 0 ? width : null,
      pageImageHeight: height !== null && height > 0 ? height : null,
      logoUrl: publicHttpsUrl(record.logoUrl),
      videoUrl: publicHttpsUrl(record.videoUrl),
    },
    featured: record.featured === true,
    archived: record.archived === true,
    demoUrl: publicHttpsUrl(record.link) ?? publicHttpsUrl(record.vercelUrl),
    repositoryUrl: publicHttpsUrl(record.githubUrl),
    caseStudy: null,
  };
}
