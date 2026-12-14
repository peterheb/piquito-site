---
title: Speakers
description: See who said what, name the speakers, and find where each one talks.
order: 4
---

## Turn it on

The **Speakers** switch is on the start screen, beside the model. With it on, Piquito tells the voices in a recording apart and starts a new paragraph each time the speaker changes, with the speaker's name at its head: Speaker 1, Speaker 2 and so on, in the order they first talk.

The first time, Piquito asks to download the speaker models, 109 MB together: NVIDIA's Nemotron 3 diarizer, which tells the voices in a recording apart, and the ReDimNet2 voice model, which tells them apart across recordings. Like the speech models they are open, and they run on your computer. Transcribing takes longer with Speakers on.

The switch decides new transcriptions. In a transcript made without speakers, **Find the speakers** in the Speakers menu listens to the recording again and adds them; the words stay as they are.

## Names

Click a speaker's name in the transcript for **Who's speaking**. **Rename** gives that speaker a name, which shows everywhere they talk and in the files you save. If the line went to the wrong person, pick the right one, or **New speaker**; **Undo** takes it back.

## Saved speakers

Once you name a speaker, Piquito recognizes that voice in your later transcripts and gives it the same name, with a mark beside it to show it was recognized. It does this by speaker grouping with embeddings: the voice model describes a few seconds of each voice as a list of numbers, and a speaker in a new recording whose numbers are close enough to a saved person's gets that name. When none is close enough, the speaker keeps a number for you to name.

**Saved speakers…** in the Speakers menu lists everyone Piquito knows, with a short clip of each voice to play. There you can rename someone, remove a clip that is someone else's, or **Forget** them, and turn off **Recognize speakers in new transcripts**. The clips stay on your computer.

## Finding a speaker

The band under the player shows who talks when, a color for each speaker. **Show speaker legend** in the Speakers menu lists the speakers above the transcript: click one to find where they speak, and step through their turns with Find's arrows. Add words to look for what that speaker said, and **Only matches** hides everything else.

## Limits

The speaker model tells up to eight speakers apart. With more voices than that, some get mixed up. Voices talking over each other, and very short turns, are the hardest.

To read a transcript without the names, choose **Hide speakers**. They come back with **Show who said what**.

## In saved files

Every format carries the speakers: a name at the head of each turn in text and Markdown, a name on each cue in SRT and WebVTT, and each speaker's `id` and `name` in [JSON](/docs/saving).
