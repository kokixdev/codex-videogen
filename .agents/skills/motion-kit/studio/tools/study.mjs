// Study a reference video: the first step of every replica.
//   node studio/tools/study.mjs "inputs/<file>" --id=<name> [--start=<seconds>] [--end=<seconds>]
// --start / --end: study only that part of a longer video (it becomes the whole reference: frame 0 = --start).
// Makes work/<id>/:
//   reference.mp4          the reference at a constant frame rate. Every frame number (F123) in every tool means a
//                          frame of this file, so the replica can match it frame for frame.
//   audio.wav              its sound (if it has any), lined up with frame 0
//   overview.jpg           the whole video on one sheet, labelled F<frame>; red labels = cuts, orange = jumps
//   sheets/F0000-0029.jpg  every frame, 30 per sheet, labelled the same way
//   sound.jpg              the loudness frame by frame, sound hits (yellow) and cuts (red) marked
//   study.json             the numbers: size, frame rate, scenes, cuts, jumps, holds, sound hits
//   BREAKDOWN.md           the breakdown to fill in (made once, never overwritten)
// Run it again on the same id to redo everything except BREAKDOWN.md.
import path from "node:path";
import fs from "node:fs";
import {
  WORK, args, clock, decodeAudio, decodeFrame, decodeRange, frameDiffs, greyFrames, hex, label, loudness, motionEvents,
  onsets, probe, registryEntry, resolveIn, savePicture, sheet, wavRead, wavWrite, ff,
} from "./_lib.mjs";

const { flags, pos } = args();
if (!pos[0]) {
  console.error('usage: node studio/tools/study.mjs "inputs/<video file>" --id=<name>');
  process.exit(1);
}
const input = resolveIn(pos[0]);
if (!fs.existsSync(input)) {
  console.error(`not found: ${input}`);
  process.exit(1);
}
const id = String(flags.id || path.basename(input, path.extname(input))).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "reference";
if (registryEntry(id)) {
  console.error(`There is a video called "${id}" already. Give the study another name: --id=${id}-ref`);
  process.exit(1);
}
const dir = path.join(WORK, id);
fs.mkdirSync(path.join(dir, "sheets"), { recursive: true });
const src = probe(input);
console.log(`${path.basename(input)}: ${src.width} x ${src.height}, ${src.fps.toFixed(3)} fps${src.vfr ? ` (varies, about ${src.avgFps.toFixed(2)})` : ""}, ${src.duration.toFixed(2)} s, sound: ${src.audio ? "yes" : "no"}`);
const t0 = flags.start ? Number(flags.start) : 0, t1 = flags.end ? Number(flags.end) : null;
const trimmed = t0 > 0 || t1 !== null;
if (!Number.isFinite(t0) || (t1 !== null && !(t1 > t0))) {
  console.error("--start and --end are seconds of the video, with --end after --start (e.g. --start=12 --end=30.5)");
  process.exit(1);
}
if (trimmed) console.log(`studying ${t0.toFixed(2)} s to ${(t1 ?? src.duration).toFixed(2)} s of it (frame 0 of the study = ${t0.toFixed(2)} s)`);
else if (src.duration > 90) console.log("note  this is a long video: replicas work best on short ones. To study only the part you need, add --start=<seconds> --end=<seconds>.");
if (["arib-std-b67", "smpte2084"].includes(src.colour.transfer)) console.log("note  this is an HDR video (iPhone-style). Its colours will look washed out here: if you can, export or download it as SDR (normal) video.");

// ---- 1. the reference at a constant frame rate --------------------------------------------------------------
const STANDARD = [[24000, 1001], [24, 1], [25, 1], [30000, 1001], [30, 1], [50, 1], [60000, 1001], [60, 1]];
let [fn, fd] = src.fpsText.split("/").map(Number);
if (src.vfr || !(src.fps > 1 && src.fps <= 120)) {
  [fn, fd] = STANDARD.reduce((best, s) => (Math.abs(s[0] / s[1] - src.avgFps) < Math.abs(best[0] / best[1] - src.avgFps) ? s : best));
  console.log(`note  the frame rate varies; the reference copy uses a steady ${(fn / fd).toFixed(3)} fps`);
}
const fps = fn / fd;
const ref = path.join(dir, "reference.mp4");
const known = (v) => v && !["unknown", "reserved", "unspecified"].includes(v);
const hd = src.height >= 720 || src.width >= 1280;
const tags = [
  "-colorspace", known(src.colour.space) ? src.colour.space : hd ? "bt709" : "smpte170m",
  "-color_primaries", known(src.colour.primaries) ? src.colour.primaries : hd ? "bt709" : "smpte170m",
  "-color_trc", known(src.colour.transfer) ? src.colour.transfer : hd ? "bt709" : "smpte170m",
  "-color_range", "tv",
];
process.stdout.write("making the reference copy (constant frame rate, near-lossless)... ");
const cut = [...(t0 > 0 ? ["-ss", String(t0)] : []), ...(t1 !== null ? ["-t", String(t1 - t0)] : [])];
let r = ff("ffmpeg", ["-v", "error", "-y", ...cut, "-i", input, "-map", "0:v:0", "-map", "0:a:0?", "-vf", "crop=trunc(iw/2)*2:trunc(ih/2)*2:0:0",
  "-fps_mode", "cfr", "-r", `${fn}/${fd}`, "-c:v", "libx264", "-preset", "medium", "-crf", "12", "-g", String(Math.round(fps)), "-pix_fmt", "yuv420p", ...tags,
  "-c:a", "aac", "-b:a", "256k", "-ar", "48000", "-movflags", "+faststart", ref]);
if (r.status !== 0) {
  console.error(`\ncould not read the video: ${String(r.stderr).slice(0, 400)}`);
  process.exit(1);
}
const info = probe(ref);
const N = info.frames;
const last = N - 1;
console.log("ok");

// ---- 2. motion: how much each frame differs from the one before ---------------------------------------------
process.stdout.write("measuring the motion of every frame... ");
const grey = greyFrames(ref, info, 320);
const d = frameDiffs(grey);
const { cuts, jumps, holds } = motionEvents(d);
const perSecond = [];
for (let s = 0; s * fps < d.length; s++) {
  const part = d.slice(Math.max(1, Math.round(s * fps)), Math.round((s + 1) * fps));
  perSecond.push(part.length ? Number((part.reduce((a, b) => a + b, 0) / part.length).toFixed(2)) : 0);
}
// scenes (between cuts); each gets the main colour of its second frame (its background, most of the time), read at
// full size like measure.mjs and compare.mjs read it, so the colour pasted into the code matches exactly
const bounds = [0, ...cuts, N];
const scenes = [];
for (let i = 0; i < bounds.length - 1; i++) scenes.push({ from: bounds[i], to: bounds[i + 1] - 1 });
const sampleOf = (s) => Math.min(last, s.from + 1 <= s.to ? s.from + 1 : s.from);
const mainColour = (buf) => {
  const bins = new Map();
  for (let p = 0; p < buf.length; p += 6) { // every other pixel is plenty
    const key = ((buf[p] >> 4) << 8) | ((buf[p + 1] >> 4) << 4) | (buf[p + 2] >> 4);
    const b = bins.get(key) ?? [0, 0, 0, 0];
    b[0]++; b[1] += buf[p]; b[2] += buf[p + 1]; b[3] += buf[p + 2];
    bins.set(key, b);
  }
  const top = [...bins.values()].sort((a, b) => b[0] - a[0])[0];
  return hex(top[1] / top[0], top[2] / top[0], top[3] / top[0]);
};
console.log("ok");

// ---- 3. sheets -------------------------------------------------------------------------------------------------
const aspect = info.width / info.height;
const [cols, cell] = aspect >= 1.3 ? [6, 320] : aspect >= 0.8 ? [6, 260] : [10, 190];
const ch = Math.max(2, Math.round((info.height * cell) / info.width / 2) * 2);
const cutSet = new Set(cuts), jumpSet = new Set(jumps);
const tag = (f) => (f % Math.round(fps) === 0 ? `F${f} ${(f / fps).toFixed(0)}S` : `F${f}`);
const colourOf = (f) => (cutSet.has(f) ? { bg: [235, 50, 50], fg: [255, 255, 255] } : jumpSet.has(f) ? { bg: [255, 150, 30], fg: [0, 0, 0] } : null);
const labelled = (f, buf) => ({ buf, w: cell, h: ch, label: tag(f), ...(colourOf(f) ? { colour: colourOf(f) } : {}) });
for (const old of fs.readdirSync(path.join(dir, "sheets"))) fs.rmSync(path.join(dir, "sheets", old), { force: true });
// overview: the first frame of each scene plus frames spread over the whole video, at most 36
const pick = new Set(scenes.map((s) => s.from));
const spread = Math.min(N, 36) - pick.size;
for (let i = 0; i < spread; i++) pick.add(Math.round((i * last) / Math.max(1, spread - 1)));
const overviewFrames = [...pick].sort((x, y) => x - y).slice(0, 36);
const keep = new Set(overviewFrames);
const kept = new Map(); // frames the overview needs, picked up while the sheets are drawn
process.stdout.write(`drawing ${Math.ceil(N / 30)} sheets of 30 frames... `);
const sheetFiles = [];
for (let a = 0; a < N; a += 300) {
  const b = Math.min(last, a + 299);
  const { frames } = decodeRange(ref, info, a, b, { w: cell, h: ch });
  frames.forEach((buf, i) => { if (keep.has(a + i)) kept.set(a + i, Buffer.from(buf)); });
  for (let s = 0; s < frames.length; s += 30) {
    const f0 = a + s, f1 = Math.min(b, f0 + 29);
    const items = frames.slice(s, s + 30).map((buf, i) => labelled(f0 + i, buf));
    const out = path.join(dir, "sheets", `F${String(f0).padStart(4, "0")}-${String(f1).padStart(4, "0")}.jpg`);
    sheet(items, out, { cols, cell, labelScale: 2 });
    sheetFiles.push(out);
  }
}
console.log("ok");
const frameAt = (f) => kept.get(f) ?? decodeFrame(ref, info, f, { w: cell, h: ch }).buf;
for (const s of scenes) s.bg = mainColour(decodeFrame(ref, info, sampleOf(s)).buf);
const overview = path.join(dir, "overview.jpg");
sheet(overviewFrames.map((f) => labelled(f, frameAt(f))), overview, { cols, cell, labelScale: 2 });

// ---- 4. sound ----------------------------------------------------------------------------------------------------
let sound = null;
const wavFile = path.join(dir, "audio.wav");
const aInfo = trimmed ? info : src; // a part: its sound comes from the reference copy, cut the same way
if (aInfo.audio) {
  process.stdout.write("reading the sound... ");
  decodeAudio(trimmed ? ref : input, wavFile);
  const w = wavRead(wavFile);
  const shift = Math.round((aInfo.audio.start - aInfo.start) * w.sr); // line sample 0 up with frame 0
  const want = Math.round((N / fps) * w.sr);
  const ch2 = w.ch.map((c) => {
    const o = new Float32Array(want);
    for (let i = 0; i < want; i++) {
      const j = i - shift;
      if (j >= 0 && j < c.length) o[i] = c[j];
    }
    return o;
  });
  wavWrite(wavFile, w.sr, ch2);
  const env = new Float32Array(N);
  for (let k = 0; k < N; k++) {
    const a = Math.round((k * w.sr) / fps), b = Math.max(a + 1, Math.round(((k + 1) * w.sr) / fps));
    let s = 0;
    for (const c of ch2) for (let i = a; i < b && i < c.length; i++) s += c[i] * c[i];
    env[k] = 10 * Math.log10(s / ((b - a) * ch2.length) + 1e-12);
  }
  const hits = onsets(env);
  const quiet = [];
  for (let k = 0, run = 0; k <= N; k++) {
    if (k < N && env[k] < -50) run++;
    else {
      if (run >= 10) quiet.push([k - run, k - 1]);
      run = 0;
    }
  }
  const loud = loudness(wavFile);
  sound = { file: "audio.wav", lufs: loud?.I ?? null, truePeak: loud?.TP ?? null, hits, quiet, level: Array.from(env, (v) => Number(v.toFixed(1))) };
  drawSound(env, hits, cuts, path.join(dir, "sound.jpg"));
  console.log("ok");
} else fs.rmSync(wavFile, { force: true });

function drawSound(env, hits, cuts, out) {
  const W = 1800, H = 300, L = 50, R = 20, T = 40, B = 40, PH = H - T - B, PW = W - L - R;
  const buf = Buffer.alloc(W * H * 3, 24);
  const X = (k) => L + Math.round((k * PW) / N);
  const Y = (db) => T + Math.round(PH - ((Math.max(-60, Math.min(0, db)) + 60) / 60) * PH);
  const px = (x, y, c) => { if (x >= 0 && y >= 0 && x < W && y < H) { const o = (y * W + x) * 3; buf[o] = c[0]; buf[o + 1] = c[1]; buf[o + 2] = c[2]; } };
  for (const db of [0, -20, -40, -60]) { for (let x = L; x < W - R; x += 2) px(x, Y(db), [70, 70, 70]); label(buf, W, H, 4, Y(db) - 7, `${db}`, { s: 1, fg: [180, 180, 180], bg: null }); }
  const stepS = N / fps > 60 ? 5 : 1;
  for (let s = 0; s * fps < N; s += stepS) { const x = X(s * fps); for (let y = T; y < T + PH; y += 3) px(x, y, [60, 60, 60]); label(buf, W, H, x - 6, H - B + 8, `${s}S`, { s: 2, fg: [200, 200, 200], bg: null }); }
  for (let k = 0; k < N; k++) for (let x = X(k); x < Math.max(X(k) + 1, X(k + 1)); x++) for (let y = Y(env[k]); y < T + PH; y++) px(x, y, [90, 170, 255]);
  let free = 0; // labels never overlap: a hit whose label has no room keeps its line only
  for (const k of hits) {
    for (let y = T; y < T + PH; y++) { px(X(k), y, [255, 214, 0]); px(X(k) + 1, y, [255, 214, 0]); }
    if (X(k) - 10 >= free) free = X(k) - 10 + label(buf, W, H, X(k) - 10, 6, `F${k}`, { s: 2 }) + 6;
  }
  for (const c of cuts) { // cuts on top, 3 px wide, so a hit on the same frame doesn't hide them
    for (let y = T; y < T + PH; y++) for (const dx of [-1, 0, 1]) if (!(dx === 0 && hits.includes(c))) px(X(c) + dx, y, [235, 50, 50]);
    label(buf, W, H, X(c) + 4, T + PH - 16, "CUT", { s: 1, fg: [255, 255, 255], bg: [235, 50, 50] });
  }
  savePicture(buf, W, H, out);
}

// ---- 5. numbers and the breakdown -----------------------------------------------------------------------------
const study = {
  source: path.relative(path.resolve(WORK, ".."), input).split(path.sep).join("/"), part: trimmed ? [t0, t1 ?? Number(src.duration.toFixed(3))] : null, id, width: info.width, height: info.height, fps,
  fpsText: `${fn}/${fd}`, frames: N, seconds: Number((N / fps).toFixed(3)), colour: info.colour, scenes, cuts, jumps, holds,
  motionPerSecond: perSecond, sound: sound ? { ...sound, level: undefined } : null,
};
fs.writeFileSync(path.join(dir, "study.json"), JSON.stringify({ ...study, soundLevelPerFrame: sound?.level ?? null }, null, 1));
const T = (f) => clock(f / fps);
const span = ([a, b]) => `F${a}-F${b}`;
const bd = path.join(dir, "BREAKDOWN.md");
if (!fs.existsSync(bd)) {
  const sheetFor = (s) => sheetFiles.filter((f) => { const [a, b] = path.basename(f, ".jpg").slice(1).split("-F").map(Number); return b >= s.from && a <= s.to; }).map((f) => `sheets/${path.basename(f)}`);
  fs.writeFileSync(bd, `# Breakdown: ${id}

Reference: ${study.source}${study.part ? ` (${study.part[0]} s to ${study.part[1]} s of it)` : ""} -> work/${id}/reference.mp4 (frame numbers below are frames of this copy)
${info.width} x ${info.height}, ${Number(fps.toFixed(3))} fps, ${N} frames (${(N / fps).toFixed(2)} s), sound: ${sound ? `yes (${sound.lufs ?? "?"} LUFS, peak ${sound.truePeak ?? "?"} dB)` : "no"}

Fill this in from the sheets before building. One line per element and per move, with frame numbers and measured
pixels (measure.mjs), so the build is a matter of typing it in.

## Scenes
| Scene | Frames | Time | Background | What's on screen | Copy exactly | Change |
|---|---|---|---|---|---|---|
${scenes.map((s, i) => `| ${i + 1} | F${s.from}-F${s.to} | ${T(s.from)}-${T(s.to + 1)} | ${s.bg} | | | |`).join("\n")}
${scenes.map((s, i) => `
## Scene ${i + 1}: F${s.from}-F${s.to}
Sheets: ${sheetFor(s).join(", ")}
- Background:
- Elements (what, where in px, font / size / weight / colour, first frame, how it enters, when and how it leaves):
  -
- Moves (element, F.. to F.., from where to where, curve from measure.mjs --fit):
  -
- Sound in this scene:
`).join("")}
## Timing the tools found (check each on the sheets)
- Cuts (the whole picture changes, red labels): ${cuts.length ? cuts.map((c) => `F${c}`).join(", ") : "none"}
- Jumps (something appears or changes in one frame, orange labels): ${jumps.length ? jumps.map((c) => `F${c}`).join(", ") : "none"}
- Holds (nothing moves): ${holds.length ? holds.map(span).join(", ") : "none"}
- Sound hits (the sound jumps up): ${sound?.hits.length ? sound.hits.map((c) => `F${c}`).join(", ") : sound ? "none" : "no sound"}
- Quiet in the sound: ${sound?.quiet.length ? sound.quiet.map(span).join(", ") : sound ? "none" : "-"}

## Fonts and colours
- Fonts (closest free Google font, weight, size in px):
- Colours (measure.mjs prints exact hex codes):

## Sound
- What it is (music, voice line, sound effects) and where (frames):
- What happens to it in the replica (keep / swap the voice line F..-F.. / their music):

## What the person wants changed
-
`);
}

// ---- 6. report ----------------------------------------------------------------------------------------------------
console.log(`\nreference: ${info.width} x ${info.height}, ${Number(fps.toFixed(3))} fps, ${N} frames (${(N / fps).toFixed(2)} s)`);
console.log(`scenes: ${scenes.map((s, i) => `${i + 1}) F${s.from}-F${s.to} on ${s.bg}`).join("   ")}`);
console.log(`jumps (something appears in one frame): ${jumps.length ? jumps.map((c) => `F${c}`).join(" ") : "none"}`);
console.log(`holds (nothing moves): ${holds.length ? holds.map(span).join(" ") : "none"}`);
console.log(`motion per second (0 = still, 1 = gentle, 5+ = fast or big): ${perSecond.join(" ")}`);
if (sound) console.log(`sound: ${sound.lufs ?? "?"} LUFS, peak ${sound.truePeak ?? "?"} dB; hits ${sound.hits.map((c) => `F${c}`).join(" ") || "none"}`);
console.log(`\nfiles in ${dir}:`);
console.log(`  overview.jpg (look at this first), sheets/ (${sheetFiles.length} sheets, 30 frames each)${sound ? ", sound.jpg" : ""}, study.json, BREAKDOWN.md, reference.mp4${sound ? ", audio.wav" : ""}`);
console.log(`next: open overview.jpg, then the sheets scene by scene, and fill in BREAKDOWN.md`);
