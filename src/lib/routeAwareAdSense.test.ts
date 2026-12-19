import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  ADSENSE_SCRIPT_ID,
  ADSENSE_SCRIPT_SRC,
  isAdEligiblePath,
  isAdFreePath,
  syncAdSenseForPath,
} from "@/lib/routeAwareAdSense";
import { ADVERTISING_CONSENT_KEY, PRIVACY_CONSENT_KEY, applyPrivacyConsent } from "@/lib/privacyConsent";
import { EDITORIAL_LIBRARY_CLASSIFICATIONS } from "@/data/editorialLibraryAudit";
import { getExplicitAdEligibleRoutes } from "@/lib/contentGovernance";

const REVIEWED_ARTICLE_PATH = "/articles/how-to-read-an-eob";
const UNREVIEWED_ARTICLE_PATH = "/articles/future-unreviewed-article";
const ELIGIBILITY_PATH = "/tools/medicare-medicaid-eligibility-check";
const BLUEPRINT_PATH = "/tools/healthcare-worker-benefits-blueprint";
const ACTION_PLAN_PATH = "/tools/employer-benefits-action-plan";
const PRIOR_AUTH_PATH = "/tools/prior-authorization-next-step-guide";
const TOTAL_COMPENSATION_PATH = "/tools/healthcare-worker-total-compensation-comparison";
const LEGACY_PRIOR_AUTH_PATH = "/insurance/prior-authorization-guide";

const removeManagedScript = () => {
  document.getElementById(ADSENSE_SCRIPT_ID)?.remove();
};

beforeEach(() => {
  window.localStorage.setItem(ADVERTISING_CONSENT_KEY, "allowed");
});
afterEach(() => {
  removeManagedScript();
  window.localStorage.clear();
  delete window.adsbygoogle;
});

describe("route-aware AdSense guard", () => {
  it("keeps every tool route ad-free, including future tool routes", () => {
    for (const path of [
      ELIGIBILITY_PATH,
      BLUEPRINT_PATH,
      ACTION_PLAN_PATH,
      PRIOR_AUTH_PATH,
      TOTAL_COMPENSATION_PATH,
      "/tools",
      "/tools/future-tool",
    ]) {
      expect(isAdFreePath(path)).toBe(true);
      expect(isAdFreePath(`${path}/`)).toBe(true);
      expect(isAdEligiblePath(path)).toBe(false);
    }
  });

  it.each([
    ["home", "/"],
    ["start page", "/start-here"],
    ["article index", "/articles"],
    ["topic index", "/topics"],
    ["individual topic guide", "/topics/retirement-accounts"],
    ["broad hub", "/medicare-care-costs"],
    ["hospital patient guide", "/patients-families/hospital-guide"],
    ["clinical blood-thinner article", "/articles/why-am-i-getting-a-blood-thinner-in-the-hospital"],
    ["clinical medication-change article", "/articles/why-did-the-hospital-stop-or-change-my-home-medications"],
    ["reviewed sensitive Medicare article", "/articles/what-does-medicare-not-cover"],
    ["future unreviewed article", UNREVIEWED_ARTICLE_PATH],
    ["Medicare overview", "/articles/medicare-options-explained"],
    ["newsletter", "/newsletter"],
    ["contact", "/contact"],
    ["organization pilot", "/for-organizations"],
    ["about", "/about"],
    ["methodology", "/methodology"],
    ["editorial policy", "/editorial-policy"],
    ["disclosures", "/disclosures"],
    ["privacy policy", "/privacy-policy"],
    ["terms", "/terms-of-use"],
    ["printable checklist", "/insurance/hospital-discharge-coverage/printable"],
    ["unknown route", "/not-a-real-route"],
  ])("keeps the %s screen ad-free", (_label, path) => {
    expect(isAdFreePath(path)).toBe(true);
    expect(syncAdSenseForPath(path, `https://communityacquiredfinance.com${path}`)).toBe("blocked");
    expect(document.getElementById(ADSENSE_SCRIPT_ID)).toBeNull();
  });

  it.each([
    ["reviewed insurer equity feature", "/articles/illusion-of-pricing-power-health-insurers"],
    ["reviewed EOB article", REVIEWED_ARTICLE_PATH],
    ["reviewed prescription coverage article", "/articles/prescription-coverage-open-enrollment-checklist"],
    ["reviewed retirement article", "/articles/how-hospital-403b-matching-works"],
    ["reviewed open-enrollment article", "/articles/open-enrollment-mistakes-healthcare-workers"],
    ["reviewed medical-billing explainer", "/articles/facility-fee-vs-professional-fee"],
    ["reviewed shift-spending article", "/articles/hospital-cafe-habit"],
  ])("allows AdSense only on explicitly reviewed publisher-content: %s", (_label, path) => {
    expect(isAdEligiblePath(path)).toBe(true);
    expect(isAdFreePath(path)).toBe(false);
  });

  it("exposes the reconciled publisher inventory without duplicate routes", () => {
    const routes = getExplicitAdEligibleRoutes();
    expect(routes).toContain(REVIEWED_ARTICLE_PATH);
    expect(new Set(routes).size).toBe(routes.length);
    expect(routes.every((route) => route.startsWith("/articles/"))).toBe(true);
  });

  it.each(EDITORIAL_LIBRARY_CLASSIFICATIONS["DE-EMPHASIZE"])("keeps legacy editorial content ad-free: %s", (slug) => {
    const path = `/articles/${slug}`;
    expect(syncAdSenseForPath(path, `https://communityacquiredfinance.com${path}`)).toBe("blocked");
    expect(document.getElementById(ADSENSE_SCRIPT_ID)).toBeNull();
  });

  it("blocks a fresh visit or analytics-only consent even on an eligible article", () => {
    window.localStorage.clear();
    const href = `https://communityacquiredfinance.com${REVIEWED_ARTICLE_PATH}`;
    expect(syncAdSenseForPath(REVIEWED_ARTICLE_PATH, href)).toBe("blocked");
    window.localStorage.setItem(PRIVACY_CONSENT_KEY, "analytics");
    expect(syncAdSenseForPath(REVIEWED_ARTICLE_PATH, href)).toBe("blocked");
    expect(document.getElementById(ADSENSE_SCRIPT_ID)).toBeNull();
  });

  it("pauses requests and reloads when advertising consent is revoked", () => {
    const href = `https://communityacquiredfinance.com${REVIEWED_ARTICLE_PATH}`;
    syncAdSenseForPath(REVIEWED_ARTICLE_PATH, href);
    expect(window.adsbygoogle?.requestNonPersonalizedAds).toBe(1);
    applyPrivacyConsent("necessary");
    const replaceLocation = vi.fn();
    expect(syncAdSenseForPath(REVIEWED_ARTICLE_PATH, href, { replaceLocation })).toBe("reload");
    expect(window.adsbygoogle?.pauseAdRequests).toBe(1);
    expect(replaceLocation).toHaveBeenCalledWith(href);
  });

  it("loads the managed script once on eligible publisher-content", () => {
    expect(syncAdSenseForPath(REVIEWED_ARTICLE_PATH, `https://communityacquiredfinance.com${REVIEWED_ARTICLE_PATH}`)).toBe("loaded");
    expect(
      syncAdSenseForPath(
        "/articles/prescription-coverage-open-enrollment-checklist",
        "https://communityacquiredfinance.com/articles/prescription-coverage-open-enrollment-checklist",
      ),
    ).toBe("present");

    const script = document.getElementById(ADSENSE_SCRIPT_ID) as HTMLScriptElement | null;
    expect(script).not.toBeNull();
    expect(script).toHaveAttribute("src", ADSENSE_SCRIPT_SRC);
    expect(script).toHaveAttribute("crossorigin", "anonymous");
    expect(script).not.toHaveAttribute("data-caf-managed");
    expect(document.querySelectorAll(`#${ADSENSE_SCRIPT_ID}`)).toHaveLength(1);
  });

  it.each([
    ["eligibility checker", ELIGIBILITY_PATH],
    ["benefits blueprint", BLUEPRINT_PATH],
    ["employer benefits action plan", ACTION_PLAN_PATH],
    ["prior authorization guide", PRIOR_AUTH_PATH],
    ["total compensation comparison", TOTAL_COMPENSATION_PATH],
    ["tool library", "/tools"],
    ["privacy policy", "/privacy-policy"],
    ["future unreviewed article", UNREVIEWED_ARTICLE_PATH],
  ])("requests a clean reload when navigation enters the ad-free %s after AdSense loaded", (_label, path) => {
    syncAdSenseForPath(REVIEWED_ARTICLE_PATH, `https://communityacquiredfinance.com${REVIEWED_ARTICLE_PATH}`);
    const replaceLocation = vi.fn();
    const target = `https://communityacquiredfinance.com${path}`;

    const action = syncAdSenseForPath(path, target, { replaceLocation });

    expect(action).toBe("reload");
    expect(replaceLocation).toHaveBeenCalledOnce();
    expect(replaceLocation).toHaveBeenCalledWith(target);
  });

  it("keeps an ad-free to ad-free transition clean without forcing a reload", () => {
    const replaceLocation = vi.fn();

    expect(
      syncAdSenseForPath("/tools", "https://communityacquiredfinance.com/tools", { replaceLocation }),
    ).toBe("blocked");
    expect(
      syncAdSenseForPath("/privacy-policy", "https://communityacquiredfinance.com/privacy-policy", {
        replaceLocation,
      }),
    ).toBe("blocked");
    expect(replaceLocation).not.toHaveBeenCalled();
    expect(document.getElementById(ADSENSE_SCRIPT_ID)).toBeNull();
  });

  it("redirects legacy client navigation to the canonical prior authorization tool", () => {
    const replaceLocation = vi.fn();

    const action = syncAdSenseForPath(
      LEGACY_PRIOR_AUTH_PATH,
      `https://communityacquiredfinance.com${LEGACY_PRIOR_AUTH_PATH}?source=hub#start`,
      { replaceLocation },
    );

    expect(action).toBe("reload");
    expect(replaceLocation).toHaveBeenCalledWith(`https://communityacquiredfinance.com${PRIOR_AUTH_PATH}`);
    expect(document.getElementById(ADSENSE_SCRIPT_ID)).toBeNull();
  });
});
