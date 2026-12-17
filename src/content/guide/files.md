---
title: Files Piquito opens
description: "Piquito opens almost any audio or video file your computer can play: MP3, M4A, WAV, FLAC, MP4, MOV, and more."
order: 7
---

Piquito opens almost any audio or video file your computer can play: MP3, M4A, WAV, FLAC, MP4, MOV, and more. It transcribes the file's first audio track.

Piquito reads WAV and AIFF natively. For everything else, it uses the media support built into macOS, Windows, iOS, and Android. On Linux, it requires `ffmpeg` for broad file-format support (which the `.deb` package installs for you).

## When a file won't open

Install `ffmpeg`, a free converter. Piquito finds it automatically and uses it for any format your system can't read.

- **Mac:** `brew install ffmpeg` (using [Homebrew](https://brew.sh))
- **Windows:** `winget install Gyan.FFmpeg` in a terminal
- **Linux:** already installed with Piquito

On a Mac, this works in the version from piquito.net. The version from the Mac App Store can't use `ffmpeg` because, for security, Apple doesn't let store apps run other programs you've installed. There, convert the file to MP3 or MP4, then open that copy.

Windows N editions need the **Media Feature Pack** (Settings → Optional features), or `ffmpeg`, for anything other than WAV and AIFF.

## Supported formats

Tested on macOS 27, Windows 11, and Ubuntu 26.04.

| File                                                | Mac | Windows | With ffmpeg |
| --------------------------------------------------- | :-: | :-----: | :---------: |
| WAV and AIFF, in all their common forms             |  ✓  |    ✓    |      ✓      |
| MP4, MOV, M4A, 3GP (AAC, ALAC; H.264, HEVC, ProRes) |  ✓  |    ✓    |      ✓      |
| MP3                                                 |  ✓  |    ✓    |      ✓      |
| FLAC                                                |  ✓  |    ✓    |      ✓      |
| MPEG-TS, MPEG-PS                                    |  ✓  |    ✓    |      ✓      |
| AVI (MJPEG with PCM)                                |  ✓  |    ✓    |      ✓      |
| AC-3 5.1, alone or in M2TS                          |  ✓  |    –    |      ✓      |
| CAF with ALAC                                       |  ✓  |    –    |      ✓      |
| Ogg Opus and Vorbis, `.opus` voice messages         |  ✓  |    –    |      ✓      |
| WebM (Opus or Vorbis, with VP8, VP9, or AV1)        |  –  |    ✓    |      ✓      |
| Matroska with AAC                                   |  –  |    ✓    |      ✓      |
| WMA, WMV                                            |  –  |    ✓    |      ✓      |
| AVI (MPEG-4 with MP3)                               |  –  |    ✓    |      ✓      |
| Matroska with AC-3, E-AC-3, or DTS 5.1              |  –  |    –    |      ✓      |
| FLV, Ogg Theora                                     |  –  |    –    |      ✓      |
