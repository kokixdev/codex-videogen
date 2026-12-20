// Doctor: is this computer ready to make videos? Checks Node, the installed tools and the browser Remotion draws with
// (downloading it the first time, about 100 MB), renders three stills of the example video and one of a 3D object.
//   node studio/tools/doctor.mjs
// Ends with "READY" and the path of output/setup-check.jpg: open that image and look at it (a headline with an
// orange highlighted word, three cards, a dark end card, and an orange 3D slab; text in a clean sans-serif, not
// Times New Roman).
import path from "node:path";
import fs from "node:fs";
import os from "node:os";
import { OUTPUT, STUDIO, decodeFrame, openStudio, probe, setRegistryField, sheet } from "./_lib.mjs";

const ok = (m) => console.log(`ok    ${m}`);
const bad = (m) => {
  console.log(`FIX   ${m}`);
  process.exit(1);
};
const [maj, min] = process.versions.node.split(".").map(Number);
if (!(maj >= 24 || (maj === 22 && min >= 13) || (maj === 20 && min >= 19))) bad(`Node ${process.versions.node} is too old: install Node 24 LTS (the skill's references/setup.md)`);
ok(`Node ${process.versions.node} on ${os.platform()} ${os.arch()}`);
const pkg = path.join(STUDIO, "node_modules", "remotion", "package.json");
if (!fs.existsSync(pkg)) bad("the studio's tools are not installed: run the skill's setup (node <skill>/scripts/setup.mjs)");
ok(`Remotion ${JSON.parse(fs.readFileSync(pkg, "utf8")).version} installed`);
const { ensureBrowser, renderStill } = await import("@remotion/renderer");
try {
  let shown = -1;
  await ensureBrowser({
    onBrowserDownload: () => {
      console.log("      downloading the browser Remotion draws with (first time only, about 100 MB)...");
      return {
        onProgress: ({ percent }) => {
          const p = Math.floor(percent * 10);
          if (p !== shown) {
            shown = p;
            console.log(`      ${p * 10}%`);
          }
        },
        version: null,
      };
    },
  });
} catch (e) {
  bad(`the browser could not be prepared (${e.message}). It downloads on first use: check the internet connection and run this again.`);
}
ok("browser ready");
const studio = await openStudio();
const { serveUrl, pick } = studio;
const comp = await pick("example");
fs.mkdirSync(OUTPUT, { recursive: true });
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "doctor-"));
const items = [];
try {
  for (const [i, sec] of [2.4, 7.6, 17].entries()) {
    const file = path.join(tmp, `${i + 1}.png`);
    await renderStill({ composition: comp, serveUrl, output: file, frame: Math.round(sec * comp.fps), imageFormat: "png", overwrite: true });
    items.push({ file });
  }
  ok("rendered three stills of the example video");

  // 3D: try the GPU route first, then the software route (slower, works without a usable graphics card)
  let gl3d = null, why = "";
  for (const gl of ["angle", "swangle"]) {
    try {
      const c3 = await pick("example-3d", { gl });
      const file = path.join(tmp, `3d-${gl}.png`);
      await renderStill({ composition: c3, serveUrl, output: file, frame: 45, imageFormat: "png", overwrite: true, chromiumOptions: { gl }, timeoutInMilliseconds: 90000 });
      const { buf, w, h } = decodeFrame(file, probe(file), 0);
      const o = (Math.floor(h / 2) * w + Math.floor(w / 2)) * 3; // the slab covers the middle of the frame
      if (Math.abs(buf[o] - 0xf6) + Math.abs(buf[o + 1] - 0xf5) + Math.abs(buf[o + 2] - 0xf2) > 60) {
        gl3d = gl;
        items.push({ file });
        break;
      }
      why = "the 3D object did not appear";
    } catch (e) {
      why = e.message.split("\n")[0];
    }
  }
  const settingsFile = path.join(STUDIO, "settings.json");
  const settings = fs.existsSync(settingsFile) ? JSON.parse(fs.readFileSync(settingsFile, "utf8")) : {};
  if (gl3d) {
    settings.gl = gl3d;
    fs.writeFileSync(settingsFile, JSON.stringify(settings, null, 2) + "\n");
    if (gl3d !== "angle") setRegistryField("example-3d", "gl", gl3d);
    ok(`3D works (gl: "${gl3d}"${gl3d === "swangle" ? ", the software route: 3D renders will be slower" : ""})`);
  } else console.log(`note  3D could not be drawn on this computer (${why}). Only videos with 3D objects need it: see references/3d.md.`);

  sheet(items, path.join(OUTPUT, "setup-check.jpg"), { cols: 2, cell: 640 });
} catch (e) {
  bad(`could not render the check stills: ${e.message.split("\n")[0]}`);
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
console.log(`READY  look at ${path.join(OUTPUT, "setup-check.jpg")}`);
