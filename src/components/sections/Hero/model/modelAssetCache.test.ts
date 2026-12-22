import { afterEach, describe, expect, it, vi } from "vitest";

import {
  invalidateModelBuffer,
  loadSSSBuffer,
  loadSwordBuffer,
  resetModelAssetCacheForTests,
} from "./modelAssetCache";

afterEach(() => {
  resetModelAssetCacheForTests();
  vi.unstubAllGlobals();
});

describe("modelAssetCache", () => {
  it("deduplicates concurrent sword fetches and caches bytes", async () => {
    const body = new Uint8Array([1, 2, 3]).buffer;
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      arrayBuffer: async () => body,
    });
    vi.stubGlobal("fetch", fetchMock);

    const [a, b] = await Promise.all([
      loadSwordBuffer("dante"),
      loadSwordBuffer("dante"),
    ]);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(a).toBe(body);
    expect(b).toBe(body);
    await loadSwordBuffer("dante");
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("allows a new fetch after a failed request", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({ ok: false })
      .mockResolvedValueOnce({
        ok: true,
        arrayBuffer: async () => new Uint8Array([9]).buffer,
      });
    vi.stubGlobal("fetch", fetchMock);

    await expect(loadSwordBuffer("vergil")).rejects.toThrow(
      "Model unavailable",
    );
    const data = await loadSwordBuffer("vergil");
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(new Uint8Array(data)[0]).toBe(9);
  });

  it("caches the SSS buffer independently", async () => {
    const body = new Uint8Array([4, 5]).buffer;
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      arrayBuffer: async () => body,
    });
    vi.stubGlobal("fetch", fetchMock);

    await Promise.all([loadSSSBuffer(), loadSSSBuffer()]);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    await loadSSSBuffer();
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
  it("does not let a stale parse failure evict the replacement", async () => {
    const fetchMock = vi.fn(async () => new Response(new Uint8Array([1])));
    vi.stubGlobal("fetch", fetchMock);
    const first = await loadSwordBuffer("dante");
    invalidateModelBuffer("dante", first);
    const replacement = await loadSwordBuffer("dante");
    expect(replacement).not.toBe(first);
    invalidateModelBuffer("dante", first);
    expect(await loadSwordBuffer("dante")).toBe(replacement);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});
