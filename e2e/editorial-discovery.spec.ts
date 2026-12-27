import AxeBuilder from "@axe-core/playwright";
import { test, expect } from "@playwright/test";

test("editorial desks present substantive guides, usable reading paths, and newsletter consent", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("caf-privacy-consent-v1", "necessary"));
  const errors: string[] = [];
  page.on("pageerror", e => errors.push(e.message));
  await page.goto("/");
  await expect(page.getByText("Independent, RN-led reporting on the business, costs and decisions behind American healthcare.")).toBeVisible();
  await expect(page.getByRole("link", {name: "Why did I receive two hospital bills?"})).toBeVisible();
  for (const desk of ["healthcare-business", "investing-markets", "healthcare-economics", "innovation-technology", "personal-finance"]) {
    await page.goto("/sections/" + desk);
    await expect(page.locator("main h1")).toHaveCount(1);
    await expect(page.locator("#desk-guide-title")).toBeVisible();
    await expect(page.locator('[aria-labelledby="desk-guide-title"] a')).not.toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    await expect(page.getByRole("checkbox", { name: /I agree to receive educational emails/ })).not.toBeChecked();
    const accessibility = await new AxeBuilder({ page }).include("main").withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    expect(accessibility.violations.filter(v => v.impact === "serious" || v.impact === "critical").map(v => v.id)).toEqual([]);
  }
  await page.getByText("Additional reference guides", {exact: true}).click();
  await expect(page.getByRole("link", {name:"Healthcare Worker Discounts and Perks Directory"}).or(page.getByRole("link", {name:"How to Compare Healthcare Worker Discounts"}))).toBeVisible();
  await page.goto("/sections/innovation-technology");
  await page.getByRole("link", {name: "Read the current Intuitive Surgical case study"}).click();
  await expect(page.locator("#robotic-surgery-note")).toContainText("12,094");
  expect(errors).toEqual([]);
});

test("first visit, analytics opt-in and a sensitive navigator stay ad-free", async ({ page }) => {
  const externalRequests: string[] = [];
  page.on("request", request => {
    if (/googlesyndication|doubleclick|google-analytics|googletagmanager/.test(new URL(request.url()).hostname)) externalRequests.push(request.url());
  });
  await page.goto("/");
  await expect(page.getByRole("button", {name: "Necessary only"})).toBeVisible();
  await page.getByRole("button", {name: "Allow analytics"}).click();
  await page.goto("/articles/20-dollar-tylenol-hospital-prices");
  await expect(page.locator("main h1")).toHaveCount(1);
  await page.goto("/tools/medicare-medicaid-eligibility-check");
  await expect(page.locator("main h1")).toHaveCount(1);
  await page.waitForTimeout(500);
  expect(externalRequests).toEqual([]);
  expect((await page.context().cookies()).filter(c => /^_ga(?:_|$)/.test(c.name))).toEqual([]);
});
