import { describe, expect, it, vi } from "vitest";

import { readProjects } from "./read-projects";

const env = {
  projectId: "example",
  dataset: "production",
  apiVersion: "2026-01-01",
};

describe("readProjects", () => {
  it("uses the development sample when Sanity is not configured", async () => {
    const result = await readProjects({});

    expect(result.status).toBe("ready");
    if (result.status === "ready") {
      expect(result.items[0]?.routeName).toBe("Cooks Delight");
    }
  });

  it("does not replace a confirmed empty catalog with the sample", async () => {
    const fetchImpl = vi
      .fn<typeof fetch>()
      .mockResolvedValue(
        new Response(JSON.stringify({ result: [] }), { status: 200 }),
      );

    await expect(readProjects(env, fetchImpl)).resolves.toEqual({
      status: "empty",
    });
  });

  it("reports a failed read without using the sample", async () => {
    const fetchImpl = vi
      .fn<typeof fetch>()
      .mockResolvedValue(new Response("nope", { status: 500 }));

    await expect(readProjects(env, fetchImpl)).resolves.toEqual({
      status: "unavailable",
    });
  });
});
