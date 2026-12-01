import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("caf-privacy-consent-v1", "necessary"));
});

test("the article payment split applies deductible, coinsurance and the remaining limit", async ({ page, isMobile }) => {
  await page.goto("/articles/allowed-amount-medical-bills");
  const figure = page.locator("#visual-bill-to-payment figure");
  const split = figure.locator(".cfv-legend");
  await expect(figure).toContainText("$800.00 left");
  await expect(figure).toContainText("$3,200.00 left");
  await expect(split).toContainText("$1,140.00");
  await expect(split).toContainText("$1,360.00");
  const disclosure = figure.getByText("Change the example amounts", { exact: true });
  if (isMobile) {
    await disclosure.tap();
  } else {
    await disclosure.focus();
    await page.keyboard.press("Enter");
    await page.keyboard.press("Tab");
    await expect(figure.getByLabel("Billed charge ($)", { exact: true })).toBeFocused();
  }
  const spent = figure.getByLabel("Counted toward out-of-pocket limit ($)", { exact: true });
  await spent.fill("4800");
  await expect(split).toContainText("$200.00 deductible + $0.00 copay + $0.00 coinsurance");
  await expect(split).toContainText("$2,300.00");
  await spent.fill("5000");
  await expect(split).toContainText("$2,500.00");
  await figure.getByRole("button", { name: "Reset the example" }).click();
  await figure.getByLabel("Copay for this claim ($)", { exact: true }).fill("25");
  await expect(split).toContainText("$800.00 deductible + $25.00 copay + $335.00 coinsurance");
  await figure.getByLabel("Counted toward deductible ($)", { exact: true }).fill("2000");
  await expect(figure).toContainText("Enter an out-of-pocket amount at least as large");
  await spent.fill("2100");
  await expect(split).toContainText("$0.00 deductible + $25.00 copay + $495.00 coinsurance");
  const allowed = figure.getByLabel("Allowed amount ($)", { exact: true });
  await allowed.fill("7000");
  await expect(figure).toContainText("must be at or below the billed charge");
  await figure.getByRole("button", { name: "Reset the example" }).click();
  await allowed.fill("500");
  await expect(split).toContainText("$500.00 deductible + $0.00 copay + $0.00 coinsurance");
  await allowed.fill("2500");
  await figure.getByLabel("Coinsurance (%)", { exact: true }).fill("0");
  await expect(split).toContainText("$800.00 deductible + $0.00 copay + $0.00 coinsurance");
  await figure.getByLabel("Coinsurance (%)", { exact: true }).fill("101");
  await expect(figure).toContainText("whole coinsurance percentage from 0 to 100");
  await figure.getByRole("button", { name: "Reset the example" }).click();
  await figure.getByText("How a family deductible works", { exact: true }).click();
  await figure.getByLabel("Family deductible structure").selectOption("aggregate");
  await expect(figure.getByText(/\$1,500 left on the shared family deductible/)).toBeVisible();
  await figure.getByLabel("Family deductible structure").selectOption("embedded");
  await expect(figure.getByText(/\$800 left for that person/)).toBeVisible();
  const axe = await new AxeBuilder({ page }).include("#visual-bill-to-payment").withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
  expect(axe.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(node => node.target) }))).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width);
});

test("the annotated EOB separates noncovered charges and prior payments from the covered split", async ({ page }) => {
  await page.goto("/articles/how-to-read-an-eob");
  const figure = page.locator("#visual-eob-match");
  await figure.getByText("Noncovered charge · $200", { exact: true }).click();
  await expect(figure.getByText(/check the reason code, plan terms/)).toBeVisible();
  await figure.getByText("Insurance payment · $220", { exact: true }).click();
  await expect(figure.getByText(/after \$180 in patient cost sharing/)).toBeVisible();
  await expect(figure.getByText(/a \$355 bill for the same claim adds up/)).toBeVisible();
});

test("the Part A timeline separates rate years and stops covered-day math after day 100", async ({ page }) => {
  await page.goto("/articles/does-medicare-cover-rehab-after-hospital-stay");
  const figure = page.locator("#visual-medicare-snf");
  await expect(figure).toContainText("$2,170.00 in 2026 SNF coinsurance");
  await figure.getByLabel("Calendar year").selectOption("2027");
  await expect(figure).toContainText("$1,776.00 deductible");
  await expect(figure).toContainText("$2,220.00 in 2027 SNF coinsurance");
  const days = figure.getByLabel("Example SNF stay (days)");
  await days.fill("20");
  await expect(figure).toContainText("$0.00 in 2027 SNF coinsurance");
  await days.fill("21");
  await expect(figure).toContainText("$222.00 in 2027 SNF coinsurance");
  await days.fill("101");
  await expect(figure).toContainText("$17,760.00 in 2027 SNF coinsurance");
  await expect(figure).toContainText("Days beyond this benefit period’s SNF limit: 1");
  await days.fill("121");
  await expect(figure).toContainText("Enter a whole number from 0 to 120 days.");
});

test("the length-of-stay article links directly to the transfer responsibilities", async ({ page }) => {
  await page.goto("/articles/why-hospitals-care-about-length-of-stay");
  await page.getByRole("link", { name: "See who owns each step of a rehab transfer" }).click();
  await expect(page).toHaveURL(/what-happens-while-hospital-is-waiting-on-insurance#article-system-map-heading$/);
  await expect(page.getByRole("heading", { name: "Confirm facility acceptance" })).toBeVisible();
});
