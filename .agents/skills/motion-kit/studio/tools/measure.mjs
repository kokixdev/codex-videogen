// Measure where something is, frame by frame: its ink box, centre, colour and amount. Works on the reference, a
// render, any file, or our own video drawn as stills (--ours).
//   node studio/tools/measure.mjs <study id | video id | file> --box=x,y,w,h [--frames=100-140] [options]
//   node studio/tools/measure.mjs --ours=<video-id> --box=x,y,w,h --frames=... [--hq]   (draws our frames first)
// --box     the area to look in, in pixels (read it off look.mjs --grid). Inside it, every pixel that differs from
//           the box's background (the colour around the box edge) is "ink". Keep other things out of the box.
// --ink     dark | light | #RRGGBB: count only darker or lighter pixels, or pixels close to one colour (default: any)
// --tol     how different a pixel must be to count as ink (0-255, default 40)
// --bg      the background colour (#RRGGBB) when the box edge is not plain background
// --fit[=column]  the curve of a move over the frames given (include a few still frames on each side): prints the
//           best matching curves and the line of code for each. column: mx my cx cy x0 x1 y0 y1 w h amt (default:
//           the one that changes most)
// --code=column   print that column as a track([...]) table to paste into a video
// Columns, in pixels of the video (CSS px: x1/y1 are the far edges, so width = x1 - x0):
//   x0 y0 x1 y1 the ink box   cx cy its centre   mx my the weighted centre (sub-pixel, best for tracking a move)
//   w h the box size   colour the solid ink colour   amt how much ink (1 = the fullest frame; follows a fade)
// Saves work/measure/<name>.json.
import path from "node:path";
import fs from "node:fs";
import { WORK, args, box4, chromiumFor, decodeFrame, decodeRange, findVideoFile, frameList, hex, openStudio, probe, renderOurFrames, unhex } from "./_lib.mjs";
import { STUDIO } from "./_lib.mjs";
// curves.js is the same file the videos use. Loaded as a data: module so Node doesn't warn about its package type.
const { EASES, bezier, springX } = await import(`data:text/javascript;base64,${fs.readFileSync(path.join(STUDIO, "src", "kit", "curves.js")).toString("base64")}`);

const { flags, pos } = args();
if (!flags.box || (!pos[0] && !flags.ours)) {
  console.error("usage: node studio/tools/measure.mjs <study id | video id | file> --box=x,y,w,h [--frames=a-b] [--ink=dark|light|#hex] [--tol=40] [--bg=#hex] [--fit[=mx]] [--code=mx]\n       node studio/tools/measure.mjs --ours=<video-id> --box=... --frames=...");
  process.exit(1);
}
const box = box4(flags.box);
const tol = Number(flags.tol ?? 40);
let source, info, frames, getFrame, studyCuts = [];
if (flags.ours) {
  const id = String(flags.ours);
  const studio = await openStudio();
  const comp = await studio.pick(id, chromiumFor(id));
  info = { width: comp.width, height: comp.height, fps: comp.fps };
  frames = frameList([String(flags.frames ?? "0")], comp.fps, comp.durationInFrames - 1);
  const { files } = await renderOurFrames(id, frames, path.join(WORK, "measure", `ours-${id}`), { studio, hq: Boolean(flags.hq) });
  const byFrame = new Map(frames.map((f, i) => [f, files[i]]));
  getFrame = (f) => decodeFrame(byFrame.get(f), probe(byFrame.get(f)), 0, { crop: clip(box) }).buf;
  source = `ours-${id}`;
} else {
  const file = findVideoFile(pos[0]);
  if (!file) {
    console.error(`Can't find "${pos[0]}": give a study id (work/<id>), a video id with a render in output/, or a file path.`);
    process.exit(1);
  }
  info = probe(file);
  frames = frameList([String(flags.frames ?? "0")], info.fps, info.frames - 1);
  const a = Math.min(...frames), b = Math.max(...frames);
  const { frames: bufs } = decodeRange(file, info, a, b, { crop: clip(box) });
  getFrame = (f) => bufs[f - a];
  source = path.basename(file) === "reference.mp4" ? path.basename(path.dirname(file)) : path.basename(file);
  const studyFile = path.join(path.dirname(file), "study.json");
  if (path.basename(file) === "reference.mp4" && fs.existsSync(studyFile)) studyCuts = JSON.parse(fs.readFileSync(studyFile, "utf8")).cuts ?? [];
}
function clip([x, y, w, h]) {
  const x0 = Math.max(0, Math.min(info.width - 1, x)), y0 = Math.max(0, Math.min(info.height - 1, y));
  return [x0, y0, Math.max(1, Math.min(w, info.width - x0)), Math.max(1, Math.min(h, info.height - y0))];
}
const [bx, by, bw, bh] = clip(box);
const inkMode = String(flags.ink ?? "any");
const inkColour = inkMode.startsWith("#") ? unhex(inkMode) : null;
const fixedBg = flags.bg ? unhex(flags.bg) : null;
const lum = (r, g, b) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
const cheb = (p, q) => Math.max(Math.abs(p[0] - q[0]), Math.abs(p[1] - q[1]), Math.abs(p[2] - q[2]));

const rows = [];
for (const f of frames) {
  const buf = getFrame(f);
  if (!buf) continue;
  // background: the median colour of the box's edge pixels
  let bg = fixedBg;
  if (!bg) {
    const edge = [[], [], []];
    for (let x = 0; x < bw; x++) for (const y of [0, bh - 1]) for (let c = 0; c < 3; c++) edge[c].push(buf[(y * bw + x) * 3 + c]);
    for (let y = 1; y < bh - 1; y++) for (const x of [0, bw - 1]) for (let c = 0; c < 3; c++) edge[c].push(buf[(y * bw + x) * 3 + c]);
    bg = edge.map((v) => v.sort((p, q) => p - q)[v.length >> 1]);
  }
  const full = inkColour ? cheb(bg, inkColour) : null;
  const score = new Float32Array(bw * bh);
  for (let i = 0; i < bw * bh; i++) {
    const p = [buf[i * 3], buf[i * 3 + 1], buf[i * 3 + 2]];
    score[i] = inkMode === "dark" ? Math.max(0, lum(...bg) - lum(...p)) : inkMode === "light" ? Math.max(0, lum(...p) - lum(...bg)) : inkColour ? Math.max(0, full - cheb(p, inkColour)) : cheb(p, bg);
  }
  const ink = [];
  for (let i = 0; i < score.length; i++) if (score[i] > tol) ink.push(i);
  if (!ink.length) {
    rows.push({ f, n: 0, bg: hex(...bg), total: 0 });
    continue;
  }
  const sorted = ink.map((i) => score[i]).sort((p, q) => p - q);
  const solid = inkColour ? full : sorted[Math.floor(sorted.length * 0.98)] || 1;
  let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1, sw = 0, sx = 0, sy = 0, total = 0;
  const col = [0, 0, 0];
  let ncol = 0;
  for (let i = 0; i < score.length; i++) {
    total += score[i];
    if (score[i] <= tol) continue;
    const x = i % bw, y = (i / bw) | 0;
    if (x < x0) x0 = x;
    if (x > x1) x1 = x;
    if (y < y0) y0 = y;
    if (y > y1) y1 = y;
  }
  for (let i = 0; i < score.length; i++) {
    const w = Math.min(1, score[i] / solid);
    if (w < 0.02) continue;
    const x = i % bw, y = (i / bw) | 0;
    sw += w; sx += w * (x + 0.5); sy += w * (y + 0.5);
    if (w >= 0.9) { col[0] += buf[i * 3]; col[1] += buf[i * 3 + 1]; col[2] += buf[i * 3 + 2]; ncol++; }
  }
  rows.push({
    f, n: ink.length, x0: bx + x0, y0: by + y0, x1: bx + x1 + 1, y1: by + y1 + 1, cx: bx + (x0 + x1 + 1) / 2, cy: by + (y0 + y1 + 1) / 2,
    mx: bx + sx / sw, my: by + sy / sw, w: x1 + 1 - x0, h: y1 + 1 - y0, colour: ncol ? hex(col[0] / ncol, col[1] / ncol, col[2] / ncol) : null, bg: hex(...bg), total,
  });
}
const maxTotal = Math.max(...rows.map((r) => r.total), 1e-9);
for (const r of rows) r.amt = r.total / maxTotal;

// ---- print the table
const num = (v, d = 1) => (v === undefined || v === null ? "-" : Number(v).toFixed(d));
console.log(`${source}, box ${bx},${by},${bw},${bh}, ink: ${inkMode}${fixedBg ? `, background ${flags.bg}` : ""}, tol ${tol}`);
console.log("frame     x0     y0     x1     y1      cx      cy      mx      my     w     h  colour   amt   background");
for (const r of rows) {
  if (!r.n) { console.log(`F${String(r.f).padEnd(5)} (no ink in the box)${"".padEnd(56)}${r.bg}`); continue; }
  console.log(`F${String(r.f).padEnd(5)} ${[r.x0, r.y0, r.x1, r.y1].map((v) => String(v).padStart(6)).join(" ")} ${[r.cx, r.cy, r.mx, r.my].map((v) => num(v, 2).padStart(7)).join(" ")} ${String(r.w).padStart(5)} ${String(r.h).padStart(5)}  ${r.colour ?? "-      "}  ${num(r.amt, 2)}  ${r.bg}`);
}
const name = `${source.replace(/[^a-z0-9.-]+/gi, "-")}_F${frames[0]}-${frames[frames.length - 1]}_${bx}-${by}-${bw}x${bh}`;
const jsonOut = path.join(WORK, "measure", `${name}.json`);
fs.mkdirSync(path.dirname(jsonOut), { recursive: true });
fs.writeFileSync(jsonOut, JSON.stringify({ source, box: [bx, by, bw, bh], ink: inkMode, tol, rows: rows.map(({ total, ...r }) => r) }, null, 1));
console.log(`saved ${jsonOut}`);

const COLS = ["mx", "my", "cx", "cy", "x0", "x1", "y0", "y1", "w", "h", "amt"];
const SIZE = new Set(["w", "h", "amt"]); // these are 0 on frames with no ink (the element isn't there, or is fully faded)
const series = (c) => rows.filter((r) => (r.n || SIZE.has(c)) && Number.isFinite(r.n ? r[c] : 0)).map((r) => [r.f, r.n ? r[c] : 0]);
if (flags.code) {
  const c = String(flags.code);
  if (!COLS.includes(c)) { console.error(`--code takes one of: ${COLS.join(" ")}`); process.exit(1); }
  const pts = series(c);
  console.log(`\nconst ${c.toUpperCase()} = track([${pts.map(([f, v]) => `[${f}, ${Number(v.toFixed(2))}]`).join(", ")}]);`);
}
if (flags.fit) {
  let c = flags.fit === true ? null : String(flags.fit);
  if (c && !COLS.includes(c)) { console.error(`--fit takes one of: ${COLS.join(" ")}`); process.exit(1); }
  const cut = studyCuts.find((k) => k > frames[0] && k <= frames[frames.length - 1]);
  if (cut !== undefined) {
    const sides = [[frames[0], cut - 1], [cut, frames[frames.length - 1]]].filter(([p, q]) => q - p >= 3).map(([p, q]) => `--frames=${p}-${q}`);
    console.log(`\nnot fitting: F${frames[0]}-F${frames[frames.length - 1]} crosses the cut at F${cut}, and a move never runs across a cut. Fit inside one scene${sides.length ? `: ${sides.join(" or ")}` : ""}.`);
  } else {
    if (!c) c = ["mx", "my", "w", "h", "amt"].map((k) => { const v = series(k).map((q) => q[1]); return [k, v.length ? Math.max(...v) - Math.min(...v) : 0, k === "amt" ? 50 : 1]; }).sort((p, q) => q[1] * q[2] - p[1] * p[2])[0][0];
    fit(c, series(c));
  }
}

// ---- curve fitting -------------------------------------------------------------------------------------------------
// Every candidate (a curve, its start and end frame) is fitted with its own from and to values (least squares), so a
// move that starts before the element shows, leaves the box, or is still settling on the last frame still gets the
// right numbers. Frames with no ink count as 0 for w, h and amt (it isn't there yet, or has faded out).
function fit(col, pts) {
  if (pts.length < 4) { console.log(`\n--fit needs at least 4 measured frames (have ${pts.length}).`); return; }
  const F = pts.map((q) => q[0]), V = pts.map((q) => q[1]), n = F.length;
  const A0 = frames[0], B0 = frames[frames.length - 1]; // the frames asked for
  const v0 = V[0], v1 = V[n - 1], span = Math.max(...V) - Math.min(...V);
  const unit = col === "amt" ? "" : " px";
  if (span < (col === "amt" ? 0.05 : 0.5)) {
    console.log(`\n${col} hardly changes over F${F[0]}-F${F[n - 1]} (${num(Math.min(...V), 2)} to ${num(Math.max(...V), 2)}): nothing to fit. Give frames from just before the move starts to just after it ends.`);
    return;
  }
  const blind = rows.filter((r) => !r.n).map((r) => r.f);
  if (blind.length && !SIZE.has(col)) {
    console.log(`\nnote  no ink on F${compact(blind)}: the element isn't in the box there, so the ${col} fit uses only the frames where it shows (and lets the move start or end out of sight). If it appears from nothing (a pop, a fade), fit w, h or amt instead: frames with no ink count as 0 there.`);
  }
  const g = new Float64Array(n);
  const solve = () => { // least squares: value = from + (to - from) * g
    let sg = 0, sv = 0, sgg = 0, sgv = 0;
    for (let i = 0; i < n; i++) { sg += g[i]; sv += V[i]; sgg += g[i] * g[i]; sgv += g[i] * V[i]; }
    const vg = sgg - (sg * sg) / n;
    if (vg < 1e-9) return { e: Infinity };
    const B = (sgv - (sg * sv) / n) / vg, A = (sv - B * sg) / n;
    let s2 = 0;
    for (let i = 0; i < n; i++) { const d = A + B * g[i] - V[i]; s2 += d * d; }
    return { e: Math.sqrt(s2 / n), from: A, to: A + B };
  };
  const tryCurve = (fn, s, e) => { for (let i = 0; i < n; i++) g[i] = fn(Math.min(1, Math.max(0, (F[i] - s) / (e - s)))); return solve(); };
  // where the move can start and end: around the first and last frames that differ from the still ends
  const moved = (i) => Math.abs(V[i] - v0) > span * 0.02;
  const resting = (i) => Math.abs(V[i] - v1) <= span * 0.02;
  const iMove = V.findIndex((_, i) => moved(i));
  let iRest = n - 1;
  while (iRest > 0 && resting(iRest - 1)) iRest--;
  const sRange = [A0 - 1, Math.max(A0 - 1, F[Math.max(0, iMove - 1)] + 2)];
  const eRange = [Math.max(sRange[0] + 1, Math.min(B0 + 1, F[iRest] - 2)), B0 + 1];
  const pairs = (sRange[1] - sRange[0]) * (eRange[1] - eRange[0]);
  const step = pairs > 2500 ? 0.5 : 0.25;
  const results = [];
  for (const [nameC, fn] of Object.entries(EASES)) {
    let best = { e: Infinity };
    for (let s = sRange[0]; s <= sRange[1]; s += step) for (let e = Math.max(s + 1, eRange[0]); e <= eRange[1]; e += step) {
      const r = tryCurve(fn, s, e);
      if (r.e < best.e) best = { ...r, s, end: e };
    }
    if (Number.isFinite(best.e)) results.push({ name: nameC, ...best });
  }
  results.sort((p, q) => p.e - q.e);
  // a free bezier, starting from the best named curve's timing
  const top = results[0];
  let bz = { e: Infinity };
  const tryBz = (h, s, e) => { const r = tryCurve(bezier(...h), s, e); if (r.e < bz.e) bz = { ...r, h, s, end: e }; };
  for (let x1 = 0; x1 <= 1.0001; x1 += 0.1) for (let y1 = -0.5; y1 <= 1.5001; y1 += 0.1) for (let x2 = 0; x2 <= 1.0001; x2 += 0.1) for (let y2 = -0.5; y2 <= 1.5001; y2 += 0.1) tryBz([x1, y1, x2, y2], top.s, top.end);
  for (let round = 0; round < 2 && bz.h; round++) {
    const [X1, Y1, X2, Y2] = bz.h, d = round === 0 ? 0.1 : 0.03, st = round === 0 ? 0.025 : 0.01;
    for (let x1 = Math.max(0, X1 - d); x1 <= Math.min(1, X1 + d) + 1e-9; x1 += st) for (let y1 = Y1 - d; y1 <= Y1 + d + 1e-9; y1 += st) for (let x2 = Math.max(0, X2 - d); x2 <= Math.min(1, X2 + d) + 1e-9; x2 += st) for (let y2 = Y2 - d; y2 <= Y2 + d + 1e-9; y2 += st) tryBz([x1, y1, x2, y2], bz.s, bz.end);
    for (let s = bz.s - 0.5; s <= bz.s + 0.5; s += 0.125) for (let e = bz.end - 0.5; e <= bz.end + 0.5; e += 0.125) if (e > s + 1) tryBz(bz.h, s, e);
  }
  // a spring (no end frame: it settles by itself, overshooting when zeta < 1); its resting value is fitted too
  let sp = { e: Infinity };
  for (let s = sRange[0]; s <= sRange[1]; s += 0.25) for (let z = 0.15; z <= 1.0001; z += 0.05) for (let k = 0; k < 40; k++) {
    const w = 0.03 * Math.pow(1.11, k), zz = Math.min(1, z);
    for (let i = 0; i < n; i++) g[i] = springX(F[i] - s, zz, w);
    const r = solve();
    if (r.e < sp.e) sp = { ...r, s, z: zz, w };
  }
  const r2 = (v) => Number(v.toFixed(2));
  console.log(`\n${col} over F${F[0]}-F${F[n - 1]} (measured ${r2(v0)} -> ${r2(v1)}${unit}). Best fits, each with its own from and to (error = average distance from the measured points):`);
  const lines = [];
  for (const r of results.slice(0, 4)) lines.push([r.e, `${r.name.padEnd(11)} F${r2(r.s)} to F${r2(r.end)}`, `ramp(f, ${r2(r.s)}, ${r2(r.end)}, ${r2(r.from)}, ${r2(r.to)}, "${r.name}")`, r]);
  if (bz.h) lines.push([bz.e, `bezier      F${r2(bz.s)} to F${r2(bz.end)}, handles ${bz.h.map(r2).join(", ")}`, `ramp(f, ${r2(bz.s)}, ${r2(bz.end)}, ${r2(bz.from)}, ${r2(bz.to)}, [${bz.h.map(r2).join(", ")}])`, bz]);
  const fpsNow = info.fps;
  lines.push([sp.e, `spring      from F${r2(sp.s)}, zeta ${r2(sp.z)}, w ${Number(sp.w.toFixed(3))} (Remotion spring: stiffness ${Math.round((sp.w * fpsNow) ** 2)}, damping ${r2(2 * sp.z * sp.w * fpsNow)}, mass 1)`, `settle(f, ${r2(sp.s)}, ${r2(sp.from)}, ${r2(sp.to)}, { zeta: ${r2(sp.z)}, w: ${Number(sp.w.toFixed(3))} })`, sp]);
  lines.sort((p, q) => p[0] - q[0]);
  for (const [e, what, code] of lines) console.log(`  ${num(e, 2).padStart(6)}${unit}  ${what}\n          ${code}`);
  const best = lines[0][0];
  const simple = lines.find(([e, what]) => !what.startsWith("bezier") && !what.startsWith("spring") && e <= best + (col === "amt" ? 0.01 : 0.3));
  const use = simple ?? lines[0];
  console.log(`use: ${use[2]}${simple && simple !== lines[0] ? "   (a named curve within 0.3 px of the best: simpler to read)" : ""}`);
  const r = use[3];
  if ((col === "w" || col === "h") && Math.abs(r.to) > 1) console.log(`      as a scale (size / resting size): ${use[2].replace(`${r2(r.from)}, ${r2(r.to)}`, `${r2(r.from / r.to)}, 1`)}`);
  if (col === "amt") console.log("      amt follows the opacity of a fade (or how much of the element is drawn, for a wipe or a reveal)");
  if (best > (col === "amt" ? 0.05 : Math.max(2, span * 0.01))) console.log(`note  no curve fits closely (best ${num(best, 2)}${unit}). The move may have two parts (check the frames), or something else enters the box. Fit each part separately, or use --code=${col} for a measured track().`);
}
function compact(list) { // [3,4,5,9] -> "3-5, F9"
  const out = [];
  for (let i = 0; i < list.length; i++) {
    let j = i;
    while (j + 1 < list.length && list[j + 1] === list[j] + 1) j++;
    out.push(j > i ? `${list[i]}-F${list[j]}` : `${list[i]}`);
    i = j;
  }
  return out.join(", F");
}
