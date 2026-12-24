// piquito.net/llms.txt: what an agent needs to know about Piquito, in the
// llmstxt.org shape, with the Developers' and the Guide's pages linked as
// their Markdown (each page's address and .md; llms-full.txt has them whole).
import {
  SECTIONS,
  GITHUB,
  APPSTORE,
  PLAY,
  MSSTORE,
  type Section,
} from "../lib/site";
import { pagesOf } from "../lib/prose";

export async function GET() {
  const out = [
    "# Piquito",
    "",
    "> Piquito transcribes speech in audio and video files on the computer it runs on, with open speech models: Cohere Transcribe 2 nano and 2B (14 languages, English, Chinese, Japanese, Korean and Arabic among them), Parakeet Ultra (24 European languages; Greek is better with Cohere's), GigaAM Multilingual v2 (20 languages: the most accurate for Russian and Romanian, and the only one for Armenian, Azerbaijani, Bashkir, Belarusian, Georgian, Kazakh, Kyrgyz, Tajik, Tatar, Turkmen and Uzbek) and Haas-ja-v1.5 (Japanese alone, the most accurate on everyday recordings). It is a desktop app for macOS, Windows and Linux with a command-line tool, piquito-cli, phone apps for Android, iPhone and iPad, and a C11 library, libpiquito. It needs no GPU and no network after the model's one download.",
    "",
    "For an agent: download piquito-cli alone (https://piquito.net/download/cli-linux for Linux x86-64, cli-linux-arm64, cli-macos, cli-windows for Windows x64, cli-windows-arm64; chmod +x it on macOS and Linux) or install Piquito, run `piquito-cli download cohere-transcribe-2.0-nano` once (or `piquito-cli download parakeet-ultra` for a European language nano lacks, or `gigaam-multilingual-v2` for Russian, Romanian and the 11 languages only it covers, or `haas-ja-v1.5` for Japanese), then `piquito-cli --json FILE` and read the JSON from stdout. `-m` and `download` take a model's full name, as `piquito-cli models` lists it. The full text of every page linked below is at https://piquito.net/llms-full.txt.",
    "",
  ];
  for (const key of ["developers", "guide"] as Section[]) {
    out.push(`## ${SECTIONS[key].title}`, "");
    for (const p of await pagesOf(key))
      out.push(
        `- [${p.data.title}](https://piquito.net/${key}/${p.id}.md): ${p.data.description}`,
      );
    out.push("");
  }
  out.push(
    "## Optional",
    "",
    `- [Download](https://piquito.net/download): installers for macOS, Windows and Linux; the App Store for iPhone, iPad and Mac (${APPSTORE}), Google Play (${PLAY}) and the Microsoft Store (${MSSTORE}); and piquito-cli alone for macOS, Windows and Linux`,
    "- [Release notes](https://piquito.net/releases)",
    `- [Source](${GITHUB}): the app and piquito-cli, MIT`,
    "",
  );
  return new Response(out.join("\n"), {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
