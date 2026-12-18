import { lazy, Suspense, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Header } from "./Header";
import { SiteTrustBar } from "./SiteTrustBar";
import { Footer } from "./Footer";
import { MobileBottomNav } from "./MobileBottomNav";
import { PrivacyChoices } from "@/components/shared/PrivacyChoices";
import { RouteFreshness } from "@/components/shared/RouteFreshness";
import { scrollToHashTarget } from "@/lib/routeScroll";
import { getRouteEndcapOwner } from "@/components/layout/routeEndcap";

const NavigatorContextAction = lazy(() =>
  import("@/components/navigator/NavigatorContextAction").then((module) => ({ default: module.NavigatorContextAction })),
);
const BenefitsCommandCenterEntry = lazy(() =>
  import("@/components/benefits/BenefitsCommandCenterEntry").then((module) => ({ default: module.BenefitsCommandCenterEntry })),
);
const BenefitsOfferPrivacyDisclosure = lazy(() =>
  import("@/components/premium/BenefitsOfferPrivacyDisclosure").then((module) => ({ default: module.BenefitsOfferPrivacyDisclosure })),
);
const ContinueWhereYouLeftOff = lazy(() =>
  import("@/components/shared/ContinueWhereYouLeftOff").then((module) => ({ default: module.ContinueWhereYouLeftOff })),
);
const JourneyContinuityBanner = lazy(() =>
  import("@/components/shared/JourneyContinuityBanner").then((module) => ({ default: module.JourneyContinuityBanner })),
);
const RouteSeoCompoundingPathway = lazy(() =>
  import("@/components/growth/SeoCompoundingPathway").then((module) => ({ default: module.RouteSeoCompoundingPathway })),
);
const MedicalBillProductPathway = lazy(() =>
  import("@/components/medical-bill/MedicalBillProductPathway").then((module) => ({ default: module.MedicalBillProductPathway })),
);

// The reading experience and directories use dark surfaces. Other routes
// contain individually certified forms, financial charts and print views;
// retain their light work surface until a route-specific dark audit.
const darkReadingRoutes = new Set([
  "/", "/articles", "/tools", "/guides", "/about", "/newsletter",
  "/editorial-policy", "/methodology", "/disclosures", "/privacy-policy",
  "/terms-of-use", "/accessibility", "/contact",
]);
const isDarkReadingRoute = (pathname: string) =>
  darkReadingRoutes.has(pathname.replace(/\/$/, "") || "/") ||
  pathname.startsWith("/articles/") || pathname.startsWith("/sections/");

const continuityRoutes = new Set(["/", "/start-here", "/tools"]);
const contextualTrustRoutes = new Set(["/", "/start-here", "/tools", "/patients-families/hospital-guide", "/about"]);

export const Layout = () => {
  const location = useLocation();
  const isPremiumRoute = location.pathname.startsWith("/premium/");
  const darkReading = isDarkReadingRoute(location.pathname);
  const endcapOwner = getRouteEndcapOwner(location.pathname);
  const showContinuity = continuityRoutes.has(location.pathname);
  const showGlobalTrustBar = !contextualTrustRoutes.has(location.pathname);

  useEffect(() => {
    if (!location.hash) return undefined;
    return scrollToHashTarget(location.hash);
  }, [location.hash, location.pathname]);

  if (isPremiumRoute) {
    return (
      <div className="caf-light-surface min-h-screen w-full min-w-0 bg-[#f4f6f2] text-foreground">
        <a href="#main-content" className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-primary-foreground shadow-hover transition-transform focus:translate-y-0">
          Skip to main content
        </a>
        <main id="main-content" className="min-h-screen w-full min-w-0 outline-none" tabIndex={-1}>
          <Outlet />
        </main>
        <PrivacyChoices />
      </div>
    );
  }

  return (
    <div className="caf-dark min-h-screen flex w-full min-w-0 flex-col bg-background text-foreground pb-[calc(5rem_+_env(safe-area-inset-bottom))] md:pb-0">
      <a href="#main-content" className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-primary-foreground shadow-hover transition-transform focus:translate-y-0">
        Skip to main content
      </a>
      <Header />
      {showGlobalTrustBar && <SiteTrustBar />}
      <RouteFreshness />
      <main id="main-content" className={`flex-1 w-full min-w-0 bg-background text-foreground outline-none ${darkReading ? "dark" : "caf-light-surface"}`} tabIndex={-1}>
        {showContinuity && (
          <Suspense fallback={null}>
            <ContinueWhereYouLeftOff sourceRoute={location.pathname} />
          </Suspense>
        )}
        <Suspense fallback={null}><JourneyContinuityBanner /></Suspense>
        <Outlet />
        {endcapOwner === "medical_bill" && (
          <Suspense fallback={null}><MedicalBillProductPathway pathname={location.pathname} /></Suspense>
        )}
        {endcapOwner === "seo_pathway" && (
          <Suspense fallback={null}><RouteSeoCompoundingPathway pathname={location.pathname} /></Suspense>
        )}
        {endcapOwner === "benefits_workspace" && (
          <Suspense fallback={null}><BenefitsCommandCenterEntry /></Suspense>
        )}
        {endcapOwner === "benefits_offer_privacy" && (
          <Suspense fallback={null}><BenefitsOfferPrivacyDisclosure /></Suspense>
        )}
        {endcapOwner === "navigator" && (
          <Suspense fallback={null}><NavigatorContextAction /></Suspense>
        )}
      </main>
      <Footer />
      <MobileBottomNav />
      <PrivacyChoices />
    </div>
  );
};

