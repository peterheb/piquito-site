---
title: libpiquito
description: libpiquito is the C11 speech recognition library behind Piquito, built for embedding speech-to-text in your own software or running on small devices like a Raspberry Pi.
order: 3
---

`libpiquito` is the C11 speech recognition library behind Piquito, built for embedding speech-to-text in your own software or running on small devices like a Raspberry Pi. Its only dependencies are the C library, `libm`, and `pthreads`. Its command-line front end is `piquito-c`.

```sh
git clone https://github.com/peterheb/libpiquito && cd libpiquito
make                   # builds piquito-c with every backend for this CPU family
./piquito-c models     # prints commands to fetch models for this machine
./piquito-c talk.wav   # transcribes, one sentence per line
```

Builds on Linux, macOS, Windows 10+, and Android. On Windows, run the same commands in an [MSYS2](https://www.msys2.org) UCRT64 shell (or CLANGARM64 on Windows on Arm). See the [README](https://github.com/peterheb/libpiquito) for required packages.

Each model is a single `.pkf` file, memory-mapped rather than copied, so a device needs RAM for the file plus a little headroom. Cohere nano is 479 MB (see [Choosing a model](/guide/choosing-a-model)). Parakeet v2 and v3 can also be converted directly from NVIDIA's checkpoints using only Python and NumPy.

## The API

`core/piquito.h` is the entire interface, documented in `docs/API-1.0.md`.

```c
#include "piquito.h"

pk_model *m = pk_model_load("models/cohere-transcribe-2.0-nano.pkf", err, sizeof err);
pk_asr *a = pk_asr_new(m, 0);                     /* 0: one thread per core */
pk_audio x = pk_audio_floats(samples, n);         /* 16 kHz mono float */
pk_asr_transcribe(a, &x, NULL, show, arg);        /* show(arg, chunk) receives each chunk's words */
```

| Function                                       | What it does                                                                                   |
| ---------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `pk_model_load`                                | Maps a `.pkf` file and verifies it before use.                                                 |
| `pk_audio_floats`                              | Wraps audio in memory as a `pk_audio` (can also stream a stretch at a time).                   |
| `pk_asr_new`, `pk_asr_transcribe`              | Transcribes recordings of any length, passing each chunk's text and timed words to a callback. |
| `pk_asr_run`                                   | Low-level call: takes 16 kHz samples and returns text, timed words, and tokens.                |
| `pk_asr_speech`, `pk_vad_probs`, `pk_segments` | Speech segments from Silero VAD and their underlying probabilities.                            |
| `pk_chunks`                                    | Splits a long recording at silences.                                                           |
| `pk_captions`                                  | Formats timed words into subtitle cues (1–2 lines, max 42 characters each).                    |
| `pk_sentences`                                 | Groups words into sentences.                                                                   |
| `pk_language_guess`                            | Guesses a transcript's language from its words.                                                |
| `pk_diar_run`                                  | Speaker diarization (who speaks when).                                                         |
| `pk_backend`                                   | Returns the active compute backend.                                                            |

`pk_asr_transcribe` handles VAD, chunking, and retrying dropped speech automatically; `pk_asr_run` leaves those to the caller. A loaded model can be shared across threads, while each transcriber belongs to one thread at a time. The library keeps no global state and prints nothing.

Run `make libpiquito.a` for a static library, or `make shared` for a shared library. `examples/` includes a complete program in C, plus equivalents in Python, Go, Rust, and Node.

## Backends

Each build compiles every backend for its CPU family and selects the fastest one at runtime. All CPU backends produce bit-identical results to `ref`. Set `PIQUITO_KERNELS=neon` (for example) to force a specific backend for comparison.

| Backend       | CPUs                                                       |
| ------------- | ---------------------------------------------------------- |
| `neon-sme`    | SME2: Apple M4 and M5 (macOS)                              |
| `neon-sve`    | SVE and I8MM: DGX Spark's GB10                             |
| `neon-i8mm`   | I8MM without SVE: Snapdragon 8 phones, Snapdragon X        |
| `neon-dp-a76` | Cortex-A76: Raspberry Pi 5, Graviton2                      |
| `neon-dp`     | ARMv8.2 with SDOT: Apple M-series                          |
| `neon`        | ARMv8.0: Raspberry Pi 3 (Cortex-A53), Pi 4 (A72)           |
| `amx-int8`    | AMX: Sapphire Rapids and Granite Rapids                    |
| `avx512-vnni` | AVX512-VNNI: Ice Lake, Tiger Lake, Zen 4 and 5             |
| `avx2-vnni`   | AVX-VNNI: Alder Lake and newer Intel cores without AVX-512 |
| `avx2`        | Haswell and later                                          |
| `ref`         | Scalar C, works anywhere (`make BACKEND=ref`)              |

On Linux and Windows, the encoder also runs on a GPU when faster—using CUDA on NVIDIA RTX 30 series and newer, or Vulkan on other GPUs. Drivers are loaded at runtime, so building requires no GPU toolkit. On a Mac with an M5 or newer and macOS 26, it can use the GPU through Metal. Apple's Neural Engine and Qualcomm's NPUs are supported in builds that enable them. Every accelerator backend is tested against the CPU reference.

## Accuracy

On the CPU, `libpiquito` produces the exact same transcript, byte for byte, on every machine. It multiplies in `int8`. On 200 LibriSpeech recordings, Parakeet v2's word error rate is 1.51% in both `int8` and `float32`. On 360 FLEURS recordings across six languages, Parakeet v3's is 4.42% versus `float32`'s 4.41%. See the README for methodology and hardware, and run `make check-c` to verify any machine.
