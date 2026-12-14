---
title: About Piquito
description: Piquito turns speech into text on your own computer or phone.
---

Piquito turns speech into text on your own computer or phone. It includes apps for Mac, Windows, Linux, iPhone, iPad, and Android, powered by `libpiquito`—a C library that runs the same models on anything with a C compiler, down to a Raspberry Pi.

Built by Peter Hebert and open source under the MIT license: [the app](https://github.com/peterheb/piquito) and [the library](https://github.com/peterheb/libpiquito) are both on GitHub. Questions and bug reports are welcome [as GitHub issues](https://github.com/peterheb/piquito/issues).

Peter Hebert · [github.com/peterheb/piquito/issues](https://github.com/peterheb/piquito/issues)

## Why it exists

Great speech recognition models are now free and open, but running one yourself still usually means Python, a graphics card, and an afternoon of setup. Piquito does that engineering work once, carefully, so anyone can transcribe on the computer they already own—and get transcripts that stay true to the models' own reference code.

## Credits and licenses

Piquito would not be possible without the underlying models and contributions by the open source community.

|                         |                                                                                                                                                                                                                                                                                                                                                                                                          |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Piquito**             | © 2026 Peter Hebert, MIT license                                                                                                                                                                                                                                                                                                                                                                        |
| **Cohere Transcribe 2** | Cohere's [`cohere-transcribe-2.0-nano`](https://huggingface.co/CohereLabs/cohere-transcribe-2.0-nano) and [`cohere-transcribe-2.0`](https://huggingface.co/CohereLabs/cohere-transcribe-2.0), [Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0), modified by Piquito (partly quantized to int8)                                                                                                  |
| **Parakeet**            | Moondream's [`parakeet-ultra`](https://huggingface.co/moondream/parakeet-ultra) (post-trained from NVIDIA's `parakeet-tdt-0.6b-v3`), and NVIDIA's [`parakeet-tdt-0.6b-v2`](https://huggingface.co/nvidia/parakeet-tdt-0.6b-v2) and [`v3`](https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), modified by Piquito (partly quantized to int8) |
| **Speaker models**      | NVIDIA's [Nemotron 3 Diarization](https://huggingface.co/nvidia/Nemotron-3-Diarization), [OpenMDW 1.1](https://openmdw.ai/license/1-1/); Palabra.ai's [ReDimNet2 B4](https://github.com/PalabraAI/redimnet2/releases/tag/v1.0.0), MIT, © 2026 Palabra.ai, © 2024 ID R&D, Inc.; both modified by Piquito (partly quantized to int8)                                                                     |
| **Silero VAD**          | MIT, © 2020–present Silero Team                                                                                                                                                                                                                                                                                                                                                                         |
| **Typefaces**           | [Archivo](/fonts/Archivo-OFL.txt) and [Commit Mono](/fonts/CommitMono-OFL.txt), SIL Open Font License 1.1                                                                                                                                                                                                                                                                                                |
| **Icons**               | After Feather, MIT                                                                                                                                                                                                                                                                                                                                                                                       |

Piquito isn't affiliated with or endorsed by the models' makers.
