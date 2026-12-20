// Show the person a picture, a video or a folder: opens it in this computer's own viewer (Photos or Preview, the video
// player, File Explorer or Finder), to open a local artifact in the system viewer when requested.
//   node studio/tools/show.mjs <file or folder> [more ...]      e.g. output/my-video.mp4, work/promo/overview.jpg, output
import path from "node:path";
import fs from "node:fs";
import { spawn } from "node:child_process";
import { args, resolveIn } from "./_lib.mjs";

const { pos } = args();
if (!pos.length) {
  console.error("usage: node studio/tools/show.mjs <file or folder> [more ...]");
  process.exit(1);
}
let failed = 0;
for (const p of pos) {
  const file = resolveIn(p);
  if (!fs.existsSync(file)) {
    console.error(`not found: ${file}`);
    failed++;
    continue;
  }
  const [cmd, argv] = process.platform === "win32" ? ["explorer.exe", [file]] : process.platform === "darwin" ? ["open", [file]] : ["xdg-open", [file]];
  const started = await new Promise((resolve) => {
    try {
      const child = spawn(cmd, argv, { detached: true, stdio: "ignore" });
      child.once("spawn", () => { child.unref(); resolve(true); });
      child.once("error", (e) => resolve(e));
    } catch (e) {
      resolve(e);
    }
  });
  if (started === true) console.log(`opened on screen: ${file}`);
  else {
    console.error(`could not open ${file} (${started.message}): give the person the path to open it themselves`);
    failed++;
  }
}
process.exit(failed ? 1 : 0);
