import type { Theme } from "@/lib/theme/theme";

import { modelPaths, sssModelPath } from "./heroModelPaths";

const swordBuffers = new Map<Theme, ArrayBuffer>();
const swordInflight = new Map<Theme, Promise<ArrayBuffer>>();

let sssBuffer: ArrayBuffer | undefined;
let sssInflight: Promise<ArrayBuffer> | undefined;

/**
 * Session-level GLB bytes. Theme-switch AbortSignals must not cancel the
 * shared fetch — only the caller decides whether to present after resolve.
 */
export function loadSwordBuffer(theme: Theme): Promise<ArrayBuffer> {
  const hit = swordBuffers.get(theme);
  if (hit) return Promise.resolve(hit);
  const pending = swordInflight.get(theme);
  if (pending) return pending;
  const request = fetch(modelPaths[theme])
    .then((response) => {
      if (!response.ok) throw new Error("Model unavailable");
      return response.arrayBuffer();
    })
    .then((data) => {
      swordBuffers.set(theme, data);
      return data;
    })
    .finally(() => {
      if (swordInflight.get(theme) === request) swordInflight.delete(theme);
    });
  swordInflight.set(theme, request);
  return request;
}

export function loadSSSBuffer(): Promise<ArrayBuffer> {
  if (sssBuffer) return Promise.resolve(sssBuffer);
  if (sssInflight) return sssInflight;
  const request = fetch(sssModelPath)
    .then((response) => {
      if (!response.ok) throw new Error("SSS unavailable");
      return response.arrayBuffer();
    })
    .then((data) => {
      sssBuffer = data;
      return data;
    })
    .finally(() => {
      if (sssInflight === request) sssInflight = undefined;
    });
  sssInflight = request;
  return request;
}

/** Test / diagnostics only — not used by the Hero runtime. */
export function resetModelAssetCacheForTests() {
  swordBuffers.clear();
  swordInflight.clear();
  sssBuffer = undefined;
  sssInflight = undefined;
}
