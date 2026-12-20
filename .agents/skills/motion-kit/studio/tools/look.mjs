// Look closer at frames of any video: the reference, a render, or any file.
//   node studio/tools/look.mjs <study id | video id | file> <frames ...> [--every=N] [--crop=x,y,w,h] [--zoom=Z] [--grid]
// frames: 120, 100-130 (every frame in between), 4s-5s, or several. One frame gives one big picture; several give a
// labelled sheet. A study id means work/<id>/reference.mp4; a video id means its render output/<id>.mp4.
// --crop cuts out a box (pixels of the video); --zoom enlarges it with sharp square pixels (good for reading edges);
// --grid draws coordinates (every 100 px, finer when zoomed) to read positions off before measuring them.
// Writes work/look/<name>.jpg and prints its path.
import path from "node:path";
import fs from "node:fs";
import { WORK, args, box4, decodeFrame, findVideoFile, frameList, label, probe, savePicture, sheet, tint } from "./_lib.mjs";

const { flags, pos } = args();
if (pos.length < 1) {
  console.error("usage: node studio/tools/look.mjs <study id | video id | file> <frames ...> [--every=N] [--crop=x,y,w,h] [--zoom=Z] [--grid]");
  process.exit(1);
}
const file = findVideoFile(pos[0]);
if (!file) {
  console.error(`Can't find "${pos[0]}": give a study id (work/<id>), a video id with a render in output/, or a file path.`);
  process.exit(1);
}
const info = probe(file);
const last = info.frames - 1;
const frames = frameList(pos.length > 1 ? pos.slice(1) : ["0"], info.fps, last, Number(flags.every || 1));
let crop = flags.crop ? box4(flags.crop) : null;
if (crop) {
  const x = Math.max(0, Math.min(info.width - 2, crop[0])), y = Math.max(0, Math.min(info.height - 2, crop[1]));
  crop = [x, y, Math.min(crop[2], info.width - x), Math.min(crop[3], info.height - y)];
}
const area = crop ?? [0, 0, info.width, info.height];
const single = frames.length === 1;
// zoom: as asked, or (for a crop) enough to make it about 1400 px wide on its own, 640 px in a sheet
const zoom = Number(flags.zoom || (crop ? Math.max(1, Math.min(16, Math.floor((single ? 1400 : 640) / area[2]))) : 1));
const base = path.basename(path.dirname(file)) === "work" || file.endsWith("reference.mp4") ? path.basename(path.dirname(file)) : path.basename(file, path.extname(file));
const name = `${base}_F${frames[0]}${frames.length > 1 ? `-${frames[frames.length - 1]}` : ""}${crop ? `_${crop.join("-")}` : ""}${zoom !== 1 ? `_x${zoom}` : ""}${flags.grid ? "_grid" : ""}`;
const out = path.join(WORK, "look", `${name}.jpg`);

const pics = frames.map((f) => {
  const pic = decodeFrame(file, info, f, { crop, zoom });
  if (flags.grid) drawGrid(pic);
  return { ...pic, f };
});
if (single) {
  const p = pics[0];
  label(p.buf, p.w, p.h, 0, 0, `F${p.f}`, { s: 3 });
  savePicture(p.buf, p.w, p.h, out);
} else {
  const aspect = pics[0].w / pics[0].h;
  const cols = Math.min(frames.length, aspect >= 1.3 ? 3 : aspect >= 0.8 ? 4 : 6);
  const cell = aspect >= 1.3 ? 620 : aspect >= 0.8 ? 460 : 300;
  sheet(pics.map((p) => ({ buf: p.buf, w: p.w, h: p.h, label: `F${p.f}` })), out, { cols, cell });
}
console.log(`${path.basename(file)}: ${frames.length} frame${single ? "" : "s"} (${frames[0]}${single ? "" : `-${frames[frames.length - 1]}`})${crop ? `, box ${crop.join(",")}` : ""}${zoom !== 1 ? `, zoom ${zoom}x` : ""}`);
console.log(out);

// grid lines in the video's own pixel coordinates (so a reading off the picture is a position in the video)
function drawGrid(pic) {
  const step = zoom >= 8 ? 10 : zoom >= 4 ? 20 : zoom >= 2 ? 50 : 100;
  const [ax, ay, aw, ah] = area;
  const toX = (vx) => Math.round((vx - ax) * zoom), toY = (vy) => Math.round((vy - ay) * zoom);
  const C = [255, 0, 200];
  for (let vx = Math.ceil(ax / step) * step; vx < ax + aw; vx += step) {
    const x = toX(vx);
    for (let y = 0; y < pic.h; y++) tint(pic.buf, pic.w, x, y, C, (vx / step) % 5 === 0 ? 0.75 : 0.4);
    label(pic.buf, pic.w, pic.h, x + 2, 2, String(vx), { s: 2, fg: [255, 255, 255], bg: [150, 0, 120] });
  }
  for (let vy = Math.ceil(ay / step) * step; vy < ay + ah; vy += step) {
    const y = toY(vy);
    for (let x = 0; x < pic.w; x++) tint(pic.buf, pic.w, x, y, C, (vy / step) % 5 === 0 ? 0.75 : 0.4);
    label(pic.buf, pic.w, pic.h, 2, y + 2, String(vy), { s: 2, fg: [255, 255, 255], bg: [150, 0, 120] });
  }
}
