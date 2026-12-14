---
title: pktito-server
description: OpenAI's speech-to-text API on your own server, running Piquito's speech models on the CPU.
order: 3.5
---

pktito-server answers OpenAI's `POST /v1/audio/transcriptions` with [libpktito](/developers/library), on the CPU, with the speech models Piquito runs. It uses only the cores you give it, so it can share a machine with an LLM. Source: [github.com/peterheb/pktito-server](https://github.com/peterheb/pktito-server).

## Why run it

pktito-server gives a local inference server a speech-to-text endpoint, on CPU cores the LLM leaves idle. It's small: with Parakeet v2 it took under 1 GB in all at `-t 4`, the model included. Beside an LLM on a DGX Spark, at `-t 8`, it transcribed with Parakeet v2 at 123× real time and slowed the LLM by 2.3% at most ([details](#performance-beside-an-llm)).

## Run it in Docker

The easiest way. The image is for x86-64 and Arm64 Linux. Put a model from [Models](/docs/models) in `models/`, then:

```sh
(umask 077; echo "PKTITO_API_KEY=$(openssl rand -hex 24)" > pktito.env)
docker run -d --name pktito-server --restart unless-stopped --init \
  --memory 3g --memory-swap 3g --read-only --cap-drop ALL \
  --security-opt no-new-privileges --env-file pktito.env \
  -p 127.0.0.1:8000:8000 -v "$PWD/models:/models:ro" \
  -v pktito-scratch:/tmp \
  ghcr.io/peterheb/pktito-server:1.0.0 -m /models/cohere-transcribe-2.0-nano.pkf -t 8 \
  --max-requests 4 --max-hours 1 --max-upload-mb 128
```

```sh
curl -s -H "Authorization: Bearer $(cut -d= -f2 pktito.env)" \
  -F file=@talk.wav 127.0.0.1:8000/v1/audio/transcriptions
```

Uploads, and the samples decoded from them, go to scratch files in `/tmp`, which the read-only image takes as a volume, `pktito-scratch`. Cohere 2B's file alone is 2.2 GB, so give it more memory than `--memory 3g`.

It reads WAV and AIFF. For MP3, FLAC, M4A, Ogg and the rest, give it ffmpeg. The image has only the C library, so a distribution's ffmpeg won't run in it; on Linux, this fetches a self-contained build, checks it, and runs the server with it:

```sh
a=linux64; [ "$(uname -m)" = x86_64 ] || a=linuxarm64
b=ffmpeg-n9.0-latest-$a-lgpl-9.0
curl -fLO https://github.com/BtbN/FFmpeg-Builds/releases/download/latest/$b.tar.xz
curl -fLO https://github.com/BtbN/FFmpeg-Builds/releases/download/latest/checksums.sha256
grep " $b.tar.xz\$" checksums.sha256 | sha256sum -c - &&
  mkdir -p ffmpeg && tar xJf $b.tar.xz -C ffmpeg --strip-components 2 $b/bin/ffmpeg &&
  chmod 711 ffmpeg/ffmpeg
docker rm -f pktito-server
docker run -d --name pktito-server --restart unless-stopped --init \
  --memory 3g --memory-swap 3g --read-only --cap-drop ALL \
  --security-opt no-new-privileges --env-file pktito.env \
  -p 127.0.0.1:8000:8000 -v "$PWD/models:/models:ro" \
  -v pktito-scratch:/tmp \
  -v "$PWD/ffmpeg:/opt/ffmpeg:ro" \
  ghcr.io/peterheb/pktito-server:1.0.0 -m /models/cohere-transcribe-2.0-nano.pkf -t 8 \
  --max-requests 4 --max-hours 1 --max-upload-mb 128 --ffmpeg /opt/ffmpeg/ffmpeg
```

Ask your agent to explain the parameters, customize this for your setup, and keep things up to date. [DOCKER.md](https://github.com/peterheb/pktito-server/blob/main/DOCKER.md) explains the unusual `chmod`.

## Or build it

On Linux or macOS, beside libpktito 1.x:

```sh
cd libpktito && make libpktito.a
cd ../pktito-server && cargo build --release
```

## Options

| Option               |                                                                                                                                                     |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `-m FILE.pkf`        | A model to serve, such as `cohere-transcribe-2.0-nano.pkf`; repeat for more. The first is the default.                                              |
| `-t N`               | Threads in all (default: one per core, and no more than a CPU quota such as Docker's `--cpus`).                                                     |
| `-w N`               | Workers (default: one per 4 threads; [more for a busy server](https://github.com/peterheb/pktito-server/blob/main/AGENT_NOTES.md#smaller-workers)). |
| `-l ADDR`            | Listen address (default `127.0.0.1:8000`).                                                                                                          |
| `--api-key KEY`      | Require a bearer key, or set `PKTITO_API_KEY`.                                                                                                      |
| `--max-upload-mb MB` | Largest upload (256).                                                                                                                               |
| `--max-hours H`      | Longest recording (4).                                                                                                                              |
| `--max-requests N`   | Requests at once (16); more get a 503.                                                                                                              |
| `--gpu`              | Every model's encoder on a GPU, through Vulkan on Linux, or the server doesn't start. Without it, the CPU.                                          |
| `--fast`             | Parakeet on the CPU up to 7% faster; transcripts may differ slightly. Not with `--gpu`, nor a Cohere model.                                         |
| `--ffmpeg PATH`      | ffmpeg 6.0 or later, for formats other than WAV and AIFF.                                                                                           |
| `--no-idle-release`  | Hold the workers' buffers from the start and while idle; by default they go after 30 s with no request.                                             |

Memory: the model's file, mapped once and shared by every worker (502 MB for Cohere nano, 2.2 GB for Cohere 2B), and each worker's working memory. Uploads and their samples go to scratch files on disk, not into memory: roughly `--max-requests` × (`--max-upload-mb` + 230 MB × `--max-hours`), 1.4 GB with the limits above.

## The API

OpenAI's clients work unchanged:

```python
from openai import OpenAI

client = OpenAI(base_url="http://localhost:8000/v1", api_key="KEY")
with open("talk.wav", "rb") as f:
    print(client.audio.transcriptions.create(model="cohere-transcribe-2.0-nano", file=f).text)
```

A Cohere model can be told the language with the request's `language` field; Parakeet finds the language itself. Formats: `json`, `text`, `srt`, `vtt`, `verbose_json`, and `pktito_json`, Piquito's own JSON with every word's time. `stream=true` sends server-sent events. `POST /v1/audio/vad` gives the stretches of speech in a recording, and `/v1/models`, `/health`, `/ping`, `/version` and `/metrics` (Prometheus) are there too. [The README](https://github.com/peterheb/pktito-server#readme) has the rest.

## Performance beside an LLM

**Use `-t 8` on a DGX Spark that also serves an LLM.** With Parakeet v2, the LLM kept at least 97.7% of its speed, and pktito-server transcribed at 123× real time while the LLM generated. A 30-second clip came back in under half a second.

The rest of what was measured:

- **Idle, or taking a clip now and then, pktito-server costs the LLM nothing.** Its speed stays within its run-to-run variation.
- **More threads cost the LLM more.** At `-t 20`, every core, the LLM is 4.0% slower serving 1 chat and 6.7% slower serving 8, for 151×.
- **A generating LLM slows pktito-server by a quarter to a third.** At `-t 8`, 166× beside an idle LLM becomes 123×.

<div data-besidellm></div>

<div class="specs">

- **Machine:** DGX Spark (GB10, 20 cores), one of three serving GLM-5.3-Flash (NVFP4) on vLLM
- **Server:** pktito-server 0.9.6, parakeet-tdt-0.6b-v2, WAV input; at `-t N`, N ÷ 2 recordings at once
- **LLM load:** each chat a one-line prompt for 384 tokens, temperature 0
- **LLM baseline:** 60.6 tokens/s serving 1 chat, 143.0 serving 8; ±2% and ±3% run to run
- **30-second clip at `-t 8`:** 0.34 s beside an idle LLM, 0.43 s serving 1 chat, 0.45 s serving 8
- **Method:** three shuffled rounds per condition, November 7, 2026

</div>
