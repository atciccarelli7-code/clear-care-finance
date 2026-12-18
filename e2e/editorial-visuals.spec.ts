import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { EDITORIAL_COVERS } from "../src/data/editorialCovers";

test.beforeEach(async ({ page }) => {
  await page.route("https://fonts.googleapis.com/**", route => route.fulfill({ status: 200, contentType: "text/css", body: "" }));
  await page.route("**/_vercel/**", route => route.fulfill({ status: 200, contentType: "application/javascript", body: "" }));
  await page.addInitScript(() => localStorage.setItem("caf-privacy-consent-v1", "necessary"));
});

test("publication leads into reporting and existing visual explainers", async ({ page }, testInfo) => {
  await page.goto("/");
  await page.screenshot({ path: testInfo.outputPath("homepage.png"), fullPage: false });
  await expect(page.locator("h1")).toContainText("nonprofit hospital");
  const lead = page.locator("main h1 a");
  const accessibility = await new AxeBuilder({ page }).include("main").withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
  expect(accessibility.violations).toEqual([]);
  await expect(page.locator("main figure")).toContainText("$5.90");
  await expect(page.locator("main figure")).toContainText("$14.50");
  await lead.click();
  await expect(page).toHaveURL(/what-nonprofit-hospital-actually-means/);
  await expect(page.getByRole("heading", { level: 1, name: "What a Nonprofit Hospital Actually Is (and Isn’t)", exact: true })).toBeVisible();
  await expect(page.locator("figure img[alt^='Conceptual illustration']").first()).toBeVisible();
  await page.goBack();
  await page.getByRole("link", { name: /Explore visual explainers/ }).click();
  await expect(page.locator("#visual-explainers-heading")).toBeVisible({ timeout: 20_000 });
});

test("article navigation resets social previews and preserves a working utility", async ({ page }) => {
  await page.goto("/articles/20-dollar-tylenol-hospital-prices");
  await page.getByRole("link", { name: "Open tool", exact: true }).click();
  await expect(page).toHaveURL(/tools\/eob-to-bill-match-checker/);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", "https://communityacquiredfinance.com/icon-512.png");
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary");
  await expect(page.locator("main h1")).toBeVisible();
  expect(await page.locator("main input").count()).toBeGreaterThan(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  const result = await new AxeBuilder({ page }).include("main").withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
  expect(result.violations).toEqual([]);
});

for (const [slug, cover] of Object.entries(EDITORIAL_COVERS)) {
  test(`${slug}: responsive artwork, metadata, and accessible reading`, async ({ page, request }) => {
    const response = await request.get(`/articles/${slug}`);
    expect(response.status()).toBe(200);
    const html = await response.text();
    expect(html).toContain(`https://communityacquiredfinance.com/images/editorial/${cover.file}-og.jpg`);
    expect(html).toContain('content="summary_large_image"');
    await page.goto(`/articles/${slug}`);
    const hero = page.locator("figure").filter({ has: page.getByAltText(cover.alt, { exact: true }) });
    await expect(hero).toBeVisible();
    const img = hero.locator("img");
    expect(await img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
    await expect(hero.locator("figcaption")).toContainText("Conceptual");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://communityacquiredfinance.com/articles/${slug}`);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const results = await new AxeBuilder({ page }).include("main").withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
    expect(results.violations).toEqual([]);
    await page.setViewportSize({ width: 320, height: 800 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    const social = await request.get(`/images/editorial/${cover.file}-og.jpg`);
    expect(social.status()).toBe(200);
    expect(social.headers()["content-type"]).toContain("image/jpeg");
  });
}


test("dark reading surfaces and navigation retain contrasting, light decision worksheets", async ({ page }, testInfo) => {
  await page.goto("/");
  await expect(page.locator("main")).toHaveCSS("color-scheme", "dark");
  await expect(page.locator("header").first()).toHaveCSS("color-scheme", "dark");
  await expect(page.locator("footer").last()).toHaveCSS("color-scheme", "dark");
  if (page.viewportSize()!.width >= 1280) {
    const desktopNav = page.getByRole("navigation", { name: "Primary navigation", exact: true });
    await expect(desktopNav.getByRole("link", { name: "Articles", exact: true })).toHaveCSS("white-space", "nowrap");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
  await page.screenshot({ path: testInfo.outputPath("dark-home.png"), fullPage: true });
  const homepage = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
  expect(homepage.violations.map(({ id }) => id)).toEqual([]);
  await page.getByRole("link", { name: "Read the margin analysis →" }).click();
  await expect(page.locator("main")).toHaveCSS("color-scheme", "dark");
  await expect(page.locator("figure img[alt^='Conceptual illustration']").first()).toBeVisible();
  await expect(page.locator("figure figcaption").filter({ hasText: "AI-generated" }).first()).toBeVisible();
  await page.screenshot({ path: testInfo.outputPath("dark-article.png"), fullPage: false });
  await page.goto("/tools/medicare-medicaid-eligibility-check");
  await expect(page.locator("main")).toHaveCSS("color-scheme", "light");
  await expect(page.locator("header").first()).toHaveCSS("color-scheme", "dark");
  await expect(page.locator("main h1")).toBeVisible();
  await page.goto("/articles");
  await expect(page.locator("main")).toHaveCSS("color-scheme", "dark");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.emulateMedia({ media: "print" });
  await expect(page.locator("main")).toHaveCSS("color-scheme", "light");
});
