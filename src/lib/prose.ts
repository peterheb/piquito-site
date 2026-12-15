// A page's Markdown, as Astro renders it, made ready for its template
// (src/layouts/Docs.astro, src/layouts/Page.astro).
import { getCollection } from "astro:content";
import type { Section } from "./site";
import shots from "./shots.json";

/** The page's opening paragraph, where it opens with one, goes to the
 *  page's head as its lede, and a paragraph that is all emphasis right
 *  after it (Privacy's "Last updated") as the head's dated line. A link
 *  alone in its paragraph that ends in → reads as a link to keep reading
 *  (pk-link); a table whose header row is empty, About's credits, loses
 *  that row. A screenshot alone in its paragraph, written as its light
 *  image (/shots/NAME-light.webp, which the page's .md keeps), becomes the
 *  light and dark pair in a frame, at the size shots.json records for it
 *  (half its pixels: the shots are taken at 2x). A table of ✓ and –
 *  cells (Choosing a model's languages) is a "marks" table: each mark says
 *  Yes or No to a screen reader, which reads "–" as punctuation, and a ◐
 *  (transcribes it, with far more mistakes) says Many errors; the ◐ that
 *  opens the key under the table is drawn the same. */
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
    .replace(/<thead>\s*<tr>(\s*<th><\/th>)+\s*<\/tr>\s*<\/thead>\s*/g, "")
    .replace(
      /<p><img src="\/shots\/([a-z0-9-]+)-light\.webp" alt="([^"]*)"\s*\/?><\/p>/g,
      (_, name: string, alt: string) => shot(name, alt),
    )
    .replace(
      /<p>◐ /g,
      `<p class="key"><span aria-hidden="true">${HALF}</span> `,
    )
    .replace(/<table>([\s\S]*?)<\/table>/g, (table, inner: string) =>
      /<td[^>]*>✓<\/td>/.test(inner)
        ? `<table class="marks">${marks(inner)}</table>`
        : table,
    );
  return { lede, meta, html };
}

/** ◐, drawn (site.css, .half) rather than set, as fonts draw it unalike:
 *  the model takes the language but makes far more mistakes there. */
const HALF = '<i class="half"></i>';
const mark = (cls: string, glyph: string, word: string) =>
  `<td$1 class="${cls}"><span aria-hidden="true">${glyph}</span><span class="vh">${word}</span></td>`;
const marks = (rows: string) =>
  rows
    .replace(/<td([^>]*)>✓<\/td>/g, mark("yes", "✓", "Yes"))
    .replace(/<td([^>]*)>–<\/td>/g, mark("no", "–", "No"))
    .replace(/<td([^>]*)>◐<\/td>/g, mark("weak", HALF, "Many errors"));

const shot = (name: string, alt: string) => {
  const size = (shots as Record<string, [number, number]>)[name];
  if (!size) throw new Error(`shots.json has no ${name}`);
  const [w, h] = size.map((px) => Math.round(px / 2));
  const img = (scheme: string) =>
    `<img class="${scheme}" src="/shots/${name}-${scheme}.webp" width="${w}" height="${h}" alt="${alt}" loading="lazy" decoding="async">`;
  return `<figure class="shot" style="max-width: ${w}px">${img("light")}${img("dark")}</figure>`;
};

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
