import { useSyncExternalStore } from "react";

const GOOGLE_ANALYTICS_DISABLE_KEY = "ga-disable-G-2MR6ZCDJ1W";
const GOOGLE_ANALYTICS_COOKIES = new Set(["_ga", "_ga_2MR6ZCDJ1W"]);

export const PRIVACY_CONSENT_KEY = "caf-privacy-consent-v1";
export const ADVERTISING_CONSENT_KEY = "caf-advertising-consent-v1";
export const OPEN_PRIVACY_CHOICES_EVENT = "caf:open-privacy-choices";
export const PRIVACY_CONSENT_CHANGED_EVENT = "caf:privacy-consent-changed";

export type PrivacyConsentChoice = "necessary" | "analytics";

export const readPrivacyConsent = (): PrivacyConsentChoice | null => {
  if (typeof window === "undefined") return null;

  try {
    const value = window.localStorage.getItem(PRIVACY_CONSENT_KEY);
    return value === "necessary" || value === "analytics" ? value : null;
  } catch {
    return null;
  }
};

export const hasAdvertisingChoice = () => {
  if (typeof window === "undefined") return false;
  try {
    const value = window.localStorage.getItem(ADVERTISING_CONSENT_KEY);
    return value === "allowed" || value === "denied";
  } catch {
    return false;
  }
};

export const hasGlobalPrivacyControl = () =>
  typeof navigator !== "undefined" &&
  (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;

let advertisingConsentUnavailable = false;

export const readAdvertisingConsent = () => {
  if (typeof window === "undefined" || advertisingConsentUnavailable || hasGlobalPrivacyControl()) return false;
  try {
    return window.localStorage.getItem(ADVERTISING_CONSENT_KEY) === "allowed";
  } catch {
    return false;
  }
};

const expireAnalyticsCookies = () => {
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=", 1)[0].trim();
    if (!GOOGLE_ANALYTICS_COOKIES.has(name)) continue;

    const expired = `${name}=; Max-Age=0; Path=/`;
    document.cookie = expired;
    document.cookie = `${expired}; Domain=communityacquiredfinance.com`;
  }
};

// GA is paused for all consent choices; clear legacy cookies for returning visitors.
if (typeof window !== "undefined") {
  expireAnalyticsCookies();
}

const subscribeToAnalyticsConsent = (onChange: () => void) => {
  window.addEventListener(PRIVACY_CONSENT_CHANGED_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(PRIVACY_CONSENT_CHANGED_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
};

export const useAnalyticsConsent = () => useSyncExternalStore(
  subscribeToAnalyticsConsent,
  () => readPrivacyConsent() === "analytics",
  () => false,
);

export const applyPrivacyConsent = (choice: PrivacyConsentChoice, allowAdvertising?: boolean) => {
  if (typeof window === "undefined") return;

  try {
    if (allowAdvertising === undefined) {
      // A pre-activation analytics choice is not an informed ad preference.
      window.localStorage.removeItem(ADVERTISING_CONSENT_KEY);
    } else {
      window.localStorage.setItem(ADVERTISING_CONSENT_KEY, allowAdvertising && !hasGlobalPrivacyControl() ? "allowed" : "denied");
    }
    window.localStorage.setItem(PRIVACY_CONSENT_KEY, choice);
    advertisingConsentUnavailable = false;
  } catch {
    advertisingConsentUnavailable = true;
    // A storage failure must not authorize optional advertising.
  }

  expireAnalyticsCookies();
  window.dispatchEvent(
    new CustomEvent<PrivacyConsentChoice>(PRIVACY_CONSENT_CHANGED_EVENT, { detail: choice }),
  );
};

export const openPrivacyChoices = () => {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(OPEN_PRIVACY_CHOICES_EVENT));
};
