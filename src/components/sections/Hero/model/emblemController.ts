import { getThemeSnapshot } from "@/lib/theme/theme";
import { loadSSSBuffer, invalidateModelBuffer } from "./modelAssetCache";
import type { createModelScene } from "./modelScene";
import type { createSSS } from "./sssScene";

type EmblemOptions = {
  hero: HTMLElement;
  signal: AbortSignal;
  reduced: MediaQueryList;
  eligible: () => boolean;
  isPaused: () => boolean;
  isVisible: () => boolean;
  swordPresented: () => boolean;
  getScene: () => ReturnType<typeof createModelScene> | undefined;
  schedule: () => void;
};

const sssEnterMs = 650;
const sssEnterTurn = (8 * Math.PI) / 180;

function easeSSSEnter(t: number) {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  const x1 = 0.22,
    y1 = 1,
    x2 = 0.36,
    y2 = 1;
  const cx = 3 * x1;
  const bx = 3 * (x2 - x1) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * y1;
  const by = 3 * (y2 - y1) - cy;
  const ay = 1 - cy - by;
  const sampleX = (u: number) => ((ax * u + bx) * u + cx) * u;
  const sampleY = (u: number) => ((ay * u + by) * u + cy) * u;
  const sampleDX = (u: number) => (3 * ax * u + 2 * bx) * u + cx;
  let u = t;
  for (let i = 0; i < 8; i += 1) {
    const x = sampleX(u) - t;
    if (Math.abs(x) < 1e-6) return sampleY(u);
    const d = sampleDX(u);
    if (Math.abs(d) < 1e-6) break;
    u = Math.min(1, Math.max(0, u - x / d));
  }
  let lo = 0,
    hi = 1;
  u = t;
  for (let i = 0; i < 12; i += 1) {
    const x = sampleX(u);
    if (Math.abs(x - t) < 1e-6) break;
    if (x < t) lo = u;
    else hi = u;
    u = (lo + hi) / 2;
  }
  return sampleY(u);
}

export function createEmblemController({
  hero,
  signal,
  reduced,
  eligible,
  isPaused,
  isVisible,
  swordPresented,
  getScene,
  schedule,
}: EmblemOptions) {
  let failed = false;
  const retryAfterRecovery = () => {
    failed = false;
    void syncSSS();
  };
  window.addEventListener("online", retryAfterRecovery, { signal });
  const emblemWide = window.matchMedia("(min-width: 1440px)");
  const emblem = hero.querySelector<HTMLElement>("[data-emblem]");
  const sssCanvas = document.createElement("canvas");
  sssCanvas.dataset.sss = "";
  sssCanvas.setAttribute("aria-hidden", "true");
  let sssModule: typeof import("./sssScene") | undefined;
  let sss: Awaited<ReturnType<typeof createSSS>> | undefined;
  let sssLoad: AbortController | undefined;
  let sssTime = 0;
  let sssPrev = 0;
  let sssRetry = false;
  let sssEntered = false;
  let sssEntering = false;
  let sssEnterPrimed = false;
  let sssEnterElapsed = 0;
  let sssEnterPrev = 0;
  function emblemVisible() {
    if (!emblem || !emblemWide.matches) return false;
    const style = getComputedStyle(emblem);
    const box = emblem.getBoundingClientRect();
    return (
      style.display !== "none" &&
      style.visibility !== "hidden" &&
      box.width > 0 &&
      box.height > 0
    );
  }
  function disposeSSS() {
    sssLoad?.abort();
    sssLoad = undefined;
    sss?.dispose();
    sss = undefined;
    sssRetry = false;
    sssPrev = 0;
    sssEntered = false;
    sssEntering = false;
    sssEnterPrimed = false;
    sssEnterElapsed = 0;
    sssEnterPrev = 0;
    sssCanvas.style.removeProperty("opacity");
    sssCanvas.style.removeProperty("transform");
    emblem?.removeAttribute("data-sss-ready");
    emblem?.removeAttribute("data-sss-entered");
    sssCanvas.remove();
  }
  function sssTurn() {
    if (!sssEntering) return 0;
    return (
      sssEnterTurn *
      (1 - easeSSSEnter(Math.min(1, sssEnterElapsed / sssEnterMs)))
    );
  }
  function applySSSEntrance() {
    const eased = easeSSSEnter(Math.min(1, sssEnterElapsed / sssEnterMs));
    sssCanvas.style.opacity = String(eased);
    sssCanvas.style.transform = `translateY(${8 * (1 - eased)}px) scale(${0.94 + 0.06 * eased})`;
  }
  function finishSSSEntrance() {
    sssEntering = false;
    sssEnterPrimed = false;
    sssEntered = true;
    sssEnterPrev = 0;
    sssCanvas.style.removeProperty("opacity");
    sssCanvas.style.removeProperty("transform");
    emblem?.setAttribute("data-sss-entered", "");
    sss?.invalidate();
  }
  function startSSSEntrance() {
    if (sssEntered || sssEntering) return;
    if (reduced.matches || isPaused()) {
      finishSSSEntrance();
      return;
    }
    sssEntering = true;
    sssEnterPrimed = false;
    sssEnterElapsed = 0;
    sssEnterPrev = 0;
    applySSSEntrance();
    sss?.invalidate();
  }
  function advanceSSSEntrance() {
    if (!sssEntering) return;
    if (reduced.matches) {
      finishSSSEntrance();
      return;
    }
    if (
      !sssEnterPrimed ||
      isPaused() ||
      !isVisible() ||
      document.hidden ||
      !eligible()
    ) {
      sssEnterPrev = 0;
      applySSSEntrance();
      return;
    }
    const now = performance.now();
    if (sssEnterPrev) sssEnterElapsed += now - sssEnterPrev;
    sssEnterPrev = now;
    if (sssEnterElapsed >= sssEnterMs) finishSSSEntrance();
    else applySSSEntrance();
  }
  function fallbackSSS() {
    failed = true;
    disposeSSS();
    emblem?.setAttribute("data-sss-fallback", "");
  }
  function freezeSSS() {
    sssPrev = 0;
    sssEnterPrev = 0;
    sssRetry = false;
    sss?.invalidate();
  }
  function advanceSSSClock() {
    if (
      isPaused() ||
      reduced.matches ||
      !isVisible() ||
      document.hidden ||
      !eligible()
    ) {
      sssPrev = 0;
      return;
    }
    const now = performance.now();
    if (sssPrev) sssTime += Math.min(0.06, (now - sssPrev) / 1000);
    sssPrev = now;
  }
  function tickSSS() {
    const scene = getScene();
    if (
      !sss ||
      !scene ||
      !emblem ||
      scene.contextLost() ||
      !emblemVisible() ||
      !isVisible() ||
      document.hidden ||
      signal.aborted
    )
      return;
    if (!sssCanvas.isConnected) {
      sss.invalidate();
      emblem.append(sssCanvas);
    }
    const accepted = sss.tick(
      sssCanvas,
      getThemeSnapshot() === "vergil",
      reduced.matches ? 0 : sssTime,
      () => fallbackSSS(),
      () => {
        emblem.removeAttribute("data-sss-fallback");
        if (!emblem.hasAttribute("data-sss-ready"))
          emblem.setAttribute("data-sss-ready", "");
        if (!sssEntered && !sssEntering) startSSSEntrance();
        else if (sssEntering && !sssEnterPrimed) {
          sssEnterPrimed = true;
          sssEnterPrev = performance.now();
        }
      },
      sssTurn(),
    );
    if (accepted === false) {
      sssRetry = true;
      schedule();
    } else sssRetry = false;
  }
  async function syncSSS() {
    if (failed) return;
    const scene = getScene();
    if (
      !scene ||
      scene.contextLost() ||
      !swordPresented() ||
      !emblemVisible() ||
      !isVisible() ||
      document.hidden ||
      signal.aborted
    )
      return;
    if (sss) {
      tickSSS();
      return;
    }
    if (sssLoad) return;
    const request = new AbortController();
    sssLoad = request;
    try {
      sssModule ??= await import("./sssScene");
      request.signal.throwIfAborted();
      const bytes = await loadSSSBuffer();
      request.signal.throwIfAborted();
      if (scene !== getScene() || scene.contextLost()) return;
      const created = await sssModule
        .createSSS(scene.renderer, bytes)
        .catch((error: unknown) => {
          if (!request.signal.aborted) invalidateModelBuffer("sss", bytes);
          throw error;
        });
      if (
        request.signal.aborted ||
        scene !== getScene() ||
        scene.contextLost() ||
        !swordPresented() ||
        !emblemVisible()
      ) {
        created.dispose();
        return;
      }
      sss = created;
      tickSSS();
    } catch (error) {
      if (request.signal.aborted || signal.aborted) return;
      if (error instanceof DOMException && error.name === "AbortError") return;
      fallbackSSS();
    } finally {
      if (sssLoad === request) sssLoad = undefined;
    }
  }

  emblemWide.addEventListener(
    "change",
    () => {
      if (!emblemVisible()) freezeSSS();
      else void syncSSS();
    },
    { signal },
  );
  return {
    sync: syncSSS,
    freeze: freezeSSS,
    tick: tickSSS,
    dispose: disposeSSS,
    onContextRestored() {
      disposeSSS();
      failed = false;
    },
    needsFrame: () => sssRetry,
    resetClock() {
      sssPrev = 0;
      sssEnterPrev = 0;
    },
    onMotionChange() {
      if (reduced.matches && sssEntering) finishSSSEntrance();
    },
    advance(inFlight: boolean) {
      advanceSSSClock();
      advanceSSSEntrance();
      // Keep an already loaded emblem alive during the sword flight so a theme
      // change recolors and continues the idle pose instead of freezing.
      if (sss && (inFlight || swordPresented())) {
        tickSSS();
        return;
      }
      if (!inFlight && swordPresented() && !failed && !sssLoad) void syncSSS();
    },
  };
}
