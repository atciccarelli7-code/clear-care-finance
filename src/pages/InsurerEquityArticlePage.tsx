import { INSURER_EQUITY_ARTICLE } from "@/data/insurerEquityArticle";
import { INSURER_EQUITY_FEATURE } from "@/data/insurerEquityFeature";
import { ArticlePageView } from "./ArticlePage";

export default function InsurerEquityArticlePage() {
  return <ArticlePageView article={{ ...INSURER_EQUITY_ARTICLE, feature: INSURER_EQUITY_FEATURE }} />;
}
