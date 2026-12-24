---
title: piquito-cli
description: piquito-cli transcribes audio and video from the terminal, for scripts and AI agents.
order: 1
---

`piquito-cli` transcribes audio and video from the terminal, for scripts and AI agents. It comes with the desktop app from this site and from the Microsoft Store, not with the Mac App Store version, and on its own for servers and agents. It writes the same output formats as the app.

```sh
piquito-cli download cohere-transcribe-2.0-nano   # once
piquito-cli talk.mp4                              # sentences to stdout
piquito-cli --srt *.mp4                           # subtitles beside each file
piquito-cli --speakers --srt meeting.m4a          # each line names its speaker
piquito-cli -m parakeet-ultra --json -o out/ interview.m4a
```

## Install

| System  | Where it lives                                                                                                                                                                                     |
| ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Windows | On your PATH. Open a new terminal after installing the app.                                                                                                                                        |
| Linux   | `/usr/bin/piquito-cli`, installed by the `.deb`.                                                                                                                                                   |
| macOS   | `/Applications/Piquito.app/Contents/MacOS/piquito-cli`. Choose **Install Command Line Tool…** in the Piquito menu to link it into `/usr/local/bin` (the Mac App Store version doesn't include it). |

For a server or sandbox, download it standalone from [For AI agents](/developers/agents#install).

## Options

| Option                                      | Effect                                                                                                                     |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `-m`, `--model MODEL`                       | A model's full name, or the path to a `.pkf` file. Default: the app's active model.                                        |
| `--txt`, `--md`, `--srt`, `--vtt`, `--json` | Output format. Default: `txt`.                                                                                             |
| `--times`                                   | Include each sentence's start time in `txt` and `md`.                                                                      |
| `--speakers`                                | Label each speaker's turns (`Speaker 1`, etc.). Requires `download nemotron-3-diarization`.                                |
| `--diarizer FILE`                           | Use a specific speaker model `.pkf` instead of the downloaded one. Enables `--speakers`.                                   |
| `-o`, `--output PATH`                       | For one file, the output file path. For multiple files, or a path that is a folder or ends in `/`, the output folder.      |
| `-t`, `--threads N`                         | Thread count. Default: one per core.                                                                                       |
| `--cpu`                                     | Run on the CPU. Produces byte-identical transcripts across every machine.                                                  |
| `--gpu`                                     | Run on a GPU: CUDA on NVIDIA RTX 30 series or newer, Metal on Macs with M5 chips or newer (macOS 26), Vulkan on any other. |
| `--npu`                                     | Run on a Mac's Neural Engine, or a Snapdragon PC's NPU on Windows on Arm.                                                  |
| `-q`, `--quiet`                             | Suppress progress output.                                                                                                  |
| `-h`, `--help`, `--version`                 | Show usage or version.                                                                                                     |

Every argument after `--` is treated as a file, even if it starts with `-`.

`--cpu`, `--gpu`, and `--npu` require that specific device—if it isn't available, `piquito-cli` explains why and exits with code 1. Without a flag, it picks the fastest available device, just like the app. GPU transcripts can differ from CPU transcripts by a handful of words in a long recording.

## Models

`-m` and `download` take a model's full name, including the version, so scripts keep using the same model across releases. Run `piquito-cli models` to list all models, see what's downloaded, and check which one is active.

| Name                         | In the app                                |
| ---------------------------- | ----------------------------------------- |
| `cohere-transcribe-2.0-nano` | Cohere nano                               |
| `cohere-transcribe-2.0`      | Cohere 2B                                 |
| `parakeet-ultra`             | Parakeet Ultra                            |
| `gigaam-multilingual-v2`     | GigaAM                                    |
| `haas-ja-v1.5`               | Haas, for Japanese                        |
| `parakeet-tdt-0.6b-v2`       | Parakeet v2                               |
| `parakeet-tdt-0.6b-v3`       | Parakeet v3, replaced by Ultra in the app |
| `nemotron-3-diarization`     | The speaker model, for `--speakers`       |

An unknown name exits with code 2 and suggests a match: `-m nano` prints `no model nano; did you mean cohere-transcribe-2.0-nano?`.

`download` saves into the app's models folder, and the app starts using the model if it doesn't have one yet. Because the app may update or remove its models, use `--to DIR` to keep an independent copy. On an Apple silicon Mac with macOS 15 or later, `download` fetches the Neural Engine edition (or, on an M5 Ultra, the GPU's), and `download --cpu` fetches the CPU file (see [Choosing a model](/guide/choosing-a-model)).

| System  | Models folder                                  |
| ------- | ---------------------------------------------- |
| macOS   | `~/Library/Application Support/Piquito/models` |
| Windows | `%APPDATA%\Piquito\models`                     |
| Linux   | `~/.local/share/piquito/models`                |

## Output

- **One file, no `-o`**: writes the transcript to stdout.
- **Multiple files, no `-o`**: writes each transcript beside its source file (`talk.txt` for `talk.mp4`).
- **With `-o`**: writes to that file or into that folder.

Existing transcripts are never overwritten; a second `talk.txt` becomes `talk 2.txt`. Progress and errors go to stderr.

## JSON

`--json` writes one `piquito/1` object—the same JSON the apps save. Here is a shortened example from a minute of two people talking, with `--speakers`:

```json
{
  "format": "piquito/1",
  "engine": { "version": "1.0.0" },
  "models": {
    "recognizer": {
      "name": "cohere-transcribe-2.0-nano",
      "id": "3b579bc101d03c8e6a674bc18a17099e1e1c6f9163617eb626ec49a300e37b7a",
      "family": "cohere-asr"
    },
    "diarizer": {
      "name": "Nemotron-3-Diarization",
      "id": "7c8bfa4864041b5bc689e23fd8278c3982d206ad3ab98c16c52d7e8654deec5e",
      "family": "sortformer"
    }
  },
  "file": "conv2.wav",
  "duration": 60,
  "asked": {
    "language": null,
    "style": null,
    "context": null,
    "max_chunk": 30,
    "retry": true,
    "context_cut": false,
    "fast": false
  },
  "language": "en",
  "times": { "step": 0.01, "from": "recognizer" },
  "speakers": [
    { "id": 1, "name": "Speaker 1" },
    { "id": 2, "name": "Speaker 2" }
  ],
  "segments": [
    {
      "start": 21.733,
      "end": 22.793,
      "speaker": 1,
      "text": "Stuff it into you.",
      "words": [
        { "word": "Stuff", "start": 21.733, "end": 22.173 },
        { "word": "it", "start": 22.173, "end": 22.273 }
      ]
    }
  ],
  "captions": [
    {
      "start": 21.733,
      "end": 24.693,
      "speaker": 1,
      "lines": ["Speaker 1: Stuff it into you.", "His belly counseled him."]
    }
  ],
  "marks": [],
  "chunks": [
    {
      "start": 0.273,
      "end": 24.832,
      "gap": 0,
      "first_word": 0,
      "words": 52,
      "tokens": [
        { "id": 1247, "piece": "▁He", "start": 0.523, "end": 0.663 },
        { "id": 5400, "piece": "▁hop", "start": 0.663, "end": 0.833 }
      ]
    }
  ]
}
```

Times are in seconds, to the millisecond. Without `--speakers`, `models.diarizer`, `speakers`, and `speaker` are omitted.

- **`models`** names each model by its catalog name and its `id`, the SHA-256 of its weights; `asked` lists every option that shaped the transcript; `marks` lists the passages the app marks for a second look.
- **`language`** is the language you asked for with the app's language menu, or else the one the transcript is guessed to be in (`null` if there are too few words to tell).
- **`speakers`** are numbered from 1 in the order they first speak. Voices heard too briefly to separate are grouped into `{ "id": 0, "name": "Other", "other": true }`, which may include more than one person—count distinct speakers using entries without `other`.
- **`captions`** are the cues written to `.srt` and `.vtt`.
- **`chunks`** show where the recording was split at pauses into stretches of up to ~30 seconds. `first_word` indexes from 0 across all segments' words. The apps' JSON omits `chunks`.

## bench

```sh
piquito-cli bench recordings/          # a file, or a folder of them
piquito-cli bench -t 8 recordings/     # with a fixed thread count
```

Measures transcription speed as times real time, excluding audio decoding. Accepts `-m`, `-t`, `-q`, `--cpu`, `--gpu`, and `--npu`. Pass `--ref DIR` to compare each transcript against `DIR/NAME.txt` by word error rate and character edits. `--json` outputs machine-readable results with each transcript's SHA-256.

On chips with performance and efficiency cores, Piquito measures whether using only the fast cores is quicker. When the system is busy, that measurement can occasionally miss. If one machine will do heavy transcription, benchmark `-t` at both the fast-core count and total core count.

## Exit codes

| Code | Meaning                                                                                       |
| ---- | --------------------------------------------------------------------------------------------- |
| 0    | Success, or no arguments (prints usage).                                                      |
| 1    | A run failed: missing file, model, or device, or a mid-run GPU failure. Details go to stderr. |
| 2    | Invalid command line, such as an unknown option or model name.                                |

When processing multiple files, one failure doesn't stop the rest.

## In scripts

```sh
piquito-cli -q --json -o transcripts/ recordings/*.m4a
text=$(piquito-cli -q interview.wav) || exit 1
```

```powershell
piquito-cli -q --srt (Get-ChildItem recordings\*.mp4).FullName
if ($LASTEXITCODE) { Write-Error "some files failed" }
```

`piquito-cli` keeps the computer awake while working. On Linux this uses systemd's sleep lock, which works in desktop terminals but not over SSH.

## Environment variables

Command-line options override environment variables.

| Variable                                             | Effect                                                                                                         |
| ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `PIQUITO_THREADS`                                    | Thread count, same as `-t`. Also read by the app.                                                              |
| `PIQUITO_GPU`                                        | Set to `0` to keep models off the GPU (useful if a GPU driver misbehaves).                                     |
| `PIQUITO_DECODER`                                    | `ffmpeg` decodes every file through `ffmpeg`; `os` uses only system media support. Also read by the app.       |
| `HTTPS_PROXY`, `HTTP_PROXY`, `ALL_PROXY`, `NO_PROXY` | Proxy settings for `download`, matching `curl`. `ALL_PROXY` supports SOCKS.                                    |
| `PIQUITO_MODEL_BASE`                                 | Custom mirror for `download`, matching the layout of `https://models.piquito.net`.                             |
| `PIQUITO_KERNELS`                                    | Force a specific CPU backend for comparison. See [libpiquito](/developers/library#backends) for backend names. |
