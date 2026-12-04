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
    let stop: (() => void) | undefined;

    function release() {
      session++;
      pending = false;
      stop?.();
      stop = undefined;
    }
    async function sync() {
      if (!canvas || !figure) return;
      if (motion.matches) { release(); return; }
      if (!visible || document.hidden || pending || stop || failed) return;
      const ticket = ++session;
      pending = true;
      try {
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
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      active = false;
      release();
      observer.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);
  return <canvas ref={ref} className="core-canvas" aria-hidden="true" data-cursor="drag" />;
}
