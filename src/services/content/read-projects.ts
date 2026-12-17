import { mapProject } from "./map-project";
import { sampleProjects } from "./samples";
import type { Project } from "@/types/content";

export type ReadResult<T> =
  | { status: "ready"; items: T[] }
  | { status: "empty" }
  | { status: "unavailable" };

const QUERY = `*[_type == "project"] | order(sortOrder asc, id asc) {
  id, title, routeName, sortOrder, year, category, description,
  highlights[]{title, description},
  technologies[]{name, icon},
  imageUrl, imagePageUrl, imagePageWidth, imagePageHeight, logoUrl, videoUrl,
  link, vercelUrl, githubUrl, featured, archived, imageAlt
}`;

type SanityEnv = {
  projectId?: string;
  dataset?: string;
  apiVersion?: string;
  token?: string;
};

export function sanityEnv(env: NodeJS.ProcessEnv = process.env): SanityEnv {
  return {
    projectId: env.SANITY_PROJECT_ID,
    dataset: env.SANITY_DATASET,
    apiVersion: env.SANITY_API_VERSION || "2026-01-01",
    token: env.SANITY_READ_TOKEN,
  };
}

export function hasSanityConfig(env: SanityEnv): boolean {
  return Boolean(env.projectId && env.dataset);
}

export async function readProjects(
  env: SanityEnv,
  fetchImpl: typeof fetch = fetch,
): Promise<ReadResult<Project>> {
  if (!hasSanityConfig(env)) {
    return { status: "ready", items: sampleProjects };
  }

  const endpoint = new URL(
    `https://${env.projectId}.api.sanity.io/v${env.apiVersion}/data/query/${env.dataset}`,
  );
  endpoint.searchParams.set("query", QUERY);
  endpoint.searchParams.set("perspective", "published");

  try {
    const response = await fetchImpl(endpoint, {
      headers: env.token ? { Authorization: `Bearer ${env.token}` } : {},
    });

    if (!response.ok) {
      return { status: "unavailable" };
    }

    const payload: unknown = await response.json();

    if (
      typeof payload !== "object" ||
      payload === null ||
      !Array.isArray((payload as { result?: unknown }).result)
    ) {
      return { status: "unavailable" };
    }

    const documents = (payload as { result: unknown[] }).result;
    const items = documents.flatMap((document) => {
      const project = mapProject(document);
      return project ? [project] : [];
    });

    if (documents.length === 0) {
      return { status: "empty" };
    }

    if (items.length === 0) {
      return { status: "unavailable" };
    }

    return { status: "ready", items };
  } catch {
    return { status: "unavailable" };
  }
}
