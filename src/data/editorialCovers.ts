/** Original CAF conceptual photo illustrations. Provenance and prompts: docs/editorial-art.md. */
export const EDITORIAL_COVERS: Record<string, { file: string; alt: string }> = {
  "why-hospitals-become-the-systems-shock-absorber": { file: "shock-absorber", alt: "Conceptual illustration: empty stretchers line a hospital corridor with a staff member in the distance." },
  "home-with-family-is-not-a-free-care-plan": { file: "family-care", alt: "Conceptual illustration: a caregiver organizes medications beside paperwork at home." },
  "20-dollar-tylenol-hospital-prices": { file: "tylenol", alt: "Conceptual illustration: a small white medicine tablet sits next to a medical bill." },
  "what-nonprofit-hospital-actually-means": { file: "nonprofit", alt: "Conceptual illustration: an anonymous modern glass and concrete hospital exterior." },
  "why-hospitals-care-about-length-of-stay": { file: "length-of-stay", alt: "Conceptual illustration: an empty hospital bed beneath a wall clock." },
  "why-just-send-them-to-rehab-is-not-simple": { file: "rehab", alt: "Conceptual illustration: a rehabilitation therapy room with parallel walking bars and a wheelchair." },
};

export const coverPath = (file: string, width = 960) => `/images/editorial/${file}-${width}.webp`;
export function socialCover(path: string) {
  const slug = path === "/" ? "why-hospitals-become-the-systems-shock-absorber" : path.replace(/^\/articles\//, "");
  const cover = EDITORIAL_COVERS[slug];
  return cover ? { path: `/images/editorial/${cover.file}-og.jpg`, alt: cover.alt } : null;
}

const setJsonLd = (jsonLd: Record<string, unknown>[]) => {
  document.head.querySelectorAll('script[data-caf-seo-jsonld="true"]').forEach((node) => node.remove());

  jsonLd.forEach((value) => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.dataset.cafSeoJsonld = "true";
    script.textContent = JSON.stringify(value);
    document.head.appendChild(script);
  });
};

/** Loaded after the core route metadata. The caller cancels stale navigations. */
export function applySocialSeo(path: string, set: (selector: string, attr: "content" | "href", value: string) => void, jsonLd?: Record<string, unknown>[], siteUrl = "https://communityacquiredfinance.com") {
  if (jsonLd) setJsonLd(jsonLd);
  const cover = socialCover(path);
  const image = `${siteUrl}${cover?.path ?? "/icon-512.png"}`;
  for (const [attribute, name, value] of [
    ["property", "og:image", image], ["property", "og:image:alt", cover?.alt ?? "Community Acquired Finance"],
    ["property", "og:image:width", cover ? "1200" : "512"], ["property", "og:image:height", cover ? "630" : "512"],
    ["name", "twitter:image", image], ["name", "twitter:image:alt", cover?.alt ?? "Community Acquired Finance"],
    ["name", "twitter:card", cover ? "summary_large_image" : "summary"],
  ]) set(`meta[${attribute}="${name}"]`, "content", value);
  if (cover) document.head.querySelectorAll('script[data-caf-seo-jsonld="true"]').forEach(node => {
    const schema = JSON.parse(node.textContent ?? "{}");
    if (schema["@type"] === "Article") node.textContent = JSON.stringify({ ...schema, image });
  });
}

