// Check a render before anyone sees it.
//   node studio/tools/check.mjs <video-id | file.mp4> [--ref | --ref=<study id or file>]
// A video id means its render, output/<id>.mp4 (a draft: give the file, output/drafts/<id>_draft.mp4).
// The file: size, frame rate, length, colour tags (phones show untagged video too saturated), sound level.
// The motion: stretches where nothing moves, seconds with almost no motion, sudden jumps.
// --ref: against the reference it copies (recorded in src/videos.js, or name one): the length, every cut in the same
// frame, how close each second looks, and whether the sound is in sync.
// It measures; it does not watch. Look at the stills and the compare sheets too.
import path from "node:path";
import fs from "node:fs";
import {
  OUTPUT, PROJECT, WORK, args, clock, decodeAudio, findVideoFile, frameDiffs, greyFrames, loudness, motionEvents, probe,
  referenceOf, registryEntry, studyOf, wavRead,
} from "./_lib.mjs";

const { flags, pos } = args();
if (!pos[0]) {
  console.error("usage: node studio/tools/check.mjs <video-id | file.mp4> [--ref | --ref=<study id or file>]");
  process.exit(1);
}
const file = findVideoFile(pos[0], "render");
if (!file) {
  console.error(/[\\/.]/.test(pos[0]) ? `not found: ${pos[0]}` : `Can't find "${pos[0]}": render it first (node studio/tools/render.mjs ${pos[0]}), or give the file's path.`);
  process.exit(1);
}
const id = path.dirname(file) === OUTPUT ? path.basename(file, ".mp4").replace(/_(draft|part)$/, "") : pos[0];
const entry = registryEntry(id);
const info = probe(file);
const fps = info.fps;
const N = info.frames;
const part = /_part\.mp4$/.test(file);
const problems = [];
const ok = (t) => console.log(`ok    ${t}`);
const note = (t) => console.log(`note  ${t}`);
const fix = (t) => { console.log(`FIX   ${t}`); problems.push(t); };

// ---- 1. the file ---------------------------------------------------------------------------------------------------
console.log(path.relative(PROJECT, file));
if (entry?.width && (entry.width !== info.width || entry.height !== info.height)) fix(`size ${info.width} x ${info.height}, but "${id}" is set to ${entry.width} x ${entry.height}`);
else ok(`size ${info.width} x ${info.height}`);
if (entry?.fps && Math.abs(entry.fps - fps) > 0.01) fix(`${fps.toFixed(3)} fps, but "${id}" is set to ${entry.fps} fps`);
const framesWanted = entry?.frames ?? (entry?.seconds ? Math.round(entry.seconds * (entry.fps ?? 30)) : null);
if (framesWanted && !part && framesWanted !== N) fix(`${N} frames, but "${id}" is ${framesWanted} frames long: render it again`);
else ok(`${Number(fps.toFixed(3))} fps, ${N} frames (${(N / fps).toFixed(2)} s)`);
const c = info.colour;
if (c.space === "bt709" && c.primaries === "bt709" && c.transfer === "bt709" && info.pix === "yuv420p") ok("colour tags bt709, yuv420p (plays the same on phones, browsers and editors)");
else fix(`colour tags ${c.space ?? "none"}/${c.primaries ?? "none"}/${c.transfer ?? "none"}, ${info.pix}: some players show this too saturated or won't play it. Render with render.mjs, which tags bt709 and yuv420p.`);
let loud = null;
if (info.audio) {
  loud = loudness(file);
  const level = loud ? `${loud.I.toFixed(1)} LUFS, true peak ${loud.TP.toFixed(1)} dB` : "level unknown";
  if (loud && loud.TP > -0.5) fix(`sound ${level}: it may crackle on some players. Make the soundtrack again with --music-gain=-2 (and a lower --gain for a voice).`);
  else if (loud && loud.I < -30) note(`sound ${level}: very quiet. If that's not on purpose, raise it: sound.mjs ${id} make ... --music-gain=4`);
  else ok(`sound ${info.audio.codec} ${info.audio.rate / 1000} kHz, ${level}`);
} else if (entry?.sound && !part) fix(`no sound, but "${id}" has a soundtrack (${entry.sound}). Render it again with render.mjs (part renders with --frames have no sound).`);
else note("no sound");

// ---- 2. the motion -----------------------------------------------------------------------------------------------
const d = frameDiffs(greyFrames(file, info, 320));
const ours = motionEvents(d);
const refFile = flags.ref ? (flags.ref === true ? referenceOf(id) : findVideoFile(String(flags.ref))) : null;
if (flags.ref && !refFile) {
  console.error(`\nNo reference found for "${id}"${flags.ref === true ? " (no ref in src/videos.js)" : `: ${flags.ref}`}. Name one: --ref=<study id or file>.`);
  process.exit(1);
}
const refInfo = refFile ? probe(refFile) : null;
const refStudy = refFile ? studyOf(refFile) : null;
const refEvents = refFile ? (refStudy?.cuts ? { cuts: refStudy.cuts, jumps: refStudy.jumps, holds: refStudy.holds } : motionEvents(frameDiffs(greyFrames(refFile, refInfo, 320)))) : null;
const heldIn = (holds, a, b) => holds?.some(([x, y]) => x <= a + 2 && y >= b - 2);
const stretches = ours.holds.filter(([a, b]) => b - a + 1 >= Math.round(fps) && a < N - 1.5 * fps);
console.log("");
if (!stretches.length) ok("no still stretches (1 s or more with nothing moving, not counting the last 1.5 s)");
for (const [a, b] of stretches) {
  const t = `${clock(a / fps)}-${clock((b + 1) / fps)} (F${a}-F${b}): nothing moves for ${((b - a + 1) / fps).toFixed(1)} s`;
  if (refEvents && heldIn(refEvents.holds, a, b)) ok(`${t}; the reference holds here too`);
  else note(`${t}. Fine for a deliberate hold; otherwise keep something moving (a slow drift, the next element arriving sooner).`);
}
const quiet = [];
for (let s = 0; s < Math.floor(N / fps - 1.5); s++) {
  const sec = d.slice(Math.round(s * fps) + 1, Math.round((s + 1) * fps)).sort((x, y) => x - y);
  const inStretch = stretches.some(([a, b]) => a <= s * fps && b >= (s + 1) * fps - 1);
  if (sec.length && sec[Math.floor(sec.length / 2)] < 0.1 && !inStretch) quiet.push(s);
}
if (quiet.length) note(`almost no motion in second${quiet.length > 1 ? "s" : ""} ${quiet.map((s) => clock(s).slice(0, -3)).join(", ")} (fine for a calm moment)`);
const refHas = new Set([...(refEvents?.cuts ?? []), ...(refEvents?.jumps ?? [])]);
const sudden = ours.jumps.filter((k) => ![-1, 0, 1].some((e) => refHas.has(k + e)));
if (!sudden.length) ok(refEvents ? "no sudden jumps the reference doesn't have" : "no sudden jumps");
for (const k of sudden.slice(0, 8)) note(`jump at ${clock(k / fps)} (F${k}): something changes in one frame. Meant (a pop, a swap)? Otherwise ease it in: look.mjs ${path.relative(PROJECT, file).split(path.sep).join("/")} ${k - 1}-${k}`);
if (sudden.length > 8) note(`... and ${sudden.length - 8} more jumps`);

// ---- 3. against the reference ------------------------------------------------------------------------------------
if (refFile) {
  console.log(`\nagainst the reference (${path.relative(PROJECT, refFile).split(path.sep).join("/")}):`);
  const RN = refInfo.frames;
  if (Math.abs(refInfo.fps - fps) > 0.01) fix(`frame rate ${fps.toFixed(3)}, the reference ${refInfo.fps.toFixed(3)}: every time will drift. Set fps in src/videos.js to the reference's.`);
  if (!part) {
    if (RN !== N) note(`${N} frames, the reference ${RN} (${N > RN ? "longer" : "shorter"} by ${Math.abs(N - RN)}): fine if that was a change you asked for`);
    else ok(`same length: ${N} frames`);
  }
  // every cut of the reference in the same frame?
  const ourCuts = new Set(ours.cuts), refCuts = new Set(refEvents.cuts);
  const missed = [];
  for (const k of refEvents.cuts) {
    if (k >= N || ourCuts.has(k)) continue;
    let near = null;
    for (let e = 1; e <= 6 && near === null; e++) near = ourCuts.has(k - e) ? -e : ourCuts.has(k + e) ? e : null;
    missed.push([k, near]);
  }
  const extra = ours.cuts.filter((k) => !Array.from({ length: 13 }, (_, i) => i - 6).some((e) => refCuts.has(k + e)));
  if (!missed.length && !extra.length) ok(`every cut in the same frame (${refEvents.cuts.length ? refEvents.cuts.map((k) => `F${k}`).join(" ") : "the reference has no cuts"})`);
  for (const [k, e] of missed) {
    if (e === null) fix(`the reference cuts at F${k} (${clock(k / fps)}); ours has no cut there. Check the scene timing (the Span's from/to) around F${k}.`);
    else fix(`the reference cuts at F${k}, ours at F${k + e}: ${Math.abs(e)} frame${Math.abs(e) > 1 ? "s" : ""} ${e > 0 ? "late" : "early"}. Move that scene boundary (the Span's from/to) to F${k}.`);
  }
  for (const k of extra) note(`ours cuts at F${k} (${clock(k / fps)}), the reference doesn't: meant?`);
  // how close each second looks (grey frames 160 px wide; 0 = the same)
  if (Math.abs(refInfo.width / refInfo.height - info.width / info.height) < 0.01) {
    const a = greyFrames(refFile, refInfo, 160), b = greyFrames(file, info, 160);
    const S = a.w * a.h, n = Math.min(a.n, b.n), per = [];
    for (let s = 0; s * fps < n; s++) {
      let sum = 0, cnt = 0;
      for (let k = Math.round(s * fps); k < Math.min(n, Math.round((s + 1) * fps)); k++) {
        for (let i = 0; i < S; i++) sum += Math.abs(a.raw[k * S + i] - b.raw[k * S + i]);
        cnt += S;
      }
      per.push(cnt ? sum / cnt : 0);
    }
    console.log(`      difference per second (0 = the same, under 6 = close, 15+ = clearly different):\n      ${per.map((v, s) => `${s}s:${v.toFixed(0)}`).join("  ")}`);
    const far = per.map((v, s) => [s, v]).filter(([, v]) => v >= 15);
    if (far.length) note(`clearly different in ${far.map(([s]) => `${s}s`).join(", ")}: expected where the words, logo or product changed; anywhere else, compare those frames: compare.mjs ${id} ${far[0][0]}s-${far[0][0] + 1}s --every=5`);
    else ok("every second looks close to the reference");
  } else note(`a different shape from the reference (${info.width} x ${info.height} against ${refInfo.width} x ${refInfo.height}): no picture comparison`);
  // the sound: in sync with the reference's? (cross-correlate the loudness, 1 ms steps, up to 0.3 s either way)
  const refWav = path.join(path.dirname(refFile), "audio.wav");
  if (info.audio && fs.existsSync(refWav)) {
    const tmp = path.join(WORK, "check", "ours.wav");
    decodeAudio(file, tmp);
    const A = wavRead(refWav), B = wavRead(tmp);
    fs.rmSync(path.dirname(tmp), { recursive: true, force: true });
    const env = (w) => {
      const step = Math.round(w.sr / 1000), n = Math.floor(w.ch[0].length / step), e = new Float32Array(n);
      for (let k = 0; k < n; k++) { let s = 0; for (const ch of w.ch) for (let i = k * step; i < (k + 1) * step; i++) s += ch[i] * ch[i]; e[k] = Math.sqrt(s / (step * w.ch.length)); }
      return e;
    };
    const ea = env(A), eb = env(B), len = Math.min(ea.length, eb.length);
    const mean = (e) => { let s = 0; for (let i = 0; i < len; i++) s += e[i]; return s / len; };
    const ma = mean(ea), mb = mean(eb);
    let best = { lag: 0, r: -2 };
    for (let lag = -300; lag <= 300; lag++) {
      let sab = 0, saa = 0, sbb = 0;
      for (let i = Math.max(0, -lag); i < Math.min(len, len - lag); i++) { const x = ea[i] - ma, y = eb[i + lag] - mb; sab += x * y; saa += x * x; sbb += y * y; }
      const r = sab / Math.sqrt(saa * sbb + 1e-20);
      if (r > best.r) best = { lag, r };
    }
    if (best.r < 0.4) note("the sound is too different from the reference's to line up (a new soundtrack?): listen to its timing");
    else if (Math.abs(best.lag) <= Math.round(1000 / fps / 2)) ok(`sound in sync with the reference (${best.lag} ms)`);
    else fix(`the sound is ${Math.abs(best.lag)} ms (${((Math.abs(best.lag) * fps) / 1000).toFixed(1)} frames) ${best.lag > 0 ? "late" : "early"} against the reference. Make the soundtrack again (sound.mjs ${id} make ...) and render again.`);
    const refLoud = refStudy?.sound?.lufs ?? loudness(refWav)?.I;
    if (loud && refLoud != null && Math.abs(loud.I - refLoud) > 3) note(`loudness ${loud.I.toFixed(1)} LUFS, the reference ${Number(refLoud).toFixed(1)}: ${loud.I < refLoud ? "quieter" : "louder"} by ${Math.abs(loud.I - refLoud).toFixed(1)}`);
  } else if (fs.existsSync(refWav) && !info.audio && !part) note("the reference has sound, this render has none");
}

console.log(problems.length ? `\n${problems.length} thing${problems.length > 1 ? "s" : ""} to fix (the FIX lines). Notes are worth a look but may be fine.` : "\nnothing to fix. Notes (if any) are worth a look but may be fine. Now look at the stills and the compare sheets.");
