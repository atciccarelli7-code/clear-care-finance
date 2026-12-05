const path = "/tools/medicare-medicaid-eligibility-check";

export const isCoverageNavigatorPath = (url: string) =>
  url.split(/[?#]/, 1)[0].replace(/\/+$/, "").endsWith(path);
