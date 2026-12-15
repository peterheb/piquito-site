// piquito.net/sitemap.xml: every page a search engine should know, at its
// one address (Base.astro's canonical link), so a new page is found without
// a crawl reaching it through the menus. robots.txt names this file.
import { pagesOf } from "../lib/prose";
import type { Section } from "../lib/site";

const SITE = "https://piquito.net";

export async function GET() {
  const paths = ["/", "/download", "/releases", "/about", "/privacy"];
  for (const key of ["guide", "developers"] as Section[])
    for (const p of await pagesOf(key)) paths.push(`/${key}/${p.id}`);
  const urls = paths.map((p) => `  <url><loc>${SITE}${p}</loc></url>`);
  return new Response(
    [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...urls,
      "</urlset>",
      "",
    ].join("\n"),
    { headers: { "content-type": "application/xml; charset=utf-8" } },
  );
}
