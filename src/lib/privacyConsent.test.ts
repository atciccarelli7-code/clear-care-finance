import { afterEach, describe, expect, it, vi } from "vitest";
import {
  applyPrivacyConsent,
  ADVERTISING_CONSENT_KEY,
  readAdvertisingConsent,
  hasAdvertisingChoice,
  OPEN_PRIVACY_CHOICES_EVENT,
  openPrivacyChoices,
  PRIVACY_CONSENT_CHANGED_EVENT,
  PRIVACY_CONSENT_KEY,
  readPrivacyConsent,
} from "@/lib/privacyConsent";

afterEach(() => {
  window.localStorage.clear();
  vi.restoreAllMocks();

});

describe("privacy consent", () => {
  it("returns null until a valid choice is stored", () => {
    expect(readPrivacyConsent()).toBeNull();
    window.localStorage.setItem(PRIVACY_CONSENT_KEY, "unexpected");
    expect(readPrivacyConsent()).toBeNull();
  });

  it.each(["necessary", "analytics"] as const)("persists %s and reports the new choice", (choice) => {
    const changed = vi.fn();
    window.addEventListener(PRIVACY_CONSENT_CHANGED_EVENT, changed);
    applyPrivacyConsent(choice);
    expect(readPrivacyConsent()).toBe(choice);
    expect(changed).toHaveBeenCalledOnce();
    window.removeEventListener(PRIVACY_CONSENT_CHANGED_EVENT, changed);
  });

  it.each(["necessary", "analytics"] as const)("expires legacy GA cookies even for %s", (choice) => {
    document.cookie = "_ga=audit; Path=/";
    document.cookie = "_ga_2MR6ZCDJ1W=audit; Path=/";
    document.cookie = "caf_test_required=keep; Path=/";
    applyPrivacyConsent(choice);
    expect(document.cookie).not.toMatch(/(?:^|; )_ga(?:_2MR6ZCDJ1W)?=/);
    expect(document.cookie).toContain("caf_test_required=keep");
    document.cookie = "caf_test_required=; Max-Age=0; Path=/";
  });

  it("requires separate affirmative advertising consent, and revokes it for necessary only", () => {
    expect(readAdvertisingConsent()).toBe(false);
    expect(hasAdvertisingChoice()).toBe(false);
    applyPrivacyConsent("analytics");
    expect(readAdvertisingConsent()).toBe(false);
    expect(hasAdvertisingChoice()).toBe(false);
    applyPrivacyConsent("necessary", true);
    expect(readAdvertisingConsent()).toBe(true);
    applyPrivacyConsent("necessary", false);
    expect(readAdvertisingConsent()).toBe(false);
    expect(window.localStorage.getItem(ADVERTISING_CONSENT_KEY)).toBe("denied");
  });

  it("honors Global Privacy Control even with an earlier advertising choice", () => {
    window.localStorage.setItem(ADVERTISING_CONSENT_KEY, "allowed");
    Object.defineProperty(navigator, "globalPrivacyControl", { configurable: true, value: true });
    try {
      expect(readAdvertisingConsent()).toBe(false);
      applyPrivacyConsent("analytics", true);
      expect(readAdvertisingConsent()).toBe(false);
    } finally {
      Reflect.deleteProperty(navigator, "globalPrivacyControl");
    }
  });

  it("emits a request to reopen privacy choices", () => {
    const listener = vi.fn();
    window.addEventListener(OPEN_PRIVACY_CHOICES_EVENT, listener);

    openPrivacyChoices();

    expect(listener).toHaveBeenCalledOnce();
    window.removeEventListener(OPEN_PRIVACY_CHOICES_EVENT, listener);
  });
});
