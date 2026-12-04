import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("fine pointer feedback distinguishes work links and leaves the hit target in place", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const link = page.getByRole("link", { name: "Explore work" });
  const cursor = page.locator(".context-cursor");
  const original = await link.boundingBox();
  await link.hover({ position: { x: 10, y: 10 } });
  await expect(cursor).toHaveAttribute("data-state", "view");
  await expect(cursor).toBeVisible();
  await expect.poll(() => link.evaluate(el => el.style.getPropertyValue("--magnet-x"))).not.toBe("");
  expect(await link.boundingBox()).toEqual(original);
  await page.keyboard.press("Tab");
  await expect(cursor).toBeHidden();
  await expect.poll(() => link.evaluate(el => el.style.getPropertyValue("--magnet-x"))).toBe("");
  await link.hover({ position: { x: 18, y: 12 } });
  await expect(cursor).toBeVisible();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(cursor).toBeHidden();
  await expect.poll(() => link.evaluate(el => el.style.getPropertyValue("--magnet-x"))).toBe("");
});

test("the folding exhibit changes its projection with a keyboard-operable input", async ({ page }) => {
  await page.goto("/work/skardela/");
  const exhibit = page.getByRole("region", { name: /fold/i });
  await exhibit.getByRole("button", { name: "Lay flat" }).click();
  const angle = exhibit.getByRole("slider", { name: "Fold angle" });
  await expect(angle).toHaveValue("0");
  const before = await exhibit.locator("svg").innerHTML();
  await angle.press("End");
  await expect(angle).toHaveValue("90");
  expect(await exhibit.locator("svg").innerHTML()).not.toBe(before);
});

test("the simulated file review reports both an occupied destination and a withheld move", async ({ page }) => {
  await page.goto("/work/slothsort/");
  await page.getByRole("button", { name: "Propose destinations" }).click();
  await page.getByRole("checkbox", { name: /Occupy Finance/ }).check();
  await page.getByRole("checkbox", { name: /Approve Images/ }).uncheck();
  await page.getByRole("button", { name: "Validate moves" }).click();
  await expect(page.locator(".review-desk")).toHaveAttribute("data-stage", "receipt");
  await expect(page.locator(".review-desk").getByRole("status")).toContainText("Skipped · name occupied");
  await expect(page.locator(".review-desk").getByRole("status")).toContainText("Withheld");
  const results = await new AxeBuilder({ page }).include(".review-exhibit")
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
  expect(results.violations).toEqual([]);
});

test("the Laboratory redraws a curve and computes a different route after input", async ({ page }) => {
  await page.goto("/lab/");
  const trace = page.getByRole("img", { name: /Harmonic trace/ });
  await expect(trace).toHaveAccessibleName(/3 to 4/);
  await page.getByRole("slider", { name: "X frequency" }).press("ArrowRight");
  await expect(trace).toHaveAccessibleName(/4 to 4/);
  const bridge = page.getByRole("button", { name: "bridge switch" });
  const output = page.locator(".circuit-readout");
  await expect(output).toContainText("IN → A → D → OUT");
  await bridge.press("Space");
  await expect(output).toContainText("no route");
  await page.getByRole("button", { name: "lower switch" }).press("Space");
  await expect(output).toContainText("IN → B → D → OUT");
});

test("project titles participate in a same-origin document transition", async ({ page }) => {
  await page.addInitScript(() => {
    window.addEventListener("pagereveal", (event) => {
      if (Reflect.get(event, "viewTransition")) sessionStorage.setItem("document-transition", "observed");
    });
  });
  await page.goto("/work/");
  const title = page.getByRole("heading", { name: "Skardela" });
  await expect(title).toHaveCSS("view-transition-name", "skardela-title");
  await page.getByRole("link", { name: "Read Skardela" }).click();
  await expect(page).toHaveURL(/\/work\/skardela\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveCSS("view-transition-name", "skardela-title");
  await expect.poll(() => page.evaluate(() => sessionStorage.getItem("document-transition"))).toBe("observed");
});
