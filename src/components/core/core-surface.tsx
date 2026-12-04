"use client";

import { useEffect, useRef } from "react";

export function CoreSurface() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const figure = canvas?.closest<HTMLElement>(".computational-core");
    if (!canvas || !figure) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let active = true;
    let session = 0;
    let pending = false;
    let failed = false;
    let cancelStartup: (() => void) | undefined;
    let stop: (() => void) | undefined;

    function release() {
      session++;
      pending = false;
      cancelStartup?.();
      cancelStartup = undefined;
      stop?.();
      stop = undefined;
    }
    async function sync() {
      if (!canvas || !figure) return;
      if (motion.matches) { release(); return; }
      if (!visible || document.hidden || document.readyState !== "complete" || pending || stop || failed) return;
      const ticket = ++session;
      pending = true;
      try {
        // Give the high-priority print a paint before compiling the shaders.
        const print = figure.querySelector("img");
        await print?.decode().catch(() => undefined);
        if (!active || ticket !== session) return;
        await new Promise<void>(resolve => {
          if (typeof window.requestIdleCallback === "function") {
            const idle = requestIdleCallback(() => resolve(), { timeout: 700 });
            cancelStartup = () => { cancelIdleCallback(idle); resolve(); };
          } else {
            const timer = window.setTimeout(resolve, 120);
            cancelStartup = () => { clearTimeout(timer); resolve(); };
          }
        });
        if (!active || ticket !== session) return;
        cancelStartup = undefined;
        if (!visible || document.hidden || motion.matches) return;
        const { mountInstrument } = await import("./instrument");
        if (active && session === ticket && visible && !document.hidden && !motion.matches) {
          stop = mountInstrument(figure, canvas) ?? undefined;
          failed = !stop;
        }
      } catch {
        if (ticket === session) failed = true;
      } finally {
        if (ticket === session) pending = false;
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      void sync();
    });
    observer.observe(canvas);
    window.addEventListener("load", sync, { once: true });
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      active = false;
      release();
      observer.disconnect();
      window.removeEventListener("load", sync);
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);
  return <canvas ref={ref} className="core-canvas" aria-hidden="true" data-cursor="drag" />;
}
