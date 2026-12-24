// The releases, newest first, for the download page: each one's version, the
// day it was posted, and what changed for someone using it. The first is the
// release /download/<key> serves, so it must be the version latest.json names
// (the R2 bucket pktito-releases); a release adds its entry here when it is
// posted. The app repository's history has every change.

export type Release = { version: string; date: string; notes: string[] };

export const RELEASES: Release[] = [
  {
    version: "1.2.0",
    date: "December 24, 2026",
    notes: [
      "The app is now in Japanese too.",
      "More accurate Japanese with Haas-ja-v1.5 by Third Intelligence. If you also record in other languages, Piquito uses it beside another model and chooses one for each recording.",
      "Mac: on M5 and M6 chips with macOS 26, finding who said what is up to three times as fast. An M5 Ultra also transcribes on its GPU.",
      "Mac: the waveform shows again on macOS 12, 13 and 14.",
      "iPhone and iPad: subtitles in Japanese and Chinese no longer have a space between words.",
      "Minor UI improvements and bug fixes.",
    ],
  },
  {
    version: "1.1.0",
    date: "December 21, 2026",
    notes: [
      "More accurate Russian and Romanian with GigaAM Multilingual v2 by ai-sage, which also adds 11 languages: Kazakh, Uzbek, Kyrgyz, Belarusian, Bashkir, Georgian, Armenian, Azerbaijani, Tajik, Turkmen and Tatar.",
      "The model list shows how accurate each model is in your languages and how fast it runs on your device, and says why the recommended model is the one.",
      "Windows and Linux: laptops with Intel Arc 140V or 130V graphics transcribe on the GPU.",
      "Better support for screen readers and the keyboard.",
      "Minor UI improvements and bug fixes.",
    ],
  },
  {
    version: "1.0.1",
    date: "December 16, 2026",
    notes: [
      "Adds Verbatim and Clean modes for Cohere models. Clean removes filler words and repetitions.",
      "Faster on recent AMD Ryzen and Intel Iris Xe and Arc graphics, up to about 2× depending on the hardware.",
      "Cohere Transcribe 2 (2B) now runs on the NPU of Snapdragon 8 Gen 2 phones and tablets.",
      "Minor UI improvements and bug fixes.",
    ],
  },
  {
    version: "1.0.0",
    date: "December 15, 2026",
    notes: [
      "Cohere Transcribe 2 nano and 2B: 14 languages, including Chinese, Japanese, Korean and Arabic.",
      "Choose your languages, and Piquito recommends a model for them and for your device.",
      "Transcribe again: Piquito marks passages where speech may have been missed, and redoes one, or the whole recording, with another model, keeping the earlier version.",
      "Windows and Linux: NVIDIA RTX 30 series and newer cards run on CUDA, which is faster than Vulkan.",
      "Mac and Windows: the system’s media controls show the recording that’s playing, and can play and pause it.",
      "Windows: recordings in deeply nested folders, or with names in another alphabet, now open.",
    ],
  },
  {
    version: "0.9.9",
    date: "December 9, 2026",
    notes: [
      "Speakers are recognized across recordings: name someone once and their name appears in the next transcript.",
      "Parakeet Ultra, a more accurate Multilingual model, in Manage models.",
      "Better speaker results when someone speaks only briefly; a voice too brief to tell apart is shown as Other.",
      "Linux and Windows: transcription runs on the GPU where it is faster.",
      "pktito-cli: --cpu, --gpu and --npu choose where it runs; -f is gone (--json, --srt and the like remain).",
    ],
  },
  {
    version: "0.9.8",
    date: "November 22, 2026",
    notes: [
      "Speakers: the transcript shows who said what, for up to eight speakers.",
      "Name a speaker, change a line’s speaker, or find one speaker’s lines.",
      "Find: Only matches shows just the lines that match.",
      "Save as JSON and pktito-cli -f json write one format, pktito/1, with speakers.",
      "A button takes you back to what is playing when you have scrolled away.",
    ],
  },
  {
    version: "0.9.7",
    date: "November 10, 2026",
    notes: [
      "Mac on macOS 12 to 14: no longer quits when it transcribes; it runs on the CPU.",
      "Faster on Snapdragon PCs and phones and on the Raspberry Pi 5.",
      "Faster on Intel and AMD processors with AVX-512 or AVX-VNNI.",
      "Manage models: Update gets a newer build of a model.",
    ],
  },
  {
    version: "0.9.6",
    date: "November 5, 2026",
    notes: [
      "Windows on Snapdragon X Elite: runs on the NPU, a third faster and the CPU left free.",
      "Mac: the Neural Engine is about 20% faster.",
      "Arm with SVE (DGX Spark, RTX Spark): about 14% faster.",
      "Each line is a sentence; long ones break at a comma or pause.",
      "Find matches the start of a word.",
    ],
  },
  {
    version: "0.9.5",
    date: "November 2, 2026",
    notes: [
      "Mac: runs on the Neural Engine, two to four times as fast as the CPU.",
      "Long recordings: sentences carry across cuts.",
      "Faster on 8 or more threads.",
      "Manage models: see and delete downloaded models.",
    ],
  },
  {
    version: "0.9.4",
    date: "October 30, 2026",
    notes: [
      "Faster on Arm, including the Raspberry Pi.",
      "Intel Xeon: uses AMX.",
    ],
  },
  {
    version: "0.9.3",
    date: "October 27, 2026",
    notes: [
      "Recovers speech the model skipped.",
      "Find follows playback.",
      "Linux: recordings play.",
    ],
  },
];

export const CURRENT = RELEASES[0];
