// Shared helpers for the studio tools. Plain Node (no Python, no separate ffmpeg): the ffmpeg and ffprobe used here
// are the ones that come with Remotion, called through its command line, so the tools work the same on Windows and
// macOS. That ffmpeg is a slim build (no select, tile, overlay, drawtext or fps filters), so picking frames, labels,
// grids, blends and sound mixing are done here in plain JavaScript on raw pixels and samples.
import path from "node:path";
import fs from "node:fs";
import os from "node:os";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

export const STUDIO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const PROJECT = path.resolve(STUDIO, "..");
export const OUTPUT = path.join(PROJECT, "output");
export const WORK = path.join(PROJECT, "work");
export const ENTRY = path.join(STUDIO, "src", "index.js");
export const REGISTRY = path.join(STUDIO, "src", "videos.js");
const CLI = path.join(STUDIO, "node_modules", "@remotion", "cli", "remotion-cli.js");
/** The folder the command was run from (file paths the person typed are resolved against it). */
export const CALLER = process.cwd();
// Work from the studio folder, so Remotion always keeps its browser in studio/node_modules/.remotion, wherever a
// tool is started from (it looks for the nearest package.json above the current folder).
process.chdir(STUDIO);

export function requireInstall() {
  if (!fs.existsSync(path.join(STUDIO, "node_modules", "remotion", "package.json"))) {
    console.error("The studio's tools are not installed yet. Run the skill's setup first: node <skill>/scripts/setup.mjs");
    process.exit(1);
  }
}

// Flags that take a value: "--from=x" and "--from x" both work.
const VALUE_FLAGS = new Set(["from", "format", "seconds", "frames", "id", "like", "box", "crop", "zoom", "every", "ink",
  "tol", "bg", "fit", "code", "cols", "mute", "duck", "voice", "at", "gain", "bed", "start", "fade", "file", "out", "gl",
  "music-gain", "fade-out", "name", "music", "ref", "ours", "end"]);
export function args(argv = process.argv.slice(2)) {
  const flags = {};
  const pos = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith("--")) {
      const [k, ...rest] = a.slice(2).split("=");
      if (rest.length) flags[k] = rest.join("=");
      else if (VALUE_FLAGS.has(k) && argv[i + 1] !== undefined && !argv[i + 1].startsWith("--")) flags[k] = argv[++i];
      else flags[k] = true;
    } else pos.push(a);
  }
  return { flags, pos };
}

/** "2.5s" -> the frame at 2.5 seconds; "75" or "F75" -> frame 75. */
export const toFrame = (s, fps) => {
  const t = String(s).trim().replace(/^f/i, "");
  return t.endsWith("s") ? Math.round(parseFloat(t) * fps) : Math.round(Number(t));
};
/** Frame lists: "120", "100-160" (every frame, ends included), "4s-5.5s"; `every` thins out ranges. */
export function frameList(items, fps, last, every = 1) {
  const out = [];
  for (const it of items.flatMap((x) => String(x).split(","))) {
    if (!it) continue;
    const m = it.match(/^(f?[\d.]+s?)-(f?[\d.]+s?)$/i);
    if (m) {
      const a = toFrame(m[1], fps), b = toFrame(m[2], fps);
      for (let f = a; f <= b; f += every) out.push(f);
      if (out[out.length - 1] !== b) out.push(b);
    } else out.push(toFrame(it, fps));
  }
  if (out.some((f) => !Number.isFinite(f))) throw new Error(`could not read the frames "${items.join(" ")}" (use 120, 100-160 or 4s-5.5s)`);
  return out.map((f) => Math.min(last, Math.max(0, f)));
}
export const clock = (sec) => `${Math.floor(sec / 60)}:${(sec % 60).toFixed(2).padStart(5, "0")}`;
export const cores = () => Math.max(1, Math.min(8, Math.floor((os.cpus()?.length || 2) / 2)));
export const resolveIn = (p) => path.resolve(CALLER, p);
/** "x,y,w,h" -> [x, y, w, h] (whole pixels). */
export const box4 = (s) => {
  const v = String(s).split(/[ ,]+/).map(Number);
  if (v.length !== 4 || v.some((n) => !Number.isFinite(n)) || v[2] <= 0 || v[3] <= 0) throw new Error(`a box is x,y,width,height in pixels, e.g. 600,400,720,200 (got "${s}")`);
  return v.map(Math.round);
};
export const hex = (r, g, b) => "#" + [r, g, b].map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("").toUpperCase();
export const unhex = (h) => {
  const m = String(h).replace("#", "").match(/^([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i);
  if (!m) throw new Error(`not a colour: ${h} (use #RRGGBB)`);
  return [1, 2, 3].map((i) => parseInt(m[i], 16));
};

// ---------------------------------------------------------------------------------------------------------------
// The video list (src/videos.js): one line per video, e.g.
//   { id: "promo", component: V_Promo, frames: 150, fps: 30, width: 1920, height: 1080, ref: "work/promo/reference.mp4" },
/** The fields of one entry in src/videos.js (read from its line), or null. */
export function registryEntry(id) {
  const line = fs.readFileSync(REGISTRY, "utf8").split("\n").find((l) => l.includes(`id: "${id}"`));
  if (!line) return null;
  const num = (k) => { const m = line.match(new RegExp(`\\b${k}: ([\\d.]+)`)); return m ? Number(m[1]) : undefined; };
  const str = (k) => line.match(new RegExp(`\\b${k}: "([^"]*)"`))?.[1];
  return { line, frames: num("frames"), fps: num("fps"), width: num("width"), height: num("height"), seconds: num("seconds"), format: str("format"), gl: str("gl"), sound: str("sound"), ref: str("ref") };
}
/** Set (or add, or with value null remove) one field of an entry in src/videos.js. Strings are quoted, numbers not. */
export function setRegistryField(id, key, value) {
  const lines = fs.readFileSync(REGISTRY, "utf8").split("\n");
  const i = lines.findIndex((l) => l.includes(`id: "${id}"`));
  if (i < 0) throw new Error(`no video "${id}" in src/videos.js`);
  const re = new RegExp(`,\\s*${key}: ("[^"]*"|[\\d.]+)`);
  lines[i] = lines[i].replace(re, "");
  if (value !== null && value !== undefined) {
    const v = typeof value === "number" ? String(value) : `"${String(value).replace(/\\/g, "/")}"`;
    lines[i] = lines[i].replace(/\s*\},(\s*(\/\/.*)?)$/, `, ${key}: ${v} },$1`);
  }
  fs.writeFileSync(REGISTRY, lines.join("\n"));
}
/** The reference video recorded for a video (absolute path), or null. */
export function referenceOf(id) {
  const e = registryEntry(id);
  if (!e?.ref) return null;
  const p = path.resolve(PROJECT, e.ref);
  return fs.existsSync(p) ? p : null;
}
/** A file the person named, or a study id (work/<id>/reference.mp4), or a video id (its render, output/<id>.mp4).
 *  prefer "render" looks for the render before the study (check.mjs); new-video.mjs keeps the two kinds of name apart. */
export function findVideoFile(name, prefer = "study") {
  const typed = resolveIn(name);
  if (fs.existsSync(typed) && fs.statSync(typed).isFile()) return typed;
  const study = path.join(WORK, name, "reference.mp4");
  const out = path.join(OUTPUT, `${name}.mp4`);
  for (const p of prefer === "render" ? [out, study] : [study, out]) if (fs.existsSync(p)) return p;
  return null;
}
export const studyOf = (refFile) => {
  const p = path.join(path.dirname(refFile), "study.json");
  return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, "utf8")) : null;
};

// ---------------------------------------------------------------------------------------------------------------
// Rendering our own frames
export async function openStudio() {
  requireInstall();
  const { bundle } = await import("@remotion/bundler");
  const { selectComposition, getCompositions } = await import("@remotion/renderer");
  process.stdout.write("bundling the studio... ");
  const serveUrl = await bundle({ entryPoint: ENTRY, onProgress: () => {} });
  console.log("ok");
  const pick = async (id, chromiumOptions = {}) => {
    let all;
    try {
      all = (await getCompositions(serveUrl, { chromiumOptions })).map((c) => c.id);
    } catch (e) {
      console.error(`The studio has an error, so no video can be drawn:\n${e.message}`);
      process.exit(1);
    }
    if (!all.includes(id)) {
      console.error(`No video called "${id}". Videos in this studio: ${all.join(", ")}`);
      process.exit(1);
    }
    return await selectComposition({ serveUrl, id, inputProps: {}, chromiumOptions });
  };
  return { serveUrl, pick };
}
/** Chromium options for a video: 3D (WebGL) videos carry gl: "angle" (or "swangle") in src/videos.js. */
export const chromiumFor = (id, flags = {}) => {
  const gl = flags.gl || registryEntry(id)?.gl;
  return gl ? { gl } : {};
};
/**
 * Render frames of one of our videos as PNG stills into `dir` (F0123.png). hq: draw at 4x and shrink with an area
 * filter, exactly like the final render (slower). Returns { files, comp }.
 */
export async function renderOurFrames(id, frames, dir, { hq = false, studio } = {}) {
  const { serveUrl, pick } = studio ?? (await openStudio());
  const chromiumOptions = chromiumFor(id);
  const comp = await pick(id, chromiumOptions);
  const { renderStill } = await import("@remotion/renderer");
  fs.mkdirSync(dir, { recursive: true });
  const files = [];
  for (const f of frames) {
    const out = path.join(dir, `F${String(f).padStart(4, "0")}.png`);
    const raw = hq ? `${out}.4x.png` : out;
    try {
      await renderStill({ composition: comp, serveUrl, output: raw, frame: Math.min(f, comp.durationInFrames - 1), imageFormat: "png", overwrite: true, scale: hq ? 4 : 1, chromiumOptions });
    } catch (e) {
      console.error(`Frame ${f} of "${id}" could not be drawn: ${String(e.message).split("\n")[0]}`);
      console.error("Fix that in the video's code (studio/src/videos/...), then run this again.");
      process.exit(1);
    }
    if (hq) {
      const r = ff("ffmpeg", ["-v", "error", "-y", "-i", raw, "-vf", `scale=${comp.width}:${comp.height}:flags=area`, out]);
      fs.rmSync(raw, { force: true });
      if (r.status !== 0) throw new Error(`could not shrink the 4x still: ${String(r.stderr).slice(0, 300)}`);
    }
    files.push(out);
  }
  return { files, comp };
}

// ---------------------------------------------------------------------------------------------------------------
// ffmpeg and pixels
// Remotion's own ffmpeg and ffprobe binaries, called directly (about 50x quicker per call than through its command
// line, which starts a whole Node program each time). Found the way Remotion finds them; if that ever fails, the tools
// fall back to the command line.
const BIN = {};
function binary(tool) {
  if (BIN[tool] === undefined) {
    BIN[tool] = null;
    try {
      const { RenderInternals } = createRequire(path.join(STUDIO, "package.json"))("@remotion/renderer");
      const p = RenderInternals.getExecutablePath({ type: tool, indent: false, logLevel: "error", binariesDirectory: null });
      if (fs.existsSync(p)) {
        if (process.platform !== "win32") {
          try { fs.accessSync(p, fs.constants.X_OK); } catch { fs.chmodSync(p, 0o755); }
        }
        BIN[tool] = p;
      }
    } catch {
      BIN[tool] = null;
    }
  }
  return BIN[tool];
}
/** Run Remotion's own ffmpeg / ffprobe ("ffmpeg" or "ffprobe") with the given arguments. */
export function ff(tool, argv, opts = {}) {
  const exe = binary(tool);
  const base = { maxBuffer: 2 * 1024 * 1024 * 1024, ...opts };
  // macOS: the binary finds its libraries next to it (Remotion does the same)
  if (exe && process.platform === "darwin") base.env = { ...process.env, DYLD_LIBRARY_PATH: path.dirname(exe), ...(opts.env ?? {}) };
  const r = exe ? spawnSync(exe, argv, base) : spawnSync(process.execPath, [CLI, tool, ...argv], base);
  if (r.error) throw r.error;
  return r;
}
const rate = (s) => { const [n, d] = String(s || "0/1").split("/").map(Number); return d ? n / d : n; };
/** Size, frame rate, frames, length, colour tags and sound of a video (or picture) file. */
export function probe(file) {
  const r = ff("ffprobe", ["-v", "error", "-show_entries", "stream=codec_type,codec_name,width,height,r_frame_rate,avg_frame_rate,nb_frames,start_time,duration,sample_rate,channels,pix_fmt,color_space,color_transfer,color_primaries,color_range:format=duration", "-of", "json", file]);
  if (r.status !== 0) throw new Error(`could not read ${file}: ${String(r.stderr).slice(0, 300)}`);
  const j = JSON.parse(String(r.stdout));
  const v = j.streams.find((s) => s.codec_type === "video");
  if (!v) throw new Error(`${file} has no picture`);
  const a = j.streams.find((s) => s.codec_type === "audio");
  const fps = rate(v.r_frame_rate) || 30;
  const avg = rate(v.avg_frame_rate) || fps;
  const duration = Number(v.duration ?? j.format?.duration ?? 0);
  const frames = Number(v.nb_frames) || Math.max(1, Math.round(duration * fps));
  return {
    width: v.width, height: v.height, fps, avgFps: avg, fpsText: v.r_frame_rate, frames, duration,
    vfr: Math.abs(fps - avg) > 0.01 * fps, start: Number(v.start_time || 0), pix: v.pix_fmt,
    colour: { space: v.color_space, transfer: v.color_transfer, primaries: v.color_primaries, range: v.color_range },
    audio: a ? { codec: a.codec_name, rate: Number(a.sample_rate), channels: a.channels, start: Number(a.start_time || 0) } : null,
  };
}
/** Decode a picture or video to raw pixels (pix "rgb24" or "gray"), frames back to back. Remotion's ffmpeg has no
 *  rawvideo muxer, so raw frames go through image2pipe. vf: filters before the pixel format; pre: input options
 *  (e.g. a seek); post: output options (e.g. a frame count). */
export function rawFrames(file, vf, pix = "rgb24", pre = [], post = []) {
  const chain = vf ? `${vf},format=${pix}` : `format=${pix}`;
  const r = ff("ffmpeg", ["-v", "error", ...pre, "-i", file, "-vf", chain, ...post, "-c:v", "rawvideo", "-f", "image2pipe", "-"]);
  if (r.status !== 0) throw new Error(`could not read ${file}: ${String(r.stderr).slice(0, 300)}`);
  return r.stdout;
}
// Seeking to frame n: start decoding half a frame before it (frame-accurate for constant-frame-rate video).
const seekTo = (n, fps) => (n > 0 ? ["-ss", ((n - 0.5) / fps).toFixed(6)] : []);
const cfr = (info) => (info.vfr ? ["-fps_mode", "cfr", "-r", String(info.fps)] : ["-fps_mode", "passthrough"]);
/** Frames a..b of a video as raw buffers, at size w x h (area-scaled), or of a crop [x, y, w, h] (zoomed with
 *  nearest-neighbour, so pixels stay pixels). Returns { frames: [Buffer], w, h }. */
export function decodeRange(file, info, a, b, { w, h, crop, zoom = 1, pix = "rgb24" } = {}) {
  const n = b - a + 1;
  let vf = "";
  let W = w ?? info.width, H = h ?? info.height;
  if (crop) {
    vf = `crop=${crop[2]}:${crop[3]}:${crop[0]}:${crop[1]}`;
    W = crop[2]; H = crop[3];
    if (zoom !== 1) { W = Math.round(W * zoom); H = Math.round(H * zoom); vf += `,scale=${W}:${H}:flags=neighbor`; }
  } else if (W !== info.width || H !== info.height) vf = `scale=${W}:${H}:flags=area`;
  const raw = rawFrames(file, vf, pix, seekTo(a, info.fps), [...cfr(info), "-frames:v", String(n)]);
  const size = W * H * (pix === "gray" ? 1 : 3);
  const out = [];
  for (let k = 0; (k + 1) * size <= raw.length && k < n; k++) out.push(raw.subarray(k * size, (k + 1) * size));
  return { frames: out, w: W, h: H };
}
/** One frame of a video or a picture: { buf, w, h } (rgb24). */
export function decodeFrame(file, info, n, opts = {}) {
  const r = decodeRange(file, info, n, n, opts);
  if (!r.frames.length) throw new Error(`frame ${n} of ${path.basename(file)} could not be read (the file has ${info.frames} frames)`);
  return { buf: r.frames[0], w: r.w, h: r.h };
}
/** Every frame of a video in grey at width w, for motion analysis: { raw, w, h, n }. */
export function greyFrames(file, info, w = 160) {
  const h = Math.max(2, Math.round((info.height * w) / info.width / 2) * 2);
  const raw = rawFrames(file, `scale=${w}:${h}:flags=area`, "gray", [], cfr(info));
  return { raw, w, h, n: Math.floor(raw.length / (w * h)) };
}
/** Mean absolute difference between consecutive grey frames (0-255): d[0] = 0, d[k] = change from k-1 to k.
 *  Also d.holds: [first, last] runs of 6+ frames that all look like the run's first frame: no 4x4 block of the grey
 *  frame differs from it by 2.5 or more on average. Compression flicker stays under that (about 1.3 at most); a faint
 *  fade or a small settle goes over it, so those are not holds. */
export function frameDiffs({ raw, w, h, n }) {
  const S = w * h, d = [0];
  for (let k = 1; k < n; k++) {
    let s = 0;
    for (let i = 0, a = (k - 1) * S, b = k * S; i < S; i++) s += Math.abs(raw[b + i] - raw[a + i]);
    d.push(s / S);
  }
  const B = 4, limit = 2.5 * B * B, nbx = Math.floor(w / B), nby = Math.floor(h / B);
  const differs = (a, b) => {
    for (let by = 0; by < nby; by++) for (let bx = 0; bx < nbx; bx++) {
      let s = 0;
      for (let y = by * B; y < by * B + B; y++) { const o = y * w + bx * B; for (let x = 0; x < B; x++) s += Math.abs(raw[a * S + o + x] - raw[b * S + o + x]); }
      if (s >= limit) return true;
    }
    return false;
  };
  const holds = [];
  for (let k = 1, start = 0; k <= n; k++) {
    if (k < n && !differs(k, start)) continue;
    if (k - start >= 6) holds.push([start, k - 1]);
    start = k;
  }
  d.holds = holds;
  return d;
}

/**
 * What happens in the picture, from frameDiffs (measured on grey frames 320 px wide):
 *   cuts   frames where the whole picture changes (a new shot or scene)
 *   jumps  frames where something changes in one go, far more than the frames around it (a pop, a swap, a flash)
 *   holds  [first, last] runs of 6+ frames where nothing moves (from frameDiffs: even faint fades and small settles
 *          break a hold; a very slow drift can still read as one)
 */
export function motionEvents(d) {
  const median = (a) => { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : 0; };
  const typical = (k) => median([d[k - 3], d[k - 2], d[k - 1], d[k + 1], d[k + 2], d[k + 3]].filter((x) => x !== undefined));
  const cuts = [], jumps = [], holds = [];
  for (let k = 1; k < d.length; k++) {
    const t = typical(k);
    // a cut: a big change against calm frames around it (scenes on the same background change less: 6 is enough
    // there), or a huge one even in busy footage. Fades, wipes and fast moves spread over frames and don't count.
    if ((d[k] > 6 && d[k] > 6 * Math.max(0.5, t)) || (d[k] > 20 && d[k] > 3 * Math.max(1, t))) cuts.push(k);
    else if (d[k] >= 0.6 && d[k] >= 5 * Math.max(0.08, t)) jumps.push(k);
  }
  if (d.holds) holds.push(...d.holds);
  else for (let k = 1, run = 0; k <= d.length; k++) {
    if (k < d.length && d[k] < 0.2) run++;
    else {
      if (run >= 6) holds.push([k - 1 - run, k - 1]);
      run = 0;
    }
  }
  return { cuts, jumps, holds };
}

/** Area-resample rgb24 pixels from w x h to W x H. */
export function resize(buf, w, h, W, H) {
  if (w === W && h === H) return buf;
  const axis = (n, N) => {
    const s = n / N, taps = [];
    for (let i = 0; i < N; i++) {
      const a = i * s, b = a + s, t = [];
      for (let k = Math.floor(a); k < Math.min(n, Math.ceil(b)); k++) t.push([k, (Math.min(b, k + 1) - Math.max(a, k)) / s]);
      taps.push(t);
    }
    return taps;
  };
  const tx = axis(w, W), ty = axis(h, H);
  const mid = new Float32Array(W * h * 3);
  for (let y = 0; y < h; y++) for (let X = 0; X < W; X++) for (const [k, wt] of tx[X]) { const s = (y * w + k) * 3, d = (y * W + X) * 3; mid[d] += buf[s] * wt; mid[d + 1] += buf[s + 1] * wt; mid[d + 2] += buf[s + 2] * wt; }
  const out = Buffer.alloc(W * H * 3);
  for (let Y = 0; Y < H; Y++) for (let X = 0; X < W; X++) {
    let r = 0, g = 0, b = 0;
    for (const [k, wt] of ty[Y]) { const s = (k * W + X) * 3; r += mid[s] * wt; g += mid[s + 1] * wt; b += mid[s + 2] * wt; }
    const d = (Y * W + X) * 3; out[d] = Math.round(r); out[d + 1] = Math.round(g); out[d + 2] = Math.round(b);
  }
  return out;
}
/** Nearest-neighbour scale (for zooming into pixels). */
export function zoomNearest(buf, w, h, W, H) {
  const out = Buffer.alloc(W * H * 3);
  for (let Y = 0; Y < H; Y++) {
    const y = Math.min(h - 1, Math.floor((Y * h) / H));
    for (let X = 0; X < W; X++) {
      const x = Math.min(w - 1, Math.floor((X * w) / W));
      buf.copy(out, (Y * W + X) * 3, (y * w + x) * 3, (y * w + x) * 3 + 3);
    }
  }
  return out;
}
/** Cut a box [x, y, w, h] out of rgb24 pixels (parts outside the frame stay black). */
export function cropBuf(buf, w, h, [x0, y0, bw, bh]) {
  const out = Buffer.alloc(bw * bh * 3);
  for (let y = 0; y < bh; y++) {
    const sy = y0 + y;
    if (sy < 0 || sy >= h) continue;
    const xa = Math.max(0, x0), xb = Math.min(w, x0 + bw);
    if (xb > xa) buf.copy(out, (y * bw + (xa - x0)) * 3, (sy * w + xa) * 3, (sy * w + xb) * 3);
  }
  return out;
}

// ---- labels: a tiny 5 x 7 pixel font (capitals, digits, a few signs), drawn straight into rgb24 pixels ----
const GLYPHS = {
  "0": [14, 17, 19, 21, 25, 17, 14], "1": [4, 12, 4, 4, 4, 4, 14], "2": [14, 17, 1, 2, 4, 8, 31], "3": [31, 2, 4, 2, 1, 17, 14],
  "4": [2, 6, 10, 18, 31, 2, 2], "5": [31, 16, 30, 1, 1, 17, 14], "6": [6, 8, 16, 30, 17, 17, 14], "7": [31, 1, 2, 4, 8, 8, 8],
  "8": [14, 17, 17, 14, 17, 17, 14], "9": [14, 17, 17, 15, 1, 2, 12], A: [14, 17, 17, 31, 17, 17, 17], B: [30, 17, 17, 30, 17, 17, 30],
  C: [14, 17, 16, 16, 16, 17, 14], D: [28, 18, 17, 17, 17, 18, 28], E: [31, 16, 16, 30, 16, 16, 31], F: [31, 16, 16, 30, 16, 16, 16],
  G: [14, 17, 16, 23, 17, 17, 15], H: [17, 17, 17, 31, 17, 17, 17], I: [14, 4, 4, 4, 4, 4, 14], J: [7, 2, 2, 2, 2, 18, 12],
  K: [17, 18, 20, 24, 20, 18, 17], L: [16, 16, 16, 16, 16, 16, 31], M: [17, 27, 21, 21, 17, 17, 17], N: [17, 17, 25, 21, 19, 17, 17],
  O: [14, 17, 17, 17, 17, 17, 14], P: [30, 17, 17, 30, 16, 16, 16], Q: [14, 17, 17, 17, 21, 18, 13], R: [30, 17, 17, 30, 20, 18, 17],
  S: [15, 16, 16, 14, 1, 1, 30], T: [31, 4, 4, 4, 4, 4, 4], U: [17, 17, 17, 17, 17, 17, 14], V: [17, 17, 17, 17, 17, 10, 4],
  W: [17, 17, 17, 21, 21, 21, 10], X: [17, 17, 10, 4, 10, 17, 17], Y: [17, 17, 17, 10, 4, 4, 4], Z: [31, 1, 2, 4, 8, 16, 31],
  " ": [0, 0, 0, 0, 0, 0, 0], ".": [0, 0, 0, 0, 0, 12, 12], ":": [0, 12, 12, 0, 12, 12, 0], "-": [0, 0, 0, 31, 0, 0, 0],
  "/": [0, 1, 2, 4, 8, 16, 0], "+": [0, 4, 4, 31, 4, 4, 0], "%": [24, 25, 2, 4, 8, 19, 3], "(": [2, 4, 8, 8, 8, 4, 2],
  ")": [8, 4, 2, 2, 2, 4, 8], "=": [0, 0, 31, 0, 31, 0, 0], ",": [0, 0, 0, 0, 12, 4, 8], "_": [0, 0, 0, 0, 0, 0, 31],
  "#": [10, 10, 31, 10, 31, 10, 10], ">": [8, 4, 2, 1, 2, 4, 8], "<": [2, 4, 8, 16, 8, 4, 2], "|": [4, 4, 4, 4, 4, 4, 4],
};
/** Draw a label (black on yellow unless told otherwise) with its top-left corner at x, y. Returns its width. */
export function label(buf, W, H, x, y, text, { s = 2, fg = [0, 0, 0], bg = [255, 214, 0] } = {}) {
  const t = String(text).toUpperCase();
  const pad = 2 * s, cw = 6 * s;
  const bw = t.length * cw - s + 2 * pad, bh = 7 * s + 2 * pad;
  const put = (px, py, c) => { if (px < 0 || py < 0 || px >= W || py >= H) return; const o = (py * W + px) * 3; buf[o] = c[0]; buf[o + 1] = c[1]; buf[o + 2] = c[2]; };
  if (bg) for (let yy = 0; yy < bh; yy++) for (let xx = 0; xx < bw; xx++) put(x + xx, y + yy, bg);
  [...t].forEach((ch, i) => {
    const g = GLYPHS[ch] || GLYPHS["#"];
    for (let r = 0; r < 7; r++) for (let c = 0; c < 5; c++) if (g[r] & (16 >> c)) for (let a = 0; a < s; a++) for (let b = 0; b < s; b++) put(x + pad + i * cw + c * s + b, y + pad + r * s + a, fg);
  });
  return bw;
}
export const labelSize = (text, s = 2) => [String(text).length * 6 * s - s + 4 * s, 11 * s];
/** Blend a colour into a pixel (a = 0..1). */
export function tint(buf, W, x, y, c, a) {
  const o = (y * W + x) * 3;
  buf[o] = buf[o] * (1 - a) + c[0] * a; buf[o + 1] = buf[o + 1] * (1 - a) + c[1] * a; buf[o + 2] = buf[o + 2] * (1 - a) + c[2] * a;
}

/** rgb24 pixels as a 24-bit BMP (the one picture format ffmpeg reads that is easy to write by hand). */
function bmp(rgb, w, h) {
  const row = Math.ceil((w * 3) / 4) * 4;
  const b = Buffer.alloc(54 + row * h);
  b.write("BM");
  b.writeUInt32LE(b.length, 2);
  b.writeUInt32LE(54, 10);
  b.writeUInt32LE(40, 14);
  b.writeInt32LE(w, 18);
  b.writeInt32LE(h, 22);
  b.writeUInt16LE(1, 26);
  b.writeUInt16LE(24, 28);
  b.writeUInt32LE(row * h, 34);
  for (let y = 0; y < h; y++) {
    const o = 54 + (h - 1 - y) * row;
    for (let x = 0; x < w; x++) {
      const s = (y * w + x) * 3;
      b[o + x * 3] = rgb[s + 2];
      b[o + x * 3 + 1] = rgb[s + 1];
      b[o + x * 3 + 2] = rgb[s];
    }
  }
  return b;
}
/** Save rgb24 pixels as a picture (.jpg or .png, by the file name). */
export function savePicture(rgb, w, h, out) {
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const tmp = `${out}.tmp.bmp`;
  fs.writeFileSync(tmp, bmp(rgb, w, h));
  const q = out.toLowerCase().endsWith(".png") ? [] : ["-q:v", "2"];
  const r = ff("ffmpeg", ["-v", "error", "-y", "-i", tmp, "-frames:v", "1", ...q, out]);
  fs.rmSync(tmp, { force: true });
  if (r.status !== 0) throw new Error(`could not write ${out}: ${String(r.stderr).slice(0, 300)}`);
  return out;
}

/**
 * Contact sheet: pictures in a grid, `cols` per row, each `cell` px wide (height from the first picture's shape), on a
 * grey ground, each with an optional label in its top-left corner, saved as a JPEG.
 * items: { buf, w, h, label } (any size, resized to the cell) or { file, label } (a picture file, read at cell size);
 * colour: { bg: [r, g, b], fg: [r, g, b] } gives a label its own colours.
 */
export function sheet(items, out, { cols = 3, cell = 640, gap = 10, ground = [90, 90, 90], labelScale } = {}) {
  const first = items[0];
  const [w0, h0] = first.file ? (({ width, height }) => [width, height])(probe(first.file)) : [first.w, first.h];
  const cw = cell, ch = Math.max(2, Math.round((h0 * cell) / w0 / 2) * 2);
  const rows = Math.ceil(items.length / cols);
  let W = cols * cw + (cols + 1) * gap, H = rows * ch + (rows + 1) * gap;
  W += W % 2; H += H % 2;
  const buf = Buffer.alloc(W * H * 3);
  for (let i = 0; i < buf.length; i += 3) { buf[i] = ground[0]; buf[i + 1] = ground[1]; buf[i + 2] = ground[2]; }
  const s = labelScale ?? (cell >= 480 ? 3 : 2);
  items.forEach((it, i) => {
    const px = it.file ? decodeFrame(it.file, probe(it.file), 0, { w: cw, h: ch }).buf : resize(it.buf, it.w, it.h, cw, ch);
    const x0 = gap + (i % cols) * (cw + gap), y0 = gap + Math.floor(i / cols) * (ch + gap);
    for (let y = 0; y < ch; y++) px.copy(buf, ((y0 + y) * W + x0) * 3, y * cw * 3, (y + 1) * cw * 3);
    if (it.label) label(buf, W, H, x0, y0, it.label, { s, ...(it.colour ?? {}) });
  });
  return savePicture(buf, W, H, out);
}

// ---------------------------------------------------------------------------------------------------------------
// Sound
/** Decode any audio or video file's sound to a 48 kHz stereo 24-bit WAV. filters: an optional ffmpeg -af chain. */
export function decodeAudio(file, out, { filters } = {}) {
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const af = filters ? ["-af", filters] : [];
  const r = ff("ffmpeg", ["-v", "error", "-y", "-i", file, "-vn", ...af, "-ac", "2", "-ar", "48000", "-c:a", "pcm_s24le", out]);
  if (r.status !== 0) throw new Error(`could not read the sound of ${file}: ${String(r.stderr).slice(0, 300)}`);
  return out;
}
/** Read a PCM WAV (16/24/32-bit integer or 32-bit float, plain or "extensible") into Float32Array channels. */
export function wavRead(file) {
  const b = fs.readFileSync(file);
  if (b.toString("ascii", 0, 4) !== "RIFF" || b.toString("ascii", 8, 12) !== "WAVE") throw new Error(`${file} is not a WAV file`);
  let p = 12, fmt = null, data = null;
  while (p + 8 <= b.length) {
    const id = b.toString("ascii", p, p + 4);
    let size = b.readUInt32LE(p + 4);
    if (id === "data" && (size === 0xffffffff || p + 8 + size > b.length)) size = b.length - p - 8;
    if (id === "fmt ") {
      fmt = { tag: b.readUInt16LE(p + 8), ch: b.readUInt16LE(p + 10), sr: b.readUInt32LE(p + 12), bits: b.readUInt16LE(p + 22) };
      if (fmt.tag === 0xfffe && size >= 26) fmt.tag = b.readUInt16LE(p + 8 + 24); // WAVE_FORMAT_EXTENSIBLE: the sub-format
    }
    if (id === "data") data = b.subarray(p + 8, p + 8 + size);
    p += 8 + size + (size % 2);
  }
  if (!fmt || !data) throw new Error(`${file}: no audio data`);
  const bps = fmt.bits / 8, n = Math.floor(data.length / (bps * fmt.ch));
  const ch = Array.from({ length: fmt.ch }, () => new Float32Array(n));
  for (let i = 0; i < n; i++) for (let c = 0; c < fmt.ch; c++) {
    const o = (i * fmt.ch + c) * bps;
    let v;
    if (fmt.tag === 3) v = bps === 8 ? data.readDoubleLE(o) : data.readFloatLE(o);
    else if (bps === 2) v = data.readInt16LE(o) / 32768;
    else if (bps === 3) v = data.readIntLE(o, 3) / 8388608;
    else if (bps === 4) v = data.readInt32LE(o) / 2147483648;
    else v = (data[o] - 128) / 128;
    ch[c][i] = v;
  }
  return { sr: fmt.sr, ch };
}
/** Write Float32Array channels as a 24-bit PCM WAV. */
export function wavWrite(file, sr, ch) {
  const n = ch[0].length, nc = ch.length, bps = 3;
  const b = Buffer.alloc(44 + n * nc * bps);
  b.write("RIFF", 0); b.writeUInt32LE(36 + n * nc * bps, 4); b.write("WAVE", 8);
  b.write("fmt ", 12); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(nc, 22);
  b.writeUInt32LE(sr, 24); b.writeUInt32LE(sr * nc * bps, 28); b.writeUInt16LE(nc * bps, 32); b.writeUInt16LE(24, 34);
  b.write("data", 36); b.writeUInt32LE(n * nc * bps, 40);
  let o = 44;
  for (let i = 0; i < n; i++) for (let c = 0; c < nc; c++) {
    const v = Math.max(-1, Math.min(1, ch[c][i]));
    b.writeIntLE(Math.round(v < 0 ? v * 8388608 : v * 8388607), o, 3);
    o += 3;
  }
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, b);
}
/** Loudness of a file's sound (EBU R128 via ffmpeg's loudnorm): { I: LUFS, TP: dBTP, LRA: LU } or null. */
export function loudness(file) {
  const r = ff("ffmpeg", ["-hide_banner", "-nostats", "-i", file, "-vn", "-af", "loudnorm=print_format=json", "-f", "null", "-"]);
  const t = String(r.stderr);
  try {
    const o = JSON.parse(t.slice(t.lastIndexOf("{"), t.lastIndexOf("}") + 1));
    return { I: Number(o.input_i), TP: Number(o.input_tp), LRA: Number(o.input_lra) };
  } catch {
    return null;
  }
}
/** Level per step of `step` samples (default: one video frame): RMS of all channels in dBFS. */
export function envelope(ch, step) {
  const n = Math.floor(ch[0].length / step);
  const out = new Float32Array(n);
  for (let k = 0; k < n; k++) {
    let s = 0;
    for (const c of ch) for (let i = k * step; i < (k + 1) * step; i++) s += c[i] * c[i];
    out[k] = 10 * Math.log10(s / (step * ch.length) + 1e-12);
  }
  return out;
}
/** Sound hits: frames where the level jumps up by `rise` dB from the frame before (a sudden sound: a pop, a click, a
 *  hit; not music swelling), above `floor` dB. */
export function onsets(env, { rise = 6, floor = -45, gap = 3 } = {}) {
  const hits = [];
  for (let k = 1; k < env.length; k++) {
    const jump = env[k] - Math.min(env[k - 1], env[Math.max(0, k - 2)]); // a sound starting late in a frame spreads over two
    if (env[k] > floor && jump >= rise && env[k] - env[k - 1] >= rise / 2 && (!hits.length || k - hits[hits.length - 1] >= gap)) hits.push(k);
  }
  return hits;
}
