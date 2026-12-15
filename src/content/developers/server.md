---
title: piquito-server
description: piquito-server serves OpenAI's POST /v1/audio/transcriptions endpoint on your own machine, running Piquito's speech models on the CPU (or, with --gpu, a GPU).
order: 4
---

`piquito-server` serves OpenAI's `POST /v1/audio/transcriptions` endpoint on your own machine, running Piquito's speech models on the CPU (or, with `--gpu`, a GPU). It uses only the cores you assign it, so it can run comfortably beside a local LLM; the measurements below ran it beside GLM-5.3-Flash. Source: [github.com/peterheb/piquito-server](https://github.com/peterheb/piquito-server).

## Run it in Docker

The image supports x86-64 and Arm64 Linux. Place a model (see [Choosing a model](/guide/choosing-a-model)) in `models/`, then run:

```sh
(umask 077; echo "PIQUITO_API_KEY=$(openssl rand -hex 24)" > piquito.env)
docker run -d --name piquito-server --restart unless-stopped --init \
  --memory 3g --memory-swap 3g --read-only --cap-drop ALL \
  --security-opt no-new-privileges --env-file piquito.env \
  -p 127.0.0.1:8000:8000 -v "$PWD/models:/models:ro" \
  -v piquito-scratch:/tmp \
  ghcr.io/peterheb/piquito-server:1.0.0 \
  -m /models/cohere-transcribe-2.0-nano.pkf -t 8 \
  --max-requests 4 --max-hours 1 --max-upload-mb 128
```

```sh
curl -s -H "Authorization: Bearer $(cut -d= -f2 piquito.env)" \
  -F file=@talk.wav 127.0.0.1:8000/v1/audio/transcriptions
```

Cohere 2B's file alone is 2.2 GB, so give it more than `--memory 3g`.

The server reads WAV and AIFF natively. For MP3, FLAC, M4A, Ogg, and other formats, pass a self-contained `ffmpeg` binary via `--ffmpeg` (the container image includes only the C library). [DOCKER.md](https://github.com/peterheb/piquito-server/blob/main/DOCKER.md) has the steps.

To build from source on Linux or macOS, alongside `libpiquito` 1.x:

```sh
cd libpiquito && make libpiquito.a
cd ../piquito-server && cargo build --release
```

## Options

| Option               | Effect                                                                                                                                                |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `-m FILE.pkf`        | Model to serve. Repeat for multiple models; the first is the default.                                                                                 |
| `-t N`               | Total threads. Default: one per core, capped by CPU quotas such as Docker's `--cpus`.                                                                 |
| `-w N`               | Workers. Default: one per 4 threads ([tuning for busy servers](https://github.com/peterheb/piquito-server/blob/main/AGENT_NOTES.md#smaller-workers)). |
| `-l ADDR`            | Listen address. Default: `127.0.0.1:8000`.                                                                                                            |
| `--api-key KEY`      | Require a bearer token (or set `PIQUITO_API_KEY`).                                                                                                    |
| `--max-upload-mb MB` | Maximum upload size. Default: 256.                                                                                                                    |
| `--max-hours H`      | Maximum recording length. Default: 4.                                                                                                                 |
| `--max-requests N`   | Max concurrent requests. Default: 16; excess requests get HTTP 503.                                                                                   |
| `--gpu`              | Run every model's encoder on a GPU via Vulkan (Linux); exits if unavailable.                                                                          |
| `--fast`             | Run Parakeet on CPU up to 7% faster, with slight transcript differences. Not compatible with `--gpu` or Cohere models.                                |
| `--ffmpeg PATH`      | Path to `ffmpeg` 6.0+ for formats other than WAV and AIFF.                                                                                            |
| `--no-idle-release`  | Keep worker buffers allocated while idle (by default they are freed after 30 s).                                                                      |

The model file is memory-mapped once and shared across all workers (479 MB for Cohere nano, 2.2 GB for Cohere 2B). Each worker adds its own working memory. Uploads and decoded samples use scratch space on disk: roughly `--max-requests` × (`--max-upload-mb` + 230 MB × `--max-hours`), or ~1.4 GB with the limits above.

## The API

OpenAI's client libraries work out of the box:

```python
from openai import OpenAI

client = OpenAI(base_url="http://localhost:8000/v1", api_key="KEY")
with open("talk.wav", "rb") as f:
    result = client.audio.transcriptions.create(
        model="cohere-transcribe-2.0-nano", file=f
    )
print(result.text)
```

| Endpoint                                                 | What it returns                                                                                                                                                                                                                         |
| -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `POST /v1/audio/transcriptions`                          | Formats: `json`, `text`, `srt`, `vtt`, `verbose_json`, and `piquito_json` (Piquito's native word-timed JSON). `stream=true` sends server-sent events. Cohere models accept a `language` field; Parakeet detects language automatically. |
| `POST /v1/audio/vad`                                     | Speech segments in a recording.                                                                                                                                                                                                         |
| `/v1/models`, `/health`, `/ping`, `/version`, `/metrics` | Served models and monitoring (`/metrics` is Prometheus format).                                                                                                                                                                         |

See [the README](https://github.com/peterheb/piquito-server#readme) for full details.

## Running beside an LLM

With Parakeet v2 at `-t 4`, `piquito-server` used under 1 GB of RAM total, including the model.

On a DGX Spark serving an LLM, `-t 8` is the sweet spot. With Parakeet v2, the LLM kept at least 97.7% of its throughput while `piquito-server` transcribed at 123× real time—returning a 30-second clip in under half a second.

- When idle or handling occasional clips, `piquito-server` has no measurable impact on LLM speed.
- At `-t 20` (all cores), the LLM slowed by 4.0% serving 1 chat and 6.7% serving 8, pushing transcription to 151×.
- An active LLM slows `piquito-server` by a quarter to a third (at `-t 8`, 166× idle drops to 123×).

<div data-besidellm></div>

<div class="specs">

- **Machine:** DGX Spark (GB10, 20 cores), one of three serving GLM-5.3-Flash (NVFP4) on vLLM
- **Server:** piquito-server 0.9.6, parakeet-tdt-0.6b-v2, WAV input; at `-t N`, N ÷ 2 recordings at once
- **LLM load:** each chat a one-line prompt for 384 tokens, temperature 0
- **LLM baseline:** 60.6 tokens/s serving 1 chat, 143.0 serving 8; ±2% and ±3% run to run
- **Method:** three shuffled rounds per condition, November 7, 2026

</div>
