"use client";

import { useEffect } from "react";

import {
  getThemeSnapshot,
  subscribeTheme,
  type Theme,
} from "@/lib/theme/theme";

import { createHeroAtmosphere } from "./heroAtmosphere";
import { createEmblemController } from "./emblemController";
import type { createModelScene, readModel } from "./modelScene";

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
    const mobile = process.env.NEXT_PUBLIC_HERO_3D_MOBILE === "true";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const lifecycle = new AbortController();
    const { signal } = lifecycle;
    const canvas = document.createElement("canvas");
    canvas.dataset.swordModel = "";
    canvas.setAttribute("aria-hidden", "true");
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
        badge.resetClock();
        if (paused && flight) render();
        else if (!paused) schedule();
        else badge.tick();
      },
      { signal },
    );
    function schedule() {
      if (
        !frame &&
        eligible() &&
        parent &&
        (displayed === getThemeSnapshot() || !!waiting) &&
        ((!paused && (!reduced.matches || !!flight)) || badge.needsFrame())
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
    let parent: HTMLElement | undefined;
    let suspended = false;
    const eligible = () =>
      (desktop.matches || mobile) &&
      visible &&
      !document.hidden &&
      !blocked &&
      !restoring &&
      !signal.aborted;

    const badge = createEmblemController({
      hero,
      signal,
      reduced,
      eligible,
      schedule,
      isVisible: () => visible,
      isPaused: () => paused,
      getScene: () => scene,
      swordPresented: () => !!displayed && entered && !flight,
    });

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
          badge.advance(!!flight);
          schedule();
        }
      } catch {
        fallback("render-failed");
      }
    }
    const resizeObserver = new ResizeObserver(render);
    function reset(disposeScene: boolean) {
      loading?.abort();
      loading = undefined;
      wanted = undefined;
      detach();
      badge.freeze();
      if (disposeScene) {
        badge.dispose();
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
          badge.freeze();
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
          if (!paused) void badge.sync();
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
        if (returning && parent && scene) void badge.sync();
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
      badge.freeze();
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
      badge.onContextRestored();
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
    reduced.addEventListener(
      "change",
      () => {
        badge.onMotionChange();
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
      document.documentElement.removeAttribute("data-hero-3d");
      hero.removeAttribute("data-hero-3d");
    };
  }, []);

  return null;
}
