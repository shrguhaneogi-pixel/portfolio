import { createRenderer } from "./renderer";

const initialYaw = -.28;
const initialPitch = .47;
const limitPitch = (value: number) => Math.max(-1.15, Math.min(1.15, value));

export function mountInstrument(figure: HTMLElement, canvas: HTMLCanvasElement) {
  let renderer = createRenderer(canvas);
  if (!renderer) return null;
  const controller = new AbortController();
  const options = { signal: controller.signal };
  const weights = new Float32Array(4);
  const radios = Array.from(figure.querySelectorAll<HTMLInputElement>("input[type=radio]"));
  let mode = Math.max(0, radios.findIndex(r => r.checked));
  weights[mode] = 1;
  let yaw = initialYaw, pitch = initialPitch;
  let targetYaw = yaw, targetPitch = pitch;
  let restYaw = yaw, restPitch = pitch;
  let pointer: number | null = null;
  let startX = 0, startY = 0;
  let visible = true, frame = 0, previous = 0;
  let layers = 29;

  function draw(time: number) {
    frame = 0;
    if (!visible || document.hidden || !renderer) return;
    const delta = previous ? Math.min(64, time - previous) : 16;
    const amount = 1 - Math.exp(-delta / 105);
    previous = time;
    yaw += (targetYaw - yaw) * amount;
    pitch += (targetPitch - pitch) * amount;
    let remaining = Math.max(Math.abs(targetYaw - yaw), Math.abs(targetPitch - pitch));
    for (let i = 0; i < weights.length; i++) {
      const distance = (i === mode ? 1 : 0) - weights[i]!;
      weights[i] = weights[i]! + distance * amount;
      remaining = Math.max(remaining, Math.abs(distance));
    }
    renderer.draw(weights, yaw, pitch, layers);
    if (!figure.dataset.renderer) figure.dataset.renderer = "webgl2";
    if (remaining > .001) frame = requestAnimationFrame(draw);
    else previous = 0;
  }
  function requestDraw() {
    if (visible && !document.hidden && renderer && !frame) frame = requestAnimationFrame(draw);
  }
  function suspend() {
    cancelAnimationFrame(frame);
    previous = frame = 0;
  }
  const visibility = new IntersectionObserver(([entry]) => {
    visible = Boolean(entry?.isIntersecting);
    if (visible) requestDraw(); else suspend();
  });
  visibility.observe(canvas);
  document.addEventListener("visibilitychange", () => document.hidden ? suspend() : requestDraw(), options);
  const resize = new ResizeObserver(([entry]) => {
    const { width, height } = entry!.contentRect;
    layers = width < 500 ? 29 : 35;
    const ratio = Math.min(devicePixelRatio || 1, width < 500 ? 1.25 : 1.55, 1100 / Math.max(1, width));
    const targetWidth = Math.max(1, Math.round(width * ratio));
    const targetHeight = Math.max(1, Math.round(height * ratio));
    if (targetWidth !== canvas.width) canvas.width = targetWidth;
    if (targetHeight !== canvas.height) canvas.height = targetHeight;
    requestDraw();
  });
  resize.observe(canvas);
  figure.addEventListener("change", () => {
    mode = Math.max(0, radios.findIndex(r => r.checked));
    requestDraw();
  }, options);
  figure.querySelectorAll<HTMLButtonElement>("[data-turn]").forEach(button => {
    button.addEventListener("click", () => {
      restYaw += Number(button.dataset.turn) * Math.PI / 6;
      targetYaw = restYaw;
      requestDraw();
    }, options);
  });
  canvas.addEventListener("pointerdown", e => {
    if (!e.isPrimary || e.button !== 0) return;
    pointer = e.pointerId;
    startX = e.clientX; startY = e.clientY;
    restYaw = yaw; restPitch = pitch;
    canvas.setPointerCapture(e.pointerId);
  }, options);
  canvas.addEventListener("pointermove", e => {
    if (pointer === e.pointerId) {
      targetYaw = restYaw + (e.clientX - startX) * .012;
      targetPitch = limitPitch(restPitch + (startY - e.clientY) * .008);
    } else if (pointer === null && e.pointerType === "mouse") {
      const bounds = canvas.getBoundingClientRect();
      targetYaw = restYaw + ((e.clientX - bounds.left) / bounds.width - .5) * .32;
      targetPitch = limitPitch(restPitch + (.5 - (e.clientY - bounds.top) / bounds.height) * .13);
    }
    requestDraw();
  }, options);
  canvas.addEventListener("lostpointercapture", () => {
    pointer = null; restYaw = targetYaw; restPitch = targetPitch;
  }, options);
  canvas.addEventListener("pointerleave", () => {
    if (pointer !== null) return;
    targetYaw = restYaw; targetPitch = restPitch;
    requestDraw();
  }, options);
  canvas.addEventListener("webglcontextlost", event => {
    event.preventDefault();
    suspend();
    renderer = null;
    delete figure.dataset.renderer;
  }, options);
  canvas.addEventListener("webglcontextrestored", () => {
    renderer = createRenderer(canvas);
    requestDraw();
  }, options);
  return () => {
    controller.abort();
    visibility.disconnect();
    resize.disconnect();
    suspend();
    renderer?.dispose();
    delete figure.dataset.renderer;
  };
}
