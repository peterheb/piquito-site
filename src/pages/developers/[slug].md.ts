// piquito.net/developers/<page>.md: the page as its Markdown, for an agent
// that would rather not read the HTML (llms.txt links these), with each
// chart given as its table.
import { markdown, pagesOf } from "../../lib/prose";
import { withTable } from "../../lib/alicebench";
import { withTables } from "../../lib/besidellm";

export async function getStaticPaths() {
  return (await pagesOf("developers")).map((entry) => ({
    params: { slug: entry.id },
    props: { entry },
  }));
}

export function GET({ props }) {
  const { entry } = props;
  return new Response(
    markdown(entry.data.title, withTables(withTable(entry.body ?? ""))),
    {
      headers: { "content-type": "text/markdown; charset=utf-8" },
    },
  );
}
