---
title: AliceBench
description: AliceBench v1 gives a single number for how fast a machine transcribes with Piquito.
order: 5
---

AliceBench v1 gives a single number for how fast a machine transcribes with Piquito. It times LibriVox's public-domain recording of _Alice's Adventures in Wonderland_ (12 chapters, 2:58:51 total) and reports speed as times real time.

On macOS or Linux, from a clone of [the app's repository](https://github.com/peterheb/piquito):

```sh
scripts/alicebench.sh [DIR]
```

On Windows:

```powershell
powershell -ExecutionPolicy Bypass -File scripts\alicebench.ps1 [DIR]
```

The first run downloads the audio (200 MB of FLAC) and Cohere nano (`cohere-transcribe-2.0-nano`). It then prints each chapter's speed and the overall total, saving full results to `DIR/result.json`.

| Setting            | Effect                                                                                                                                  |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| `DIR`              | Where chapters and AliceBench's model copy are stored. Default: `~/.cache/alicebench-v1`, or `%LOCALAPPDATA%\alicebench-v1` on Windows. |
| `PIQUITO_CLI`      | Path to the `piquito-cli` binary to time. Default: `PATH` or the Mac app bundle.                                                        |
| `ALICEBENCH_CPU=1` | On Apple silicon Macs, time the CPU instead of the Neural Engine.                                                                       |

## Results

<div data-alicebench></div>

These numbers are from version 0.9.6 (November 2026) using Parakeet v2 (`parakeet-tdt-0.6b-v2`), the model AliceBench used before 1.0. CPU runs matched the reference transcripts exactly; NPU and iPhone figures come from the app. The current script times Cohere nano, so new runs aren't directly comparable to this table.

## Verifying the transcript

Every correct build of Piquito produces the exact same CPU transcript for the same audio, byte for byte, on any machine. AliceBench checks every chapter against a reference: on a CPU, "All 12 transcripts identical to the reference" confirms the build is accurate and the timing is valid. Neural Engines and NPUs compute slightly differently, so the script reports word distance from the reference (with Parakeet v2, 16–19 words out of 27,137).

Because operating systems decode MP3 slightly differently, the benchmark uses 16 kHz mono FLAC converted from LibriVox's MP3s so every machine transcribes identical samples. On Linux, the script fetches WAV files so `piquito-cli` can run without `ffmpeg`.
