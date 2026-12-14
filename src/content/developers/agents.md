---
title: For AI agents
description: How an AI agent can transcribe audio and video with piquito-cli, without a window or questions.
order: 2
---

Paste this into an AI agent to have it set up and use `piquito-cli`:

```text
Set up piquito-cli, an offline speech-to-text tool, and use it to
transcribe audio and video files. Its instructions for agents are
at https://piquito.net/llms.txt. Download piquito-cli alone from
https://piquito.net/download/cli-macos, cli-windows (x64),
cli-windows-arm64, cli-linux (x86-64) or cli-linux-arm64, and
check it against https://piquito.net/download/sha256sums; on
Windows, save it as piquito-cli.exe, and on macOS or Linux,
chmod +x it. Then run
`piquito-cli download cohere-transcribe-2.0-nano` once (502 MB;
14 languages, English, Chinese, Japanese, Korean and Arabic among
them; use parakeet-ultra for a European language it lacks) and
transcribe with `piquito-cli -q --json FILE`, reading the JSON
from stdout.
```

## Install

Agents can install the GUI app that includes `piquito-cli` from the following links:

| System        | Installer                                      | CLI path                                                                       |
| ------------- | ---------------------------------------------- | ------------------------------------------------------------------------------ |
| macOS         | `https://piquito.net/download/macos`           | <code class="wrap">/Applications/Piquito.app/Contents/MacOS/piquito-cli</code> |
| Windows x64   | `https://piquito.net/download/windows`         | On the PATH, in a new terminal                                                 |
| Windows Arm64 | `https://piquito.net/download/windows-arm64`   | On the PATH, in a new terminal                                                 |
| Linux x86-64  | `https://piquito.net/download/linux-deb`       | `/usr/bin/piquito-cli`                                                         |
| Linux Arm64   | `https://piquito.net/download/linux-deb-arm64` | `/usr/bin/piquito-cli`                                                         |

For a server or a sandbox, `piquito-cli` can be installed without the GUI app:

| System               | `piquito-cli` alone                              |
| -------------------- | ------------------------------------------------ |
| macOS, Apple silicon | `https://piquito.net/download/cli-macos`         |
| Windows x64          | `https://piquito.net/download/cli-windows`       |
| Windows Arm64        | `https://piquito.net/download/cli-windows-arm64` |
| Linux x86-64         | `https://piquito.net/download/cli-linux`         |
| Linux Arm64          | `https://piquito.net/download/cli-linux-arm64`   |

```sh
curl -fL -o piquito-cli https://piquito.net/download/cli-linux
chmod +x piquito-cli
```

On Windows, curl comes with Windows 10 and 11:

```powershell
curl.exe -fL -o piquito-cli.exe https://piquito.net/download/cli-windows
```

On Linux it needs glibc 2.34 or later and nothing more; on Windows, nothing beyond Windows 10 or 11, and the Windows files are signed, the same `piquito-cli.exe` the installer puts on the PATH. The release's checksums are at `https://piquito.net/download/sha256sums`.

`piquito-cli` reads WAV and AIFF itself on every system, so a sandbox or server that only transcribes WAV needs nothing else. For other formats on Linux, install ffmpeg, or install the .deb with apt (`sudo apt install ./Piquito_*.deb`), which brings it.

## Choosing a model

`piquito-cli download` and `-m` take a model's full name, as `piquito-cli models` lists it. Start with `cohere-transcribe-2.0-nano`, which covers English, Spanish, French, German, Italian, Portuguese, Dutch, Polish, Greek, Arabic, Chinese, Japanese, Korean and Vietnamese. For a European language it lacks, such as Swedish, Czech or Russian, use `parakeet-ultra`, which covers 25 European languages. `cohere-transcribe-2.0` is more accurate than nano and slower, and `parakeet-tdt-0.6b-v2` transcribes English alone. [Models](/docs/models) lists them all with their sizes and checksums.

## Reading further

An agent can read the rest of Piquito's documentation as plain text:

- [llms.txt](https://piquito.net/llms.txt): a summary, with a link to each page.
- [llms-full.txt](https://piquito.net/llms-full.txt): every page, in one file.
- Any Docs or Developers page as Markdown, at its address plus `.md`, such as [piquito.net/developers/cli.md](https://piquito.net/developers/cli.md).
