import { describe, expect, it } from "vitest";
import { DESK_GUIDES } from "./sectionReadingGuides";
import { sections, notes } from "./sections";
import { ALL_ARTICLES } from "./allArticles";
import { getIndexableRoutes } from "@/lib/seoRegistry";
import { getPublisherArticleReview } from "./publisherArticleReviews";

describe("Editorial desk discovery and publishing readiness", () => {
  it("has five substantive desk guides, each with working internal destinations", () => {
    const routes = new Set(getIndexableRoutes());
    expect(Object.keys(DESK_GUIDES)).toHaveLength(sections.length);
    sections.forEach(desk => {
      const guide = DESK_GUIDES[desk.id];
      expect(guide.questions).toHaveLength(3);
      expect(guide.intro.length).toBeGreaterThan(160);
      guide.questions.forEach(question => {
        if (question.href.startsWith("#")) expect(question.href).toBe("#robotic-surgery-note");
        else expect(routes.has(question.href), question.href).toBe(true);
      });
      expect(routes.has("/sections/" + desk.id)).toBe(true);
    });
  });
  it("keeps technology filings sourced and dated", () => {
    const note = notes.find(n => n.section.id === "innovation-technology");
    expect(note?.published).toBe("December 27, 2026");
    expect(note?.paragraphs.join(" ")).toContain("12,094");
    expect(note?.paragraphs.join(" ")).toContain("$450 million");
    expect(note?.url).toContain("third-quarter-earnings-6");
  });
  it("links actual FSA decision resources and preserves sensitive article ad policy", () => {
    const fsa = ALL_ARTICLES.find(a => a.slug === "health-fsa-vs-dependent-care-fsa");
    expect(fsa?.comparisonTable?.rows).toHaveLength(3);
    expect(fsa?.relatedCalculator?.href).toBe("/tools/childcare-benefits-decision-guide");
    const observation = ALL_ARTICLES.find(a => a.slug === "observation-vs-inpatient-status");
    expect(observation?.lastReviewedAt).toBe("2026-12-27");
    expect(observation?.nextReviewAt).toBe("2027-03-01");
    expect(getPublisherArticleReview("/articles/observation-vs-inpatient-status")?.disposition).toBe("ad-free-sensitive");
  });
});

