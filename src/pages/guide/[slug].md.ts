// piquito.net/guide/<page>.md: the page as its Markdown, for an agent that
// would rather not read the HTML (llms.txt links these).
import { markdown, pagesOf } from "../../lib/prose";

export async function getStaticPaths() {
  return (await pagesOf("guide")).map((entry) => ({
    params: { slug: entry.id },
    props: { entry },
  }));
}

export function GET({ props }) {
  const { entry } = props;
  return new Response(markdown(entry.data.title, entry.body ?? ""), {
    headers: { "content-type": "text/markdown; charset=utf-8" },
  });
}
