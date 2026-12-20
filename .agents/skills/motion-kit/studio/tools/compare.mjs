// Compare our video with its reference, frame by frame. Each row: the reference, ours, a 50/50 mix (an offset shows
// as a double edge) and the difference (bright = different), with a score per frame.
//   node studio/tools/compare.mjs <video-id> [frames ...] [--box=x,y,w,h] [--hq] [--file=<render.mp4>] [--every=N]
// frames: 120, 100-130, 4s-5s. Without frames: the first, middle and last frame of every scene.
// --box     compare only that area (pixels of the video), enlarged to fill the picture
// --hq      draw ours at 4x and shrink it, exactly like the final render (slower)
// --file    compare a render instead of drawing stills (fast for many frames: render.mjs <id> --draft first)
// --ref     another reference file than the one recorded for the video
// Score: the average difference per pixel (0-255). Under 1.5: a match. Under 5: close (anti-aliasing, a slightly
// different font rendering). More: check the picture; the line says where the difference is.
// Writes work/compare/<id>-1.jpg, -2.jpg ... (four frames per sheet; each run replaces the last).
// --keep    also save the sheets as output/<id>_compare-1.jpg ... to hand over with the video (4 frames = 1 sheet)
import path from "node:path";
import fs from "node:fs";
import { OUTPUT,
  WORK, args, box4, chromiumFor, cropBuf, decodeFrame, findVideoFile, frameList, label, openStudio, probe, referenceOf,
  renderOurFrames, resize, savePicture, studyOf, zoomNearest,
} from "./_lib.mjs";

const { flags, pos } = args();
const [id, ...wanted] = pos;
if (!id) {
  console.error("usage: node studio/tools/compare.mjs <video-id> [frames ...] [--box=x,y,w,h] [--hq] [--file=<render.mp4>] [--every=N] [--ref=<file>]");
  process.exit(1);
}
const ref = flags.ref ? findVideoFile(String(flags.ref)) : referenceOf(id);
if (!ref) {
  console.error(`No reference recorded for "${id}". Make replicas with new-video.mjs --like=<study id>, or pass --ref=<study id or file>.`);
  process.exit(1);
}
const refInfo = probe(ref);
const study = studyOf(ref);
const last = refInfo.frames - 1;
let frames;
if (wanted.length) frames = frameList(wanted, refInfo.fps, last, Number(flags.every || 1));
else {
  const scenes = study?.scenes ?? [{ from: 0, to: last }];
  frames = [...new Set(scenes.flatMap((s) => [s.from, Math.round((s.from + s.to) / 2), s.to]))].sort((p, q) => p - q).slice(0, 24);
}

// our frames: from a render (--file) or drawn as stills now
let ours;
if (flags.file) {
  const file = findVideoFile(String(flags.file));
  if (!file) { console.error(`not found: ${flags.file}`); process.exit(1); }
  const info = probe(file);
  ours = (f) => decodeFrame(file, info, Math.min(f, info.frames - 1));
} else {
  const studio = await openStudio();
  const comp = await studio.pick(id, chromiumFor(id));
  if (comp.width !== refInfo.width || comp.height !== refInfo.height) console.log(`note  ours is ${comp.width} x ${comp.height}, the reference ${refInfo.width} x ${refInfo.height}: ours is resized to compare`);
  const dir = path.join(WORK, "compare", `ours-${id}`);
  fs.rmSync(dir, { recursive: true, force: true });
  const { files } = await renderOurFrames(id, frames, dir, { hq: Boolean(flags.hq), studio });
  ours = (f) => { const file = files[frames.indexOf(f)]; return decodeFrame(file, probe(file), 0); };
}

const box = flags.box ? box4(flags.box) : null;
const area = box ?? [0, 0, refInfo.width, refInfo.height];
const aspect = area[2] / area[3];
const perRow = aspect >= 0.8 ? 1 : 2; // frames side by side in one row (tall videos fit two)
const cw = aspect >= 1.3 ? 470 : aspect >= 0.8 ? 400 : 235;
const chh = Math.max(2, Math.round(cw / aspect / 2) * 2);
const gap = 8;
const rowsPerSheet = Math.max(1, Math.floor(1300 / (chh + gap)));
const W = perRow * 4 * cw + (perRow * 4 + 1) * gap + (perRow - 1) * 12;
const fit = (buf, w, h) => (w <= cw && h <= chh ? zoomNearest(buf, w, h, cw, chh) : resize(buf, w, h, cw, chh));
const outDir = path.join(WORK, "compare");
fs.mkdirSync(outDir, { recursive: true });
for (const old of fs.readdirSync(outDir)) if (old.startsWith(`${id}-`) && old.endsWith(".jpg")) fs.rmSync(path.join(outDir, old), { force: true });
if (flags.keep) { fs.mkdirSync(OUTPUT, { recursive: true }); for (const old of fs.readdirSync(OUTPUT)) if (old.startsWith(`${id}_compare-`) && old.endsWith(".jpg")) fs.rmSync(path.join(OUTPUT, old), { force: true }); }

const results = [];
let sheetBuf = null, sheetRows = 0, rowsAlloc = 0, sheetN = 0, H = 0;
const flush = () => {
  if (!sheetBuf) return;
  const out = path.join(outDir, `${id}-${++sheetN}.jpg`);
  savePicture(sheetBuf.subarray(0, W * H * 3), W, H, out);
  results.push({ sheet: out });
  if (flags.keep) { const kept = path.join(OUTPUT, `${id}_compare-${sheetN}.jpg`); fs.copyFileSync(out, kept); results.push({ sheet: kept }); }
  sheetBuf = null;
};
for (let i = 0; i < frames.length; i++) {
  const f = frames[i];
  const R = decodeFrame(ref, refInfo, f);
  let O = ours(f);
  if (O.w !== R.w || O.h !== R.h) O = { buf: resize(O.buf, O.w, O.h, R.w, R.h), w: R.w, h: R.h };
  const r = box ? cropBuf(R.buf, R.w, R.h, area) : R.buf;
  const o = box ? cropBuf(O.buf, O.w, O.h, area) : O.buf;
  const n = area[2] * area[3];
  const mix = Buffer.alloc(n * 3), diff = Buffer.alloc(n * 3);
  let sum = 0, big = 0, x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1;
  for (let p = 0; p < n; p++) {
    let mx = 0;
    for (let c = 0; c < 3; c++) {
      const a = r[p * 3 + c], b = o[p * 3 + c], d = Math.abs(a - b);
      mix[p * 3 + c] = (a + b) >> 1;
      diff[p * 3 + c] = Math.min(255, d * 3);
      sum += d;
      if (d > mx) mx = d;
    }
    if (mx > 40) {
      big++;
      const x = p % area[2], y = (p / area[2]) | 0;
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
    }
  }
  const score = sum / (n * 3);
  const verdict = score < 1.5 ? "match" : score < 5 ? "close" : "check";
  const where = big && score >= 1.5 ? `differs most in x ${area[0] + x0}-${area[0] + x1 + 1}, y ${area[1] + y0}-${area[1] + y1 + 1} (${((100 * big) / n).toFixed(1)}% of the area)` : "";
  results.push({ f, score, verdict, where });
  // draw the row
  if (!sheetBuf) {
    rowsAlloc = Math.min(rowsPerSheet, Math.ceil((frames.length - i) / perRow));
    H = rowsAlloc * chh + (rowsAlloc + 1) * gap;
    H += H % 2;
    sheetBuf = Buffer.alloc(W * H * 3, 70);
    sheetRows = 0;
  }
  const slot = i % perRow;
  const y = gap + sheetRows * (chh + gap);
  const cells = [[r, "REF"], [o, "OURS"], [mix, "MIX"], [diff, "DIFF"]];
  cells.forEach(([buf, name], k) => {
    const px = fit(buf, area[2], area[3]);
    const x = gap + slot * (4 * (cw + gap) + 12) + k * (cw + gap);
    for (let yy = 0; yy < chh; yy++) px.copy(sheetBuf, ((y + yy) * W + x) * 3, yy * cw * 3, (yy + 1) * cw * 3);
    const text = k === 0 ? `F${f} REF` : k === 3 ? `DIFF ${score.toFixed(1)}` : name;
    const colours = k === 3 ? { bg: verdict === "match" ? [60, 200, 90] : verdict === "close" ? [255, 214, 0] : [235, 60, 60], fg: verdict === "check" ? [255, 255, 255] : [0, 0, 0] } : {};
    label(sheetBuf, W, H, x, y, text, { s: 2, ...colours });
  });
  if (slot === perRow - 1 || i === frames.length - 1) {
    sheetRows++;
    if (sheetRows >= rowsAlloc || i === frames.length - 1) flush();
  }
}

console.log(`${id} against ${path.relative(path.resolve(WORK, ".."), ref)}${box ? `, box ${area.join(",")}` : ""}${flags.hq ? ", ours at 4x" : ""}${flags.file ? `, ours from ${flags.file}` : ""}`);
for (const r of results) if (r.f !== undefined) console.log(`F${String(r.f).padEnd(5)} ${r.score.toFixed(1).padStart(5)}  ${r.verdict.padEnd(5)}  ${r.where}`);
const scored = results.filter((r) => r.f !== undefined);
const worst = scored.reduce((p, q) => (q.score > p.score ? q : p));
const count = (v) => scored.filter((r) => r.verdict === v).length;
console.log(`${scored.length} frames: ${count("match")} match, ${count("close")} close, ${count("check")} to check. Worst: F${worst.f} (${worst.score.toFixed(1)}).`);
for (const r of results) if (r.sheet) console.log(r.sheet);
