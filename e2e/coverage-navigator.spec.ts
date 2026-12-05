import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const path = "/tools/medicare-medicaid-eligibility-check";

test("NC screening stays private, accessible and usable from entry to official handoff", async ({ page }, testInfo) => {
  await page.addInitScript(() => localStorage.setItem("caf-privacy-consent-v1", "analytics"));
  const telemetry: string[] = [];
  const errors: string[] = [];
  page.on("request", (request) => {
    if (request.method() !== "GET" || /analytics|speed-insights|googletagmanager|doubleclick|googlesyndication|\/_vercel\//i.test(request.url())) telemetry.push(request.url());
  });
  page.on("pageerror", (error) => errors.push(error.message));
  await page.clock.setFixedTime(new Date("2026-12-04T18:00:00Z"));
  await page.goto(path, { waitUntil: "networkidle" });

  const panel = page.locator("#eligibility-check");
  const choose = async (label: string) => {
    await panel.getByRole("radio", { name: label, exact: true }).check();
    await panel.getByRole("button", { name: /continue|see possible paths/i }).click();
  };

  await expect(page.getByRole("heading", { level: 1, name: "CAF Coverage Navigator" })).toBeVisible();
  await page.screenshot({ path: testInfo.outputPath("coverage-landing.png") });
  await page.getByRole("link", { name: "Start eligibility check", exact: true }).click();
  await expect(panel.getByRole("heading", { name: /what state/i })).toBeFocused();
  await panel.getByLabel("State of residence").selectOption("NC");
  await panel.getByRole("button", { name: "Continue" }).click();
  await panel.getByLabel("Age in years").fill("25");
  await panel.getByRole("button", { name: "Continue" }).click();
  await choose("No");
  await choose("No coverage");
  await choose("No");
  await choose("Neither");
  await choose("No");
  await expect(panel.getByRole("heading", { name: /who medicaid would count/i })).toBeFocused();
  await expect(panel.getByText(/even if you live with roommates/i)).toBeVisible();
  await expect(panel.getByText(/continue without an income comparison/i)).toBeVisible();
  await choose("Yes");
  await panel.getByLabel("Household size").fill("1");
  await panel.getByRole("button", { name: "Continue" }).click();
  await panel.getByLabel("Approximate gross household income").fill("1835.50");
  await panel.getByRole("radio", { name: "Monthly", exact: true }).check();
  await panel.getByRole("button", { name: "Continue" }).click();
  await choose("No");
  await choose("No");
  await choose("No");

  const results = page.locator("#coverage-personalized-results");
  await expect(panel.getByRole("heading", { name: "Possible paths to verify" })).toBeFocused();
  await expect(results.getByRole("heading", { name: "NC adult Medicaid expansion" })).toBeVisible();
  await expect(results.getByText("Within the published income screen")).toBeVisible();
  await expect(results.getByRole("link", { name: /apply for nc medicaid/i })).toHaveAttribute("href", "https://medicaid.ncdhhs.gov/apply");
  await expect(results.getByRole("link", { name: /find your official health insurance marketplace/i })).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://communityacquiredfinance.com${path}`);
  expect(await page.evaluate(() => ({ query: location.search, local: JSON.stringify(localStorage), session: JSON.stringify(sessionStorage), overflows: document.documentElement.scrollWidth > innerWidth }))).toEqual({
    query: "", local: '{"caf-privacy-consent-v1":"analytics"}', session: "{}", overflows: false,
  });
  const accessibility = await new AxeBuilder({ page }).include("#eligibility-check").withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  expect(accessibility.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) }))).toEqual([]);
  await results.locator("figure").scrollIntoViewIfNeeded();
  await page.screenshot({ path: testInfo.outputPath("coverage-results.png") });
  await page.emulateMedia({ media: "print" });
  await expect(results.getByRole("heading", { name: "Documents to gather" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 1, name: "CAF Coverage Navigator" })).toBeHidden();
  await page.emulateMedia({ media: "screen" });
  await page.getByRole("button", { name: "Copy checklist and links" }).click();
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toContain("Documents to gather");
  expect(copied).not.toContain("1835");
  await page.reload({ waitUntil: "networkidle" });
  await expect(panel.getByLabel("State of residence")).toHaveValue("");
  expect(telemetry).toEqual([]);
  expect(errors).toEqual([]);
});
