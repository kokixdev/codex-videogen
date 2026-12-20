// Start a new video (or the next version of one) and register it in src/videos.js.
//   node studio/tools/new-video.mjs <name> --like=<reference>       a replica: the reference's exact size, frame rate
//        and length, one block per scene (from its study), and the reference recorded for compare.mjs / check.mjs.
//        <reference>: a study id (work/<id>/reference.mp4) or a video file.
//   node studio/tools/new-video.mjs <name>-v2 --from=<name>         a copy of an existing video to change (keeps the
//        old one, its reference and its sound)
//   node studio/tools/new-video.mjs <name> [--format=wide|vertical|square] [--seconds=20]    an empty video
//   add --3d for a video with 3D objects (sets gl in src/videos.js)
// name -> id: lower case, letters/digits/hyphens ("Spring Launch" -> spring-launch). The code goes in
// src/videos/<id>/Video.jsx; render with  node studio/tools/render.mjs <id>.
import path from "node:path";
import fs from "node:fs";
import { PROJECT, REGISTRY, STUDIO, WORK, args, clock, findVideoFile, probe, studyOf } from "./_lib.mjs";

const { flags, pos } = args();
if (!pos[0]) {
  console.error("usage: node studio/tools/new-video.mjs <name> [--like=<study id or file>] [--from=<id>] [--format=wide|vertical|square] [--seconds=20] [--3d]");
  process.exit(1);
}
const id = pos[0].toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
let reg = fs.readFileSync(REGISTRY, "utf8");
if (reg.includes(`id: "${id}"`)) {
  console.error(`There is already a video called "${id}". Pick another name (for a new version: ${id}-v2).`);
  process.exit(1);
}
if (fs.existsSync(path.join(WORK, id, "reference.mp4"))) {
  console.error(`"${id}" is the name of a study (work/${id}). Give the video its own name, for example my-${id}.`);
  process.exit(1);
}
const dir = path.join(STUDIO, "src", "videos", id);
if (fs.existsSync(dir)) {
  console.error(`The folder ${dir} already exists. Pick another name.`);
  process.exit(1);
}
const name = "V_" + id.replace(/-(\w)/g, (_, c) => c.toUpperCase()).replace(/^\w/, (c) => c.toUpperCase()).replace(/-/g, "");
const settingsFile = path.join(STUDIO, "settings.json");
const gl3d = fs.existsSync(settingsFile) ? JSON.parse(fs.readFileSync(settingsFile, "utf8")).gl ?? "angle" : "angle";
const rel = (p) => path.relative(PROJECT, p).split(path.sep).join("/");
let entry, note;

if (flags.from) {
  const line = reg.split("\n").find((l) => l.includes(`id: "${flags.from}"`));
  if (!line) {
    console.error(`No video called "${flags.from}" in src/videos.js.`);
    process.exit(1);
  }
  const comp = line.match(/component: (\w+)/)[1];
  const imp = reg.split("\n").find((l) => new RegExp(`^import ${comp} from`).test(l));
  const srcDir = path.join(STUDIO, "src", path.dirname(imp.match(/from "\.\/(.+)"/)[1]));
  fs.cpSync(srcDir, dir, { recursive: true });
  entry = line.trim().replace(`id: "${flags.from}"`, `id: "${id}"`).replace(`component: ${comp}`, `component: ${name}`);
  if (flags["3d"] && !/\bgl: /.test(entry)) entry = entry.replace(/\s*\},\s*$/, `, gl: "${gl3d}" },`);
  note = `a copy of ${flags.from} (same size, length, reference and sound)`;
} else if (flags.like) {
  const file = findVideoFile(String(flags.like));
  if (!file) {
    console.error(`Can't find the reference "${flags.like}". Give a study id (study.mjs made work/<id>/reference.mp4) or a video file.`);
    process.exit(1);
  }
  const info = probe(file);
  const study = studyOf(file);
  const fps = Math.round((study?.fps ?? info.fps) * 1000) / 1000;
  const frames = study?.frames ?? info.frames;
  const [w, h] = [study?.width ?? info.width, study?.height ?? info.height];
  const scenes = study?.scenes?.length ? study.scenes : [{ from: 0, to: frames - 1, bg: "#FFFFFF" }];
  const studyDir = rel(path.dirname(file));
  const T = (f) => clock(f / fps);
  const code = `// ${id}: a replica of ${rel(file)} (${w} x ${h}, ${fps} fps, ${frames} frames = ${(frames / fps).toFixed(2)} s).
// Times are FRAME NUMBERS of the reference (the F numbers on its sheets in ${studyDir}/sheets), positions are
// pixels of the ${w} x ${h} frame (measure them on the reference: node studio/tools/measure.mjs ...).
// Build one scene at a time from ${studyDir}/BREAKDOWN.md and compare after each change:
//   node studio/tools/compare.mjs ${id} <frames>
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FONT } from "../../kit/index.js";
import { Span, ramp, keys, track } from "../../kit/replica.js";

export default function Video() {
  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
${scenes.map((s, i) => `      <Span from={${s.from}} to={${s.to}}><Scene${i + 1} /></Span>`).join("\n")}
    </AbsoluteFill>
  );
}
${scenes.map((s, i) => `
// Scene ${i + 1}: F${s.from}-F${s.to} (${T(s.from)} to ${T(s.to + 1)})
function Scene${i + 1}() {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "${s.bg ?? "#FFFFFF"}" }}>
      <ToBuild n={${i + 1}} from={${s.from}} to={${s.to}} />
    </AbsoluteFill>
  );
}`).join("\n")}

// A grey note on a scene that is not built yet: delete it when the scene is done.
function ToBuild({ n, from, to }) {
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", fontSize: ${Math.round(Math.min(w, h) / 27)}, color: "rgba(128,128,128,0.85)" }}>
      Scene {n}: F{from}-F{to}, not built yet
    </AbsoluteFill>
  );
}
`;
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "Video.jsx"), code);
  const parts = [`id: "${id}"`, `component: ${name}`, `frames: ${frames}`, `fps: ${fps}`, `width: ${w}`, `height: ${h}`, `ref: "${rel(file)}"`];
  if (flags["3d"]) parts.push(`gl: "${gl3d}"`);
  entry = `{ ${parts.join(", ")} },`;
  note = `a replica of ${rel(file)}: ${w} x ${h}, ${fps} fps, ${frames} frames, ${scenes.length} scene${scenes.length > 1 ? "s" : ""}${study ? "" : " (no study found next to it: run study.mjs first for the scenes)"}`;
} else {
  const FORMATS = { wide: [1920, 1080], vertical: [1080, 1920], square: [1080, 1080] };
  const format = flags.format || "wide";
  if (!FORMATS[format]) {
    console.error(`format must be wide, vertical or square (got ${format})`);
    process.exit(1);
  }
  const seconds = Number(flags.seconds || 20);
  fs.mkdirSync(dir, { recursive: true });
  fs.copyFileSync(path.join(STUDIO, "tools", "blank-video.jsx"), path.join(dir, "Video.jsx"));
  const [w, h] = FORMATS[format];
  entry = `{ id: "${id}", component: ${name}, frames: ${Math.round(seconds * 30)}, fps: 30, width: ${w}, height: ${h}${flags["3d"] ? `, gl: "${gl3d}"` : ""} },`;
  note = `an empty ${format} video, ${seconds} s`;
}
reg = reg.replace("// @imports-end", `import ${name} from "./videos/${id}/Video.jsx";\n// @imports-end`);
reg = reg.replace("  // @videos-end", `  ${entry}\n  // @videos-end`);
fs.writeFileSync(REGISTRY, reg);
console.log(`new video "${id}": ${note}`);
console.log(`code: ${path.join(dir, "Video.jsx")}`);
console.log(`next: ${/\bref: "/.test(entry) ? `node studio/tools/compare.mjs ${id}    ` : ""}stills: node studio/tools/stills.mjs ${id}    render: node studio/tools/render.mjs ${id} --draft`);
