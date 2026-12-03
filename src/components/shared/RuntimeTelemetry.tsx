import { lazy, Suspense, useEffect, useState } from "react";
import { readPrivacyConsent, useAnalyticsConsent } from "@/lib/privacyConsent";

const Analytics = lazy(() => import("@vercel/analytics/react").then(({ Analytics }) => ({ default: Analytics })));
const SpeedInsights = lazy(() => import("@vercel/speed-insights/react").then(({ SpeedInsights }) => ({ default: SpeedInsights })));

const redactTelemetryUrl = <Event extends { url: string }>(event: Event): Event | null => {
  if (readPrivacyConsent() !== "analytics") return null;

  return { ...event, url: event.url.split(/[?#]/, 1)[0] };
};

export const RuntimeTelemetry = () => {
  const analyticsAllowed = useAnalyticsConsent();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!analyticsAllowed) {
      setReady(false);
      return;
    }

    const timer = window.setTimeout(() => setReady(true), 3_000);
    return () => window.clearTimeout(timer);
  }, [analyticsAllowed]);

  if (!analyticsAllowed || !ready) return null;

  return (
    <Suspense fallback={null}>
      <Analytics beforeSend={redactTelemetryUrl} />
      <SpeedInsights beforeSend={redactTelemetryUrl} />
    </Suspense>
  );
};
