---
title: Choosing a model
description: Piquito runs open speech models from labs like Cohere and NVIDIA right on your device.
order: 2
---

Piquito runs open speech models from labs like Cohere and NVIDIA right on your device. You don't have to research or compare them—just tell Piquito which languages you speak, and it recommends the best fit for your hardware.

## The models

Open speech models improve quickly. We test new releases as they come out and add support whenever a model is a meaningful upgrade in accuracy, speed, or language coverage.

| Model                    | Download | Languages                      | Made by                 | Released |
| ------------------------ | -------- | ------------------------------ | ----------------------- | -------- |
| Cohere Transcribe 2 nano | ~500 MB  | 14                             | Cohere                  | Dec 2026 |
| Cohere Transcribe 2 (2B) | ~2.2 GB  | Same 14; more accurate, slower | Cohere                  | Dec 2026 |
| Parakeet Ultra           | ~650 MB  | 24 European                    | Moondream (from NVIDIA) | Sep 2026 |
| Parakeet v2              | ~620 MB  | English                        | NVIDIA                  | May 2025 |

Download sizes vary slightly by device, because Piquito fetches the version built for your hardware. Models use Piquito's own `.pkf` format, with an extra file built for Apple's Neural Engine or a Snapdragon NPU where your device has one.

## What Piquito recommends

| Your language                                                                                                                                            | Piquito recommends                                              |
| -------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| English, French, German, Dutch, Italian, Spanish, Japanese, Korean, Vietnamese                                                                           | **Cohere Transcribe 2 nano**                                    |
| Chinese, Portuguese, Greek, Polish, Arabic                                                                                                               | **Cohere Transcribe 2 (2B)** where it runs fast; otherwise nano |
| Bulgarian, Croatian, Czech, Danish, Estonian, Finnish, Hungarian, Latvian, Lithuanian, Maltese, Romanian, Russian, Slovak, Slovenian, Swedish, Ukrainian | **Parakeet Ultra**                                              |

## How Piquito picks

1. It finds the models that cover as many of your languages as possible.
2. Among those, it picks the smallest download.
3. It recommends a larger model only if it makes at least 1.5 fewer errors per 100 words in one of your languages, and only if your device can run it fast.

"Runs fast" means a Mac; an iPhone or iPad with 8 GB of memory; a phone or Snapdragon X PC with a supported neural processor (NPU); or a PC with 8 or more CPU cores or a graphics card Piquito can use.

Error counts were calculated using an internal set of everyday recordings in each language. Every voice, accent, and microphone is different, so treat the recommendation as a starting point rather than a rule. It's a good idea to try other models on your own recordings to see which works best.

## Reading the dots

Each model shows up to five dots per language, comparing models **within that language**:

![Setup's All models list for English: Cohere nano with five dots and the Recommended tag, its details open; Cohere 2B with five dots; Parakeet Ultra with four; Parakeet v2 with three.](/shots/models-light.webp)

| Dots  | Errors, compared with the most accurate model for that language |
| ----- | --------------------------------------------------------------- |
| ●●●●● | within 1 more word wrong in 100                                 |
| ●●●●○ | within 2.5 more                                                 |
| ●●●○○ | within 5 more                                                   |
| ●●○○○ | within 10 more                                                  |
| ●○○○○ | more than 10 more                                               |

Dots don't compare languages against each other. Five dots in Greek means it's within a word in 100 of the best model Piquito offers for Greek—not that Greek will be as accurate as English.

## Changing your mind

- Use the **model menu** on the start screen to switch between models you've downloaded.
- Open **Manage models** to see what's on your device, or **Add a model…** to download another.
- Use [Transcribe again](/guide/transcribe-again) to test a different model on a recording you've already transcribed.

Piquito never downloads a model without asking. When a Piquito update brings a newer version of your model, Piquito offers it and keeps your current copy until you choose to switch.

## Using a model file you already have

You don't have to download models through Piquito. To use a `.pkf` file you already have, for example on a computer that never goes online, choose **Open a model file…** in the model menu (or under **All models** during setup).

## Languages

Find your language to see which models transcribe it. Parakeet v2 isn't in the table because it transcribes English only.

| Language   | Cohere Transcribe 2<br>nano and 2B | Parakeet<br>v3 and Ultra |
| ---------- | :--------------------------------: | :----------------------: |
| Arabic     |                 ✓                  |            –             |
| Bulgarian  |                 –                  |            ✓             |
| Chinese    |                 ✓                  |            –             |
| Croatian   |                 –                  |            ✓             |
| Czech      |                 –                  |            ✓             |
| Danish     |                 –                  |            ✓             |
| Dutch      |                 ✓                  |            ✓             |
| English    |                 ✓                  |            ✓             |
| Estonian   |                 –                  |            ✓             |
| Finnish    |                 –                  |            ✓             |
| French     |                 ✓                  |            ✓             |
| German     |                 ✓                  |            ✓             |
| Greek      |                 ✓                  |            ◐             |
| Hungarian  |                 –                  |            ✓             |
| Italian    |                 ✓                  |            ✓             |
| Japanese   |                 ✓                  |            –             |
| Korean     |                 ✓                  |            –             |
| Latvian    |                 –                  |            ✓             |
| Lithuanian |                 –                  |            ✓             |
| Maltese    |                 –                  |            ✓             |
| Polish     |                 ✓                  |            ✓             |
| Portuguese |                 ✓                  |            ✓             |
| Romanian   |                 –                  |            ✓             |
| Russian    |                 –                  |            ✓             |
| Slovak     |                 –                  |            ✓             |
| Slovenian  |                 –                  |            ✓             |
| Spanish    |                 ✓                  |            ✓             |
| Swedish    |                 –                  |            ✓             |
| Ukrainian  |                 –                  |            ✓             |
| Vietnamese |                 ✓                  |            –             |

◐ The model transcribes the language, but makes far more mistakes there than a model marked ✓, so Piquito doesn't offer it for that language.
