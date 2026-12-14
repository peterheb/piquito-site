---
title: Transcribe again
description: Every speech model occasionally misses a stretch of audio, drops words, or gets stuck repeating itself.
order: 4
---

Every speech model occasionally misses a stretch of audio, drops words, or gets stuck repeating itself. Piquito flags those spots so you don't have to listen to the whole recording to find them—and lets you re-transcribe just that passage with another model.

## The marks

| Mark                             | What happened                                                  |
| -------------------------------- | -------------------------------------------------------------- |
| **No words for 0:09 of speech**  | At least 5 seconds of speech produced no words.                |
| **Few words for 0:42 of speech** | Half a minute or more with far fewer words than normal speech. |
| **Repeated words for 0:20**      | The same phrase repeated for 16 words or more.                 |

Piquito retries rough patches once on its own; a mark means it still wasn't satisfied.

## Fixing a passage

1. Choose **Try another model…** on the mark.
2. Pick a model. Models are ranked by their dots for the transcript's language, and Piquito offers to download any you don't have yet.
3. Choose **Transcribe**.

Only that passage changes. The previous version is saved under **Earlier versions**, so you can switch back anytime.

## Redoing the whole recording

Choose **Transcribe again…** at the top of a transcript to redo the entire file. This is the right move when:

- Piquito guessed the wrong language,
- you want a larger model for the whole recording, or
- there are marks throughout the transcript.

You can also change the language here.

## Earlier versions

Every time you transcribe again, Piquito keeps the version you had before. Open **Earlier versions** to compare or restore a previous take.
