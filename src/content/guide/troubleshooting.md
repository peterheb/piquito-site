---
title: Troubleshooting
description: Most error messages tell you what to do next.
order: 8
---

Most error messages tell you what to do next. Here's what they mean and how to fix them. Click **Details** on any message to see the underlying system error—include it if you [report a problem](https://github.com/peterheb/piquito/issues).

## Opening a file

| Message                                           | Try this                                                                                                                                           |
| ------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| File not found                                    | The file moved after you added it. Add it again from its new location.                                                                             |
| Not audio or video                                | The file isn't a media recording, regardless of its extension.                                                                                     |
| No audio track                                    | The video has no sound.                                                                                                                            |
| Install ffmpeg to open this file                  | [Install ffmpeg](/guide/files#when-a-file-wont-open), then choose **Try again**.                                                                   |
| macOS doesn't support …                           | Convert the file to MP3 or MP4, then open that copy.                                                                                               |
| Can't open this file                              | The file may be damaged. If it plays in other apps, install `ffmpeg`. On Windows N, install the Media Feature Pack (Settings → Optional features). |
| ffmpeg couldn't convert this file                 | The file may be damaged or incomplete.                                                                                                             |
| Can't read this file. Installing ffmpeg may help. | [Install ffmpeg](/guide/files#when-a-file-wont-open).                                                                                              |
| Can't read this file                              | The file may be damaged.                                                                                                                           |
| This Windows has no Media Foundation…             | On Windows N, install the Media Feature Pack (Settings → Optional features) or `ffmpeg`.                                                           |
| Couldn't start ffmpeg                             | Reinstall `ffmpeg`, then choose **Try again**.                                                                                                     |
| Can't convert this audio                          | Convert the file to WAV or MP3 and try again.                                                                                                      |

## Downloading a model

If your connection drops, Piquito retries automatically and resumes where it left off.

| Message                            | Try this                                                                   |
| ---------------------------------- | -------------------------------------------------------------------------- |
| Not enough disk space              | Free up at least the model's size, then choose **Try again**.              |
| The download was damaged           | Choose **Try again**.                                                      |
| Couldn't save the model            | Piquito can't write to its data folder. **Details** shows the folder path. |
| … is downloading. Cancel it first. | Wait for the other download to finish, or cancel it.                       |

## Transcribing and playing

| Message                                                            | Try this                                                                                               |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| Not enough memory. Close other apps and try again.                 | Close other apps, or switch to a smaller model. A model needs slightly more memory than its file size. |
| Can't play: the original file was moved or deleted                 | Put the file back, or transcribe it again from its new location.                                       |
| Can't play: the original file has changed since it was transcribed | Transcribe it again.                                                                                   |
| Needs a newer version of Piquito                                   | Update Piquito.                                                                                        |
| Not a Piquito model                                                | The file you opened isn't a `.pkf` model.                                                              |
| Model file incomplete or damaged                                   | Download the model again.                                                                              |

## Linux

| Message                         | Try this                          |
| ------------------------------- | --------------------------------- |
| Install xdg-utils to open links | Run `sudo apt install xdg-utils`. |
