---
title: piquito-cli
description: Reference for piquito-cli, the app's transcription from a terminal, with its options, JSON output and exit codes.
order: 1
---

`piquito-cli` is the app's transcription from a terminal: the same files in, the same model, and the same files out.

## Getting it on the PATH

The CLI is installed with the desktop application as `piquito-cli`:

- **Windows**: the installer adds it to the PATH; open a new terminal after installing.
- **Linux**: the .deb installs it in `/usr/bin`.
- **macOS**: choose **Install Command Line Tool…** from the Piquito menu, which links it into `/usr/local/bin`. Until then it is at `/Applications/Piquito.app/Contents/MacOS/piquito-cli`.

For headless servers or sandboxes, `piquito-cli` can be downloaded separately for macOS, Windows and Linux: see [For AI agents](/developers/agents#install).

## Usage

```sh
piquito-cli download cohere-transcribe-2.0-nano
piquito-cli talk.mp4      # outputs sentences to terminal
piquito-cli --srt *.mp4   # subtitles beside each file
piquito-cli -m parakeet-ultra --json -o out interview.m4a
piquito-cli --speakers --srt meeting.m4a  # each line names its speaker
piquito-cli models        # which are here, which is in use
```

## Options

| Option                                      | Effect                                                                                                                                                                                                                  |
| ------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `-m`, `--model MODEL`                       | A model's full name, as `piquito-cli models` lists it (`cohere-transcribe-2.0-nano`), or the path to a `.pkf` file. Without it, the model the app uses. A name it doesn't know ends 2: see [Model names](#model-names). |
| `--txt`, `--md`, `--srt`, `--vtt`, `--json` | The transcript's format; `txt` without one.                                                                                                                                                                             |
| `--times`                                   | Each sentence's start time, in `txt` and `md`.                                                                                                                                                                          |
| `--speakers`                                | Who said what: each turn named, Speaker 1 and on. It needs the speaker model (`download nemotron-3-diarization`).                                                                                                       |
| `--diarizer FILE`                           | The speaker model's `.pkf` for `--speakers`, in place of the downloaded one; it turns `--speakers` on.                                                                                                                  |
| `-o`, `--output PATH`                       | For one file, the file to write. For several, or a PATH that is a folder or ends in `/`, the folder to write into.                                                                                                      |
| `-t`, `--threads N`                         | Threads to use. The default is usually optimal, but on some machines, specifically setting the thread count improves performance.                                                                                       |
| `--cpu`, `--gpu`, `--npu`                   | Where the model's encoder, the bulk of the work, runs, and nowhere else: see [Where it runs](#where-it-runs). Without one, piquito-cli chooses as the app does.                                                         |
| `-q`, `--quiet`                             | Do not output progress updates.                                                                                                                                                                                         |
| `-h`, `--help`                              | Display the usage text.                                                                                                                                                                                                 |
| `--version`                                 | `piquito-cli` and its version.                                                                                                                                                                                          |

Past `--`, every argument is a file, even one that starts with `-`.

## Model names

`-m` and `download` take a model by its full name, the one `piquito-cli models` lists, and nothing shorter. The name carries the model's version, so a script that names a model keeps that model from release to release.

| Name                         | The model in the app                                      |
| ---------------------------- | --------------------------------------------------------- |
| `cohere-transcribe-2.0-nano` | Cohere nano                                               |
| `cohere-transcribe-2.0`      | Cohere 2B                                                 |
| `parakeet-ultra`             | Parakeet Ultra                                            |
| `parakeet-tdt-0.6b-v2`       | Parakeet v2                                               |
| `parakeet-tdt-0.6b-v3`       | Parakeet v3, the multilingual model before Parakeet Ultra |

A name it doesn't know ends 2, before anything runs, and says the model it likely meant where there is one: `-m nano` says `no model nano; did you mean cohere-transcribe-2.0-nano?`. An argument that ends in `.pkf`, or has a folder in it, is a file's path; a file that isn't there ends 1.

## Where it runs

Without `--cpu`, `--gpu` or `--npu`, piquito-cli picks the fastest place it has, as the app does: a Mac's Neural Engine or a Snapdragon PC's NPU where that model's edition is downloaded, else a GPU that was measured faster than the CPU for that model, else the CPU.

- **`--cpu`**: the CPU. Its transcript is the same, byte for byte, on every computer.
- **`--gpu`**: a GPU on Linux and Windows, through CUDA on an NVIDIA GPU from the RTX 30 series on, and through Vulkan on any other. It runs even on a GPU that measured slower. If the GPU fails partway, the CPU finishes the file, piquito-cli says so, and it ends 1.
- **`--npu`**: a Mac's Neural Engine, or a Snapdragon PC's NPU on Windows on Arm.

Each means that device or nothing: where it isn't there, piquito-cli says why and ends 1 rather than run somewhere else.

On Linux and Windows the GPU is used by default where it measures faster for the model; the GPU's results are measured against the CPU's and differ by a handful of words in a long recording. `PKTITO_GPU=0` keeps every run off the GPU, for a computer whose GPU driver fails.

## Where transcripts go

- **One file, no `-o`**: the transcript goes to standard output.
- **Several files, no `-o`**: each transcript is written beside its file, as `talk.txt` for `talk.mp4`.
- **With `-o`**: to that file, or into that folder.

Transcripts are never overwritten; a second `talk.txt` becomes `talk 2.txt`.

`piquito-cli` uses the standard streams like this:

- **stdin**: not used (`piquito-cli` only reads files)
- **stdout**: single-file output
- **stderr**: status messages

## models

```sh
piquito-cli models
```

Lists each model by the name `-m` and `download` take, with its name in the app, what it transcribes, its size, and whether it is downloaded or in use. The speaker model, `nemotron-3-diarization`, is last.

## download

```sh
piquito-cli download cohere-transcribe-2.0-nano
```

Downloads a model for the app and `piquito-cli` both, by its full name, as `-m` takes it; if the app has no model yet, it uses this one. `--to DIR` downloads it into DIR instead, apart from the app's models, which the app may replace or delete. `piquito-cli download nemotron-3-diarization` downloads the speaker model that `--speakers` needs. Supports standard proxy servers (`HTTPS_PROXY`, `ALL_PROXY`, including SOCKS).

On a Mac with Apple silicon and macOS 15 or later it downloads the model's edition for the Neural Engine, which is faster than the CPU; `download --cpu` gets the model file for the CPU instead. [Models](/docs/models#on-a-mac-the-neural-engine-edition) has both.

The models folder is `models` in the app's data folder:

| System  | Folder                                         |
| ------- | ---------------------------------------------- |
| macOS   | `~/Library/Application Support/net.pktito.app` |
| Windows | `%APPDATA%\net.pktito.app`                     |
| Linux   | `~/.local/share/net.pktito.app`                |

## JSON output

`--json` writes one object, `piquito/1`, the format piquito-c's `--json` and the apps' JSON write too. From a minute of two people talking, with `--speakers`, shortened:

```json
{
  "format": "piquito/1",
  "file": "conversation.wav",
  "duration": 60,
  "model": "cohere-transcribe-2.0-nano",
  "language": "en",
  "diarizer": "Nemotron-3-Diarization",
  "speakers": [
    { "id": 1, "name": "Speaker 1" },
    { "id": 2, "name": "Speaker 2" }
  ],
  "segments": [
    {
      "start": 21.733,
      "end": 22.793,
      "speaker": 1,
      "text": "Stuff it into you.",
      "words": [
        { "word": "Stuff", "start": 21.733, "end": 22.173 },
        { "word": "it", "start": 22.173, "end": 22.273 }
      ]
    }
  ],
  "captions": [
    {
      "start": 21.733,
      "end": 24.693,
      "speaker": 1,
      "lines": ["Speaker 1: Stuff it into you.", "His belly counseled him."]
    }
  ],
  "chunks": [
    { "start": 0.273, "end": 24.832, "gap": 0, "first_word": 0, "words": 52 }
  ]
}
```

| Field                           | Meaning                                                                                                                                                                      |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `format`                        | `piquito/1`: this format, version 1.                                                                                                                                         |
| `file`                          | The transcribed file's name, without its folder.                                                                                                                             |
| `duration`                      | The recording's length, in seconds.                                                                                                                                          |
| `model`                         | The name of the model that made the transcript.                                                                                                                              |
| `language`                      | The language of the words: `en` for Parakeet v2, which transcribes English alone; for the other models, a guess from the words; `null` when there are too few words to tell. |
| `diarizer`, `speakers`          | With `--speakers`: the model that told the voices apart, and each speaker as `id` and `name`, numbered from 1 in the order they first speak.                                 |
| `segments`                      | The sentences, in order. With speakers, each is one speaker's.                                                                                                               |
| `segments[].start`, `.end`      | When the sentence starts and ends, in seconds.                                                                                                                               |
| `segments[].speaker`            | With speakers, whose sentence it is: an `id` in `speakers`.                                                                                                                  |
| `segments[].text`               | The sentence, punctuated and cased.                                                                                                                                          |
| `segments[].words`              | Its words, each with `word` (the word with its punctuation), `start` and `end` in seconds.                                                                                   |
| `captions`                      | The subtitle track's cues, the ones `srt` and `vtt` write.                                                                                                                   |
| `captions[].start`, `.end`      | When the cue is shown and hidden, in seconds.                                                                                                                                |
| `captions[].speaker`            | With speakers, whose cue it is.                                                                                                                                              |
| `captions[].lines`              | The cue's text, as its one or two lines.                                                                                                                                     |
| `chunks`                        | The stretches the recording was transcribed in, each about 30 seconds at most, cut at pauses. Only `piquito-cli` writes them; they show where a cut fell.                    |
| `chunks[].start`, `.end`        | The stretch whose words are its own, in seconds.                                                                                                                             |
| `chunks[].gap`                  | The silence left out before the next stretch, in seconds; `null` for the last.                                                                                               |
| `chunks[].first_word`, `.words` | Its words: the first, counted from 0 across all the segments' words, and how many. A sentence that runs across a cut has words in two.                                       |
| `chunks[].retried`              | How many of its stretches were heard again where the model wrote no words; left out when none were.                                                                          |

Times are in seconds, to the millisecond. Without `--speakers` there is no `diarizer`, `speakers` or `speaker`.

A voice heard too briefly to tell apart is **Other**: its sentences have `"speaker": 0`, and `speakers` ends with `{ "id": 0, "name": "Other", "other": true }`. It may be more than one person, so count people as the entries without `other`.

## bench

```sh
piquito-cli bench recordings/
```

Times the transcription of each file, or of a folder's audio and video, and gives the total as times real time. Decoding the file isn't counted. It takes `-m`, `-t`, `-q`, `--cpu`, `--gpu`, `--npu` and `--json`. Its first lines name the model, where its encoder ran (the CPU, a GPU through CUDA or Vulkan, the Neural Engine or an NPU), the backend the CPU picked and the compiler that built the engine.

`--ref DIR` compares each file's transcript with `DIR/NAME.txt`, NAME being the file's name without its extension: identical, or by its word error rate and its character edits.

`--json` outputs the benchmark results as JSON on standard output, with each transcript's SHA-256, to redirect to a `.json` file. [AliceBench](/developers/benchmarks) is built on it.

### Finding the fastest thread count

By default Piquito uses a thread for each core. On a chip with two kinds of core, such as Intel's performance and efficiency cores or an Arm chip's big and little ones, it also times the fast cores alone against all of them early in the first long recording, and keeps whichever was quicker. That choice is a quick guess. Hyperthreading, other work on the machine, or a close race can make it pick the slower one.

If you will transcribe a lot on one machine, look up your CPU's architecture and try benchmarking with the thread count fixed at a few key values: the number of full cores (vs. threads), the number of fast cores (vs. efficiency cores), or the count of all cores (fast and slow).

```sh
piquito-cli bench recordings/         # the default
piquito-cli bench -t 8 recordings/    # e.g. the fast cores
piquito-cli bench -t 12 recordings/   # e.g. all cores
```

## Exit codes

| Code | When                                                                                                                |
| ---- | ------------------------------------------------------------------------------------------------------------------- |
| 0    | Success; with no arguments, the usage.                                                                              |
| 1    | A run failed: a file, a model or a device that isn't there, or a GPU that failed partway. Standard error says what. |
| 2    | The command line can't be acted on, such as an option piquito-cli doesn't have or a model name it doesn't know.     |

With several files, one failure doesn't stop the rest.

While it transcribes or times files, piquito-cli keeps the computer from going to sleep on its own, and lets it sleep again when it's done. On Linux that's systemd's sleep lock, which a terminal on the desktop gets and a login over ssh doesn't.

## In scripts

```sh
# every recording in a folder, as subtitles beside each
piquito-cli -q --srt recordings/*.mp4

# into another folder, as JSON
piquito-cli -q --json -o transcripts/ recordings/*.m4a

# one file to a variable, stopping on failure
text=$(piquito-cli -q interview.wav) || exit 1
```

In PowerShell:

```powershell
piquito-cli -q --srt (Get-ChildItem recordings\*.mp4).FullName
if ($LASTEXITCODE) { Write-Error "some files failed" }
```

## Environment variables

A command-line option takes precedence over its variable (`-t` over `PKTITO_THREADS`).

| Variable                                             | Effect                                                                                                                                                                                                                                          |
| ---------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `PKTITO_THREADS`                                     | Threads to use, as `-t`. The app reads it too.                                                                                                                                                                                                  |
| `PKTITO_DECODER`                                     | `ffmpeg` reads every file through ffmpeg; `os` uses the system's media support alone, never Piquito's WAV and AIFF reader or ffmpeg. The app reads it too.                                                                                      |
| `HTTPS_PROXY`, `HTTP_PROXY`, `ALL_PROXY`, `NO_PROXY` | The proxy for `download`, read as curl reads them, in either case. `ALL_PROXY` can be SOCKS.                                                                                                                                                    |
| `PKTITO_MODEL_BASE`                                  | Where `download` gets models, in place of `https://models.pktito.net`: a mirror with the same layout.                                                                                                                                           |
| `PKTITO_GPU`                                         | `0` keeps every model off the GPU, for a computer whose GPU driver fails; `--gpu` then stops and names it. It takes `0` and nothing else.                                                                                                       |
| `PKTITO_KERNELS`                                     | Forces a compute backend (`ref`, `neon`, `neon-dp`, `neon-dp-a76`, `neon-i8mm`, `neon-sve`, `neon-sme`, `avx2`, `avx2-vnni`, `avx512-vnni`, `amx-int8`), for comparing them; the CPU picks one otherwise, and one the CPU can't run is refused. |
| `PKTITO_GPU_CHECK`                                   | `1` runs the CPU's encoder beside the GPU's and says how far apart they are, on standard error.                                                                                                                                                 |
| `PKTITO_GPU_PROFILE`                                 | `1` writes each encode's time on the GPU to standard error.                                                                                                                                                                                     |
