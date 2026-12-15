---
title: Saving and sharing
description: Save a transcript as text, Markdown, subtitles (SRT or WebVTT) or JSON, one file or many at once.
order: 6
---

## Formats

| Choose                    | Format  | Good for                                           |
| ------------------------- | ------- | -------------------------------------------------- |
| Text                      | `.txt`  | Notes, email, anything that takes plain text       |
| Subtitles                 | `.srt`  | Video editors and media players                    |
| Podcast and web subtitles | `.vtt`  | Web video and podcast players                      |
| Markdown                  | `.md`   | Notes apps and documents that keep headings        |
| JSON with word timings    | `.json` | Scripts and automation: every word with its timing |

Press **Ctrl+S** to save as text and **Ctrl+Shift+S** for subtitles (**⌘S** and **⌘⇧S** on a Mac). At the bottom of the **Save as** menu, **Save next to the original** (on at first) puts the file beside the recording without asking where, and **Timestamps in .txt and .md** adds each line's start time.

![The Save as menu: Text, Subtitles, Podcast and web subtitles, Markdown and JSON with word timings, each with its file name, then Save next to the original, checked, and Timestamps in .txt and .md.](/shots/save-light.webp)

On a phone, tap **Share** to send the transcript to another app in any of these formats.

## Saving many files at once

After transcribing several files, choose **Save all** to save each transcript beside its original recording, or put them all in one folder. Files still being transcribed are saved automatically as they finish.

## Subtitles

Piquito splits the transcript into subtitle cues of one or two lines, up to 42 characters each. Treat them as a solid first draft—names and spelling are still worth a quick check before you publish.

## Speakers in saved files

When speakers are enabled, every format keeps them: names appear at the start of each turn in text and Markdown, on each cue in subtitles, and on each line in JSON.

## JSON

The JSON file includes the recording's name and duration, the models and the language, every sentence with word-level start and end times in seconds, and the subtitle cues. See [the command-line reference](/developers/cli#json) for every field. `piquito-cli` writes the same format.
