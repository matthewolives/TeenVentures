// Prepara i materiali della bacheca in Home.
//
// Prende gli originali da public/Bacheca/ (esclusa da git: i file sono troppo pesanti),
// genera versioni leggere per il web in public/board/ e scrive l'elenco in lib/bacheca.json.
//
// Uso: node scripts/prepara-bacheca.mjs   (serve ffmpeg: brew install ffmpeg)
// Per aggiungere materiale: metti il file in public/Bacheca/ e rilancia lo script.

import { execFileSync } from "node:child_process";
import { readdirSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join, extname, basename } from "node:path";

const SRC = "public/Bacheca";
const OUT = "public/board";
const MANIFEST = "lib/bacheca.json";

const IMAGE_WIDTH = 640; // le card sono larghe ~300px: 2x per schermi retina
const VIDEO_SHORT_SIDE = 480;
const MAX_SECONDS = 12;

// Da che secondo far partire i video lunghi (per prendere il momento migliore).
const START_AT = {
  DemoNightWave: 6,
  VideoGiulia: 0,
  VideoDami3: 10,
};

const slug = (name) => basename(name, extname(name)).replace(/\s+/g, "");
const ff = (args) => execFileSync("ffmpeg", ["-v", "error", "-y", ...args], { stdio: "inherit" });
const probe = (file) => {
  const out = execFileSync("ffprobe", [
    "-v", "error", "-select_streams", "v:0",
    "-show_entries", "stream=width,height", "-of", "csv=p=0", file,
  ]).toString().trim();
  const [w, h] = out.split(",").map(Number);
  return { w, h };
};

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

const items = [];
const files = readdirSync(SRC).filter((f) => !f.startsWith(".")).sort();

for (const file of files) {
  const src = join(SRC, file);
  const name = slug(file);
  const ext = extname(file).toLowerCase();

  if ([".png", ".jpg", ".jpeg", ".webp"].includes(ext)) {
    const out = join(OUT, `${name}.jpg`);
    ff(["-i", src, "-vf", `scale='min(${IMAGE_WIDTH},iw)':-2`, "-q:v", "3", out]);
    items.push({ type: "image", src: `/board/${name}.jpg`, ...probe(out) });
  } else if ([".mp4", ".mov", ".m4v", ".webm"].includes(ext)) {
    const out = join(OUT, `${name}.mp4`);
    const poster = join(OUT, `${name}.jpg`);
    const start = String(START_AT[name] ?? 0);
    // ffmpeg applica da solo la rotazione dei video girati col telefono.
    const scale = `scale='if(gt(iw,ih),-2,${VIDEO_SHORT_SIDE})':'if(gt(iw,ih),${VIDEO_SHORT_SIDE},-2)'`;
    ff([
      "-ss", start, "-t", String(MAX_SECONDS), "-i", src,
      "-vf", `${scale},fps=30`, "-an",
      "-c:v", "libx264", "-profile:v", "high", "-pix_fmt", "yuv420p",
      "-crf", "28", "-preset", "slow", "-movflags", "+faststart", out,
    ]);
    ff(["-i", out, "-frames:v", "1", "-q:v", "4", poster]);
    items.push({ type: "video", src: `/board/${name}.mp4`, poster: `/board/${name}.jpg`, ...probe(out) });
  }
}

writeFileSync(MANIFEST, JSON.stringify(items, null, 2) + "\n");
console.log(`${items.length} elementi → ${OUT}/ e ${MANIFEST}`);
