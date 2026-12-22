"use client";

import { useEffect } from "react";

import {
  getThemeSnapshot,
  subscribeTheme,
  type Theme,
} from "@/lib/theme/theme";

import { createHeroAtmosphere } from "./heroAtmosphere";
import { loadSSSBuffer } from "./modelAssetCache";
import type { createModelScene, readModel } from "./modelScene";
import type { createSSS } from "./sssScene";

type Model = Awaited<ReturnType<typeof readModel>>;
type ModelScene = ReturnType<typeof createModelScene>;
type Status =
  | "disabled"
  | "loading"
  | "ready"
  | "entering"
  | "active"
  | "transitioning"
  | "suspended"
  | "error";

const restoreLimit = 3;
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

function report(status: Status, reason: string) {
  if (process.env.NODE_ENV === "production") return;
  console.info("[hero-3d]", status, reason);
}

export function HeroModelArtwork() {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_ENABLE_HERO_3D !== "true") return;
    const hero = document.getElementById("inicio");
    if (!hero || !("IntersectionObserver" in window)) {
      document.documentElement.setAttribute("data-hero-3d", "error");
      report("error", "observer-unavailable");
      return;
    }

    const air = createHeroAtmosphere(hero);
    const desktop = window.matchMedia("(min-width: 768px)");
    const emblemWide = window.matchMedia("(min-width: 1440px)");
    const mobile = process.env.NEXT_PUBLIC_HERO_3D_MOBILE === "true";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const lifecycle = new AbortController();
    const { signal } = lifecycle;
    const canvas = document.createElement("canvas");
    canvas.dataset.swordModel = "";
    canvas.setAttribute("aria-hidden", "true");
    const emblem = hero.querySelector<HTMLElement>("[data-emblem]");
    const sssCanvas = document.createElement("canvas");
    sssCanvas.dataset.sss = "";
    sssCanvas.setAttribute("aria-hidden", "true");
    let frame = 0,
      paused = false;
    const pause = document.createElement("button");
    pause.type = "button";
    pause.dataset.swordPause = "";
    function label() {
      pause.toggleAttribute("data-paused", paused);
      pause.setAttribute(
        "aria-label",
        paused ? "Retomar animações do Hero" : "Pausar animações do Hero",
      );
    }
    label();
    pause.addEventListener(
      "click",
      () => {
        paused = !paused;
        if (paused) air.reset();
        label();
        sssPrev = 0;
        sssEnterPrev = 0;
        if (paused && flight) render();
        else if (!paused) schedule();
        else tickSSS();
      },
      { signal },
    );
    function schedule() {
      if (
        !frame &&
        eligible() &&
        parent &&
        (displayed === getThemeSnapshot() || !!waiting) &&
        ((!paused && (!reduced.matches || !!flight)) || sssRetry)
      )
        frame = requestAnimationFrame(() => {
          frame = 0;
          render();
        });
    }
    function resetAim() {
      scene?.aim(0, 0);
    }
    hero.addEventListener(
      "pointermove",
      (event) => {
        if (!parent || paused || reduced.matches) return;
        const rect = parent.getBoundingClientRect();
        const horizontal = (event.clientX - rect.left) / rect.width - 0.5,
          vertical = (event.clientY - rect.top) / rect.height - 0.5;
        if (
          event.pointerType !== "mouse" &&
          (Math.abs(horizontal) > 0.65 || Math.abs(vertical) > 0.55)
        ) {
          resetAim();
          return;
        }
        scene?.aim(
          Math.max(-16, Math.min(16, horizontal * 26)),
          Math.max(-6, Math.min(6, vertical * 10)),
        );
      },
      { signal, passive: true },
    );
    for (const type of ["pointerleave", "pointercancel", "pointerup"])
      hero.addEventListener(type, resetAim, { signal });
    let visible = false;
    let blocked = false;
    let restoring = false;
    let restores = 0;
    let entered = false;
    let displayed: Theme | undefined;
    let wanted: Theme | undefined;
    let loading: AbortController | undefined;
    let scene: ModelScene | undefined;
    let waiting: HTMLElement | undefined;
    let flight:
      | {
          last: number;
          elapsed: number;
          duration: number;
          theme: Theme;
          opening?: boolean;
          strike?: boolean;
        }
      | undefined;
    let pending: Model | undefined;
    let rendererModule: typeof import("./modelScene") | undefined;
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
    let parent: HTMLElement | undefined;
    let suspended = false;
    const eligible = () =>
      (desktop.matches || mobile) &&
      visible &&
      !document.hidden &&
      !blocked &&
      !restoring &&
      !signal.aborted;

    function setStatus(status: Status, reason: string) {
      const current = document.documentElement.getAttribute("data-hero-3d");
      document.documentElement.setAttribute("data-hero-3d", status);
      hero!.setAttribute("data-hero-3d", status);
      if (current !== status) report(status, reason);
    }

    function fallback(reason: string) {
      blocked = true;
      restoring = false;
      reset(false);
      setStatus("error", reason);
    }

    function cancelFlight() {
      air.reset();
      flight = undefined;
      parent?.removeAttribute("data-model-hold");
      waiting?.removeAttribute("data-model-wait");
      waiting = undefined;
      canvas.removeAttribute("data-flight");
      canvas.removeAttribute("data-entry");
      canvas.style.removeProperty("opacity");
      scene?.resetEntry();
      if (pending) {
        if (scene) scene.retain(pending);
        else rendererModule?.releaseModel(pending);
      }
      pending = undefined;
    }

    function detach() {
      air.detach();
      cancelFlight();
      parent?.removeAttribute("data-model-ready");
      cancelAnimationFrame(frame);
      frame = 0;
      pause.remove();
      canvas.remove();
      resizeObserver.disconnect();
      parent = undefined;
      displayed = undefined;
    }

    function mount(theme: Theme, model: Model) {
      const target = hero!.querySelector<HTMLElement>(
        `[data-sword="${theme}"]`,
      )!;
      parent?.removeAttribute("data-model-ready");
      parent?.removeAttribute("data-model-hold");
      target.removeAttribute("data-model-wait");
      waiting = undefined;
      resizeObserver.disconnect();
      pending = undefined;
      scene!.setModel(model);
      displayed = theme;
      parent = target;
      target.append(canvas);
      air.mount(target, theme);
      if (!pause.isConnected) hero!.append(pause);
      resizeObserver.observe(target);
    }

    function render() {
      if (!scene || !parent) return;
      if (scene.contextLost()) {
        suspend("context-lost-during-render");
        return;
      }
      try {
        let pose;
        let entryU: number | undefined;
        if (flight) {
          // A slow upload or shader compilation must not consume the exit in one frame.
          const now = performance.now();
          if (!paused || !flight.strike)
            flight.elapsed += Math.min(40, now - flight.last);
          flight.last = now;
          const t =
            paused && !flight.strike ? 1 : flight.elapsed / flight.duration;
          const cold = flight.theme === "vergil";
          const scale = 2 / (cold ? 356 : 367);
          if (!flight.strike && t < 0.22) {
            const u = t / 0.22,
              e = u * u * (3 - 2 * u);
            pose = { shift: 40 * scale * e, angle: 0.06 * e, roll: 8 * e };
            canvas.style.opacity = String(1 - e);
            setStatus("transitioning", "flight-out");
          } else {
            if (pending) {
              mount(flight.theme, pending);
            }
            if (paused && !flight.strike) {
              cancelFlight();
              entered = true;
              setStatus("active", "transition-complete");
            } else {
              if (!flight.strike) {
                flight.strike = true;
                flight.elapsed = 0;
                flight.last = now;
                flight.duration =
                  rendererModule?.entryDuration[flight.theme] ??
                  (flight.theme === "vergil" ? 282 : 850);
                canvas.style.opacity = "0";
              }
              const u = Math.min(1, flight.elapsed / flight.duration);
              const fadeEnd = flight.theme === "vergil" ? 0.14 : 0.12;
              const fade = Math.min(1, u / fadeEnd);
              canvas.style.opacity = String(fade * fade * (3 - 2 * fade));
              canvas.dataset.flight = "in";
              canvas.dataset.entry = u.toFixed(3);
              entryU = u;
              air.sample(u);
              window.impact15?.(u, flight.theme === "vergil");
              setStatus(
                flight.opening ? "entering" : "transitioning",
                flight.opening ? "entrance-frame" : "flight-in",
              );
              if (u >= 1) {
                const opening = flight.opening;
                cancelFlight();
                entryU = undefined;
                entered = true;
                setStatus(
                  "active",
                  opening ? "entrance-complete" : "transition-complete",
                );
              }
            }
          }
        }
        const rendered = scene.render(
          canvas.clientWidth,
          canvas.clientHeight,
          pose,
          reduced.matches,
          entryU,
        );
        parent.toggleAttribute("data-model-ready", rendered);
        if (rendered) {
          if (!flight && !entered && !reduced.matches) {
            setStatus("ready", "first-frame");
          } else if (!flight) {
            entered = true;
            setStatus(
              reduced.matches ? "ready" : "active",
              reduced.matches ? "reduced-pose" : "ambient",
            );
          }
          advanceSSSClock();
          advanceSSSEntrance();
          schedule();
          if (sss && !flight) tickSSS();
          else if (!flight && entered) void syncSSS();
        }
      } catch {
        fallback("render-failed");
      }
    }
    const resizeObserver = new ResizeObserver(render);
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
    function swordPresented() {
      return !!displayed && entered && !flight;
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
      if (reduced.matches || paused) {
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
        paused ||
        !visible ||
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
        paused ||
        reduced.matches ||
        !visible ||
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
      if (
        !sss ||
        !scene ||
        !emblem ||
        scene.contextLost() ||
        !emblemVisible() ||
        !visible ||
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
      if (
        !scene ||
        scene.contextLost() ||
        !swordPresented() ||
        !emblemVisible() ||
        !visible ||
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
        if (!scene || scene.contextLost()) return;
        const created = await sssModule.createSSS(scene.renderer, bytes);
        if (
          request.signal.aborted ||
          !scene ||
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
        if (error instanceof DOMException && error.name === "AbortError")
          return;
        fallbackSSS();
      } finally {
        if (sssLoad === request) sssLoad = undefined;
      }
    }
    function reset(disposeScene: boolean) {
      loading?.abort();
      loading = undefined;
      wanted = undefined;
      detach();
      freezeSSS();
      if (disposeScene) {
        disposeSSS();
        scene?.dispose();
        scene = undefined;
      } else scene?.clear();
    }
    function present(theme: Theme, model: Model) {
      if (
        parent &&
        !paused &&
        !reduced.matches &&
        displayed &&
        displayed !== theme
      ) {
        pending = model;
        const compact = !desktop.matches;
        const duration =
          theme === "vergil" ? (compact ? 500 : 600) : compact ? 620 : 760;
        flight = { last: performance.now(), elapsed: 0, duration, theme };
        canvas.dataset.flight = "out";
        setStatus("transitioning", "theme-change");
      } else {
        mount(theme, model);
        if (!entered && !reduced.matches && !paused) {
          canvas.style.opacity = "0";
          flight = {
            last: performance.now(),
            elapsed: 0,
            duration:
              rendererModule?.entryDuration[theme] ??
              (theme === "vergil" ? 282 : 850),
            theme,
            strike: true,
            opening: true,
          };
          canvas.dataset.flight = "in";
          window.startOpening?.();
          setStatus("entering", "model-ready");
        } else {
          entered = true;
          setStatus(
            reduced.matches ? "ready" : "active",
            reduced.matches ? "reduced-ready" : "resume-ready",
          );
        }
      }
      render();
    }

    async function sync() {
      if (!eligible()) {
        if (blocked || restoring) return;
        const viewportAllowed = desktop.matches || mobile;
        if (viewportAllowed && (!visible || document.hidden)) {
          suspended = true;
          cancelAnimationFrame(frame);
          frame = 0;
          freezeSSS();
          loading?.abort();
          loading = undefined;
          setStatus("suspended", !visible ? "offscreen" : "hidden");
          return;
        }
        if (!viewportAllowed) {
          reset(false);
          setStatus("disabled", "viewport");
        }
        return;
      }
      const returning = suspended;
      suspended = false;
      const theme = getThemeSnapshot();
      if (wanted === theme && (displayed === theme || loading)) {
        if (returning && parent && scene) {
          schedule();
          if (!paused) void syncSSS();
        }
        return;
      }
      loading?.abort();
      cancelFlight();
      wanted = theme;
      if (displayed === theme) {
        render();
        return;
      }
      if (parent) {
        parent.setAttribute("data-model-hold", "");
        waiting = hero!.querySelector<HTMLElement>(`[data-sword="${theme}"]`)!;
        waiting.setAttribute("data-model-wait", "");
        setStatus("transitioning", "await-destination");
      } else setStatus("loading", "await-model");
      const request = new AbortController();
      loading = request;

      try {
        const cached = scene?.cached(theme);
        if (cached) {
          present(theme, cached);
          return;
        }
        rendererModule ??= await import("./modelScene");
        request.signal.throwIfAborted();
        // Allocate the context before downloading GLB. Unsupported WebGL
        // therefore falls back without fetching megabytes of artwork.
        if (!scene || scene.contextLost()) {
          scene?.dispose(false);
          scene = rendererModule.createModelScene(canvas);
        }
        const model = await rendererModule.readModel(theme, request.signal);
        if (request.signal.aborted || !eligible() || wanted !== theme) {
          // Bytes are already session-cached; keep the parse for the next switch.
          if (scene) scene.retain(model);
          else rendererModule.releaseModel(model);
          return;
        }
        present(theme, model);
        if (returning && parent && scene) void syncSSS();
      } catch (error) {
        if (request.signal.aborted || signal.aborted) return;
        if (error instanceof DOMException && error.name === "AbortError")
          return;
        if (!scene) fallback("scene-unavailable");
        else if (displayed !== theme) {
          detach();
          scene.clear();
          setStatus("error", "model-unavailable");
        }
      } finally {
        if (loading === request) loading = undefined;
      }
    }

    function suspend(reason: string) {
      restoring = true;
      cancelAnimationFrame(frame);
      frame = 0;
      freezeSSS();
      setStatus("suspended", reason);
    }

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      void sync();
    });
    intersection.observe(hero);

    function contextLost(event: Event) {
      event.preventDefault();
      suspend("webglcontextlost");
    }
    function contextRestored() {
      if (signal.aborted || restores >= restoreLimit) {
        fallback("restore-limit");
        return;
      }
      restores += 1;
      restoring = false;
      entered = false;
      disposeSSS();
      scene?.dispose(false);
      scene = undefined;
      displayed = undefined;
      wanted = undefined;
      setStatus("loading", "webglcontextrestored");
      void sync();
    }

    canvas.addEventListener("webglcontextlost", contextLost, { signal });
    canvas.addEventListener("webglcontextrestored", contextRestored, {
      signal,
    });
    const unsubscribe = subscribeTheme(() => void sync());
    desktop.addEventListener("change", () => void sync(), { signal });
    emblemWide.addEventListener(
      "change",
      () => {
        if (!emblemVisible()) freezeSSS();
        else void syncSSS();
      },
      { signal },
    );
    reduced.addEventListener(
      "change",
      () => {
        if (reduced.matches && sssEntering) finishSSSEntrance();
        wanted = undefined;
        void sync();
      },
      { signal },
    );
    document.addEventListener("visibilitychange", () => void sync(), {
      signal,
    });

    if (document.documentElement.hasAttribute("data-hero-3d"))
      setStatus("loading", "hydrate");
    else if (!(desktop.matches || mobile)) setStatus("disabled", "viewport");

    return () => {
      lifecycle.abort();
      unsubscribe();
      intersection.disconnect();
      reset(true);
      disposeSSS();
      document.documentElement.removeAttribute("data-hero-3d");
      hero.removeAttribute("data-hero-3d");
    };
  }, []);

  return null;
}
