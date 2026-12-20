// Render a video to MP4 (H.264, with its soundtrack if it has one) in the output folder.
//   node studio/tools/render.mjs <video-id>              final quality -> output/<id>.mp4
//   node studio/tools/render.mjs <video-id> --draft      quick check   -> output/drafts/<id>_draft.mp4 (about 4-10x faster)
//   options: --frames=0-89 (a part only, no sound), --overwrite (replace a final file nobody has received yet)
// Final quality renders every frame at 4x the size and shrinks it back. Why: browsers place text and edges on whole
// pixels, so slow moves (a drift, a gentle zoom, a settle) step 1 px at a time and look choppy. At 4x the steps are a
// quarter pixel and the motion reads smooth. It takes several times longer than a draft: run it in the background.
// The sound: the soundtrack sound.mjs made (the "sound" field in src/videos.js) is laid under the picture exactly,
// sample for sample, from frame 0.
import path from "node:path";
import fs from "node:fs";
import { OUTPUT, PROJECT, args, chromiumFor, cores, ff, openStudio, probe, registryEntry } from "./_lib.mjs";

const { flags, pos } = args();
const id = pos[0];
if (!id) {
  console.error("usage: node studio/tools/render.mjs <video-id> [--draft] [--frames=a-b] [--overwrite]");
  process.exit(1);
}
const draft = Boolean(flags.draft);
fs.mkdirSync(OUTPUT, { recursive: true });
const out = draft || flags.frames ? path.join(OUTPUT, "drafts", `${id}_${draft ? "draft" : "part"}.mp4`) : path.join(OUTPUT, `${id}.mp4`);
fs.mkdirSync(path.dirname(out), { recursive: true });
if (!draft && !flags.frames && fs.existsSync(out) && !flags.overwrite) {
  console.error(`${out} already exists. Make a new version (node studio/tools/new-video.mjs ${id}-v2 --from=${id}), or pass --overwrite if this file hasn't been given to anyone yet.`);
  process.exit(1);
}
const entry = registryEntry(id);
const sound = !flags.frames && entry?.sound ? path.resolve(PROJECT, entry.sound) : null;
if (sound && !fs.existsSync(sound)) {
  console.error(`The soundtrack ${sound} is missing. Make it again (node studio/tools/sound.mjs ${id} make ...) or remove it (node studio/tools/sound.mjs ${id} none).`);
  process.exit(1);
}
const { serveUrl, pick } = await openStudio();
const chromiumOptions = chromiumFor(id, flags);
const comp = await pick(id, chromiumOptions);
const { renderMedia } = await import("@remotion/renderer");
const scale = draft ? 1 : 4;
const down = `scale=${comp.width}:${comp.height}:flags=area`;
const picture = sound ? out.replace(/\.mp4$/, ".picture.mp4") : out;
const t0 = Date.now();
let lastStep = -1;
try {
await renderMedia({
  composition: comp, serveUrl, codec: "h264", outputLocation: picture, inputProps: {}, overwrite: true, chromiumOptions,
  scale, crf: draft ? 22 : 16, colorSpace: "bt709", imageFormat: draft ? "jpeg" : "png", concurrency: cores(),
  muted: Boolean(sound),
  frameRange: flags.frames ? flags.frames.split("-").map(Number) : null,
  // shrink the 4x frames back to the video's size with an area filter (a clean average of each 4x4 block)
  ffmpegOverride: ({ args: a0 }) => {
    if (scale === 1) return a0;
    const a = [...a0];
    const ci = a.indexOf("-c:v");
    if (ci < 0 || a[ci + 1] === "copy") return a;
    const vi = a.indexOf("-vf");
    if (vi >= 0) a[vi + 1] = `${down},${a[vi + 1]}`;
    else a.splice(ci, 0, "-vf", down);
    return a;
  },
  onProgress: ({ progress }) => {
    const step = Math.floor(progress * 10);
    if (step !== lastStep) {
      lastStep = step;
      console.log(`${Math.round(progress * 100)}%  ${((Date.now() - t0) / 1000).toFixed(0)} s`);
    }
  },
});
} catch (e) {
  console.error(`The render stopped${e.frame !== undefined && e.frame !== null ? ` at frame ${e.frame}` : ""}: ${String(e.message).split("\n")[0]}`);
  console.error(`Fix that in the video's code (studio/src/videos/...), then render again. To see the frame: node studio/tools/stills.mjs ${id} ${e.frame ?? 0}`);
  process.exit(1);
}
if (sound) {
  const seconds = (comp.durationInFrames / comp.fps).toFixed(6);
  const r = ff("ffmpeg", ["-v", "error", "-y", "-i", picture, "-i", sound, "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy", "-c:a", "aac", "-b:a", "320k", "-ar", "48000", "-t", seconds, "-movflags", "+faststart", out]);
  if (r.status !== 0) {
    console.error(`could not add the sound: ${String(r.stderr).slice(0, 400)}`);
    process.exit(1);
  }
  fs.rmSync(picture, { force: true });
}
const got = probe(out);
const want = flags.frames ? null : comp.durationInFrames;
console.log(`done: ${out}  (${comp.width}x${comp.height}, ${comp.fps} fps, ${got.frames} frames = ${(got.frames / comp.fps).toFixed(2)} s, sound: ${got.audio ? (sound ? path.basename(sound) : "from the video") : "none"}, ${((Date.now() - t0) / 1000).toFixed(0)} s to render)`);
if (want && got.frames !== want) console.log(`note  expected ${want} frames, the file has ${got.frames}`);
console.log(`next: node studio/tools/check.mjs ${draft ? `"${out}"` : id}${entry?.ref ? " --ref" : ""}`);
