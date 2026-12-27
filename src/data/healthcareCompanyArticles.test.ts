import { describe, expect, it } from "vitest";
import { ALL_ARTICLES } from "./allArticles";
import { DRUG_PRICE_SLUG, INSURER_RATIO_SLUG, negotiatedDrugs, insurerRatios, premiumIllustration } from "./healthcareCompanyArticles";
import { resolveContentGovernance } from "@/lib/contentGovernance";
import { sectionFor } from "./sections";

describe("healthcare company research", () => {
  it("publishes the 15 selected drug groups with the CMS benchmark values", () => {
    expect(negotiatedDrugs).toHaveLength(15);
    expect(new Set(negotiatedDrugs.map(row => row[0])).size).toBe(15);
    expect(negotiatedDrugs.find(row => row[0] === "Trelegy Ellipta")?.slice(2)).toEqual([654,175,73]);
    expect(negotiatedDrugs[0].slice(2)).toEqual([959,274,71]);
    expect(negotiatedDrugs.every(row => row[2] > row[3] && row[3] > 0 && row[4] > 0)).toBe(true);
  });
  it("preserves the scope and quarter of company-reported ratios", () => {
    expect(insurerRatios.map(row => row.ratio)).toEqual([88.4,91.3,93.7,85]);
    expect(insurerRatios.every(row => !!row.scope)).toBe(true);
  });
  it("calculates the illustrative residual including losses", () => {
    expect(premiumIllustration(88,10)).toEqual({medical:88,operatingExpense:10,remainder:2});
    expect(premiumIllustration(89,10).remainder).toBe(1);
    expect(premiumIllustration(95,10).remainder).toBe(-5);
    expect(premiumIllustration(88.5,10).remainder).toBe(1.5);
  });
  it("classifies both articles as discoverable, interactive, and ad-free", () => {
    for(const slug of [DRUG_PRICE_SLUG,INSURER_RATIO_SLUG]) {
      const article = ALL_ARTICLES.find(a=>a.slug===slug);
      expect(article?.author).toBe("CAF Research");
      expect(article?.sources.length).toBeGreaterThan(4);
      expect(sectionFor(slug).id).toBe("healthcare-business");
      expect(resolveContentGovernance(`/articles/${slug}`)).toMatchObject({indexable:true,adEligible:false,interactiveContext:true});
    }
  });
});
