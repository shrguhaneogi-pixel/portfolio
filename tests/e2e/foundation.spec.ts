import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import registry from "../../src/content/destinations.json";
import { navigation, profile, projects } from "../../src/content/portfolio";

const destinations = [
  { path: "/", heading: "Shreyas Guha Neogi" },
  ...projects.map((p) => ({ path: `/work/${p.slug}/`, heading: p.name })),
  { path: "/work/", heading: "Selected work" },
  { path: "/about/", heading: "About Shreyas" },
  { path: "/lab/", heading: "Engineering studies" },
  { path: "/writing/", heading: "Technical writing" },
];

async function checkAccessibility(page: Page) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(results.violations.map(({ id, nodes }) => ({ id, elements: nodes.map((node) => node.target) }))).toEqual([]);
}

test("the static routes render with working navigation and no unexpected runtime requests or errors", async ({ page, baseURL }) => {
  test.setTimeout(60_000); // Seven document navigations and axe scans share this budget.
  const errors: string[] = [];
  const externalRequests = new Set<string>();
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("response", (response) => {
    if (response.status() >= 400) errors.push(`${response.status()} ${new URL(response.url()).pathname}`);
  });
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  page.on("request", (request) => {
    if (/^https?:/.test(request.url()) && new URL(request.url()).origin !== baseURL) {
      externalRequests.add(new URL(request.url()).origin);
    }
  });
  for (const { path, heading } of destinations) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("main")).toHaveCount(1);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);
    await expect(page.getByRole("link", { name: "Engineering Atelier — Home" })).toHaveAttribute("href", "/");
    for (const item of navigation) {
      const link = page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: item.label, exact: true });
      await expect(link).toHaveAttribute("href", item.href);
      if (path === item.href) await expect(link).toHaveAttribute("aria-current", "page");
    }
    await expect(page.getByRole("link", { name: /résumé|resume/i })).toHaveCount(0);
    await checkAccessibility(page);
  }
  expect(errors).toEqual([]);
  expect([...externalRequests]).toEqual([]);
});

test("the Work index renders only the approved source and demo controls", async ({ page }) => {
  await page.goto("/work/");
  const rows = page.locator("main li");
  await expect(rows).toHaveCount(2);
  for (const study of projects) {
    const row = rows.filter({ hasText: study.name });
    await expect(row.getByRole("link", { name: "Read " + study.name })).toHaveAttribute("href", `/work/${study.slug}/`);
    await expect(row.getByRole("link", { name: "Contribution commit" })).toBeVisible();
  }
});

test("keyboard users can skip the header", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to main content" });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  expect(await skip.evaluate((el) => getComputedStyle(el).outlineStyle)).toBe("solid");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
});

test("mobile disclosure opens with the keyboard, dismisses with Escape and follows real links", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const menu = page.locator(".mobile-nav");
  const trigger = menu.locator("summary");
  const mainPosition = await page.getByRole("main").boundingBox();
  await trigger.focus();
  await page.keyboard.press("Enter");
  await expect(menu).toHaveJSProperty("open", true);
  await page.keyboard.press("Tab");
  await expect(menu.getByRole("link", { name: "Work", exact: true })).toBeFocused();
  expect((await page.getByRole("main").boundingBox())?.y).toBe(mainPosition?.y);
  await checkAccessibility(page);
  await page.keyboard.press("Escape");
  await expect(menu).toHaveJSProperty("open", false);
  await expect(trigger).toBeFocused();
  await trigger.click();
  await menu.getByRole("link", { name: "Writing", exact: true }).click();
  await expect(page).toHaveURL(/\/writing\/$/);
  await expect(menu).toHaveJSProperty("open", false);
  await trigger.focus();
  await page.keyboard.press("Enter");
  for (let i = 0; i <= navigation.length; i++) await page.keyboard.press("Tab");
  await expect(menu.getByRole("link", { name: "Contact" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#contact")).toBeFocused();
});

test("the static content and native mobile menu work without JavaScript", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  try {
    const page = await context.newPage();
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Shreyas Guha Neogi");
    await page.locator(".mobile-nav summary").click();
    await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "About" }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("About Shreyas");
  } finally {
    await context.close();
  }
});

test("an unknown address returns the branded page and private paths stay inaccessible", async ({ page, request }) => {
  const response = await page.goto("/this-page-does-not-exist/");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found", exact: true })).toBeVisible();
  await checkAccessibility(page);
  for (const path of ["/private/source-verification-manifest.md", "/docs/research/content-inventory.md", "/private/reference-screenshots/andrew-work.jpg"]) {
    expect((await request.get(path)).status()).toBe(404);
  }
  await page.getByRole("link", { name: "Back to home" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Shreyas Guha Neogi");
});

test("reduced motion preserves content and immediate feedback", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const work = page.getByRole("link", { name: "Explore work" });
  await expect(work).toBeVisible();
  expect(await work.evaluate((el) => getComputedStyle(el).transitionDuration)).toBe("0s");
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe("auto");
  await work.click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Selected work");
});

for (const width of [360, 390, 768, 1024, 1440, 1920]) {
  test(`shell fits at ${width}px with loaded local fonts`, async ({ page }) => {
    await page.setViewportSize({ width, height: width < 768 ? 844 : 900 });
    const failures: string[] = [];
    page.on("request", (req) => {
      if (new URL(req.url()).origin !== "http://127.0.0.1:" + (process.env.PORTFOLIO_TEST_PORT ?? "4187")) failures.push(req.url());
    });
    const missingPath = "/viewport-check-missing/";
    page.on("response", (res) => {
      if (res.status() === 404 && res.request().isNavigationRequest() && new URL(res.url()).pathname === missingPath) return;
      if (res.status() >= 400) failures.push(res.url());
    });
    page.on("pageerror", (error) => failures.push(error.message));
    for (const path of [...destinations.map(item => item.path), missingPath]) {
      const response = await page.goto(path);
      expect(response?.status()).toBe(path === missingPath ? 404 : 200);
      await page.evaluate(() => document.fonts.ready);
      for (const image of await page.locator("main img").all()) {
        await image.scrollIntoViewIfNeeded();
        await image.evaluate(node => (node as HTMLImageElement).decode());
      }
      await page.evaluate(() => window.scrollTo(0, 0));
      if (path === "/work/slothsort/") {
        const capture = await page.locator(".intake-figure img").evaluate(el => (el as HTMLImageElement).currentSrc);
        expect(capture.endsWith("-mobile.webp")).toBe(width <= 600);
      }
      for (const cell of await page.locator(".study-evidence tr > :last-child").all()) {
        expect(await cell.evaluate(el => {
          const range = document.createRange();
          range.selectNodeContents(el);
          return range.getClientRects().length;
        })).toBe(1);
      }
      const bounds = await page.evaluate(() => {
        const visibleElements = [...document.querySelectorAll("header a, header summary, main h1, main h2, main h3, main p, figcaption, main img, .footer-email")].filter((el) => el.getClientRects().length);
        return {
          overflow: document.documentElement.scrollWidth - innerWidth,
          clipped: visibleElements.some((el) => {
            const rect = el.getBoundingClientRect();
            return rect.width > 0 && (rect.left < 0 || rect.right > innerWidth + 1);
          }),
          fonts: ["Space Grotesk", "Manrope", "IBM Plex Mono"].every((family) =>
            [...document.fonts].some((font) => font.family.replaceAll('"', "") === family && font.status === "loaded")),
        };
      });
      expect(bounds, path).toEqual({ overflow: 0, clipped: false, fonts: true });
      if ((path === "/" || path.startsWith("/work/") && path !== "/work/") && process.env.PORTFOLIO_CAPTURE === "1" && [390, 768, 1440].includes(width)) {
        const directory = join("private", "evidence", "phase-4");
        await mkdir(directory, { recursive: true });
        await page.screenshot({ path: join(directory, `${path.split("/").filter(Boolean).at(-1) ?? "home"}-${width}.png`), fullPage: true, animations: "disabled" });
      }
    }
    expect(failures).toEqual([]);
  });
}

test("the case figures retain their labels, local image bytes and one-click source revisions", async ({ page }) => {
  for (const study of projects) {
    await page.goto(`/work/${study.slug}/`);
    const figure = page.locator(".study-opening figure");
    const revision = registry[study.source].href.split("/").at(-1)!;
    await expect(figure.locator("figcaption a")).toHaveAttribute("href", new RegExp(revision));
    const label = study.opening === "selector" ? "Product capture" : "Architecture illustration";
    await expect(figure.locator("figcaption")).toContainText(label);
    for (const image of await page.locator("main img").all()) {
      await image.scrollIntoViewIfNeeded();
      expect(await image.evaluate(async (node) => {
        const img = node as HTMLImageElement;
        await img.decode();
        return img.alt.length > 10 && img.naturalWidth > 0 && new URL(img.currentSrc).pathname.startsWith("/plates/") &&
          Math.abs(img.getBoundingClientRect().width / img.getBoundingClientRect().height - img.naturalWidth / img.naturalHeight) < 0.02;
      })).toBe(true);
    }
    await page.getByRole("navigation", { name: "In this case study" }).getByRole("link", { name: "Tests" }).click();
    const top = await page.locator("#tests").evaluate(el => el.getBoundingClientRect().top);
    const headerBottom = await page.locator(".site-header").evaluate(el => el.getBoundingClientRect().bottom);
    expect(top).toBeGreaterThanOrEqual(headerBottom);
    const adjacent = projects.find(other => other.slug !== study.slug)!;
    await page.getByRole("navigation", { name: "Project navigation" }).getByRole("link", { name: new RegExp(adjacent.name) }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(adjacent.name);
  }
  await page.goto("/lab/");
  await expect(page.locator("main time")).toHaveAttribute("datetime", "2026-11-05");
  await expect(page.locator("main figure figcaption")).toContainText("historical WebGL2 experiment");
});

test("each rendered link opens an approved destination or a complete local document", async ({ page, request, baseURL }) => {
  const checked = new Set<string>();
  const allowed = new Set(Object.values(registry).map((entry) => entry.href));
  for (const path of [...destinations.map((item) => item.path), "/missing-page/"]) {
    await page.goto(path);
    await expect(page.locator("h1")).toHaveCount(1);
    for (const role of ["main", "banner", "contentinfo"] as const) await expect(page.getByRole(role)).toHaveCount(1);
    for (const href of await page.locator("a").evaluateAll((links) => links.map((a) => new URL(a.getAttribute("href")!, document.baseURI).href))) {
      const url = new URL(href);
      if (url.protocol === "mailto:") expect(href).toBe("mailto:" + profile.email);
      else if (url.origin !== baseURL) expect(allowed.has(href), href).toBe(true);
      else {
        if (url.hash) await expect(page.locator(url.hash)).toHaveCount(1);
        else if (!checked.has(url.pathname)) {
          const response = await request.get(url.pathname);
          expect(response.status()).toBe(200);
          expect(await response.text()).toMatch(/<main[ >]/);
          checked.add(url.pathname);
        }
      }
    }
  }
  for (const slug of ["animas", "scopeshield"]) expect((await request.get("/work/" + slug + "/")).status()).toBe(404);
});
