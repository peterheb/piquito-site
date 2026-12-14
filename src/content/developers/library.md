---
title: libpktito
description: The C11 library under the app, with what it needs, its API, its backends and how to build it.
order: 3
---

libpktito is the speech recognition library behind Piquito: Cohere Transcribe 2 and NVIDIA's Parakeet in C11, with no Python, PyTorch or ONNX Runtime. It turns a recording into punctuated text with a time for every word, cuts long recordings at their pauses, writes subtitles, and can say who said what. Its command-line program is `piquito-c`, and the Piquito apps are built on it. It lives at [github.com/peterheb/libpktito](https://github.com/peterheb/libpktito).

## What it needs

The C library, libm and pthreads. It builds on Linux, macOS, Windows 10 and later (with MSYS2's MinGW-w64 gcc, or llvm-mingw's clang), and Android. On Linux and Windows it opens the GPU's driver at run time where there is one, and needs no GPU toolkit to build.

A model is one `.pkf` file, mapped rather than copied, so a board needs memory for the file and a little more while it transcribes: Cohere nano, the model to start with, is 502 MB. [Models](/docs/models) lists them all.

## The API

`core/pktito.h` is the whole interface, and `docs/API-1.0.md` explains it:

```c
#include "pktito.h"

pk_model *m = pk_model_load("models/cohere-transcribe-2.0-nano.pkf", err, sizeof err);
pk_asr *a = pk_asr_new(m, 0);                     /* 0: a thread for each core */
pk_audio x = pk_audio_floats(samples, n);         /* 16 kHz mono float */
pk_asr_transcribe(a, &x, NULL, show, arg);        /* show(arg, chunk) gets each chunk's words */
```

| Function                                       | What it does                                                                                                |
| ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `pk_model_load`                                | Maps a `.pkf` and checks it before anything in it is used.                                                  |
| `pk_audio_floats`                              | A recording in memory as a `pk_audio`; a `pk_audio` can also read a recording a stretch at a time.          |
| `pk_asr_new`, `pk_asr_transcribe`              | A transcriber, and a recording of any length in, each chunk's text and words with their times out.          |
| `pk_asr_run`                                   | The low level: 16 kHz samples in, what was heard out: its text, its words with their times, and its tokens. |
| `pk_asr_speech`, `pk_vad_probs`, `pk_segments` | Silero VAD's speech segments of a recording, and the probabilities they come from.                          |
| `pk_chunks`                                    | A long recording cut at its silences into pieces the model hears whole.                                     |
| `pk_captions`                                  | Words with times to subtitle cues: lines of 42 characters, one or two to a cue.                             |
| `pk_sentences`                                 | Words to the sentences a transcript reads in.                                                               |
| `pk_language_guess`                            | Which language a transcript's words are in.                                                                 |
| `pk_diar_run`                                  | Who speaks when, from the diarizer's model.                                                                 |
| `pk_backend`                                   | The backend in use.                                                                                         |

A loaded model can be shared across threads; each transcriber belongs to one thread at a time. The library keeps no global state and prints nothing. `pk_asr_transcribe` does the VAD, the chunking and the retries of speech the model dropped; `pk_asr_run` is for a caller who does them itself. `examples/transcribe.c` is a complete program in one page, and `examples/` has the same program in Python, Go, Rust and Node, through `make shared`.

## Backends

A build holds every backend for its CPU family, and the fastest one the CPU supports is picked at load time.

| Backend       | CPUs                                                                 |
| ------------- | -------------------------------------------------------------------- |
| `neon-sme`    | SME2: Apple's M4 and M5, on macOS                                    |
| `neon-sve`    | SVE and I8MM: the DGX Spark's GB10                                   |
| `neon-i8mm`   | I8MM without SVE: Snapdragon 8 phones, Snapdragon X                  |
| `neon-dp-a76` | SDOT in a tile written for the Cortex-A76: Raspberry Pi 5, Graviton2 |
| `neon-dp`     | ARMv8.2 with SDOT: Apple M chips                                     |
| `neon`        | ARMv8.0: Raspberry Pi 3's Cortex-A53, Pi 4's A72                     |
| `amx-int8`    | AMX: Sapphire Rapids and Granite Rapids                              |
| `avx512-vnni` | AVX512-VNNI: Ice Lake, Tiger Lake, Zen 4 and 5                       |
| `avx2-vnni`   | AVX-VNNI: Alder Lake and later Intel cores without AVX-512           |
| `avx2`        | Haswell and later                                                    |
| `ref`         | Scalar C, for anything                                               |

All compute the same bits as `ref`. `PKTITO_KERNELS=neon` forces a backend, to compare.

On Linux and Windows the encoder also runs on a GPU where that is faster for the model: through CUDA on an NVIDIA GPU from the RTX 30 series on, and through Vulkan on any other. Apple's Neural Engine and Qualcomm's NPUs run it in builds that ask for them. Each gives its own transcript, measured against the CPU's.

## Build

```sh
make                          # piquito-c, with every backend of this machine's family, and ref
make BACKEND=ref              # scalar C alone, for anything
make libpktito.a              # the library alone
make shared                   # the library as a shared one, for other languages
make check-c                  # the checks: a compiler and a model, on any board
```

On Windows, the same in an [MSYS2](https://www.msys2.org) UCRT64 shell with `pacman -S make diffutils mingw-w64-ucrt-x86_64-gcc`, or CLANGARM64 on Windows on Arm with `pacman -S make diffutils mingw-w64-clang-aarch64-clang`.

The models can be [downloaded](/docs/models) ready to use. Parakeet v2 and v3 can also be converted from NVIDIA's checkpoints with the repository's converter, which is Python with numpy alone. The README has the steps.

## Agreement with the references

The repository holds libpktito to its references at three levels:

- **The model**: for Parakeet, a float64 reference written from NeMo's code gives NeMo's token ids and timestamps exactly on four test recordings in English, German and French. For Cohere, the reference is the checkpoint's own float32 run over 499 recordings.
- **The numerics**: libpktito multiplies in int8. Cohere nano's int8 file writes 14 of the reference's 499 transcripts differently. Against float32 on 200 LibriSpeech recordings, Parakeet v2's word error rate is 1.51% for both; on 360 FLEURS recordings in six languages, Parakeet v3's is 4.42% against 4.41%.
- **The text**: the detokenizer gives NeMo's text on every vocabulary piece and on thousands of random sequences.

The CPU gives the same transcript, to the byte, on every machine and backend. The [README](https://github.com/peterheb/libpktito) has the method and the machines.
