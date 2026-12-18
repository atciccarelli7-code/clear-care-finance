import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Locator, type Page } from "@playwright/test";

const preparePage = async (page: Page) => {
  await page.route("**/_vercel/**", async (route) => {
    const isScript = new URL(route.request().url()).pathname.endsWith(".js");
    await route.fulfill(isScript
      ? { status: 200, contentType: "application/javascript", body: "" }
      : { status: 204, body: "" });
  });
  await page.addInitScript(() => {
    localStorage.setItem("caf-privacy-consent-v1", "necessary");
  });
};

const expectNoHorizontalOverflow = async (page: Page) => {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);
};

const expectNoSeriousAccessibilityViolations = async (page: Page) => {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  const severe = results.violations.filter((violation) => violation.impact === "serious" || violation.impact === "critical");
  expect(severe, severe.map((item) => `${item.id}: ${item.help}`).join("\n")).toEqual([]);
};

const mobileNavigation = (page: Page) => page.getByRole("navigation", { name: "Mobile navigation", exact: true });

const ensureDisclosureOpen = async (navigation: Locator, label: string) => {
  const details = navigation.locator("details").filter({ hasText: label });
  if (!(await details.evaluate((node) => (node as HTMLDetailsElement).open))) {
    await details.locator("summary").click();
  }
  return details;
};

test.beforeEach(async ({ page }) => {
  await preparePage(page);
});

test("desktop header leaves space between the wordmark, navigation, and email", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-chromium");

  await page.goto("/");
  const header = page.getByRole("banner");
  const home = header.getByRole("link", { name: "Community Acquired Finance home" });
  const articles = header.getByRole("link", { name: "Articles", exact: true });
  const explore = header.getByRole("button", { name: "Open the complete CAF navigation" });
  const email = header.getByRole("link", { name: "Monthly email", exact: true });

  for (const width of [1280, 1440, 1535, 1536, 1600, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.evaluate(() => document.fonts.ready);

    const [homeBox, articlesBox, exploreBox, emailBox] = await Promise.all(
      [home, articles, explore, email].map((element) => element.boundingBox()),
    );
    expect(homeBox, `home at ${width}px`).not.toBeNull();
    expect(articlesBox, `Articles at ${width}px`).not.toBeNull();
    expect(exploreBox, `Explore CAF at ${width}px`).not.toBeNull();
    expect(emailBox, `Monthly email at ${width}px`).not.toBeNull();

    expect(articlesBox!.x - (homeBox!.x + homeBox!.width), `wordmark to Articles gap at ${width}px`).toBeGreaterThanOrEqual(8);
    expect(emailBox!.x - (exploreBox!.x + exploreBox!.width), `Explore CAF to email gap at ${width}px`).toBeGreaterThanOrEqual(8);
    expect(emailBox!.x + emailBox!.width).toBeLessThan(width);

    await explore.click();
    await expect(page.getByRole("dialog", { name: "Explore CAF services" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(explore).toBeFocused();
    await expectNoHorizontalOverflow(page);
  }
});

test("desktop and intermediate-width visitors can discover the publication, free services, and the flagship system", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-chromium");
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/");

  const primary = page.getByRole("navigation", { name: "Primary navigation", exact: true });
  await expect(primary).toBeVisible();
  await expect(primary.getByRole("link", { name: "Articles", exact: true })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Editorial sections" }).getByRole("link", { name: "Healthcare Business", exact: true })).toBeVisible();
  await expect(primary.getByRole("link", { name: "Guides & Tools", exact: true })).toBeVisible();

  const trigger = page.getByRole("button", { name: "Open the complete CAF navigation" });
  await trigger.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Explore CAF services" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("heading", { name: "Explore all of CAF", exact: true })).toBeVisible();
  await expect(dialog.getByRole("heading", { name: "Read or find a starting point", exact: true })).toBeVisible();
  await expect(dialog.getByRole("heading", { name: "Healthcare-worker decisions", exact: true })).toBeVisible();
  await expect(dialog.getByRole("heading", { name: "Patient and caregiver decisions", exact: true })).toBeVisible();
  await expect(dialog.getByRole("heading", { name: "Subject hubs and guides", exact: true })).toBeVisible();

  const flagship = dialog.getByRole("link", { name: /Benefits Decision System/ });
  await expect(flagship).toContainText(/free, browser-based workflow/i);
  await expect(dialog.getByRole("link", { name: /Compare job offers/ })).toContainText(/beyond hourly pay/i);
  await expect(dialog.getByRole("link", { name: /Hospital Bill & Assistance/ })).toContainText(/financial-assistance policy/i);
  await expect(dialog.getByRole("link", { name: /Hospital & Patient Guide/ })).toContainText(/discharge/i);

  await expectNoHorizontalOverflow(page);
  await expectNoSeriousAccessibilityViolations(page);

  await flagship.click();
  await expect(page).toHaveURL(/\/healthcare-workers$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(/understand your benefits/i);
  await expect(page.getByRole("heading", { name: "Healthcare Worker Benefits Decision System", exact: true })).toBeVisible();
  await expect(page.locator("#benefits-decision-system").getByText("Available now · free", { exact: true })).toBeVisible();
});

test("short desktop viewports keep lower Explore CAF destinations reachable", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop-chromium");
  await page.setViewportSize({ width: 1280, height: 480 });
  await page.goto("/");

  await page.getByRole("button", { name: "Open the complete CAF navigation" }).click();
  const dialog = page.getByRole("dialog", { name: "Explore CAF services" });
  await expect(dialog).toBeVisible();

  const metrics = await dialog.evaluate((element) => {
    const rect = element.getBoundingClientRect();
    return {
      clientHeight: element.clientHeight,
      scrollHeight: element.scrollHeight,
      bottom: rect.bottom,
      viewportHeight: window.innerHeight,
      overflowY: window.getComputedStyle(element).overflowY,
    };
  });

  expect(metrics.bottom).toBeLessThanOrEqual(metrics.viewportHeight + 1);
  expect(metrics.scrollHeight).toBeGreaterThan(metrics.clientHeight);
  expect(["auto", "scroll"]).toContain(metrics.overflowY);

  const careerDecision = dialog.getByRole("link", { name: /Healthcare Career Decision Center/ });
  await careerDecision.scrollIntoViewIfNeeded();
  await expect(careerDecision).toBeVisible();
  await careerDecision.click();
  await expect(page).toHaveURL(/\/healthcare-workers\/career-decisions$/);
});

test("320-pixel mobile navigation groups choices and restores focus on Escape", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile-chromium");
  await page.setViewportSize({ width: 320, height: 760 });
  await page.goto("/");

  const trigger = page.getByRole("button", { name: "Open menu" });
  await trigger.click();
  const mobileNav = mobileNavigation(page);
  await expect(mobileNav).toBeVisible();
  await expect(mobileNav.getByRole("link", { name: /Read CAF/ })).toBeFocused();
  await expect(mobileNav.getByRole("link", { name: /Start Here/ })).toBeVisible();
  await expect(mobileNav.getByRole("link", { name: /Free tools/ })).toBeVisible();

  await expect(mobileNav.getByText("Healthcare-worker decisions")).toBeVisible();
  await expect(mobileNav.getByText("Patient and caregiver decisions")).toBeVisible();
  await expect(mobileNav.getByText("Subject hubs and guides")).toBeVisible();

  const patientGroup = await ensureDisclosureOpen(mobileNav, "Patient and caregiver decisions");
  await expect(patientGroup.getByRole("link", { name: /Hospital Bill & Assistance/ })).toBeVisible();
  await expect(patientGroup.getByRole("link", { name: /Prior Authorization Next Step/ })).toBeVisible();

  await expectNoHorizontalOverflow(page);
  await expectNoSeriousAccessibilityViolations(page);

  await page.keyboard.press("Escape");
  await expect(mobileNav).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("short mobile viewports keep expanded navigation internally scrollable", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile-chromium");
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/");

  await page.getByRole("button", { name: "Open menu" }).click();
  const mobileNav = mobileNavigation(page);
  await expect(mobileNav).toBeVisible();

  for (const label of [
    "Healthcare-worker decisions",
    "Patient and caregiver decisions",
    "Subject hubs and guides",
  ]) {
    await ensureDisclosureOpen(mobileNav, label);
  }

  const metrics = await mobileNav.evaluate((element) => {
    const rect = element.getBoundingClientRect();
    const style = window.getComputedStyle(element);
    return {
      clientHeight: element.clientHeight,
      scrollHeight: element.scrollHeight,
      top: rect.top,
      bottom: rect.bottom,
      viewportHeight: window.innerHeight,
      overflowY: style.overflowY,
      overscrollBehaviorY: style.overscrollBehaviorY,
      touchAction: style.touchAction,
    };
  });

  expect(metrics.top).toBeGreaterThanOrEqual(63);
  expect(metrics.bottom).toBeLessThanOrEqual(metrics.viewportHeight + 1);
  expect(metrics.scrollHeight).toBeGreaterThan(metrics.clientHeight);
  expect(["auto", "scroll"]).toContain(metrics.overflowY);
  expect(metrics.overscrollBehaviorY).toBe("contain");
  expect(metrics.touchAction).toContain("pan-y");

  const monthlyEmail = mobileNav.getByRole("link", { name: "Monthly email" });
  await monthlyEmail.scrollIntoViewIfNeeded();
  await expect(monthlyEmail).toBeVisible();
  expect(await mobileNav.evaluate((element) => element.scrollTop)).toBeGreaterThan(0);

  await monthlyEmail.click();
  await expect(page).toHaveURL(/\/newsletter$/);
});

test("mobile visitors can reach worker, patient, coverage, and learning destinations", async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== "mobile-chromium");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  let mobileNav = mobileNavigation(page);

  const workerGroup = await ensureDisclosureOpen(mobileNav, "Healthcare-worker decisions");
  await workerGroup.getByRole("link", { name: /Compare job offers/ }).click();
  await expect(page).toHaveURL(/\/tools\/healthcare-worker-total-compensation-comparison$/);

  await page.getByRole("button", { name: "Open menu" }).click();
  mobileNav = mobileNavigation(page);
  let coverageGroup = await ensureDisclosureOpen(mobileNav, "Subject hubs and guides");
  await coverageGroup.getByRole("link", { name: /Medicare & Medicaid/ }).click();
  await expect(page).toHaveURL(/\/medicare-care-costs$/);

  await page.getByRole("button", { name: "Open menu" }).click();
  mobileNav = mobileNavigation(page);
  coverageGroup = await ensureDisclosureOpen(mobileNav, "Subject hubs and guides");
  await coverageGroup.getByRole("link", { name: /Quick Guides/ }).click();
  await expect(page).toHaveURL(/\/guides$/);
  await expectNoHorizontalOverflow(page);
});
