export function getSiteUrl(): URL {
  const configured = process.env.SITE_URL ?? "http://localhost:3000";

  try {
    return new URL(configured);
  } catch {
    return new URL("http://localhost:3000");
  }
}

export function requestOriginHost(headerList: {
  get(name: string): string | null;
}): string | null {
  const forwarded = headerList.get("x-forwarded-host");

  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || null;
  }

  return headerList.get("host");
}

export function isAuthorizedOrigin(host: string | null): boolean {
  if (!host || host.includes("/") || host.includes("@")) {
    return false;
  }

  let candidate: URL;

  try {
    candidate = new URL(`http://${host}`);
  } catch {
    return false;
  }

  const canonical = getSiteUrl();

  return (
    candidate.hostname.toLowerCase() === canonical.hostname.toLowerCase() &&
    candidate.port === canonical.port
  );
}

export function isProductionEnvironment(): boolean {
  return process.env.VERCEL_ENV === "production";
}

/**
 * Build-time gate for static metadata. A production build can be served from
 * more than one host, so this is not the final indexing decision.
 */
export function isIndexingEnabledForBuild(): boolean {
  return process.env.ALLOW_INDEXING === "true" && isProductionEnvironment();
}

export function isRequestIndexable(
  host: string | null,
  pathname = "/",
): boolean {
  if (pathname === "/dev" || pathname.startsWith("/dev/")) {
    return false;
  }

  return isIndexingEnabledForBuild() && isAuthorizedOrigin(host);
}

export function isFoundationPageEnabled(): boolean {
  if (isProductionEnvironment()) {
    return false;
  }

  return process.env.ENABLE_FOUNDATION_PAGE === "true";
}
