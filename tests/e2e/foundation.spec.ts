import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { navigation } from "../../src/content/portfolio";

const destinations = [
  { path: "/", heading: "Shreyas Guha Neogi" },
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
  await expect(rows.filter({ hasText: "Skardela" }).getByRole("link", { name: "Open Skardela" })).toHaveAttribute("href", "https://skardelame.netlify.app/");
  await expect(rows.filter({ hasText: "SlothSort" }).getByRole("link")).toHaveCount(1);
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
  await trigger.click();
  await menu.getByRole("link", { name: "Contact" }).click();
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
    for (const { path } of destinations) {
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      const bounds = await page.evaluate(() => {
        const visibleLinks = [...document.querySelectorAll("header a, header summary")].filter((el) => el.getClientRects().length);
        return {
          overflow: document.documentElement.scrollWidth - innerWidth,
          clipped: visibleLinks.some((el) => {
            const rect = el.getBoundingClientRect();
            return rect.width > 0 && (rect.left < 0 || rect.right > innerWidth + 1);
          }),
          fonts: ["Space Grotesk", "Manrope", "IBM Plex Mono"].every((family) =>
            [...document.fonts].some((font) => font.family.replaceAll('"', "") === family && font.status === "loaded")),
        };
      });
      expect(bounds, path).toEqual({ overflow: 0, clipped: false, fonts: true });
      if (path === "/" && process.env.PORTFOLIO_CAPTURE === "1" && [390, 768, 1440].includes(width)) {
        const directory = join("private", "evidence", "phase-1");
        await mkdir(directory, { recursive: true });
        await page.screenshot({ path: join(directory, `home-${width}.png`), fullPage: true, animations: "disabled" });
      }
    }
  });
}
