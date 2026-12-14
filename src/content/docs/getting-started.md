---
title: Getting started
description: Install Piquito, choose a speech model, and transcribe your first recording.
order: 1
---

## Install

Download Piquito for your system from the [download page](/download).

| System  | Needs                                                                   | Installer                                          |
| ------- | ----------------------------------------------------------------------- | -------------------------------------------------- |
| macOS   | macOS 12 or later, Apple silicon                                        | A disk image: drag Piquito to Applications.        |
| Windows | Windows 10 or 11, x64 or Arm64                                          | Installer (.exe) or [Microsoft Store](https://apps.microsoft.com/detail/9MW58B2T1ZVW), which updates automatically. |
| Linux   | glibc 2.34 or later, x86-64 or Arm64.<br/>(Ubuntu 22+, Debian 12+, derivatives) | A .deb file. Piquito opens from the apps menu, or `piquito` in a terminal. |
| Android | Android 10 or later                                                     | [Google Play](https://play.google.com/store/apps/details?id=net.pktito.app). |
| iPhone and iPad | iOS or iPadOS 18 or later                                       | [App Store](https://apps.apple.com/app/id6829990587). |

## Requirements

Piquito uses your operating system's built-in media support to read common formats like MP3 and MP4 files. For other media files, it uses ffmpeg automatically when it's installed; on Linux, the .deb installs it. Windows N editions need the Media Feature Pack, or ffmpeg, for anything but WAV and AIFF. [Formats](/docs/formats) has the details.

## Choose a model

Piquito offers four speech models:

- **Cohere nano** (cohere-transcribe-2.0-nano), 502 MB: 14 languages, English, Chinese, Japanese, Korean and Arabic among them
- **Cohere 2B** (cohere-transcribe-2.0), 2.2 GB: the same 14, more accurate and slower
- **Parakeet Ultra** (parakeet-ultra), 648 MB: 25 European languages
- **Parakeet v2** (parakeet-tdt-0.6b-v2), 624 MB: English

On first launch, Piquito shows your languages, starting from your system's, and recommends the model for them. **Change** adds or removes languages, and **All models** lists the rest. If you've downloaded a model before, choose **All models**, then **Open a model file…**. Piquito uses its own `.pkf` file format for speech models; [Models](/docs/models) lists them. On a Mac with Apple silicon and macOS 15 or later, Piquito downloads the model's edition for the Neural Engine, which transcribes faster than the CPU and leaves it free.

## Transcribe and listen

Drop audio or video files on the window, or click **Choose files…**. The transcript appears as it's made, and several files dropped together are transcribed in turn. Finished transcripts are kept on the start screen under **Recent**.

While Piquito transcribes, it keeps your computer from going to sleep on its own, and lets it sleep again when it's done. The screen can still turn off, and closing the lid still puts the computer to sleep.

Press Space to play the recording, or click a sentence's time to play from there. The word being spoken is underlined as it plays.

- **Speed**: < and > change it, from 0.75× to 2×.
- **Volume**: click the speaker to mute; the slider beside it sets the level.
- **Find**: Ctrl+F (⌘F on a Mac).
- **Times**: click the time under the waveform to switch between seconds and frames.

[Saving](/docs/saving) covers the formats a transcript can be saved in.
