import type { Theme } from "@/lib/theme/theme";
import { modelPaths, sssModelPath } from "./heroModelPaths";

type Asset = Theme | "sss";
const paths = { ...modelPaths, sss: sssModelPath };
const buffers = new Map<Asset, ArrayBuffer>();
const inflight = new Map<Asset, Promise<ArrayBuffer>>();

// A theme switch cancels presentation, never the shared transfer.
function load(key: Asset): Promise<ArrayBuffer> {
  const hit = buffers.get(key);
  if (hit) return Promise.resolve(hit);
  const pending = inflight.get(key);
  if (pending) return pending;
  const request = fetch(paths[key])
    .then((response) => {
      if (!response.ok)
        throw new Error(
          key === "sss" ? "SSS unavailable" : "Model unavailable",
        );
      return response.arrayBuffer();
    })
    .then((data) => {
      if (inflight.get(key) === request) buffers.set(key, data);
      return data;
    })
    .finally(() => {
      if (inflight.get(key) === request) inflight.delete(key);
    });
  inflight.set(key, request);
  return request;
}

export const loadSwordBuffer = (theme: Theme) => load(theme);
export const loadSSSBuffer = () => load("sss");

// A late error from an old parse must not evict a newer response.
export function invalidateModelBuffer(key: Asset, rejected: ArrayBuffer) {
  if (buffers.get(key) === rejected) buffers.delete(key);
}

export function resetModelAssetCacheForTests() {
  buffers.clear();
  inflight.clear();
}
