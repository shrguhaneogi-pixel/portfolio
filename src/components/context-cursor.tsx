"use client";

import { useEffect, useRef } from "react";

const verbs = {
  default: "",
  link: "Open",
  view: "View",
  drag: "Drag",
  inspect: "Inspect",
  play: "Play",
  external: "Visit ↗",
};

function isCursorState(value: string | undefined): value is keyof typeof verbs {
  return !!value && Object.hasOwn(verbs, value);
}

export function ContextCursor() {
  const cursor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = cursor.current;
    const text = element?.querySelector("span");
    if (!element || !text) return;
    const surface = element;
    const label = text;

    const preference = matchMedia("(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;
    let vx = 0;
    let vy = 0;
    let visible = false;
    let magnet: HTMLElement | null = null;
    let bounds: DOMRect | undefined;

    function clearMagnet() {
      magnet?.style.removeProperty("--magnet-x");
      magnet?.style.removeProperty("--magnet-y");
      magnet = null;
      bounds = undefined;
    }

    function hide() {
      visible = false;
      surface.dataset.visible = "false";
      delete surface.dataset.pressed;
      cancelAnimationFrame(frame);
      frame = 0;
      clearMagnet();
    }

    function advance() {
      vx = (vx + (targetX - x) * .2) * .62;
      vy = (vy + (targetY - y) * .2) * .62;
      x += vx;
      y += vy;
      surface.style.transform = `translate3d(${x}px,${y}px,0)`;
      const settled = Math.abs(targetX - x) + Math.abs(targetY - y) + Math.abs(vx) + Math.abs(vy) < .25;
      frame = settled ? 0 : requestAnimationFrame(advance);
    }

    function move(event: PointerEvent) {
      if (!preference.matches || event.pointerType !== "mouse" || event.buttons === 2 || !(event.target instanceof Element)) {
        hide();
        return;
      }
      const target = event.target;
      if (target.closest("input, textarea, select, [contenteditable], label, [data-native-cursor]") || window.getSelection()?.type === "Range") {
        hide();
        return;
      }
      const control = target.closest<HTMLElement>("[data-cursor], a, button, summary");
      if (!control && target.closest("p, h1, h2, h3, td, th, figcaption")) {
        hide();
        return;
      }
      const state = control?.dataset.cursor === "view project" ? "view" : control?.dataset.cursor;
      const external = control instanceof HTMLAnchorElement && control.origin !== location.origin;
      const mode = isCursorState(state) ? state : external ? "external" : control ? "link" : "default";
      if (surface.dataset.state !== mode) {
        surface.dataset.state = mode;
        label.textContent = verbs[mode];
      }
      targetX = event.clientX;
      targetY = event.clientY;
      const nearEdge = String(targetX > window.innerWidth - 92);
      if (surface.dataset.nearEdge !== nearEdge) surface.dataset.nearEdge = nearEdge;
      if (!visible) {
        x = targetX;
        y = targetY;
        vx = vy = 0;
        surface.dataset.visible = "true";
        visible = true;
      }
      if (!frame) frame = requestAnimationFrame(advance);
      const nextMagnet = control?.closest<HTMLElement>("[data-magnet]") ?? null;
      if (magnet !== nextMagnet) {
        clearMagnet();
        magnet = nextMagnet;
        bounds = magnet?.getBoundingClientRect();
      }
      if (magnet && bounds) {
        const { left, top, width, height } = bounds;
        magnet.style.setProperty("--magnet-x", `${(targetX - left - width / 2) / width * 14}px`);
        magnet.style.setProperty("--magnet-y", `${(targetY - top - height / 2) / height * 14}px`);
      }
    }

    const press = (event: PointerEvent) => {
      if (visible && event.pointerType === "mouse") surface.dataset.pressed = "true";
    };
    const release = () => { delete surface.dataset.pressed; };
    const controller = new AbortController();
    const options = { signal: controller.signal, passive: true };
    window.addEventListener("pointermove", move, options);
    window.addEventListener("pointerdown", press, options);
    window.addEventListener("pointerup", release, options);
    window.addEventListener("pointercancel", hide, options);
    window.addEventListener("scroll", hide, options);
    window.addEventListener("resize", hide, options);
    window.addEventListener("blur", hide, options);
    window.addEventListener("pagehide", hide, options);
    document.documentElement.addEventListener("pointerleave", hide, options);
    document.addEventListener("visibilitychange", hide, options);
    document.addEventListener("keydown", hide, options);
    preference.addEventListener("change", hide, options);
    return () => {
      controller.abort();
      hide();
    };
  }, []);

  return <div className="context-cursor" aria-hidden="true" ref={cursor}><i /><span /></div>;
}
