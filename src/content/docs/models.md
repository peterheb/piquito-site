---
title: Models
description: The speech models Piquito uses, where to download them, and how to use a model file you already have.
order: 3
---

## The models

| Model          | Transcribes                           | Size                               | File                                                                                                    |
| -------------- | ------------------------------------- | ---------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Cohere nano    | 14 languages                          | <span class="nowrap">502 MB</span> | [cohere-transcribe-2.0-nano.pkf](https://models.pktito.net/964822bbf938/cohere-transcribe-2.0-nano.pkf) |
| Cohere 2B      | The same 14, more accurate and slower | <span class="nowrap">2.2 GB</span> | [cohere-transcribe-2.0.pkf](https://models.pktito.net/472947c2e7eb/cohere-transcribe-2.0.pkf)           |
| Parakeet Ultra | 24 European languages                 | <span class="nowrap">648 MB</span> | [parakeet-ultra.pkf](https://models.pktito.net/e7f9345c8bfc/parakeet-ultra.pkf)                         |
| Parakeet v2    | English                               | <span class="nowrap">624 MB</span> | [parakeet-tdt-0.6b-v2.pkf](https://models.pktito.net/8bfa6750b83c/parakeet-tdt-0.6b-v2.pkf)             |

Cohere's two models transcribe English, Spanish, French, German, Italian, Portuguese, Dutch, Polish, Greek, Arabic, Chinese, Japanese, Korean and Vietnamese. Parakeet Ultra transcribes Bulgarian, Croatian, Czech, Danish, Dutch, English, Estonian, Finnish, French, German, Hungarian, Italian, Latvian, Lithuanian, Maltese, Polish, Portuguese, Romanian, Russian, Slovak, Slovenian, Spanish, Swedish and Ukrainian; its [model card](https://huggingface.co/moondream/parakeet-ultra#fleurs) gives the accuracy for each. It runs on Greek too, but Piquito leaves Greek to Cohere's models, which make far fewer errors there.

On first launch, Piquito recommends one model for your languages. Switch models from the model menu on the start screen, where **Manage models…** downloads the others and deletes the ones you no longer need.

Parakeet v3 ([parakeet-tdt-0.6b-v3.pkf](https://models.pktito.net/35a59c9a433d/parakeet-tdt-0.6b-v3.pkf), 648 MB), the multilingual model before Parakeet Ultra, still runs. The app replaces it with Parakeet Ultra, and `piquito-cli download parakeet-tdt-0.6b-v3` still downloads it.

Telling speakers apart adds two small models, 109 MB together, which the app downloads the first time you turn on [Speakers](/docs/speakers): NVIDIA's Nemotron 3 diarizer ([nemotron-3-diarization.pkf](https://models.pktito.net/95e979be9e0d/nemotron-3-diarization.pkf), 100 MB) and the ReDimNet2 voice model ([redimnet2-b4-vox2-lm.pkf](https://models.pktito.net/2e4efd1dd9ad/redimnet2-b4-vox2-lm.pkf), 9 MB).

## On a Mac: the Neural Engine edition

On a Mac with Apple silicon and macOS 15 or later, Piquito runs each model on the Neural Engine, the AI accelerator built into the chip, which is faster than the CPU and leaves the CPU mostly free. The app and `piquito-cli download` get the model's Neural Engine edition there, in two files: the model without its encoder, and the encoder compiled for Core ML.

| Model          | Files                                                                                                                                                                                                                                                        | Size                               |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------- |
| Cohere nano    | [cohere-transcribe-2.0-nano-slim.pkf](https://models.pktito.net/4109618f292d/cohere-transcribe-2.0-nano-slim.pkf), [cohere-transcribe-2.0-nano-encoder.mlmodelc.aar](https://models.pktito.net/30adc97b95fa/cohere-transcribe-2.0-nano-encoder.mlmodelc.aar) | <span class="nowrap">472 MB</span> |
| Cohere 2B      | [cohere-transcribe-2.0-slim.pkf](https://models.pktito.net/f217a22fdd8b/cohere-transcribe-2.0-slim.pkf), [cohere-transcribe-2.0-encoder.mlmodelc.aar](https://models.pktito.net/319709482d4b/cohere-transcribe-2.0-encoder.mlmodelc.aar)                     | <span class="nowrap">2.1 GB</span> |
| Parakeet Ultra | [parakeet-ultra-slim.pkf](https://models.pktito.net/9ce392cb8641/parakeet-ultra-slim.pkf), [parakeet-ultra-encoder.mlmodelc.aar](https://models.pktito.net/958e706e1eb7/parakeet-ultra-encoder.mlmodelc.aar)                                                 | <span class="nowrap">580 MB</span> |
| Parakeet v2    | [parakeet-tdt-0.6b-v2-slim.pkf](https://models.pktito.net/e582eb76db19/parakeet-tdt-0.6b-v2-slim.pkf), [parakeet-tdt-0.6b-v2-encoder.mlmodelc.aar](https://models.pktito.net/70272da7508a/parakeet-tdt-0.6b-v2-encoder.mlmodelc.aar)                         | <span class="nowrap">559 MB</span> |

The first transcription after the download waits several seconds while macOS prepares the encoder for this Mac; later ones start at once.

The Neural Engine computes in its own way, so its transcripts can differ slightly from the CPU's, by a handful of words in a long recording. To use the CPU instead, download the model file above with `piquito-cli download cohere-transcribe-2.0-nano --cpu` and run `piquito-cli --cpu`. A model file you open yourself runs on the CPU; if it is one of these, **Manage models…** offers its Neural Engine encoder.

## On a Snapdragon X PC: the NPU edition

On a Windows PC with a Snapdragon X Elite or X2 Elite, the app runs each model's encoder on the chip's NPU, Qualcomm's AI accelerator, which is faster than the CPU and leaves the CPU free. The app downloads the edition for its chip, in two files: the model without its encoder, and the encoder compiled for that NPU.

| Model          | Chip     | Files                                                                                                                                                                                                                                        | Size                               |
| -------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| Cohere nano    | X Elite  | [cohere-transcribe-2.0-nano-slim.pkf](https://models.pktito.net/4109618f292d/cohere-transcribe-2.0-nano-slim.pkf), [cohere-transcribe-2.0-nano-x1e80100.qnn](https://models.pktito.net/e28f2df8403b/cohere-transcribe-2.0-nano-x1e80100.qnn) | <span class="nowrap">520 MB</span> |
| Cohere nano    | X2 Elite | [cohere-transcribe-2.0-nano-slim.pkf](https://models.pktito.net/4109618f292d/cohere-transcribe-2.0-nano-slim.pkf), [cohere-transcribe-2.0-nano-sc8480xp.qnn](https://models.pktito.net/d0b3dd83d52b/cohere-transcribe-2.0-nano-sc8480xp.qnn) | <span class="nowrap">520 MB</span> |
| Cohere 2B      | X Elite  | [cohere-transcribe-2.0-slim.pkf](https://models.pktito.net/f217a22fdd8b/cohere-transcribe-2.0-slim.pkf), [cohere-transcribe-2.0-x1e80100.qnn](https://models.pktito.net/3390ef611fbd/cohere-transcribe-2.0-x1e80100.qnn)                     | <span class="nowrap">2.3 GB</span> |
| Cohere 2B      | X2 Elite | [cohere-transcribe-2.0-slim.pkf](https://models.pktito.net/f217a22fdd8b/cohere-transcribe-2.0-slim.pkf), [cohere-transcribe-2.0-sc8480xp.qnn](https://models.pktito.net/c6a442ee5a42/cohere-transcribe-2.0-sc8480xp.qnn)                     | <span class="nowrap">2.3 GB</span> |
| Parakeet Ultra | X Elite  | [parakeet-ultra-slim.pkf](https://models.pktito.net/9ce392cb8641/parakeet-ultra-slim.pkf), [parakeet-ultra-x1e80100.qnn](https://models.pktito.net/0fc4e9a38b9e/parakeet-ultra-x1e80100.qnn)                                                 | <span class="nowrap">750 MB</span> |
| Parakeet Ultra | X2 Elite | [parakeet-ultra-slim.pkf](https://models.pktito.net/9ce392cb8641/parakeet-ultra-slim.pkf), [parakeet-ultra-sc8480xp.qnn](https://models.pktito.net/ee69969fce9c/parakeet-ultra-sc8480xp.qnn)                                                 | <span class="nowrap">750 MB</span> |
| Parakeet v2    | X Elite  | [parakeet-tdt-0.6b-v2-slim.pkf](https://models.pktito.net/e582eb76db19/parakeet-tdt-0.6b-v2-slim.pkf), [parakeet-tdt-0.6b-v2-x1e80100.qnn](https://models.pktito.net/dab2d4d69028/parakeet-tdt-0.6b-v2-x1e80100.qnn)                         | <span class="nowrap">727 MB</span> |
| Parakeet v2    | X2 Elite | [parakeet-tdt-0.6b-v2-slim.pkf](https://models.pktito.net/e582eb76db19/parakeet-tdt-0.6b-v2-slim.pkf), [parakeet-tdt-0.6b-v2-sc8480xp.qnn](https://models.pktito.net/726db8ecde79/parakeet-tdt-0.6b-v2-sc8480xp.qnn)                         | <span class="nowrap">727 MB</span> |

Like the Neural Engine, the NPU computes in its own way, so its transcripts can differ slightly from the CPU's, by a handful of words in a long recording. `piquito-cli` runs the NPU edition the app downloaded; its own `download` gets the model file for the CPU. On other Windows PCs, Piquito runs on the CPU, or on the GPU where that is faster.

## Checksums

Piquito checks each download against these.

| File                                            | SHA-256                                                                                    |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------ |
| cohere-transcribe-2.0-nano.pkf                  | <code class="wrap">964822bbf938176a58a5f4e111c4cc1c22ea3079c90dfc60325f11d502d2f238</code> |
| cohere-transcribe-2.0.pkf                       | <code class="wrap">472947c2e7eba869c8ceffc9e1df807853cdbc53b4d789a6958b92d5295a5b78</code> |
| parakeet-ultra.pkf                              | <code class="wrap">e7f9345c8bfc257deb8686e510f7ee262243b84ded91289e6b5aeb75b9da0fc2</code> |
| parakeet-tdt-0.6b-v2.pkf                        | <code class="wrap">8bfa6750b83cd7c447bad82057c7a12473563b72b3d35487fcca6da0786d83c7</code> |
| parakeet-tdt-0.6b-v3.pkf                        | <code class="wrap">35a59c9a433d4da2289640db93e73c42478b576e49a293090ef61b4ae595152a</code> |
| nemotron-3-diarization.pkf                      | <code class="wrap">95e979be9e0de01c7307ad2ea5f3cc296e86537d4cc935f7c1ab36bddb308715</code> |
| redimnet2-b4-vox2-lm.pkf                        | <code class="wrap">2e4efd1dd9ad222b5d0a247b58b53b8be20506af93d6e1f5d259c06f010229a3</code> |
| cohere-transcribe-2.0-nano-slim.pkf             | <code class="wrap">4109618f292df9ca171d8e6d43d29b3861ad9f18def36f05dbc72aed793eecc8</code> |
| cohere-transcribe-2.0-nano-encoder.mlmodelc.aar | <code class="wrap">30adc97b95fa616a04119ea7f8121231264b069e0c8ad892dcc3173d8e45ff09</code> |
| cohere-transcribe-2.0-slim.pkf                  | <code class="wrap">f217a22fdd8b29d05b407836552b77c31747468014a0144c2b6c5eaed69a0a72</code> |
| cohere-transcribe-2.0-encoder.mlmodelc.aar      | <code class="wrap">319709482d4b1b9b54a5006d8fcd0157fb93bc3b7a7d799f02724dea9c2e328a</code> |
| parakeet-ultra-slim.pkf                         | <code class="wrap">9ce392cb86413d1cc8606bd8c63af15badc62f30d9cce4b49f33c34f833dcbaa</code> |
| parakeet-ultra-encoder.mlmodelc.aar             | <code class="wrap">958e706e1eb700b44b25802f56565395a0567b7047b104df82d2813dcc100c63</code> |
| parakeet-tdt-0.6b-v2-slim.pkf                   | <code class="wrap">e582eb76db19e9fba4d9e15d45ce041dd9a230bac3c2970643aa6808bf966acb</code> |
| parakeet-tdt-0.6b-v2-encoder.mlmodelc.aar       | <code class="wrap">70272da7508aff518225caeaea3f0dc7dedb5bf0cc829da72876c9ecae5159a1</code> |
| cohere-transcribe-2.0-nano-x1e80100.qnn         | <code class="wrap">e28f2df8403b724fc4dbf0832e679b5218b18904bb77a8b2a67350068a59d572</code> |
| cohere-transcribe-2.0-nano-sc8480xp.qnn         | <code class="wrap">d0b3dd83d52ba8249f0d9fa965a822f2d6f6fbb765a0d11b122900e488371348</code> |
| cohere-transcribe-2.0-x1e80100.qnn              | <code class="wrap">3390ef611fbdbc1d01dfd1d994f1bbacfc5409a1f4f2161d228317c0776b967b</code> |
| cohere-transcribe-2.0-sc8480xp.qnn              | <code class="wrap">c6a442ee5a42a0fb287640728989414301c99f44b3b51a59d12a0845419a1442</code> |
| parakeet-ultra-x1e80100.qnn                     | <code class="wrap">0fc4e9a38b9e402f4be65aceac7f4d06302252d015dd302b1f78aae603c1d6f2</code> |
| parakeet-ultra-sc8480xp.qnn                     | <code class="wrap">ee69969fce9ce7a40fd26cf6560a73ee998f36c248a828dea84ed25462ec63e6</code> |
| parakeet-tdt-0.6b-v2-x1e80100.qnn               | <code class="wrap">dab2d4d69028caba976c0b82316f83ad49bd3d4bac01b39992cd66904d216513</code> |
| parakeet-tdt-0.6b-v2-sc8480xp.qnn               | <code class="wrap">726db8ecde7934510ab0193f52de93601c64506edf1804a240612a823e90d811</code> |

## Using a model file you already have

| Where                                   | How                                                                                                                                           |
| --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| <span class="nowrap">The app</span>     | **Open a model file…** in the model menu on the start screen, or on first launch under **All models**. Double-clicking a `.pkf` opens it too. |
| <span class="nowrap">piquito-cli</span> | `-m` with the file's path: `piquito-cli -m cohere-transcribe-2.0-nano.pkf talk.mp4`. See [piquito-cli](/developers/cli).                      |

If Piquito can't load the file, the model in use stays as it was; [Troubleshooting](/docs/troubleshooting#model-files) explains the message.

## Attribution

Cohere Transcribe 2 nano and 2B are Cohere's ([cohere-transcribe-2.0-nano](https://huggingface.co/CohereLabs/cohere-transcribe-2.0-nano), [cohere-transcribe-2.0](https://huggingface.co/CohereLabs/cohere-transcribe-2.0)), under [Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0). Parakeet Ultra is Moondream's ([parakeet-ultra](https://huggingface.co/moondream/parakeet-ultra)), post-trained from NVIDIA's parakeet-tdt-0.6b-v3; it and NVIDIA's [parakeet-tdt-0.6b-v2](https://huggingface.co/nvidia/parakeet-tdt-0.6b-v2) and [parakeet-tdt-0.6b-v3](https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3) are under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The speaker models are NVIDIA's [Nemotron 3 Diarization](https://huggingface.co/nvidia/Nemotron-3-Diarization), under [OpenMDW 1.1](https://openmdw.ai/license/1-1/), and Palabra.ai's [ReDimNet2 B4](https://github.com/PalabraAI/redimnet2/releases/tag/v1.0.0), under MIT. Piquito modified each of them (partly quantized to int8, and the speech models' encoders compiled for Apple's Neural Engine and Qualcomm's NPUs). Each speech model's file also holds Silero VAD (MIT), which finds the pauses in long recordings. Piquito is not affiliated with or endorsed by the models' makers.
