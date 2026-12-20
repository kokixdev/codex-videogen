// Stills: render frames of one of our videos as PNGs plus one labelled contact sheet, to look at before rendering.
//   node studio/tools/stills.mjs <video-id> [frames ...]
// frames: 120, 100-130 (every frame in between), 4s-5s, or several (120 135 150). Without frames: 9 spread over the
// video. --every=N thins out ranges. --hq draws each frame at 4x and shrinks it, exactly like the final render.
// Writes output/stills/<id>/F0120.png ... and output/stills/<id>/sheet.jpg (labelled F120 ..., in the order given).
// Each run replaces that video's previous stills. To see ours next to the reference, use compare.mjs instead.
import path from "node:path";
import fs from "node:fs";
import { OUTPUT, args, chromiumFor, clock, frameList, openStudio, renderOurFrames, sheet } from "./_lib.mjs";

const { flags, pos } = args();
const [id, ...times] = pos;
if (!id) {
  console.error("usage: node studio/tools/stills.mjs <video-id> [frames ...] [--every=N] [--hq]");
  process.exit(1);
}
const studio = await openStudio();
const comp = await studio.pick(id, chromiumFor(id));
const last = comp.durationInFrames - 1;
const frames = times.length ? frameList(times, comp.fps, last, Number(flags.every || 1)) : Array.from({ length: 9 }, (_, i) => Math.round((i * last) / 8));
const dir = path.join(OUTPUT, "stills", id);
fs.rmSync(dir, { recursive: true, force: true });
const { files } = await renderOurFrames(id, frames, dir, { hq: Boolean(flags.hq), studio });
files.forEach((file, i) => console.log(`F${frames[i]}  ${clock(frames[i] / comp.fps)}  ${file}`));
const tall = comp.height > comp.width;
const cols = Math.min(tall ? 6 : 3, frames.length);
const out = sheet(files.map((file, i) => ({ file, label: `F${frames[i]}` })), path.join(dir, "sheet.jpg"), { cols, cell: tall ? 300 : 620 });
console.log(`sheet: ${out}  (${frames.length} frames, ${cols} per row, in the order above)`);
