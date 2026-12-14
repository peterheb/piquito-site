---
title: Saving and sharing
description: Save a transcript as text, Markdown, subtitles (SRT or WebVTT) or JSON, one file or many at once.
order: 6
---

## Formats

| Choose                    | Format  | Good for                                           |
| ------------------------- | ------- | -------------------------------------------------- |
| Text                      | `.txt`  | Notes, email, anything that takes plain text       |
| Markdown                  | `.md`   | Notes apps and documents that keep headings        |
| Subtitles                 | `.srt`  | Video editors and media players                    |
| Podcast and web subtitles | `.vtt`  | Web video and podcast players                      |
| JSON                      | `.json` | Scripts and automation: every word with its timing |

Press **Ctrl+S** to save as text and **Ctrl+Shift+S** for subtitles (**⌘S** and **⌘⇧S** on a Mac). Toggle **Timestamps in .txt and .md** at the bottom of the Save menu to include each line's start time.

On a phone, tap **Share** to send the transcript to another app in any of these formats.

## Saving many files at once

After transcribing several files, choose **Save all** to save each transcript beside its original recording, or put them all in one folder. Files still being transcribed are saved automatically as they finish.

## Subtitles

Piquito splits the transcript into subtitle cues of one or two lines, up to 42 characters each. Treat them as a solid first draft—names and spelling are still worth a quick check before you publish.

## Speakers in saved files

When speakers are enabled, every format keeps them: names appear at the start of each turn in text and Markdown, on each cue in subtitles, and on each line in JSON.

## JSON

The JSON file includes the recording's name and duration, the models and the language, every sentence with word-level start and end times in seconds, and the subtitle cues. See [the command-line reference](/developers/cli#json) for every field. `piquito-cli` writes the same format.
