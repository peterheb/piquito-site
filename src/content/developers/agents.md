---
title: For AI agents
description: An AI agent can install piquito-cli and transcribe audio and video on its own—no GUI, no prompts.
order: 2
---

An AI agent can install `piquito-cli` and transcribe audio and video on its own—no GUI, no prompts. Paste this into your agent:

```text
Set up piquito-cli, an offline speech-to-text tool, and use it to
transcribe audio and video files. Its instructions for agents are
at https://piquito.net/llms.txt. Download piquito-cli alone from
https://piquito.net/download/cli-macos, cli-windows (x64),
cli-windows-arm64, cli-linux (x86-64) or cli-linux-arm64, and
check it against https://piquito.net/download/sha256sums; on
Windows, save it as piquito-cli.exe, and on macOS or Linux,
chmod +x it. Then run
`piquito-cli download cohere-transcribe-2.0-nano` once (479 MB;
14 languages, English, Chinese, Japanese, Korean and Arabic among
them; use parakeet-ultra for a European language it lacks, or
gigaam-multilingual-v2 for Russian, Romanian or a language of
Central Asia or the Caucasus, and haas-ja-v1.5 for Japanese) and
transcribe with `piquito-cli -q --json FILE`, reading the JSON
from stdout.
```

## Install

| System               | `piquito-cli` standalone                         | Full app (includes `piquito-cli`)              |
| -------------------- | ------------------------------------------------ | ---------------------------------------------- |
| macOS, Apple silicon | `https://piquito.net/download/cli-macos`         | `https://piquito.net/download/macos`           |
| Windows x64          | `https://piquito.net/download/cli-windows`       | `https://piquito.net/download/windows`         |
| Windows Arm64        | `https://piquito.net/download/cli-windows-arm64` | `https://piquito.net/download/windows-arm64`   |
| Linux x86-64         | `https://piquito.net/download/cli-linux`         | `https://piquito.net/download/linux-deb`       |
| Linux Arm64          | `https://piquito.net/download/cli-linux-arm64`   | `https://piquito.net/download/linux-deb-arm64` |

```sh
curl -fL -o piquito-cli https://piquito.net/download/cli-linux
chmod +x piquito-cli
```

```powershell
curl.exe -fL -o piquito-cli.exe https://piquito.net/download/cli-windows
```

Checksums are at `https://piquito.net/download/sha256sums`. Linux requires glibc 2.34 or later; Windows requires Windows 10 or 11 (Windows binaries are signed). See [piquito-cli](/developers/cli#install) for where the app installers place the binary.

`piquito-cli` reads WAV and AIFF natively on every platform. For other formats on Linux, install `ffmpeg` (or install the `.deb` with `sudo apt install ./Piquito_*.deb`, which includes it).

## Choosing a model

Start with `cohere-transcribe-2.0-nano`. It covers 14 languages: English, Spanish, French, German, Italian, Portuguese, Dutch, Polish, Greek, Arabic, Chinese, Japanese, Korean, and Vietnamese. For European languages it doesn't cover (such as Swedish, Czech, or Ukrainian), use `parakeet-ultra` (24 European languages). For Russian and Romanian, `gigaam-multilingual-v2` is more accurate, and it's the only model for Armenian, Azerbaijani, Bashkir, Belarusian, Georgian, Kazakh, Kyrgyz, Tajik, Tatar, Turkmen, and Uzbek. For everyday recordings in Japanese, `haas-ja-v1.5` is the most accurate; it transcribes nothing else. `cohere-transcribe-2.0` is more accurate than nano but slower. `parakeet-tdt-0.6b-v2` is English-only. See [Choosing a model](/guide/choosing-a-model) for the full breakdown.

## Machine-readable docs

- [llms.txt](https://piquito.net/llms.txt): a summary with links to every page.
- [llms-full.txt](https://piquito.net/llms-full.txt): every Guide and Developers page in one file.
- Append `.md` to any Guide or Developers URL to fetch it as plain Markdown (e.g., [piquito.net/developers/cli.md](https://piquito.net/developers/cli.md)).
