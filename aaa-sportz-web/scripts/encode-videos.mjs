/**
 * Encodes the raw master videos in assets/images into lightweight web clips.
 *
 * For every entry in src/data/video-sources.json it writes to public/videos/<id>/:
 *   loop.mp4   - short, silent, muted-autoplay loop (used by the 3D hero + cards)
 *   loop-sm.mp4 - lighter copy of the loop for phones
 *   full.mp4   - longer 720p cut with audio (used by the lightbox player)
 *   poster.jpg - still frame used before the video loads
 * and finally public/videos/manifest.json with durations + aspect ratios.
 *
 * Usage:  npm run videos            (skips clips that already exist)
 *         npm run videos:force      (re-encodes everything)
 *         npm run videos:small      (only the phone loops, made from the existing loop.mp4 files)
 */
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ffmpegPath from "ffmpeg-static";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC_DIR = process.env.VIDEO_SRC_DIR ?? path.join(ROOT, "assets", "images");
const OUT_DIR = path.join(ROOT, "public", "videos");
const FORCE = process.argv.includes("--force");
const CONCURRENCY = 2;

const LOOP_SECONDS = 12;
const HERO_LOOP_SECONDS = 20;
const FULL_MAX_SECONDS = 75;
const REEL_MAX_SECONDS = 240; // showreel/profile get a longer full cut

const sources = JSON.parse(readFileSync(path.join(ROOT, "src", "data", "video-sources.json"), "utf8"));

function run(args) {
  return new Promise((resolve, reject) => {
    const p = spawn(ffmpegPath, args, { windowsHide: true });
    let err = "";
    p.stderr.on("data", (d) => (err += d.toString()));
    p.on("close", (code) => (code === 0 ? resolve(err) : reject(new Error(err.slice(-1500)))));
  });
}

async function probe(file) {
  // ffmpeg exits non-zero when given no output; we only need the stderr banner.
  const out = await new Promise((resolve) => {
    const p = spawn(ffmpegPath, ["-hide_banner", "-i", file], { windowsHide: true });
    let err = "";
    p.stderr.on("data", (d) => (err += d.toString()));
    p.on("close", () => resolve(err));
  });
  const d = out.match(/Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/);
  const v = out.match(/Video:.*?(\d{2,5})x(\d{2,5})/);
  const rot = out.match(/rotation of (-?\d+)/) || out.match(/rotate\s*:\s*(-?\d+)/);
  let w = v ? +v[1] : 1920;
  let h = v ? +v[2] : 1080;
  if (rot && Math.abs(+rot[1]) % 180 === 90) [w, h] = [h, w];
  return {
    duration: d ? +d[1] * 3600 + +d[2] * 60 + +d[3] : 0,
    width: w,
    height: h,
    hasAudio: /Audio:/.test(out),
  };
}

const scale = (max) => `scale=${max}:${max}:force_original_aspect_ratio=decrease:force_divisible_by=2`;

async function encode(src) {
  const input = path.join(SRC_DIR, src.file);
  if (!existsSync(input)) {
    console.warn(`! missing source: ${src.file}`);
    return null;
  }
  const dir = path.join(OUT_DIR, src.id);
  mkdirSync(dir, { recursive: true });
  const meta = await probe(input);
  const isReel = src.id === "showreel" || src.id === "profile";
  const loopLen = Math.min(isReel ? HERO_LOOP_SECONDS : LOOP_SECONDS, Math.max(2, meta.duration - 0.5));
  let start = Math.max(0, meta.duration * (src.start ?? 0.25));
  if (start + loopLen > meta.duration) start = Math.max(0, meta.duration - loopLen - 0.2);

  const loop = path.join(dir, "loop.mp4");
  const full = path.join(dir, "full.mp4");
  const poster = path.join(dir, "poster.jpg");
  const t0 = Date.now();

  if (FORCE || !existsSync(loop)) {
    await run([
      "-y", "-ss", start.toFixed(2), "-i", input, "-t", loopLen.toFixed(2),
      "-vf", `${scale(isReel ? 1280 : 960)},fps=30`,
      "-c:v", "libx264", "-preset", "veryfast", "-crf", isReel ? "26" : "29",
      "-profile:v", "main", "-pix_fmt", "yuv420p", "-an", "-movflags", "+faststart", loop,
    ]);
  }
  if (FORCE || !existsSync(poster)) {
    await run(["-y", "-ss", (start + 1).toFixed(2), "-i", input, "-frames:v", "1", "-vf", scale(1280), "-q:v", "4", poster]);
  }
  if (!process.argv.includes("--loops-only") && (FORCE || !existsSync(full))) {
    const fullLen = Math.min(meta.duration, isReel ? REEL_MAX_SECONDS : FULL_MAX_SECONDS);
    await run([
      "-y", "-i", input, "-t", fullLen.toFixed(2),
      "-vf", scale(1280),
      "-c:v", "libx264", "-preset", "veryfast", "-crf", "27", "-profile:v", "main", "-pix_fmt", "yuv420p",
      ...(meta.hasAudio ? ["-c:a", "aac", "-b:a", "128k", "-ac", "2"] : ["-an"]),
      "-movflags", "+faststart", full,
    ]);
  }

  const mb = (f) => (statSync(f).size / 1048576).toFixed(1);
  console.log(`✓ ${src.id.padEnd(20)} loop ${mb(loop)}MB · full ${existsSync(full) ? mb(full) : "-"}MB · ${((Date.now() - t0) / 1000).toFixed(0)}s`);
  return {
    id: src.id,
    duration: Math.round(meta.duration),
    aspect: +(meta.width / meta.height).toFixed(4),
  };
}

async function encodeSmall(id) {
  const loop = path.join(OUT_DIR, id, "loop.mp4");
  const small = path.join(OUT_DIR, id, "loop-sm.mp4");
  if (!existsSync(loop) || (existsSync(small) && !FORCE)) return;
  const isReel = id === "showreel" || id === "profile";
  await run([
    "-y", "-i", loop, "-vf", `${scale(isReel ? 854 : 640)},fps=25`,
    "-c:v", "libx264", "-preset", "slow", "-crf", "29", "-profile:v", "main", "-pix_fmt", "yuv420p",
    "-g", "50", "-an", "-movflags", "+faststart", small,
  ]);
  console.log(`✓ ${id.padEnd(20)} loop-sm ${(statSync(small).size / 1048576).toFixed(2)}MB`);
}

async function main() {
  if (process.argv.includes("--small-only")) {
    const ids = sources.map((s) => s.id);
    await Promise.all(Array.from({ length: CONCURRENCY }, async () => {
      while (ids.length) await encodeSmall(ids.shift());
    }));
    return;
  }
  mkdirSync(OUT_DIR, { recursive: true });
  console.log(`Encoding ${sources.length} videos with ${ffmpegPath}`);
  const results = [];
  const queue = [...sources];
  await Promise.all(
    Array.from({ length: CONCURRENCY }, async () => {
      while (queue.length) {
        const s = queue.shift();
        try {
          const r = await encode(s);
          await encodeSmall(s.id);
          if (r) results.push(r);
        } catch (e) {
          console.error(`✗ ${s.id}: ${e.message}`);
        }
      }
    }),
  );
  const manifest = Object.fromEntries(results.sort((a, b) => a.id.localeCompare(b.id)).map((r) => [r.id, r]));
  writeFileSync(path.join(OUT_DIR, "manifest.json"), JSON.stringify(manifest, null, 2));
  console.log(`Done. ${results.length}/${sources.length} encoded → public/videos`);
}

main();
