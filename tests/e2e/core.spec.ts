import { expect, test } from "@playwright/test";

// Exercise the actual WebGL implementation on headless CI machines without a GPU.
test.use({ launchOptions: { args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] } });

test("the Core morphs, turns, sleeps out of view and releases its GPU buffers", async ({ page }) => {
  await page.addInitScript(() => {
    const api = WebGL2RenderingContext.prototype;
    const draw = api.drawElementsInstanced;
    const release = api.deleteBuffer;
    api.drawElementsInstanced = function (...args) {
      const canvas = this.canvas as HTMLCanvasElement;
      canvas.dataset.frames = String(Number(canvas.dataset.frames || 0) + 1);
      draw.apply(this, args);
    };
    api.deleteBuffer = function (...args) {
      const canvas = this.canvas as HTMLCanvasElement;
      canvas.dataset.releases = String(Number(canvas.dataset.releases || 0) + 1);
      release.apply(this, args);
    };
  });
  await page.goto("/");
  const core = page.locator(".computational-core");
  const canvas = core.locator("canvas");
  const frames = async () => Number(await canvas.getAttribute("data-frames"));
  await expect(core).toHaveAttribute("data-renderer", "webgl2");
  const initial = await frames();
  await core.getByRole("radio", { name: "Interface" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(core.getByRole("radio", { name: "Intelligence" })).toBeChecked();
  await expect(core.getByRole("link", { name: "SlothSort" })).toBeVisible();
  await expect.poll(frames).toBeGreaterThan(initial + 1);
  const beforeTurn = await frames();
  await core.getByRole("button", { name: "Turn sculpture right" }).click();
  await expect.poll(frames).toBeGreaterThan(beforeTurn + 1);
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await expect(canvas).not.toBeInViewport();
  await page.waitForTimeout(150);
  const suspended = await frames();
  await page.waitForTimeout(250);
  expect(await frames()).toBe(suspended);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(core).not.toHaveAttribute("data-renderer", "webgl2");
  await expect(canvas).toHaveAttribute("data-releases", "2");
  await canvas.scrollIntoViewIfNeeded();
  await expect(core.getByRole("button", { name: "Turn sculpture right" })).toBeHidden();
  await expect(core.locator(".core-poster")).toHaveCSS("background-image", /intelligence/);
});

test("a lost WebGL context shows the selected print and a restored context redraws it", async ({ page }) => {
  await page.goto("/");
  const core = page.locator(".computational-core");
  await expect(core).toHaveAttribute("data-renderer", "webgl2");
  await core.getByText("Privacy", { exact: true }).click();
  await core.locator("canvas").evaluate((canvas: HTMLCanvasElement) => {
    const extension = canvas.getContext("webgl2")?.getExtension("WEBGL_lose_context");
    if (!extension) throw new Error("Context loss extension unavailable");
    canvas.addEventListener("restore-from-test", () => extension.restoreContext(), { once: true });
    extension.loseContext();
  });
  await expect(core).not.toHaveAttribute("data-renderer", "webgl2");
  await expect(core.locator(".core-poster")).toHaveCSS("background-image", /privacy/);
  await core.locator("canvas").dispatchEvent("restore-from-test");
  await expect(core).toHaveAttribute("data-renderer", "webgl2");
  await expect(core.getByRole("radio", { name: "Privacy" })).toBeChecked();
});

test("the four static prints and project links work with JavaScript disabled", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL, viewport: { width: 390, height: 844 }, hasTouch: true });
  try {
    const page = await context.newPage();
    await page.goto("/");
    const core = page.locator(".computational-core");
    for (const [label, project] of [["Interface", "Skardela"], ["Intelligence", "SlothSort"], ["Privacy", "SlothSort"], ["Reliability", "Skardela"]] as const) {
      await core.getByText(label, { exact: true }).tap();
      await expect(core.getByRole("radio", { name: label })).toBeChecked();
      if (label === "Interface") await expect(core.locator(".core-poster img")).toBeVisible();
      else await expect(core.locator(".core-poster")).toHaveCSS("background-image", new RegExp(label.toLowerCase()));
      await expect(core.getByRole("link", { name: project })).toBeVisible();
    }
    await core.getByRole("link", { name: "Skardela" }).tap();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Skardela");
  } finally {
    await context.close();
  }
});

test("a touch drag turns the live sculpture and its selector preserves native scrolling", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } });
  try {
    const page = await context.newPage();
    await page.goto("/");
    const core = page.locator(".computational-core");
    await expect(core).toHaveAttribute("data-renderer", "webgl2", { timeout: 12_000 });
    const canvas = core.locator("canvas");
    await canvas.scrollIntoViewIfNeeded();
    await expect(canvas).toHaveCSS("touch-action", "pan-y pinch-zoom");
    const before = await canvas.screenshot();
    const bounds = (await canvas.boundingBox())!;
    const x = Math.round(bounds.x + bounds.width * .3);
    const y = Math.round(bounds.y + bounds.height * .5);
    const cdp = await context.newCDPSession(page);
    await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
    for (const shift of [24, 52, 80, 120]) {
      await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: x + shift, y }] });
    }
    await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await expect.poll(async () => (await canvas.screenshot()).equals(before)).toBe(false);
    await expect(page.locator(".context-cursor")).toBeHidden();
    await core.getByText("Reliability", { exact: true }).tap();
    await expect(core.getByRole("radio", { name: "Reliability" })).toBeChecked();
  } finally {
    await context.close();
  }
});

test("an unavailable WebGL2 context leaves the discipline prints usable", async ({ page }) => {
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, options?: unknown) {
      if (type === "webgl2") {
        this.dataset.webglUnavailable = "true";
        return null;
      }
      return Reflect.apply(getContext, this, [type, options]);
    } as typeof getContext;
  });
  await page.goto("/");
  const core = page.locator(".computational-core");
  await expect(core.locator("canvas")).toHaveAttribute("data-webgl-unavailable", "true");
  await core.getByText("Privacy", { exact: true }).click();
  await expect(core.locator(".core-poster")).toHaveCSS("background-image", /privacy/);
  await expect(core.getByRole("link", { name: "SlothSort" })).toBeVisible();
});
