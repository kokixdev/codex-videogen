import { execFileSync, spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { createReadStream } from "node:fs";
import { mkdir, readFile, readdir, rename, rm, rmdir, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { chromium } from "playwright";

import { writeDemoWav } from "./foley.mjs";
import { plan, validatePlan } from "./timeline.mjs";
import { measureLoudness, verifyMedia } from "./verify.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const ffmpeg = process.env.FFMPEG ?? "ffmpeg";
const ffprobe = process.env.FFPROBE ?? "ffprobe";
const localOrigin = "http://render.invalid";
const modules = resolve(here, "node_modules/three/build");
const localFiles = {
  "/": [join(here, "index.html"), "text/html"],
  "/scene.mjs": [join(here, "scene.mjs"), "text/javascript"],
  "/timeline.mjs": [join(here, "timeline.mjs"), "text/javascript"],
  "/three.module.js": [join(modules, "three.module.js"), "text/javascript"],
  "/three.core.js": [join(modules, "three.core.js"), "text/javascript"],
};

async function readJSON(path) {
  try { return JSON.parse(await readFile(path, "utf8")); }
  catch (error) {
    if (error.code === "ENOENT") return null;
    if (error instanceof SyntaxError) throw new SyntaxError(`Invalid render manifest: ${path}`);
    throw error;
  }
}

async function jsonAtomic(path, data) {
  await writeFile(path + ".part", JSON.stringify(data, null, 2) + "\n");
  await rename(path + ".part", path);
}

async function sha256(path) {
  const sum = createHash("sha256");
  for await (const block of createReadStream(path)) sum.update(block);
  return sum.digest("hex");
}

async function loadBundle() {
  const files = await Promise.all(Object.entries(localFiles).map(async ([route, [path, contentType]]) => [
    route, { body: await readFile(path), contentType },
  ]));
  return Object.fromEntries(files);
}

export async function fingerprintFor(config, bundle) {
  const result = createHash("sha256").update(JSON.stringify(config));
  for (const route of Object.keys(bundle).sort()) {
    const { body, contentType } = bundle[route];
    result.update(JSON.stringify([route, contentType, createHash("sha256").update(body).digest("hex")]));
  }
  for (const file of ["foley.mjs", "render.mjs", "verify.mjs", "package-lock.json"]) {
    result.update(file).update(await sha256(join(here, file)));
  }
  return result.digest("hex");
}

const versionLine = executable => execFileSync(executable, ["-version"], { encoding: "utf8" }).split("\n")[0];

function parseIntInRange(value, name, min, max) {
  if (!/^\d+$/.test(value) || !Number.isSafeInteger(Number(value)) || Number(value) < min || Number(value) > max) {
    throw new Error(`--${name} must be an integer between ${min} and ${max}.`);
  }
  return Number(value);
}

async function startPage(browser, width, height, bundle) {
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, serviceWorkers: "block" });
  const failures = [];
  await context.route("**/*", async route => {
    const url = new URL(route.request().url());
    const local = url.origin === localOrigin && route.request().method() === "GET" && !url.search &&
      Object.hasOwn(bundle, url.pathname);
    if (!local) {
      if (url.origin !== localOrigin || url.pathname !== "/favicon.ico") failures.push("Unexpected render asset request.");
      return route.abort();
    }
    await route.fulfill(bundle[url.pathname]);
  });
  const page = await context.newPage();
  page.on("pageerror", error => failures.push(error.message));
  await page.goto(localOrigin, { waitUntil: "load" });
  if (failures.length) throw new Error(failures.join("; "));
  const proof = await page.evaluate(() => globalThis.rendererProof);
  if (!proof?.webgl2) throw new Error("Three.js did not initialize a real WebGL2 context.");
  const frame = async n => {
    await page.evaluate(n => globalThis.renderFrame(n), n);
    const image = await page.screenshot({ animations: "disabled", type: "png", timeout: 30000 });
    if (failures.length) throw new Error(failures.join("; "));
    return image;
  };
  const replayFrame = plan.cues.at(-1)?.frame ?? Math.floor(plan.frameCount / 2);
  const before = await frame(replayFrame);
  await frame(replayFrame === 0 ? plan.frameCount - 1 : 0);
  if (!before.equals(await frame(replayFrame))) {
    throw new Error("WebGL replay is not deterministic when seeking out of order.");
  }
  console.log(`WebGL2 browser ${browser.version()}; out-of-order frame replay is pixel-identical.`);
  return frame;
}

async function renderChunk(frame, range, path, config) {
  const stage = path.replace(/\.mp4$/, ".part.mp4");
  const process = spawn(ffmpeg, ["-hide_banner", "-nostdin", "-loglevel", "error", "-y",
    "-f", "image2pipe", "-framerate", String(plan.fps), "-c:v", "png", "-i", "pipe:0",
    "-an", "-filter_threads", "1", "-vf", "scale=out_color_matrix=bt709", "-c:v", "libx264",
    "-threads", "2", "-preset", "fast", "-crf", "17", "-pix_fmt", "yuv420p", "-bf", "0",
    "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
    "-video_track_timescale", "60000", "-movie_timescale", "60000", stage],
  { stdio: ["pipe", "ignore", "pipe"] });
  let errors = "";
  process.stderr.on("data", data => { errors = (errors + data).slice(-16384); });
  process.stdin.on("error", () => {}); // The write callback and process status surface it.
  const done = new Promise((pass, fail) => {
    process.once("error", fail);
    process.once("close", (code, signal) => code === 0 ? pass() : fail(new Error(`Encode failed (${code ?? signal}): ${errors}`)));
  });
  void done.catch(() => {});
  try {
    for (let n = range.start; n < range.end; n++) {
      const png = await frame(n);
      await new Promise((pass, fail) => process.stdin.write(png, error => error ? fail(error) : pass()));
    }
    process.stdin.end();
    await done;
    verifyMedia(stage, { ...config, frames: range.end - range.start, audio: false });
    const sha = await sha256(stage);
    await rename(stage, path);
    return sha;
  } catch (error) {
    process.kill();
    await done.catch(() => {});
    await rm(stage, { force: true });
    throw error;
  }
}

async function readyChunk(path, range, fingerprint, config) {
  try {
    const manifest = await readJSON(path + ".json");
    if (manifest?.fingerprint !== fingerprint || manifest.start !== range.start || manifest.end !== range.end) return false;
    if (await sha256(path) !== manifest.sha256) return false;
    verifyMedia(path, { ...config, frames: range.end - range.start, audio: false, fullDecode: false });
    return true;
  } catch (error) {
    // Missing, partial, or altered outputs are rerendered, not silently reused.
    if (error.code === "EACCES" || error.code === "EPERM") throw error;
    return false;
  }
}

async function assemble(out, ranges, config, fingerprint) {
  const list = join(out, "concat.txt"), wav = join(out, "synth.wav");
  const pending = join(out, "motion-study.part.mp4"), video = join(out, "motion-study.mp4");
  const count = plan.frameCount * 48000 / plan.fps;
  const frameTicks = 60000 / plan.fps;
  await writeFile(list, ranges.map(range => `file 'chunks/${range.file}'`).join("\n") + "\n");
  writeDemoWav(wav);
  try {
    execFileSync(ffmpeg, ["-hide_banner", "-nostdin", "-loglevel", "error", "-y", "-f", "concat", "-safe", "1",
      "-i", list, "-i", wav, "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k",
      "-af", `loudnorm=I=-18:TP=-1.5:LRA=9,aresample=48000,apad,atrim=end_sample=${count},asetpts=N/SR/TB`,
      "-bsf:v", `setts=pts=N*${frameTicks}:dts=N*${frameTicks}:duration=${frameTicks}:time_base=1/60000`,
      "-video_track_timescale", "60000", "-movie_timescale", "60000", "-movflags", "+faststart", pending],
    { stdio: ["ignore", "ignore", "pipe"] });
    const report = { ...verifyMedia(pending, { ...config, frames: plan.frameCount }), ...measureLoudness(pending) };
    if (Math.abs(report.integratedLUFS - (-18)) > 2 || report.truePeakDbTP > -1) {
      throw new Error(`Synthetic mix outside audition guardrail: ${JSON.stringify(report)}`);
    }
    const sha = await sha256(pending);
    await rename(pending, video);
    await jsonAtomic(join(out, "verification.json"), { fingerprint, sha256: sha, ...report });
    console.log(JSON.stringify(report, null, 2));
  } finally {
    await rm(pending, { force: true });
    await rm(wav, { force: true });
  }
}

async function main() {
  const { values } = parseArgs({ options: {
    out: { type: "string" }, width: { type: "string", default: "360" },
    chunk: { type: "string", default: "60" }, "max-new-chunks": { type: "string" },
    gpu: { type: "boolean" }, help: { type: "boolean" },
  } });
  if (values.help) {
    console.log("Usage: npm run render -- --out <fresh-ignored-dir> [--width 360] [--chunk 60] [--max-new-chunks N] [--gpu]");
    return;
  }
  if (!values.out) throw new Error("Choose an ignored output directory with --out.");
  validatePlan();
  const width = parseIntInRange(values.width, "width", 180, 1080);
  if (width % 18) throw new Error("--width must be a multiple of 18 for an even-sized 9:16 image.");
  const height = width / 9 * 16;
  const chunk = parseIntInRange(values.chunk, "chunk", 1, Math.min(600, plan.frameCount));
  const maxNew = values["max-new-chunks"] === undefined ? Infinity
    : parseIntInRange(values["max-new-chunks"], "max-new-chunks", 1, plan.frameCount);
  const out = resolve(values.out);
  const ffmpegVersion = versionLine(ffmpeg);
  const ffprobeVersion = versionLine(ffprobe);
  const executablePath = process.env.CHROMIUM_EXECUTABLE
    ? resolve(process.env.CHROMIUM_EXECUTABLE) : undefined;
  const engineArgs = values.gpu ? [] : ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--disable-dev-shm-usage"];
  await mkdir(out, { recursive: true });
  const lock = join(out, ".render-lock");
  // Fail on a concurrent render, rather than corrupt its manifests or staged outputs.
  await mkdir(lock).catch(error => {
    if (error.code === "EEXIST") throw new Error("This output is already locked by a render. Use another --out.");
    throw error;
  });
  let browser;
  try {
    const runPath = join(out, "run.json");
    const run = await readJSON(runPath);
    if (!run && (await readdir(out)).some(name => name !== ".render-lock")) {
      throw new Error("Output directory is not empty and has no render manifest. Choose a fresh --out.");
    }
    const bundle = await loadBundle();
    browser = await chromium.launch({ executablePath, args: engineArgs, headless: true });
    const config = { width, height, fps: plan.fps, chunk, browser: browser.version(),
      renderer: values.gpu ? "gpu" : "swiftshader", ffmpegVersion, ffprobeVersion,
      node: process.version, platform: `${process.platform}-${process.arch}` };
    const fingerprint = await fingerprintFor(config, bundle);
    if (run && run.fingerprint !== fingerprint) {
      throw new Error("Output contains a different source/runtime/options fingerprint. Choose a new --out.");
    }
    if (!run) await jsonAtomic(runPath, { fingerprint, ...config });
    await mkdir(join(out, "chunks"), { recursive: true });
    const ranges = [];
    for (let start = 0; start < plan.frameCount; start += chunk) {
      const end = Math.min(start + chunk, plan.frameCount);
      ranges.push({ start, end, file: `${String(start).padStart(6, "0")}-${String(end).padStart(6, "0")}.mp4` });
    }
    let frame, drawn = 0;
    for (const range of ranges) {
      const path = join(out, "chunks", range.file);
      if (await readyChunk(path, range, fingerprint, config)) {
        console.log(`Verified cached frames [${range.start}, ${range.end}).`);
        continue;
      }
      if (drawn >= maxNew) {
        console.log("Stopped at the requested chunk limit. Rerun with the same output and options to resume.");
        return;
      }
      frame ??= await startPage(browser, width, height, bundle);
      const sha256 = await renderChunk(frame, range, path, config);
      await jsonAtomic(path + ".json", { start: range.start, end: range.end, fingerprint, sha256 });
      console.log(`Rendered and decoded frames [${range.start}, ${range.end}).`);
      drawn++;
    }
    await assemble(out, ranges, config, fingerprint);
  } finally {
    try { await browser?.close(); } finally { await rmdir(lock); }
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch(error => { console.error(error.stderr?.toString() || error.message); process.exitCode = 1; });
}
