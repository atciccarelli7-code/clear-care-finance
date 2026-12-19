import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { isCoverageNavigatorPath } from "@/lib/coverageNavigatorPrivacy";
import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  applyPrivacyConsent,
  hasAdvertisingChoice,
  hasGlobalPrivacyControl,
  readAdvertisingConsent,
  OPEN_PRIVACY_CHOICES_EVENT,
  readPrivacyConsent,
  type PrivacyConsentChoice,
} from "@/lib/privacyConsent";

import { isAdEligiblePath } from "@/lib/routeAwareAdSense";

const advertisingEnabled = import.meta.env.VITE_CAF_ADSENSE_SERVING_ENABLED === "true";

export const PrivacyChoices = () => {
  const { pathname } = useLocation();
  const [needsChoice, setNeedsChoice] = useState(false);
  const [requested, setRequested] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [advertising, setAdvertising] = useState(false);
  const adsAvailable = advertisingEnabled && !hasGlobalPrivacyControl();

  useEffect(() => {
    const refresh = () => {
      setAnalytics(readPrivacyConsent() === "analytics");
      setAdvertising(readAdvertisingConsent());
    };
    refresh();
    setNeedsChoice(readPrivacyConsent() === null || (adsAvailable && isAdEligiblePath(pathname) && !hasAdvertisingChoice()));

    const reopen = () => { refresh(); setRequested(true); };
    window.addEventListener(OPEN_PRIVACY_CHOICES_EVENT, reopen);
    return () => window.removeEventListener(OPEN_PRIVACY_CHOICES_EVENT, reopen);
  }, [pathname, adsAvailable]);

  const choose = (choice: PrivacyConsentChoice, allowAds = false) => {
    applyPrivacyConsent(choice, advertisingEnabled ? adsAvailable && allowAds : undefined);
    setNeedsChoice(false);
    setRequested(false);
  };

  if (!requested && (!needsChoice || isCoverageNavigatorPath(pathname))) return null;

  return (
    <section
      role="region"
      aria-label="Privacy choices"
      className="fixed inset-x-3 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-[80] mx-auto max-w-3xl rounded-2xl border border-border bg-card p-4 shadow-hover md:bottom-4 md:p-5"
    >
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
          <ShieldCheck className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="font-display text-base font-bold text-foreground md:text-lg">
            Privacy choices
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            Necessary site technology stays on. You may allow Vercel analytics and performance measurement and limited CAF usage events. Google Analytics is currently paused.{" "}
            {advertisingEnabled ? "Non-personalized advertising is optional and separate from analytics. Ads are limited to reviewed editorial pages and are never based on your healthcare or financial answers." : "Advertising storage and personalization remain denied by this site's consent controls."}
          </p>
          {advertisingEnabled && (
            <div className="mt-3 grid gap-3 text-sm text-foreground">
              <label className="flex items-start gap-2">
                <input type="checkbox" className="mt-1" checked={analytics} onChange={(event) => setAnalytics(event.target.checked)} />
                Allow optional analytics
              </label>
              <label className="flex items-start gap-2">
                <input type="checkbox" className="mt-1" checked={adsAvailable && advertising} disabled={!adsAvailable} onChange={(event) => setAdvertising(event.target.checked)} />
                Allow non-personalized advertising and advertising cookies on eligible articles
              </label>
              {!adsAvailable && <p className="text-xs text-muted-foreground">Your browser’s global privacy control keeps advertising off.</p>}
            </div>
          )}
          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
            <Button type="button" size="sm" onClick={() => advertisingEnabled ? choose(analytics ? "analytics" : "necessary", advertising) : choose("analytics")}>
              {advertisingEnabled ? "Save choices" : "Allow analytics"}
            </Button>
            <Button type="button" size="sm" variant="outline" onClick={() => choose("necessary")}>
              Necessary only
            </Button>
            <Link to="/privacy-policy" className="px-2 py-2 text-sm font-semibold text-primary underline-offset-4 hover:underline">
              Read the Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
