import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const path = "/tools/medicare-medicaid-eligibility-check";

test("NC screening stays private, accessible and usable from entry to official handoff", async ({ page }, testInfo) => {
  await page.addInitScript(() => localStorage.setItem("caf-privacy-consent-v1", "analytics"));
  const telemetry: string[] = [];
  const errors: string[] = [];
  const externalScripts: string[] = [];
  page.on("request", (request) => {
    if (request.resourceType() === "script" && new URL(request.url()).origin !== new URL(page.url()).origin) externalScripts.push(request.url());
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
  await expect(panel.getByText(/do one check per person/i)).toBeVisible();
  await panel.getByLabel("State of residence").selectOption("NC");
  await panel.getByRole("button", { name: "Continue" }).click();
  await panel.getByLabel("Age in years").fill("25");
  await panel.getByRole("button", { name: "Continue" }).click();
  await choose("No");
  await choose("No coverage");
  await choose("No");
  await choose("Neither");
  await choose("No");
  await expect(panel.getByRole("heading", { name: /claim this person as a dependent on their taxes/i })).toBeFocused();
  await choose("No one will claim the person");
  await expect(panel.getByText(/send their own federal tax return/i)).toBeVisible();
  await choose("Yes");
  await choose("No, they are unmarried or live apart and file separately");
  await panel.getByLabel("Number of people").fill("0");
  await panel.getByRole("button", { name: "Continue" }).click();
  await expect(panel.getByText("We count 1:")).toBeVisible();
  await expect(panel.getByText(/get a check every two weeks/i)).toBeVisible();
  await panel.getByLabel("Income amount before taxes").fill("425");
  await panel.getByRole("radio", { name: "Weekly", exact: true }).check();
  await panel.getByRole("button", { name: "Continue" }).click();
  await choose("No");
  await choose("No");
  await choose("No");

  const results = page.locator("#coverage-personalized-results");
  await expect(panel.getByRole("heading", { name: "Possible paths to verify" })).toBeFocused();
  await expect(results.getByRole("heading", { name: "NC adult Medicaid expansion" })).toBeVisible();
  await expect(results.getByText("Within the published income screen")).toBeVisible();
  const adultResult = results.getByRole("heading", { name: "NC adult Medicaid expansion" }).locator("..");
  await expect(adultResult.getByRole("heading", { name: "What this could help pay for" })).toBeVisible();
  await expect(adultResult.getByText(/doctor visits, hospital care, prescriptions/i)).toBeVisible();
  await expect(results.getByText("$1,827.50")).toBeVisible();
  await expect(results.getByRole("link", { name: /apply for nc medicaid/i })).toHaveAttribute("href", "https://medicaid.ncdhhs.gov/apply");
  await expect(results.getByRole("link", { name: /find your official health insurance marketplace/i })).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://communityacquiredfinance.com${path}`);
  expect(await page.evaluate(() => ({ query: location.search, local: JSON.stringify(localStorage), session: JSON.stringify(sessionStorage), overflows: document.documentElement.scrollWidth > innerWidth }))).toEqual({
    query: "", local: '{"caf-privacy-consent-v1":"analytics"}', session: "{}", overflows: false,
  });
  const accessibility = await new AxeBuilder({ page }).include("#eligibility-check").withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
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
  expect(externalScripts).toEqual([]);
  expect(errors).toEqual([]);
});

test("Virginia child screening recounts the family after Back and excludes SSI", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-12-06T18:00:00Z"));
  await page.goto(path, { waitUntil: "networkidle" });
  const panel = page.locator("#eligibility-check");
  const next = async () => {
    const button = panel.getByRole("button", { name: /continue|see possible paths/i });
    await expect(button).toBeEnabled();
    await button.click();
  };
  const choose = async (label: string) => {
    await panel.getByRole("radio", { name: label, exact: true }).check();
    await next();
  };
  await panel.getByLabel("State of residence").selectOption("VA");
  await next();
  await panel.getByLabel("Age in years").fill("7");
  await next();
  for (const label of ["No", "No coverage", "No", "Neither", "A parent or stepparent will claim them", "No", "No, they are unmarried or live apart"]) await choose(label);
  await panel.getByLabel("Number of people").fill("1");
  await next();
  await expect(panel.getByText("We count 3:")).toBeVisible();
  await panel.getByRole("button", { name: "Back" }).click();
  await expect(panel.getByLabel("Number of people")).toHaveValue("1");
  await panel.getByLabel("Number of people").fill("2");
  await next();
  await expect(panel.getByText("We count 4:")).toBeVisible();
  await expect(panel.getByLabel("Total income per month")).toBeVisible();
  await panel.getByRole("button", { name: "Enter jobs, benefits, and other income separately" }).click();
  await panel.getByLabel(/wages or salary before tax withholding/i).fill("4300");
  await panel.getByLabel(/Supplemental Security Income/).fill("750");
  await next();
  await choose("No");
  await choose("No");
  const results = page.locator("#coverage-personalized-results");
  await expect(results.getByRole("heading", { name: "Virginia child Medicaid or FAMIS" })).toBeVisible();
  await expect(results.getByText("$4,300.00")).toBeVisible();
  await expect(results.getByText(/above the lower Medicaid amount/)).toBeVisible();
  await expect(results.getByRole("link", { name: /apply for Medicaid through CoverVA/i })).toHaveAttribute("href", "https://coverva.dmas.virginia.gov/apply");
});

test("a Medicare beneficiary gets cost and care guidance without a MAGI interview", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-12-06T18:00:00Z"));
  await page.goto(path, { waitUntil: "networkidle" });
  const panel = page.locator("#eligibility-check");
  const next = async () => {
    const button = panel.getByRole("button", { name: /continue|see possible paths/i });
    await expect(button).toBeEnabled();
    await button.click();
  };
  const choose = async (label: string) => {
    await panel.getByRole("radio", { name: label, exact: true }).check();
    await next();
  };
  await page.getByRole("link", { name: "Start eligibility check", exact: true }).focus();
  await page.keyboard.press("Enter");
  await expect(panel.getByRole("heading", { name: /what state/i })).toBeFocused();
  await panel.getByLabel("State of residence").selectOption("NC");
  await next();
  await panel.getByLabel("Age in years").fill("70");
  await next();
  for (const label of ["Yes", "No", "No", "Yes", "At home or in the community", "No, they are single or their spouse lives elsewhere"]) await choose(label);
  await panel.getByLabel(/monthly income for medicare premium help/i).fill("1350");
  await panel.getByLabel(/savings and investments for medicare premium help/i).fill("9950");
  await panel.getByText("Compare help with prescription costs", { exact: true }).click();
  await panel.getByLabel(/yearly income for prescription cost help/i).fill("16200");
  await panel.getByLabel(/savings and investments for prescription cost help/i).fill("9950");
  await next();
  const results = page.locator("#coverage-personalized-results");
  await expect(results.getByText(/QMB can help pay/)).toBeVisible();
  await expect(results.getByText(/help with daily tasks such as bathing or dressing/i)).toBeVisible();
  await expect(results.getByText(/lower Medicare drug plan premiums/i)).toBeVisible();
  await expect(results.getByText(/Both estimates are within the published 2026/)).toBeVisible();
  await expect(results.getByText(/waiver slot/)).toBeVisible();
  await expect(results.getByRole("link", { name: /Ask about NC home-based long-term care/ })).toBeVisible();
});

test("California adult uses the nationwide monthly estimate and official handoff", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-12-16T18:00:00Z"));
  await page.goto(path, { waitUntil: "networkidle" });
  const panel = page.locator("#eligibility-check");
  const next = async () => panel.getByRole("button", { name: /continue|see possible paths/i }).click();
  const choose = async (label: string) => {
    await panel.getByRole("radio", { name: label, exact: true }).check();
    await next();
  };
  await panel.getByLabel("State of residence").selectOption("CA");
  await next();
  await panel.getByLabel("Age in years").fill("30");
  await next();
  await choose("No"); await choose("No coverage"); await choose("No");
  await choose("Neither"); await choose("No");
  await choose("No one will claim the person"); await choose("Yes");
  await choose("No, they are unmarried or live apart and file separately");
  await panel.getByLabel("Number of people").fill("0");
  await next();
  await expect(panel.getByLabel("Total income per month")).toBeVisible();
  await panel.getByLabel("Total income per month").fill("1500");
  await next();
  await choose("No"); await choose("No"); await choose("No");
  const results = page.locator("#coverage-personalized-results");
  await expect(results.getByRole("heading", { name: "California adult Medicaid expansion" })).toBeVisible();
  await expect(results.getByText("Within the estimated income guideline")).toBeVisible();
  await expect(results.getByText("$1,835.40")).toBeVisible();
  await expect(results.getByRole("link", { name: "California Department of Health Care Services" })).toHaveAttribute("href", "https://www.dhcs.ca.gov/");
  expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);
  const report = await new AxeBuilder({ page }).include("#eligibility-check").withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  expect(report.violations.map(v => v.id)).toEqual([]);
});

test("South Carolina senior receives the separate state ABD comparison without a denial", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-12-16T18:00:00Z"));
  await page.goto(path, { waitUntil: "networkidle" });
  const panel = page.locator("#eligibility-check");
  const next = async () => panel.getByRole("button", { name: /continue|see possible paths/i }).click();
  const choose = async (label: string) => {
    await panel.getByRole("radio", { name: label, exact: true }).check();
    await next();
  };
  await panel.getByLabel("State of residence").selectOption("SC");
  await next();
  await panel.getByLabel("Age in years").fill("70");
  await next();
  for (const label of ["Yes", "No", "No", "No"]) await choose(label);
  await expect(panel.getByRole("heading", { name: /income and savings for aged or disability Medicaid/i })).toBeVisible();
  await panel.getByRole("radio", { name: "No, they are single or their spouse lives elsewhere", exact: true }).check();
  await panel.getByLabel("Total monthly income before deductions").fill("1300");
  await panel.getByLabel("Estimated countable savings and property").fill("9000");
  await next();
  await choose("No, they are single or their spouse lives elsewhere");
  await next();
  const results = page.locator("#coverage-personalized-results");
  await expect(results.getByRole("heading", { name: "South Carolina aged, blind or disabled Medicaid" })).toBeVisible();
  await expect(results.getByText("Both estimates are within the standard limits")).toBeVisible();
  await expect(results.getByText(/countable resource standard: \$9,950/)).toBeVisible();
  await expect(results.getByText(/Apply even if your estimates exceed/)).toBeVisible();
  const report = await new AxeBuilder({ page }).include("#eligibility-check").withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  expect(report.violations.map(v => v.id)).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);
  await page.getByRole("button", { name: "Copy checklist and links" }).click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).not.toContain("9000");
});
