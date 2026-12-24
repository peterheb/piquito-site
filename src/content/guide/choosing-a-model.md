---
title: Choosing a model
description: Piquito runs open speech models from labs like Cohere and NVIDIA right on your device.
order: 2
---

Piquito runs open speech models from labs like Cohere and NVIDIA right on your device. You don't have to research or compare them—just tell Piquito which languages you speak, and it recommends the best fit for your hardware.

## The models

Open speech models improve quickly. New ones are added when they're clearly more accurate or faster, or cover new languages.

| Model                                                                        | Download | Languages                                  |
| ---------------------------------------------------------------------------- | -------- | ------------------------------------------ |
| Cohere Transcribe 2 nano<br><small>Cohere, December 2026</small>             | ~480 MB  | 14                                         |
| Cohere Transcribe 2 (2B)<br><small>Cohere, December 2026</small>             | ~2.2 GB  | Same 14; more accurate, slower             |
| Parakeet Ultra<br><small>Moondream, from NVIDIA's v3, September 2026</small> | ~650 MB  | 24 European                                |
| GigaAM Multilingual v2<br><small>ai-sage, November 2026</small>              | ~790 MB  | 20, including Russian, Kazakh and Georgian |
| Haas-ja-v1.5<br><small>Third Intelligence, December 2026</small>             | ~630 MB  | Japanese                                   |
| Parakeet v2<br><small>NVIDIA, May 2025</small>                               | ~620 MB  | English                                    |

Download sizes vary slightly by device, because Piquito fetches the version built for your hardware; a Mac's are a little smaller than the sizes above, for example. Models use Piquito's own `.pkf` format, with an extra file built for Apple's Neural Engine or a Snapdragon NPU where your device has one.

## What Piquito recommends

| Your language                                                                                                                         | Piquito recommends                                                                           |
| ------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| English, French, German, Dutch, Italian, Spanish, Korean, Vietnamese                                                                  | **Cohere Transcribe 2 nano**                                                                 |
| Chinese, Greek, Polish, Arabic                                                                                                        | **Cohere Transcribe 2 (2B)** where it runs well; otherwise nano                              |
| Portuguese                                                                                                                            | **Cohere Transcribe 2 (2B)** where it runs well; otherwise GigaAM, or nano on slower devices |
| Japanese                                                                                                                              | **Haas-ja-v1.5** where it runs well; otherwise Cohere Transcribe 2 nano                      |
| Russian, Romanian                                                                                                                     | **GigaAM Multilingual v2** where it runs well; otherwise Parakeet Ultra                      |
| Bulgarian, Croatian, Czech, Danish, Estonian, Finnish, Hungarian, Latvian, Lithuanian, Maltese, Slovak, Slovenian, Swedish, Ukrainian | **Parakeet Ultra**                                                                           |
| Armenian, Azerbaijani, Bashkir, Belarusian, Georgian, Kazakh, Kyrgyz, Tajik, Tatar, Turkmen, Uzbek                                    | **GigaAM Multilingual v2**, the only model for these languages                               |

## How Piquito picks

1. It finds the models that cover as many of your languages as possible.
2. Among those, it keeps the ones that run well on your device: at least 20 times faster than real time, which is an hour of audio in about three minutes.
3. It picks the most accurate of them, going by your first language and then the others.
4. If two are equally accurate, it picks the faster one, then the smaller download.

If no model runs that fast on your device, it picks the fastest.

The first time it starts, Piquito runs a short test to estimate how fast each model will be on your processor and graphics card. For Apple's Neural Engine and Snapdragon NPUs, it uses speeds we measured on devices that have them.

If you speak Japanese and another language, Piquito recommends two models, one of them Haas, and downloads both together.

Accuracy comes from an internal set of everyday recordings in each language. Every voice, accent, and microphone is different, so treat the recommendation as a starting point rather than a rule. It's a good idea to try other models on your own recordings to see which works best.

## Automatic

With Haas and a general model both on your device, the model menu starts with **Automatic**. Piquito listens to the start of each recording, uses Haas when it's Japanese, and uses the other model for everything else.

![The model menu on a Mac, under Cohere nano + Haas: Automatic, Chosen by language, checked; Cohere Transcribe 2 Nano; Haas-ja-v1.5, Japanese only; and Manage models….](/shots/automatic-light.webp)

To use one model for every recording, choose it in the menu instead.

## Reading the ratings

Each model shows its accuracy in your language as five bars, and its speed on your device as three bolts:

![Setup's All models list for English on a Mac: Cohere Transcribe 2 Nano with five bars, three bolts and the Recommended tag, its details open; Cohere Transcribe 2 (2B) with five bars and two bolts; then Parakeet TDT 0.6B v2, Parakeet Ultra and GigaAM Multilingual v2, each with four bars and three bolts.](/shots/models-light.webp)

**Accuracy** compares the models within one language:

| Bars  | Words wrong per 100, compared with the most accurate model for that language |
| ----- | ---------------------------------------------------------------------------- |
| ▰▰▰▰▰ | up to 1 more                                                                 |
| ▰▰▰▰▱ | 1 to 2.5 more                                                                |
| ▰▰▰▱▱ | 2.5 to 5 more                                                                |
| ▰▰▱▱▱ | 5 to 10 more                                                                 |
| ▰▱▱▱▱ | over 10 more                                                                 |

A difference counts only as far as our recordings can confirm it. Models with the same number of bars perform about the same.

Bars don't compare languages against each other. Five bars in Greek means it's about as accurate as the best model Piquito offers for Greek—not that Greek will be as accurate as English.

**Speed** compares the models on your device:

| Bolts | Speed                                                             |
| ----- | ----------------------------------------------------------------- |
| 3     | At least 60% as fast as the fastest model on the list             |
| 2     | At least 30% as fast, or at least 120 times faster than real time |
| 1     | Slower than that                                                  |

A model that runs less than 20 times faster than real time never gets three bolts.

## Changing your mind

- Use the **model menu** on the start screen to switch between models you've downloaded.
- Open **Manage models** to see what's on your device, or **Add a model…** to download another.
- Use [Transcribe again](/guide/transcribe-again) to test a different model on a recording you've already transcribed.

Piquito never downloads a model without asking. When a Piquito update brings a newer version of your model, Piquito offers it and keeps your current copy until you choose to switch.

## Using a model file you already have

You don't have to download models through Piquito. To use a `.pkf` file you already have, for example on a computer that never goes online, choose **Open a model file…** in the model menu (or under **All models** during setup).

## Languages

Find your language to see which models transcribe it. Cohere Transcribe 2 nano and 2B cover the same languages. Two models aren't in the table because they transcribe one language each: Haas (Japanese) and Parakeet v2 (English).

| Language    | Cohere<br>Transcribe 2 | Parakeet<br>Ultra | GigaAM |
| ----------- | :--------------------: | :---------------: | :----: |
| Arabic      |           ✓            |         –         |   –    |
| Armenian    |           –            |         –         |   ✓    |
| Azerbaijani |           –            |         –         |   ✓    |
| Bashkir     |           –            |         –         |   ✓    |
| Belarusian  |           –            |         –         |   ✓    |
| Bulgarian   |           –            |         ✓         |   –    |
| Chinese     |           ✓            |         –         |   –    |
| Croatian    |           –            |         ✓         |   –    |
| Czech       |           –            |         ✓         |   –    |
| Danish      |           –            |         ✓         |   –    |
| Dutch       |           ✓            |         ✓         |   ◐    |
| English     |           ✓            |         ✓         |   ✓    |
| Estonian    |           –            |         ✓         |   –    |
| Finnish     |           –            |         ✓         |   –    |
| French      |           ✓            |         ✓         |   ✓    |
| Georgian    |           –            |         –         |   ✓    |
| German      |           ✓            |         ✓         |   ✓    |
| Greek       |           ✓            |         ◐         |   –    |
| Hungarian   |           –            |         ✓         |   –    |
| Italian     |           ✓            |         ✓         |   ✓    |
| Japanese    |           ✓            |         –         |   –    |
| Kazakh      |           –            |         –         |   ✓    |
| Korean      |           ✓            |         –         |   –    |
| Kyrgyz      |           –            |         –         |   ✓    |
| Latvian     |           –            |         ✓         |   –    |
| Lithuanian  |           –            |         ✓         |   –    |
| Maltese     |           –            |         ✓         |   –    |
| Polish      |           ✓            |         ✓         |   ✓    |
| Portuguese  |           ✓            |         ✓         |   ✓    |
| Romanian    |           –            |         ✓         |   ✓    |
| Russian     |           –            |         ✓         |   ✓    |
| Slovak      |           –            |         ✓         |   –    |
| Slovenian   |           –            |         ✓         |   –    |
| Spanish     |           ✓            |         ✓         |   ✓    |
| Swedish     |           –            |         ✓         |   –    |
| Tajik       |           –            |         –         |   ✓    |
| Tatar       |           –            |         –         |   ✓    |
| Turkmen     |           –            |         –         |   ✓    |
| Ukrainian   |           –            |         ✓         |   –    |
| Uzbek       |           –            |         –         |   ✓    |
| Vietnamese  |           ✓            |         –         |   –    |

◐ The model transcribes the language, but makes far more mistakes there than a model marked ✓, so Piquito doesn't offer it for that language.
