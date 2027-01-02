import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const PUBLIC_DIR = path.resolve("public");
const FORCE = process.argv.includes("--force");
const PRUNE = !process.argv.includes("--keep-originals");

const JOBS = [
  {
    name: "himanshu-profile",
    dir: PUBLIC_DIR,
    sourceCandidates: ["himanshu-profile.webp", "himanshu-profile-896w.webp"],
    widths: [256, 448, 896],
    alpha: true,
    topSquareCrop: false,
  },
  {
    name: "himanshu-avatar",
    dir: PUBLIC_DIR,
    sourceCandidates: [
      "himanshu-profile.webp",
      "himanshu-profile-896w.webp",
      "himanshu-avatar-128w.webp",
    ],
    widths: [64, 128],
    alpha: true,
    topSquareCrop: true,
  },
  ...[
    "learnnova-ai",
    "atlas-invisible-systems",
    "digit-classifier",
    "western-philosophy",
    "smart-ewaste-repairability",
    "target-groww",
    "geoverse",
  ].map((name) => ({
    name,
    dir: path.join(PUBLIC_DIR, "projects"),
    sourceCandidates: [`${name}.webp`, `${name}-1200w.webp`],
    widths: [400, 640, 800, 1200],
    alpha: false,
    topSquareCrop: false,
  })),
];

function runFfmpeg(args) {
  execFileSync("ffmpeg", ["-v", "error", "-y", ...args], { stdio: "inherit" });
}

function probeDimensions(filePath) {
  const out = execFileSync(
    "ffprobe",
    [
      "-v",
      "error",
      "-select_streams",
      "v:0",
      "-show_entries",
      "stream=width,height",
      "-of",
      "csv=p=0",
      filePath,
    ],
    { encoding: "utf8" },
  ).trim();
  const [width, height] = out.split(",").map(Number);
  return { width, height };
}

function buildFilter(width, topSquareCrop) {
  const crop = topSquareCrop ? "crop='min(iw,ih)':'min(iw,ih)':0:0," : "";
  return `${crop}scale=${width}:-2:flags=lanczos`;
}

function encodeAvif(src, dest, width, alpha, topSquareCrop) {
  const vf = buildFilter(width, topSquareCrop);
  if (alpha) {
    // AVIF transparency requires an auxiliary grayscale alpha stream alongside YUV420 color.
    runFfmpeg([
      "-i",
      src,
      "-filter_complex",
      `[0:v]${vf},format=yuva420p[scaled];[scaled]split[rgb][a];[rgb]format=yuv420p[c];[a]alphaextract[al]`,
      "-map",
      "[c]",
      "-map",
      "[al]",
      "-c:v",
      "libaom-av1",
      "-still-picture",
      "1",
      "-crf",
      "28",
      "-b:v",
      "0",
      "-cpu-used",
      "4",
      dest,
    ]);
    return;
  }

  runFfmpeg([
    "-i",
    src,
    "-vf",
    `${vf},format=yuv420p`,
    "-c:v",
    "libaom-av1",
    "-still-picture",
    "1",
    "-crf",
    "28",
    "-b:v",
    "0",
    "-cpu-used",
    "4",
    dest,
  ]);
}

function encodeWebp(src, dest, width, alpha, topSquareCrop) {
  const vf = `${buildFilter(width, topSquareCrop)},format=${alpha ? "yuva420p" : "yuv420p"}`;
  runFfmpeg(["-i", src, "-vf", vf, "-quality", "82", dest]);
}

let totalBefore = 0;
let totalGenerated = 0;

for (const job of JOBS) {
  const srcName = job.sourceCandidates.find((candidate) =>
    fs.existsSync(path.join(job.dir, candidate)),
  );
  if (!srcName) {
    throw new Error(`Missing source for ${job.name} in ${job.dir}`);
  }
  const srcPath = path.join(job.dir, srcName);
  const srcSize = fs.statSync(srcPath).size;
  totalBefore += srcSize;

  // Stage through a temporary copy when pruning the un-suffixed source so self-source works safely.
  const tmpSrc = path.join(job.dir, `.tmp-${job.name}.webp`);
  fs.copyFileSync(srcPath, tmpSrc);

  try {
    for (const w of job.widths) {
      const avifPath = path.join(job.dir, `${job.name}-${w}w.avif`);
      const webpPath = path.join(job.dir, `${job.name}-${w}w.webp`);

      if (FORCE || !fs.existsSync(avifPath)) {
        encodeAvif(tmpSrc, avifPath, w, job.alpha, job.topSquareCrop);
      }
      if (FORCE || !fs.existsSync(webpPath)) {
        encodeWebp(tmpSrc, webpPath, w, job.alpha, job.topSquareCrop);
      }

      const avifSize = fs.statSync(avifPath).size;
      const webpSize = fs.statSync(webpPath).size;
      const dims = probeDimensions(webpPath);
      totalGenerated += avifSize + webpSize;
      console.log(
        `${job.name}-${w}w (${dims.width}x${dims.height}): avif=${avifSize}B, webp=${webpSize}B`,
      );
    }
  } finally {
    fs.rmSync(tmpSrc, { force: true });
  }

  const unsuffixedPath = path.join(job.dir, `${job.name}.webp`);
  if (PRUNE && fs.existsSync(unsuffixedPath)) {
    fs.unlinkSync(unsuffixedPath);
    console.log(`Pruned oversized source: ${path.relative(PUBLIC_DIR, unsuffixedPath)}`);
  }
}

console.log(
  `\nDone. Original sources total=${totalBefore}B, all generated AVIF+WebP variants=${totalGenerated}B.`,
);
