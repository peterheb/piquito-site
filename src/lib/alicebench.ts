// AliceBench v1 as the site shows it: each machine's figures for the three
// models 1.0 recommends, drawn as a chart a model on the developers'
// AliceBench page (a menu picks the model) and as a table a model in that
// page's Markdown. × real time is the book's 10,731.4 s over the time taken.
//
// The figures are libpiquito's AGENT_NOTES.md, "How fast": 1.0.0-rc.1
// (deaf857), 2026-12-12, the whole book through one piquito-c with the
// model's load left out, best of three rounds (two on the slower machines,
// the S24's first); NVIDIA GPUs through CUDA at e977e80, 2026-12-13; the
// iPhone and iPad through the iOS app's bench. `piquito-cli bench`, which
// the page's script runs, times the same way: the model loaded once, each
// file's transcription timed, its reading left out.

export const BOOK_SECONDS = 10731.4;

export const MODELS = [
  { id: "nano", name: "Cohere nano", file: "cohere-transcribe-2.0-nano" },
  { id: "2b", name: "Cohere 2B", file: "cohere-transcribe-2.0" },
  { id: "ultra", name: "Parakeet Ultra", file: "parakeet-ultra" },
] as const;
export type ModelId = (typeof MODELS)[number]["id"];

// x: × real time by model; seconds: the whole book as timed, where x rounds
// too far to give it back
type Figures = Partial<Record<ModelId, number>>;
export type Run = {
  path: string;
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

export const RELEASE = "1.0";
export const WHEN = "December 2026";

export const MACHINES: Machine[] = [
  {
    id: "studio",
    name: "Mac Studio",
    about: "36 cores, Apple M5 Ultra",
    cpu: {
      path: "neon-sme",
      threads: 36,
      x: { nano: 692, "2b": 197, ultra: 560 },
    },
    accel: {
      kind: "Neural Engine",
      path: "Neural Engine",
      x: { nano: 1182, "2b": 397, ultra: 865 },
    },
  },
  {
    id: "9950x",
    name: "Windows workstation",
    about: "16 cores, AMD Ryzen 9 9950X, RTX 5090",
    cpu: {
      path: "avx512-vnni",
      threads: 16,
      x: { nano: 411, "2b": 108, ultra: 360 },
    },
    accel: {
      kind: "GPU",
      path: "CUDA, RTX 5090",
      x: { nano: 1739, "2b": 925, ultra: 1937 },
    },
  },
  {
    id: "spark",
    name: "NVIDIA DGX Spark",
    about: "20 cores, NVIDIA GB10",
    cpu: {
      path: "neon-sve",
      threads: 20,
      x: { nano: 282, "2b": 76.1, ultra: 219 },
    },
    accel: {
      kind: "GPU",
      path: "CUDA, GB10",
      x: { nano: 861, "2b": 379, ultra: 983 },
    },
  },
  {
    id: "n1x",
    name: "Windows on Arm laptop",
    about: "20 cores, NVIDIA N1X",
    cpu: {
      path: "neon-sve",
      threads: 20,
      x: { nano: 269, "2b": 72.8, ultra: 207 },
    },
    accel: {
      kind: "GPU",
      path: "CUDA, N1X",
      x: { nano: 765, "2b": 378, ultra: 661 },
    },
  },
  {
    id: "m4pro",
    name: "Mac mini",
    about: "12 cores, Apple M4 Pro",
    cpu: {
      path: "neon-sme",
      threads: 12,
      x: { nano: 334, "2b": 88.4, ultra: 242 },
    },
    accel: {
      kind: "Neural Engine",
      path: "Neural Engine",
      x: { nano: 667, "2b": 193, ultra: 460 },
    },
  },
  {
    id: "a4000",
    name: "Linux desktop",
    about: "8 cores, AMD Ryzen 7 5700X, RTX A4000",
    accel: {
      kind: "GPU",
      path: "CUDA, RTX A4000",
      x: { nano: 540, "2b": 306, ultra: 618 },
    },
  },
  {
    id: "rtx3060",
    name: "Windows laptop (2022)",
    about: "14 cores, Intel Core i7-12800H, RTX 3060 Laptop",
    accel: {
      kind: "GPU",
      path: "CUDA, RTX 3060 Laptop",
      x: { nano: 505, "2b": 173, ultra: 414 },
    },
  },
  {
    id: "max395",
    name: "Linux mini PC",
    about: "16 cores, AMD Ryzen AI Max+ 395",
    cpu: {
      path: "avx512-vnni",
      threads: 16,
      x: { nano: 380, "2b": 94.8, ultra: 280 },
    },
  },
  {
    id: "omnibook",
    name: "OmniBook 5 16 (2026)",
    about: "12 cores, Snapdragon X2 Elite",
    cpu: {
      path: "neon-sve",
      threads: 12,
      x: { nano: 140, "2b": 33.7, ultra: 92.4 },
    },
    accel: {
      kind: "NPU",
      path: "NPU",
      x: { nano: 362, "2b": 97.2, ultra: 315 },
    },
  },
  {
    id: "ipad",
    name: "iPad Pro 11 (2021)",
    about: "8 cores, Apple M1",
    accel: {
      kind: "Neural Engine",
      path: "Neural Engine",
      x: { nano: 303, "2b": 21.5, ultra: 325 },
    },
  },
  {
    id: "xelite",
    name: "Windows on Arm laptop",
    about: "12 cores, Snapdragon X Elite",
    cpu: {
      path: "neon-i8mm",
      threads: 12,
      x: { nano: 172, "2b": 44.4, ultra: 118 },
    },
    accel: { kind: "NPU", path: "NPU", x: { nano: 280, ultra: 155 } },
  },
  {
    id: "iphone16e",
    name: "iPhone 16e",
    about: "6 cores, Apple A18",
    accel: {
      kind: "Neural Engine",
      path: "Neural Engine",
      x: { nano: 255, "2b": 50.0, ultra: 247 },
    },
  },
  {
    id: "ai365",
    name: "Windows laptop (2024)",
    about: "10 cores, AMD Ryzen AI 9 365",
    cpu: {
      path: "avx512-vnni",
      threads: 10,
      x: { nano: 183, "2b": 45.4, ultra: 126 },
    },
  },
  {
    id: "s24",
    name: "Galaxy S24 Ultra",
    about: "8 cores, Snapdragon 8 Gen 3",
    cpu: {
      path: "neon-i8mm",
      threads: 8,
      x: { nano: 37.4, "2b": 7.9, ultra: 23.7 },
    },
    accel: {
      kind: "NPU",
      path: "NPU",
      x: { nano: 168, "2b": 54.4, ultra: 151 },
    },
  },
  {
    id: "12900hk",
    name: "Linux laptop",
    about: "14 cores, Intel Core i9-12900HK",
    cpu: {
      path: "avx2-vnni",
      threads: 14,
      x: { nano: 112, "2b": 25.7, ultra: 73.3 },
    },
  },
  {
    id: "surface",
    name: "Windows laptop (2021)",
    about: "4 cores, Intel Core i7-1185G7",
    cpu: {
      path: "avx512-vnni",
      threads: 4,
      x: { nano: 81.4, "2b": 18.7, ultra: 50.9 },
    },
  },
  {
    id: "pi5",
    name: "Raspberry Pi 5",
    about: "4 cores, Cortex-A76, 4 GB",
    cpu: {
      path: "neon-dp-a76",
      threads: 4,
      x: { nano: 22.4, "2b": 5.4, ultra: 15.7 },
    },
  },
  {
    id: "pi3",
    name: "Raspberry Pi 3B+",
    about: "4 cores, Cortex-A53, 1 GB",
    // the 2B does not fit in its 1 GB
    cpu: {
      path: "neon",
      threads: 4,
      x: { nano: 1.9, ultra: 1.2 },
      seconds: { nano: 5695, ultra: 9060 },
    },
  },
];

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
// RTX 5090's 1,937× with Ultra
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
        `<i class="ab-mk ab-cpu" style="left:${pos(cpu)}%" title="${esc(tip(`CPU (${m.cpu!.path}, ${m.cpu!.threads} threads)`, cpu))}"></i>`,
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
          m.cpu ? `CPU (${m.cpu.path}, ${m.cpu.threads} threads)` : "",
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
