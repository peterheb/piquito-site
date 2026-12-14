// piquito.net, built to dist/ for the Worker (worker.js, wrangler.jsonc).
// Pages are files (guide/speakers.html), which the Worker's assets serve at
// /guide/speakers; /models, the old page, goes to the Guide's Choosing a
// model, and each section's address to its first page. The Docs' old
// addresses, /docs/..., are the Worker's: a 301 to their Guide pages.
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://piquito.net",
  trailingSlash: "never",
  build: { format: "file" },
  redirects: {
    "/models": "/guide/choosing-a-model",
    "/guide": "/guide/getting-started",
    "/developers": "/developers/cli",
  },
  // code takes the site's own dark field (site.css, .prose pre), not a theme's
  markdown: { syntaxHighlight: false },
});
