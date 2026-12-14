---
title: Speakers
description: With Speakers on, Piquito tells voices apart (speaker diarization) and starts a new paragraph whenever the speaker changes.
order: 3
---

With **Speakers** on, Piquito tells voices apart (speaker diarization) and starts a new paragraph whenever the speaker changes. Name a speaker once, and Piquito recognizes them in future recordings. Separating speakers uses its own models, and works the same with every transcription model.

## Turning it on

Turn on **Speakers** on the start screen (on a phone, **Tell speakers apart**) before you transcribe. Transcribing takes longer with it on.

The speaker models are a separate ~109 MB download, which Piquito downloads alongside your first speech model. Speakers start as Speaker 1, Speaker 2, and so on, in the order they first speak.

For transcripts made without speaker detection, choose **Find the speakers** in the Speakers menu to add speaker labels to a finished transcript.

## Naming a speaker

Click a speaker's name, then choose **Rename**. The new name updates everywhere they speak.

If a line was assigned to the wrong person, reassign it to the right speaker—or choose **New speaker**. **Undo** reverses the change.

## Recognizing voices next time

When you name someone, Piquito saves a few short clips of their voice on your device. In future recordings, it compares new voices against the ones it knows and labels matches automatically, with a small mark beside the name. If it isn't sure, it leaves the speaker unnamed.

Under the hood, a model turns a few seconds of speech into an embedding (a list of numbers); voices with close numbers are matched to the same person.

## Saved speakers

Choose **Saved speakers…** in the Speakers menu to see everyone Piquito knows. From there you can:

- play a clip of each voice,
- rename someone,
- remove a clip that actually belongs to someone else,
- **Forget** a person (deletes their embeddings and clips, while keeping their name in existing transcripts),
- turn off **Recognize speakers in new transcripts**.

Saved voice clips never leave your device.

## Finding a speaker

The color-coded band under the player shows who speaks when. Click a speaker in the legend to step through their turns. Add a search word to find only what that person said, and toggle **Only matches** to hide the rest.

## Good to know

- The underlying speaker model Piquito uses separates up to eight speakers reliably. Beyond that, voices can get mixed up.
- Piquito sometimes goes back to re-check earlier speakers. When a new voice speaks only briefly, it looks over the recording again so its eight speaker slots go to the main voices.
- Overlapping speech and very short interjections are the hardest to get right.
- Speakers with very little presence in a recording (short ads, quotes, or sound bites) are sometimes marked "Other" and not separated.
