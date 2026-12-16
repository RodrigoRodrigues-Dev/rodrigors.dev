import { afterEach, describe, expect, it, vi } from "vitest";

import {
  isAuthorizedOrigin,
  isFoundationPageEnabled,
  isIndexingEnabledForBuild,
  isRequestIndexable,
  requestOriginHost,
} from "@/config/env";

describe("indexing", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  function allowProduction(site = "https://rodrigors.dev") {
    vi.stubEnv("ALLOW_INDEXING", "true");
    vi.stubEnv("VERCEL_ENV", "production");
    vi.stubEnv("SITE_URL", site);
  }

  it("indexes only an authorized production origin", () => {
    allowProduction();

    expect(isIndexingEnabledForBuild()).toBe(true);
    expect(isRequestIndexable("rodrigors.dev", "/")).toBe(true);
    expect(isRequestIndexable("RODRIGORS.DEV", "/")).toBe(true);
  });

  it("rejects indexing when the flag, the environment, or the host fails", () => {
    allowProduction();
    expect(isRequestIndexable("rodrigors-dev.vercel.app", "/")).toBe(false);
    expect(isRequestIndexable("preview.rodrigors.dev", "/")).toBe(false);
    expect(isRequestIndexable(null, "/")).toBe(false);

    vi.stubEnv("VERCEL_ENV", "preview");
    expect(isIndexingEnabledForBuild()).toBe(false);
    expect(isRequestIndexable("rodrigors.dev", "/")).toBe(false);

    vi.stubEnv("VERCEL_ENV", "production");
    vi.stubEnv("ALLOW_INDEXING", "false");
    expect(isRequestIndexable("rodrigors.dev", "/")).toBe(false);

    vi.stubEnv("ALLOW_INDEXING", "true");
    vi.stubEnv("VERCEL_ENV", "");
    expect(isRequestIndexable("rodrigors.dev", "/")).toBe(false);
  });

  it("keeps temporary routes out of the index even on the canonical host", () => {
    allowProduction();

    expect(isRequestIndexable("rodrigors.dev", "/dev")).toBe(false);
    expect(isRequestIndexable("rodrigors.dev", "/dev/foundation")).toBe(false);
  });

  it("compares the canonical port", () => {
    allowProduction("http://127.0.0.1:3100");

    expect(isAuthorizedOrigin("127.0.0.1:3100")).toBe(true);
    expect(isAuthorizedOrigin("127.0.0.1:3000")).toBe(false);
  });

  it("reads the public host from the forwarded header", () => {
    const headers = new Headers({
      host: "internal.localhost",
      "x-forwarded-host": "rodrigors.dev, internal.localhost",
    });

    expect(requestOriginHost(headers)).toBe("rodrigors.dev");
  });
});

describe("foundation page availability", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("stays unavailable on the definitive production deployment", () => {
    vi.stubEnv("ENABLE_FOUNDATION_PAGE", "true");
    vi.stubEnv("VERCEL_ENV", "production");

    expect(isFoundationPageEnabled()).toBe(false);
  });

  it("follows the flag outside production", () => {
    vi.stubEnv("VERCEL_ENV", "");
    vi.stubEnv("ENABLE_FOUNDATION_PAGE", "true");
    expect(isFoundationPageEnabled()).toBe(true);

    vi.stubEnv("ENABLE_FOUNDATION_PAGE", "false");
    expect(isFoundationPageEnabled()).toBe(false);
  });
});
