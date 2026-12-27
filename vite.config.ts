import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  build: {
    rollupOptions: {
      output: {
        // Keep content hashes while avoiding a large preload map made mostly of long module names.
        chunkFileNames: "assets/chunk-[hash:7].js",
        // Editorial routes were fetching these tiny SVG modules independently.
        // Keep dependencies separate and coalesce only these specific icon modules.
        onlyExplicitManualChunks: true,
        manualChunks(id) {
          if (/lucide-react\/dist\/esm\/icons\/(user-round|badge-check|arrow-left|arrow-right|compass|clock|users|sparkles|triangle-alert|circle-check)\.js$/.test(id.replaceAll("\\", "/"))) return "editorial-icons";
          if (/lucide-react\/dist\/esm\/icons\/(copy|external-link|phone-call|printer|rotate-ccw|shield-check)\.js$/.test(id.replaceAll("\\", "/"))) return "decision-icons";
        },
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime", "@tanstack/react-query", "@tanstack/query-core"],
  },
}));
