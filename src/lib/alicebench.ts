// AliceBench v1 as the site shows it: each machine's figures for the three
// models 1.0 recommends and for GigaAM, drawn as a chart a model on the
// developers' AliceBench page (a menu picks the model) and as a table a model
// in that page's Markdown.
// × real time is the book's 10,731.4 s over the time taken.
//
// Most of the other machines' figures are Piquito 1.0.0's, 2026-12-15: the released piquito-cli 1.0.0's
// `bench --json` through the page's script's steps (scripts/alicebench.sh and
// .ps1 at v1.0.0) for each model and each path a machine has (--cpu, --gpu,
// --npu), the model's own copy as the script downloads it, the model's load and
// the reading of the files left out, the best of three rounds with the models
// in turn (two on the Cortex-A76, Intel Core i7-1185G7 and Snapdragon X2
// Elite). The Galaxy S25 through libpiquito 1.0.0's piquito-c over adb, the CLI
// having no Android release, its first of two rounds; the iPhone and iPad
// through the iOS app's bench (1.0.0's Debug build), the best of two; the
// iPad's 2B on 2026-12-15, after a restart (its entry says why). The Core
// i7-12800H's are 1.0.0's too, 2026-12-17. Every CPU gave the same transcript
// for each model.
//
// Their GPUs' figures are Piquito 1.0.1's, 2026-12-17, by the same steps: the best
// of three rounds, of two on the RTX 3060 Laptop. 1.0.1 was the first to pick
// the Radeon 8060S and the Iris Xe over the CPU by itself. The CPUs beside them
// keep 1.0.0's figures: one round of nano on each with 1.0.1 gave the same
// transcripts, 3 to 5% slower.
//
// Their GigaAM figures are Piquito 1.1.0's, 2026-12-21: the released
// piquito-cli 1.1.0's `bench --json` by the same steps, the model's file the
// catalog's (its SHA-256 checked), the best of three rounds (two on the
// Cortex-A76, Intel Core i7-1185G7 and Snapdragon X2 Elite). The Galaxy S25
// ran libpiquito 1.1.0's piquito-c, its first of two rounds; the iPhone and
// iPad ran the app's bench (1.1.0's Debug build), the best of two. Every CPU
// gave the same transcript. On the Snapdragon X2 Elite the start-up probe
// picked neon-i8mm for GigaAM, where it had picked neon-sve for the others.
//
// The Macs' figures are all Piquito 1.2.0's, 2026-12-24: the released
// piquito-cli 1.2.0's `bench --json` by the same steps on every path (--cpu,
// --npu, --gpu), the best of three rounds, each round's transcripts the same
// bytes. 1.2.0 is the first to run on a Mac's GPU, through Metal, and only on
// the M5 and M6 generations. On the M5 Ultra it picks the GPU by itself; its
// Neural Engine's figures were nano 1228, 2B 409, Ultra 904 and GigaAM 352. On
// the M6 the Neural Engine is the faster, and is what the app picks; its GPU's
// were nano 645, 2B 208, Ultra 711 and GigaAM 330.

export const BOOK_SECONDS = 10731.4;

export const MODELS = [
  { id: "nano", name: "Cohere nano", file: "cohere-transcribe-2.0-nano" },
  { id: "2b", name: "Cohere 2B", file: "cohere-transcribe-2.0" },
  { id: "ultra", name: "Parakeet Ultra", file: "parakeet-ultra" },
  { id: "gigaam", name: "GigaAM", file: "gigaam-multilingual-v2" },
] as const;
export type ModelId = (typeof MODELS)[number]["id"];

// x: × real time by model; seconds: the whole book as timed, where x rounds
// too far to give it back; paths: the path of a model that ran on another one
// than the row's
type Figures = Partial<Record<ModelId, number>>;
export type Run = {
  path: string;
  paths?: Partial<Record<ModelId, string>>;
  threads?: number;
  x: Figures;
  seconds?: Figures;
};
export type Machine = {
  id: string;
  name: string;
  about: string;
  cpu?: Run;
  accel?: Run & { kind: "GPU" | "Neural Engine" | "NPU" };
};

export const MACHINES: Machine[] = [
  {
    id: "studio",
    name: "Mac Studio",
    about: "36 cores, Apple M5 Ultra",
    cpu: {
      path: "neon-sme",
      threads: 36,
      x: { nano: 794, "2b": 209, ultra: 577, gigaam: 334 },
    },
    accel: {
      kind: "GPU",
      path: "Metal, M5 Ultra",
      x: { nano: 1464, "2b": 741, ultra: 2269, gigaam: 1456 },
    },
  },
  {
    id: "9950x",
    name: "Windows workstation",
    about: "16 cores, AMD Ryzen 9 9950X, RTX 5090",
    cpu: {
      path: "avx512-vnni",
      threads: 16,
      x: { nano: 428, "2b": 111, ultra: 381, gigaam: 183 },
    },
    accel: {
      kind: "GPU",
      path: "CUDA, RTX 5090",
      x: { nano: 2113, "2b": 1068, ultra: 2857, gigaam: 2281 },
    },
  },
  {
    id: "spark",
    name: "NVIDIA DGX Spark",
    about: "20 cores, NVIDIA GB10",
    cpu: {
      path: "neon-sve",
      threads: 20,
      x: { nano: 286, "2b": 75.4, ultra: 219, gigaam: 124 },
    },
    accel: {
      kind: "GPU",
      path: "CUDA, GB10",
      x: { nano: 1007, "2b": 424, ultra: 1122, gigaam: 645 },
    },
  },
  {
    id: "m4pro",
    name: "Mac mini (2024)",
    about: "12 cores, Apple M4 Pro",
    cpu: {
      path: "neon-sme",
      threads: 12,
      x: { nano: 334, "2b": 90.8, ultra: 244, gigaam: 134 },
    },
    accel: {
      kind: "Neural Engine",
      path: "Neural Engine",
      x: { nano: 699, "2b": 199, ultra: 477, gigaam: 200 },
    },
  },
  {
    id: "m6",
    name: "Mac mini (2026)",
    about: "12 cores, Apple M6",
    cpu: {
      path: "neon-sme",
      threads: 12,
      x: { nano: 291, "2b": 58.8, ultra: 189, gigaam: 90.1 },
    },
    accel: {
      kind: "Neural Engine",
      path: "Neural Engine",
      x: { nano: 794, "2b": 254, ultra: 765, gigaam: 387 },
    },
  },
  {
    id: "rtx3060",
    name: "Windows laptop (2022)",
    about: "14 cores, Intel Core i7-12800H, RTX 3060 Laptop",
    cpu: {
      path: "avx2-vnni",
      threads: 14,
      x: { nano: 95.0, "2b": 21.9, ultra: 62.8, gigaam: 32.6 },
    },
    accel: {
      kind: "GPU",
      path: "CUDA, RTX 3060 Laptop",
      x: { nano: 545, "2b": 180, ultra: 559, gigaam: 297 },
    },
  },
  {
    id: "max395",
    name: "Linux mini PC",
    about: "16 cores, AMD Ryzen AI Max+ 395",
    cpu: {
      path: "avx512-vnni",
      threads: 16,
      x: { nano: 396, "2b": 97.5, ultra: 293, gigaam: 145 },
    },
    accel: {
      kind: "GPU",
      path: "Vulkan, Radeon 8060S",
      x: { nano: 752, "2b": 240, ultra: 677, gigaam: 327 },
    },
  },
  {
    id: "omnibook",
    name: "Windows on Arm laptop",
    about: "12 cores, Snapdragon X2 Elite",
    cpu: {
      path: "neon-sve",
      paths: { gigaam: "neon-i8mm" },
      threads: 12,
      x: { nano: 146, "2b": 34.5, ultra: 95.1, gigaam: 51.5 },
    },
    accel: {
      kind: "NPU",
      path: "NPU",
      x: { nano: 403, "2b": 98.9, ultra: 319, gigaam: 172 },
    },
  },
  {
    id: "ipad",
    name: "iPad Pro 11 (2021)",
    about: "8 cores, Apple M1",
    // the 2B after the iPad restarted: before, Core ML had placed its encoder
    // on the CPU (7.8x, with 1.0.0's build and the 12-13 build that had run it
    // at 21.2x alike); after, the whole book ran on the Neural Engine twice,
    // 22.7x and 21.5x (1.0.0, build 8)
    accel: {
      kind: "Neural Engine",
      path: "Neural Engine",
      x: { nano: 303, "2b": 22.7, ultra: 324, gigaam: 130 },
      seconds: { "2b": 472.2 },
    },
  },
  {
    id: "iphone16e",
    name: "iPhone 16e",
    about: "6 cores, Apple A18",
    accel: {
      kind: "Neural Engine",
      path: "Neural Engine",
      x: { nano: 228, "2b": 46.6, ultra: 228, gigaam: 136 },
    },
  },
  {
    id: "s25",
    name: "Galaxy S25 Ultra",
    about: "8 cores, Snapdragon 8 Elite",
    cpu: {
      path: "neon-i8mm",
      threads: 8,
      x: { nano: 56.3, "2b": 11.4, ultra: 35.5, gigaam: 19.5 },
    },
    accel: {
      kind: "NPU",
      path: "NPU",
      x: { nano: 273, "2b": 54.4, ultra: 203, gigaam: 128 },
    },
  },
  {
    id: "surface",
    name: "Windows laptop (2021)",
    about: "4 cores, Intel Core i7-1185G7",
    cpu: {
      path: "avx512-vnni",
      threads: 4,
      x: { nano: 85.0, "2b": 18.5, ultra: 51.8, gigaam: 27.2 },
    },
    accel: {
      kind: "GPU",
      path: "Vulkan, Iris Xe",
      x: { nano: 161, "2b": 44.1, ultra: 91.8, gigaam: 47.6 },
    },
  },
  {
    id: "pi5",
    name: "Raspberry Pi 5",
    about: "4 cores, Cortex-A76, 4 GB",
    cpu: {
      path: "neon-dp-a76",
      threads: 4,
      x: { nano: 21.7, "2b": 5.3, ultra: 15.8, gigaam: 8.4 },
    },
  },
];

const ranOn = (run: Run, model: ModelId) => run.paths?.[model] ?? run.path;
const has = (m: Machine, model: ModelId) =>
  m.cpu?.x[model] !== undefined || m.accel?.x[model] !== undefined;
const top = (m: Machine, model: ModelId) =>
  Math.max(m.accel?.x[model] ?? 0, m.cpu?.x[model] ?? 0);
/** The machines with a figure for the model, fastest first. */
export const byBest = (model: ModelId) =>
  MACHINES.filter((m) => has(m, model)).sort(
    (a, b) => top(b, model) - top(a, model),
  );

/** The whole book's time at x: 0:12, 12:41, 2:32:16. */
export function clock(x: number, seconds?: number) {
  const s = Math.round(seconds ?? BOOK_SECONDS / x);
  const h = Math.floor(s / 3600),
    m = Math.floor((s % 3600) / 60),
    q = s % 60;
  const two = (n: number) => String(n).padStart(2, "0");
  return h ? `${h}:${two(m)}:${two(q)}` : `${m}:${two(q)}`;
}

/** The whole book's time in words for the chart: 6 s, 1 min 4 s, 2 h 32 min. */
function spoken(x: number, seconds?: number) {
  const s = Math.round(seconds ?? BOOK_SECONDS / x);
  if (s < 60) return `${s} s`;
  const m = Math.floor(s / 60);
  if (s < 600) return s % 60 ? `${m} min ${s % 60} s` : `${m} min`;
  if (s < 3600) return `${Math.round(s / 60)} min`;
  return `${Math.floor(s / 3600)} h ${Math.round((s % 3600) / 60)} min`;
}

const fmt = (x: number) =>
  x >= 1000
    ? Math.round(x).toLocaleString("en-US")
    : x >= 10
      ? String(Math.round(x * 10) / 10)
      : String(x);
const esc = (s: string) =>
  s.replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!,
  );

// 1× to 3,000× across the track, on a log scale: the fastest figure is the
// RTX 5090's 2,857× with Ultra
const MAX = 3000;
const pos = (x: number) => ((Math.log10(x) / Math.log10(MAX)) * 100).toFixed(2);

/** One model's chart: a row a machine, fastest first, a dot for its CPU and
 *  a square for its GPU, Neural Engine or NPU, each figure also written out. */
function figure(model: ModelId, shown: boolean) {
  const name = MODELS.find((m) => m.id === model)!.name;
  const ticks = [1, 10, 100, 1000];
  const grid =
    ticks
      .map((t) => `<i class="ab-grid" style="left:${pos(t)}%"></i>`)
      .join("") +
    [2, 5, 20, 50, 200, 500, 2000]
      .map((t) => `<i class="ab-grid ab-minor" style="left:${pos(t)}%"></i>`)
      .join("");
  const rows = byBest(model).map((m) => {
    const cpu = m.cpu?.x[model],
      accel = m.accel?.x[model];
    const marks: string[] = [];
    const tip = (what: string, x: number) =>
      `${m.name}, ${m.about}: ${what} ${fmt(x)}× real time with ${name}`;
    if (cpu !== undefined && accel !== undefined) {
      const a = pos(cpu),
        b = pos(accel);
      marks.push(
        `<i class="ab-seg" style="left:${a}%;width:${(+b - +a).toFixed(2)}%"></i>`,
      );
    }
    if (cpu !== undefined)
      marks.push(
        `<i class="ab-mk ab-cpu" style="left:${pos(cpu)}%" title="${esc(tip(`CPU (${ranOn(m.cpu!, model)}, ${m.cpu!.threads} threads)`, cpu))}"></i>`,
      );
    if (accel !== undefined)
      marks.push(
        `<i class="ab-mk ab-accel" style="left:${pos(accel)}%" title="${esc(tip(m.accel!.path, accel))}"></i>`,
      );
    // a third line where there's something to note: the accelerator, with
    // the CPU beside it
    const said = [
      accel !== undefined && m.accel!.kind,
      accel !== undefined && cpu !== undefined && `CPU ${fmt(cpu)}×`,
    ]
      .filter(Boolean)
      .join(" · ");
    // the figure, and under it the whole book's time, which a reader who
    // does not think in × real time can take in
    const best = accel ?? cpu!;
    const took = spoken(
      best,
      accel !== undefined ? m.accel!.seconds?.[model] : m.cpu!.seconds?.[model],
    );
    return `<div class="ab-row"><div class="ab-name"><b>${esc(m.name)}</b><span>${esc(m.about)}</span>${said ? `<span>${said}</span>` : ""}</div><div class="ab-track" aria-hidden="true">${grid}${marks.join("")}</div><div class="ab-val"><b>${fmt(best)}×</b><span>${took}</span></div></div>`;
  });
  const axis = `<div class="ab-row ab-axis" aria-hidden="true"><span></span><div class="ab-scale">${ticks
    .map(
      (t, i) =>
        `<span class="${i === 0 ? "first" : ""}" style="left:${pos(t)}%">${t.toLocaleString("en-US")}</span>`,
    )
    .join("")}</div><span></span></div>`;
  const legend = `<div class="ab-legend" aria-hidden="true"><span><i class="ab-k ab-cpu"></i>CPU</span><span><i class="ab-k ab-accel"></i>GPU, Neural Engine or NPU</span><span>× real time, log scale, with the time the whole book took under it</span></div>`;
  return `<figure class="ab" data-model="${model}"${shown ? "" : " hidden"} aria-label="AliceBench with ${esc(name)}, by machine, fastest first">${legend}${axis}${rows.join("")}</figure>`;
}

/** The charts, one a model, and the menu that picks one: nano's shown
 *  until another is picked, and alone without script. */
export function chartHtml() {
  const menu = `<label class="ab-pick">Model <select data-ab-pick>${MODELS.map((m) => `<option value="${m.id}">${esc(m.name)}</option>`).join("")}</select></label>`;
  const script = `<script>document.querySelector("[data-ab-pick]").addEventListener("change",(e)=>{for(const f of document.querySelectorAll("figure.ab[data-model]"))f.hidden=f.dataset.model!==e.target.value;});</script>`;
  return `<div class="ab-charts">${menu}${MODELS.map((m, i) => figure(m.id, i === 0)).join("")}</div>${script}`;
}

/** The same results as Markdown tables, one a model, for the page's .md
 *  and llms-full.txt. */
export function tableMarkdown() {
  const out: string[] = [];
  for (const model of MODELS) {
    out.push(
      `### ${model.name} (\`${model.file}\`)`,
      "",
      "| Machine | Runs on | × real time | Whole book |",
      "| --- | --- | ---: | ---: |",
    );
    for (const m of byBest(model.id)) {
      const label = `${m.name} (${m.about})`;
      const runs: [string, number | undefined, number | undefined][] = [
        [
          !m.accel
            ? ""
            : m.accel.path === m.accel.kind
              ? m.accel.kind
              : `${m.accel.kind} (${m.accel.path})`,
          m.accel?.x[model.id],
          m.accel?.seconds?.[model.id],
        ],
        [
          m.cpu
            ? `CPU (${ranOn(m.cpu, model.id)}, ${m.cpu.threads} threads)`
            : "",
          m.cpu?.x[model.id],
          m.cpu?.seconds?.[model.id],
        ],
      ];
      runs
        .filter(([, x]) => x !== undefined)
        .forEach(([on, x, s], i) =>
          out.push(
            `| ${i ? "" : label} | ${on} | ${fmt(x!)} | ${clock(x!, s)} |`,
          ),
        );
    }
    out.push("");
  }
  return out.join("\n").trimEnd();
}

export const PLACEHOLDER = "<div data-alicebench></div>";
/** A page's Markdown with the charts' place given the tables. */
export const withTable = (body: string) =>
  body.replace(PLACEHOLDER, tableMarkdown());
