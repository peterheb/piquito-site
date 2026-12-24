---
title: AliceBench
description: AliceBench v1 gives a single number for how fast a machine transcribes with Piquito.
order: 5
---

AliceBench v1 gives a single number for how fast a machine transcribes with Piquito. It times LibriVox's public-domain recording of _Alice's Adventures in Wonderland_ (12 chapters, 2:58:51 total) and reports speed as times real time.

<div data-alicebench></div>

Measured in December 2026 over the whole book, the best of two or three runs, without the one-time model load. Every CPU gave the same transcript, byte for byte, for each model.

- Macs: Piquito 1.2.0
- GigaAM on the other machines: 1.1.0
- Other models on the other machines' GPUs: 1.0.1
- Everything else: 1.0.0
- GPUs run through CUDA (NVIDIA), Metal (Apple) or Vulkan (AMD and Intel)
- iPhone and iPad figures come from the app
- Haas, which only transcribes Japanese, runs at about Parakeet Ultra's speed

## Run it on your machine

On macOS or Linux, from a clone of [the app's repository](https://github.com/peterheb/piquito):

```sh
scripts/alicebench.sh [DIR]
```

On Windows:

```powershell
powershell -ExecutionPolicy Bypass -File scripts\alicebench.ps1 [DIR]
```

The script times Cohere nano (`cohere-transcribe-2.0-nano`), the model its reference transcripts are for. The first run downloads the audio (200 MB of FLAC) and the model. It then prints each chapter's speed and the overall total, saving full results to `DIR/result.json`.

| Setting            | Effect                                                                                                                                  |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| `DIR`              | Where chapters and AliceBench's model copy are stored. Default: `~/.cache/alicebench-v1`, or `%LOCALAPPDATA%\alicebench-v1` on Windows. |
| `PIQUITO_CLI`      | Path to the `piquito-cli` binary to time. Default: `PATH` or the Mac app bundle.                                                        |
| `ALICEBENCH_CPU=1` | On Apple silicon Macs, time the CPU instead of the Neural Engine or GPU.                                                                |

## Verifying the transcript

Every correct build of Piquito produces the exact same CPU transcript for the same audio, byte for byte, on any machine. AliceBench checks every chapter against a reference: on a CPU, "All 12 transcripts identical to the reference" confirms the build is accurate and the timing is valid. GPUs, Neural Engines and NPUs compute slightly differently, so the script reports their distance from the reference: with nano, 3 to 18 words of 27,122.

Because operating systems decode MP3 slightly differently, the benchmark uses 16 kHz mono FLAC converted from LibriVox's MP3s so every machine transcribes identical samples. On Linux, the script fetches WAV files so `piquito-cli` can run without `ffmpeg`.
