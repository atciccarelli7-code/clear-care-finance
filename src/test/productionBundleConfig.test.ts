import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

describe("production bundle configuration", () => {
  it("lets Rollup preserve a safe module graph instead of recreating the React vendor-cycle hydration failure", () => {
    const config = readFileSync(path.join(process.cwd(), "vite.config.ts"), "utf8");

    // Only explicit leaf icon modules may be manually grouped. React and shared dependencies
    // must remain in Rollup's graph to avoid the prior vendor-cycle hydration regression.
    expect(config).toContain("onlyExplicitManualChunks: true");
    const chunkRules = config.split("\n").filter(line => /return "[^"]+-icons";/.test(line));
    expect(chunkRules).toHaveLength(2);
    for (const rule of chunkRules) expect(rule).toContain("lucide-react");
    expect(config.match(/manualChunks\s*\(/g)).toHaveLength(1);
    expect(config).not.toMatch(/return\s+["']vendor["']/);
  });
});
