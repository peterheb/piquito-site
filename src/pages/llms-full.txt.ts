// piquito.net/llms-full.txt: every Developers and Guide page whole, as its
// Markdown, for an agent to read in one fetch.
import { type Section } from "../lib/site";
import { markdown, pagesOf } from "../lib/prose";
import { withTable } from "../lib/alicebench";
import { withTables } from "../lib/besidellm";

export async function GET() {
  const out = ["# Piquito: the documentation, whole", ""];
  for (const key of ["developers", "guide"] as Section[])
    for (const p of await pagesOf(key))
      out.push(
        markdown(p.data.title, withTables(withTable(p.body ?? ""))).replace(
          /\n/,
          `\n\nSource: https://piquito.net/${key}/${p.id}\n`,
        ),
      );
  return new Response(out.join("\n"), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
