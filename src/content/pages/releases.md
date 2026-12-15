---
title: Release notes
description: What changed in each version of Piquito, which was called pktito before 1.0.
---

<h2 id="1.0">1.0</h2>

pktito is now **Piquito**. Your settings, models, and transcripts carry over automatically.

- **New models.** Cohere Transcribe 2 nano and 2B cover 14 languages, including Chinese, Japanese, Korean, and Arabic. Parakeet Ultra replaces Parakeet v3 for European languages.
- **One recommended model.** Tell Piquito your languages and it recommends the best model for your device. Use **Manage models** to see what's installed and **Add a model…** to get another.
- **Transcribe again.** Piquito flags passages where speech may have been missed. Redo just that passage—or the whole recording—with another model while keeping the earlier version.
- **Faster on NVIDIA graphics cards.** On Windows and Linux, Piquito now uses NVIDIA's CUDA on RTX 30 series and newer cards, which is much faster than Vulkan; other graphics cards still use Vulkan.
- **Command line.** `pktito-cli` is now `piquito-cli`, and `-m` takes a model's full name as listed by `piquito-cli models`.
- **For developers.** The library is now libpiquito, the server piquito-server, and every `PKTITO_` environment variable is now `PIQUITO_`.
