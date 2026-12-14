// A page's Markdown, as Astro renders it, made ready for its template
// (src/layouts/Docs.astro, src/layouts/Page.astro).
import { getCollection } from "astro:content";
import type { Section } from "./site";

/** The page's opening paragraph, where it opens with one, goes to the
 *  page's head as its lede, and a paragraph that is all emphasis right
 *  after it (Privacy's "Last updated") as the head's dated line. A link
 *  alone in its paragraph that ends in → reads as a link to keep reading
 *  (pk-link); a table whose header row is empty, About's credits, loses
 *  that row. */
export function prepare(html: string) {
  let lede = "",
    meta = "";
  const first = html.match(/^\s*<p>([\s\S]*?)<\/p>\s*/);
  if (first) {
    lede = first[1];
    html = html.slice(first[0].length);
    const dated = html.match(/^<p><em>([^<]*)<\/em><\/p>\s*/);
    if (dated) {
      meta = dated[1];
      html = html.slice(dated[0].length);
    }
  }
  html = html
    .replace(
      /<p><a href="([^"]*)">([^<]*→)<\/a><\/p>/g,
      '<p><a class="pk-link" href="$1">$2</a></p>',
    )
    .replace(/<thead>\s*<tr>(\s*<th><\/th>)+\s*<\/tr>\s*<\/thead>\s*/g, "");
  return { lede, meta, html };
}

/** A section's pages in their order. */
export async function pagesOf(section: Section) {
  return (await getCollection(section)).sort(
    (a, b) => a.data.order - b.data.order,
  );
}

/** A page as Markdown, for its .md twin and llms-full.txt: its title, then
 *  its words as written. */
export const markdown = (title: string, body: string) =>
  `# ${title}\n\n${body.trim()}\n`;
