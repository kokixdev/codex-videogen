// The soundtrack of a video: the render lays it under the picture, sample for sample, from frame 0.
//   node studio/tools/sound.mjs <video-id> make [options]     build it (work/sound/<id>.wav) and attach it to the video
//   node studio/tools/sound.mjs <video-id> show               numbers and a picture of the current soundtrack
//   node studio/tools/sound.mjs <video-id> none               no soundtrack (a silent video)
// make options:
//   --bed=original     the reference's own sound (the default when the video has a studied reference)
//   --bed=<file>       a music file instead (the person's own; --music=<file> means the same). --start=<seconds> skips
//                      into it; it fades out over the last second (--fade-out=<seconds>)
//   --bed=none         nothing under the voice
//   --mute=a-b         silence the bed between frames a and b (or 2.1s-3.4s), e.g. the reference's own voice line.
//                      Several spans: --mute=60-110,200-240
//   --duck=-12         instead of silencing, turn the bed down by this many dB in the --mute spans
//   --voice=<file>     a voice-over to lay in (silence before the first word is trimmed). Several: --voice=a.mp3,b.wav
//   --at=<frame|2.4s|auto>  where each voice starts. auto (the default): on the first sound inside the matching
//                      --mute span, so the new line lands where the old one did. Several: --at=62,auto
//   --gain=<dB|auto>   voice level. auto (the default): as loud as the reference's voice was in its span, otherwise
//                      a clear voice-over level. Several: --gain=auto,-2
//   --music-gain=<dB>  turn the bed up or down (default 0)
//   --fade=0.03        the fade at the edges of mute spans, in seconds
//   --keep-lead        keep the silence at the start of voice files
// The result is exactly as long as the video, peaks stay at or under -1.5 dB, and a picture (work/sound/<id>.jpg)
// shows the reference's sound above and the new one below, with the voices in green and the muted spans in red.
import path from "node:path";
import fs from "node:fs";
import {
  PROJECT, WORK, args, clock, decodeAudio, label, loudness, probe, referenceOf, registryEntry, resolveIn, savePicture,
  setRegistryField, toFrame, wavRead, wavWrite,
} from "./_lib.mjs";

const { flags, pos } = args();
const [id, cmd] = pos;
if (!id || !["make", "show", "none"].includes(cmd)) {
  console.error("usage: node studio/tools/sound.mjs <video-id> make [--bed=original|none|<file>] [--mute=a-b] [--duck=-12] [--voice=<file>] [--at=<frame>|auto] [--gain=<dB>|auto]\n       node studio/tools/sound.mjs <video-id> show | none");
  process.exit(1);
}
const entry = registryEntry(id);
if (!entry) {
  console.error(`No video called "${id}" in studio/src/videos.js.`);
  process.exit(1);
}
const fps = entry.fps ?? 30;
const frames = entry.frames ?? Math.round((entry.seconds ?? 10) * fps);
const SR = 48000;
const L = Math.round((frames / fps) * SR);
const out = path.join(WORK, "sound", `${id}.wav`);
const ref = referenceOf(id);
const refWav = ref && fs.existsSync(path.join(path.dirname(ref), "audio.wav")) ? path.join(path.dirname(ref), "audio.wav") : null;
const tmp = path.join(WORK, "sound", "tmp");
const dB = (g) => 20 * Math.log10(Math.max(g, 1e-9));
const fromDb = (d) => 10 ** (d / 20);
const fit = (ch) => ch.map((c) => { const o = new Float32Array(L); o.set(c.subarray(0, L)); return o; });
const stereo = (w) => (w.ch.length === 1 ? [w.ch[0], w.ch[0]] : w.ch.slice(0, 2));
const readAny = (file, name) => { const t = path.join(tmp, `${name}.wav`); decodeAudio(file, t); const w = wavRead(t); fs.rmSync(t, { force: true }); return stereo(w); };
const refCh = refWav ? fit(stereo(wavRead(refWav))) : null;

if (cmd === "none") {
  setRegistryField(id, "sound", null);
  console.log(`"${id}" has no soundtrack now: renders are silent.`);
  process.exit(0);
}
if (cmd === "show") {
  if (!entry.sound) {
    console.log(`"${id}" has no soundtrack yet. Make one: node studio/tools/sound.mjs ${id} make ...`);
    process.exit(0);
  }
  const file = path.resolve(PROJECT, entry.sound);
  const mix = fit(stereo(wavRead(file)));
  report(file, mix, [], []);
  process.exit(0);
}

// ---- make ----------------------------------------------------------------------------------------------------------
const span = (s) => {
  const m = String(s).trim().match(/^(f?[\d.]+s?)-(f?[\d.]+s?)$/i);
  if (!m) throw new Error(`a span is a-b in frames (60-110) or seconds (2s-3.6s), got "${s}"`);
  return [toFrame(m[1], fps), toFrame(m[2], fps)];
};
const list = (v) => (v === undefined || v === true ? [] : String(v).split(",").map((x) => x.trim()).filter(Boolean));
const mutes = list(flags.mute).map(span);
const bedArg = flags.music !== undefined ? String(flags.music) : flags.bed === undefined ? (refCh ? "original" : "none") : String(flags.bed);
let bed;
if (bedArg === "original") {
  if (!refCh) {
    console.error(`"${id}" has no studied reference with sound, so there is no original sound to use. Use --bed=<music file> or --bed=none.`);
    process.exit(1);
  }
  bed = refCh.map((c) => Float32Array.from(c));
} else if (bedArg === "none") bed = [new Float32Array(L), new Float32Array(L)];
else {
  const file = resolveIn(bedArg);
  if (!fs.existsSync(file)) { console.error(`not found: ${file}`); process.exit(1); }
  const skip = Math.round(Number(flags.start ?? 0) * SR);
  const music = readAny(file, "bed");
  bed = music.map((c) => { const o = new Float32Array(L); o.set(c.subarray(skip, skip + L)); return o; });
  const musicLen = Math.max(0, music[0].length - skip);
  if (musicLen < L) console.log(`note  the music is ${(musicLen / SR).toFixed(2)} s from where it starts, the video ${(L / SR).toFixed(2)} s: the end is silent`);
  const fo = Math.round(Number(flags["fade-out"] ?? 1) * SR), end = Math.min(L, musicLen);
  for (const c of bed) for (let i = Math.max(0, end - fo); i < end; i++) c[i] *= 0.5 + 0.5 * Math.cos((Math.PI * (i - (end - fo))) / fo);
}
const musicGain = fromDb(Number(flags["music-gain"] ?? 0));
// the bed's gain over time: 1, down to 0 (or the duck level) inside each mute span, with short cosine fades outside it
const duck = flags.duck !== undefined ? fromDb(Number(flags.duck)) : 0;
const F = Math.max(1, Math.round(Number(flags.fade ?? 0.03) * SR));
const g = new Float32Array(L).fill(1);
for (const [a, b] of mutes) {
  const s0 = Math.round((a / fps) * SR), s1 = Math.min(L, Math.round(((b + 1) / fps) * SR));
  for (let i = Math.max(0, s0 - F); i < Math.min(L, s1 + F); i++) {
    let k = duck;
    if (i < s0) k = duck + (1 - duck) * (0.5 + 0.5 * Math.cos((Math.PI * (i - (s0 - F))) / F));
    else if (i >= s1) k = duck + (1 - duck) * (0.5 - 0.5 * Math.cos((Math.PI * (i - s1)) / F));
    g[i] = Math.min(g[i], k);
  }
}
const mix = bed.map((c) => Float32Array.from(c, (v, i) => v * g[i] * musicGain));

// voices
const rms = (ch, a, b) => { // loudness of the louder parts only (20 ms windows within 30 dB of the loudest)
  const W = Math.round(0.02 * SR), lv = [];
  for (let i = Math.max(0, a); i + W <= Math.min(b, ch[0].length); i += W) { let s = 0; for (const c of ch) for (let j = i; j < i + W; j++) s += c[j] * c[j]; lv.push(s / (W * ch.length)); }
  if (!lv.length) return -120;
  const top = Math.max(...lv);
  const act = lv.filter((v) => v > top * 1e-3);
  return 10 * Math.log10(act.reduce((p, q) => p + q, 0) / act.length + 1e-12);
};
const voices = [];
const vFiles = list(flags.voice), ats = list(flags.at), gains = list(flags.gain);
for (let i = 0; i < vFiles.length; i++) {
  const file = resolveIn(vFiles[i]);
  if (!fs.existsSync(file)) { console.error(`not found: ${file}`); process.exit(1); }
  let v = readAny(file, `voice${i}`);
  let lead = 0;
  if (!flags["keep-lead"]) { // trim the silence before the first word (10 ms windows, 35 dB under the loudest)
    const W = Math.round(0.01 * SR), lv = [];
    for (let k = 0; k + W <= v[0].length; k += W) { let s = 0; for (const c of v) for (let j = k; j < k + W; j++) s += c[j] * c[j]; lv.push(s / (W * v.length)); }
    const top = Math.max(...lv, 1e-12);
    const first = lv.findIndex((x) => x > top * 10 ** (-35 / 10));
    lead = Math.max(0, first - 1) * W;
    v = v.map((c) => c.subarray(lead));
  }
  const sp = mutes[i] ?? mutes[0] ?? null;
  const atArg = ats[i] ?? "auto";
  let at;
  if (atArg !== "auto") at = Math.round((toFrame(atArg, fps) / fps) * SR);
  else if (sp && refCh) { // where the reference's own line starts: the first clear rise inside the span (over music too)
    const s0 = Math.round((sp[0] / fps) * SR), s1 = Math.min(L, Math.round(((sp[1] + 1) / fps) * SR)), W = Math.round(0.01 * SR), lv = [];
    for (let k = s0; k + W <= s1; k += W) { let s = 0; for (const c of refCh) for (let j = k; j < k + W; j++) s += c[j] * c[j]; lv.push(s / (W * 2)); }
    const top = Math.max(...lv, 1e-12);
    const start = [...lv.slice(0, 5)].sort((p, q) => p - q)[2] ?? 0; // the level the span opens with (music, or the line itself)
    const k = lv.findIndex((x) => x > Math.max(start * 10 ** (6 / 10), top * 10 ** (-20 / 10)));
    at = s0 + Math.max(0, k) * W;
  } else at = sp ? Math.round((sp[0] / fps) * SR) : 0;
  const gArg = gains[i] ?? "auto";
  let gain;
  if (gArg !== "auto") gain = Number(gArg);
  else {
    const vr = rms(v, 0, v[0].length);
    const target = sp && refCh ? rms(refCh, Math.round((sp[0] / fps) * SR), Math.round(((sp[1] + 1) / fps) * SR)) : -20;
    gain = Math.max(-20, Math.min(20, (target > -60 ? target : -20) - vr));
  }
  const k = fromDb(gain);
  for (let c = 0; c < 2; c++) for (let j = 0; j < v[c].length && at + j < L; j++) if (at + j >= 0) mix[c][at + j] += v[c][j] * k;
  const len = v[0].length / SR;
  voices.push({ file: path.basename(file), at, len, gain, lead: lead / SR, cut: at + v[0].length > L });
}
// keep the peaks at or under -1.5 dB
let peak = 0;
for (const c of mix) for (let i = 0; i < L; i++) peak = Math.max(peak, Math.abs(c[i]));
const limit = fromDb(-1.5);
let trimmed = 0;
if (peak > limit) {
  trimmed = dB(limit / peak);
  for (const c of mix) for (let i = 0; i < L; i++) c[i] *= limit / peak;
}
wavWrite(out, SR, mix);
fs.rmSync(tmp, { recursive: true, force: true });
setRegistryField(id, "sound", path.relative(PROJECT, out).split(path.sep).join("/"));
console.log(`soundtrack for "${id}": ${(L / SR).toFixed(3)} s (${frames} frames at ${fps} fps)`);
console.log(`  bed: ${bedArg === "original" ? "the reference's own sound" : bedArg === "none" ? "none" : path.basename(bedArg) + (Number(flags.start) ? ` from ${Number(flags.start)} s` : "")}${Number(flags["music-gain"] ?? 0) ? `, ${flags["music-gain"]} dB` : ""}`);
for (const [a, b] of mutes) console.log(`  ${duck ? `turned down ${flags.duck} dB` : "muted"}: F${a}-F${b} (${clock(a / fps)}-${clock((b + 1) / fps)})`);
for (const v of voices) console.log(`  voice ${v.file}: starts F${((v.at / SR) * fps).toFixed(1)} (${clock(v.at / SR)}), ${v.len.toFixed(2)} s long${v.lead > 0.005 ? ` (${v.lead.toFixed(2)} s of silence trimmed off its start)` : ""}, gain ${v.gain >= 0 ? "+" : ""}${v.gain.toFixed(1)} dB${v.cut ? ". NOTE: it runs past the end of the video and is cut off" : ""}`);
if (trimmed) console.log(`  the mix was turned down ${trimmed.toFixed(1)} dB to keep its peaks under -1.5 dB`);
report(out, mix, mutes, voices);
console.log(`attached to "${id}" (sound in src/videos.js): every render of it now has this sound.`);

function report(file, mixCh, spans, vs) {
  const loud = loudness(file);
  let pk = 0;
  for (const c of mixCh) for (let i = 0; i < c.length; i++) pk = Math.max(pk, Math.abs(c[i]));
  console.log(`  loudness ${loud ? `${loud.I.toFixed(1)} LUFS, true peak ${loud.TP.toFixed(1)} dB` : "?"}; sample peak ${dB(pk).toFixed(1)} dB${refCh ? `; the reference: ${(() => { const r = loudness(refWav); return r ? `${r.I.toFixed(1)} LUFS` : "?"; })()}` : ""}`);
  const pic = path.join(WORK, "sound", `${id}.jpg`);
  draw(pic, mixCh, spans, vs);
  console.log(`  picture: ${pic}`);
}
function draw(file, mixCh, spans, vs) {
  const W = 1800, lane = 200, T = 34, gapY = 40, Lm = 50, R = 20, PW = W - Lm - R;
  const lanes = refCh ? 2 : 1, H = T + lanes * lane + (lanes - 1) * gapY + 40;
  const buf = Buffer.alloc(W * H * 3, 24);
  const px = (x, y, c, a = 1) => { if (x < 0 || y < 0 || x >= W || y >= H) return; const o = (y * W + x) * 3; for (let k = 0; k < 3; k++) buf[o + k] = buf[o + k] * (1 - a) + c[k] * a; };
  const X = (s) => Lm + Math.round((s * PW) / L);
  const env = (ch) => { const n = frames, e = new Float32Array(n); for (let k = 0; k < n; k++) { const a = Math.round((k / fps) * SR), b = Math.max(a + 1, Math.round(((k + 1) / fps) * SR)); let s = 0; for (const c of ch) for (let i = a; i < b && i < c.length; i++) s += c[i] * c[i]; e[k] = 10 * Math.log10(s / ((b - a) * ch.length) + 1e-12); } return e; };
  const plot = (e, y0, colour) => {
    for (let k = 0; k < e.length; k++) {
      const h = Math.round(((Math.max(-60, Math.min(0, e[k])) + 60) / 60) * (lane - 10));
      const xa = X((k / fps) * SR), xb = Math.max(xa + 1, X(((k + 1) / fps) * SR));
      for (let x = xa; x < xb; x++) for (let y = y0 + lane - h; y < y0 + lane; y++) px(x, y, colour);
    }
  };
  const lanesY = refCh ? [T, T + lane + gapY] : [T];
  if (refCh) {
    plot(env(refCh), lanesY[0], [90, 170, 255]);
    label(buf, W, H, Lm, lanesY[0] - 26, "REFERENCE", { s: 2 });
  }
  const yNew = lanesY[lanesY.length - 1];
  plot(env(mixCh), yNew, [120, 200, 140]);
  label(buf, W, H, Lm, yNew - 26, "NEW SOUNDTRACK", { s: 2 });
  for (const [a, b] of spans) for (let x = X((a / fps) * SR); x < X(((b + 1) / fps) * SR); x++) for (let y = lanesY[0]; y < lanesY[0] + lane; y++) px(x, y, [235, 50, 50], 0.25);
  for (const v of vs) {
    const xa = X(v.at), xb = X(Math.min(L, v.at + v.len * SR));
    for (let x = xa; x < xb; x++) for (let y = yNew + lane - 6; y < yNew + lane; y++) px(x, y, [60, 220, 90]);
    label(buf, W, H, xa, yNew + lane + 4, "VOICE", { s: 2, bg: [60, 220, 90] });
  }
  const step = frames / fps > 60 ? 5 : 1;
  for (let s = 0; s * fps < frames; s += step) {
    const x = X(s * SR);
    for (const y0 of lanesY) for (let y = y0; y < y0 + lane; y += 3) px(x, y, [80, 80, 80]);
    label(buf, W, H, x - 6, H - 22, `${s}S`, { s: 2, fg: [200, 200, 200], bg: null });
  }
  savePicture(buf, W, H, file);
}
void probe;
