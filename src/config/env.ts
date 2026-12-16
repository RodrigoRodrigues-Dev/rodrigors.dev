export function getSiteUrl(): URL {
  const configured = process.env.SITE_URL ?? "http://localhost:3000";

  try {
    return new URL(configured);
  } catch {
    return new URL("http://localhost:3000");
  }
}

export function isIndexable(): boolean {
  return (
    process.env.ALLOW_INDEXING === "true" &&
    process.env.VERCEL_ENV !== "preview"
  );
}

export function isFoundationPageEnabled(): boolean {
  return process.env.ENABLE_FOUNDATION_PAGE === "true";
}
