import { MEDTECH_RESEARCH_ARTICLE } from "@/data/medtechResearchArticle";
import { MEDTECH_RESEARCH_FEATURE } from "@/data/medtechResearchFeature";
import { ArticlePageView } from "./ArticlePage";

export default function MedtechResearchArticlePage() {
  return <ArticlePageView article={{ ...MEDTECH_RESEARCH_ARTICLE, feature: MEDTECH_RESEARCH_FEATURE }} />;
}
