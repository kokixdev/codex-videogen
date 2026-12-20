// First-time setup of a Motion Kit project folder (Windows, macOS, Linux). Needs only Node.js 20.19+ / 22.13+ / 24+.
//   node "<skill>/scripts/setup.mjs" <project folder> [--install]
// 1. checks the Node version;
// 2. copies the studio (the Remotion project with the motion kit, the example videos and the tools) into
//    <project>/studio, adding only files that are missing (never overwrites your work);
// 3. makes <project>/inputs, <project>/work and <project>/output;
// 4. installs the studio's tools with `npm ci` (the exact versions in package-lock.json; about 600 MB on disk, a few minutes);
// 5. runs the doctor: downloads the browser Remotion draws with (first time, about 100 MB, 300 MB unpacked) and renders a check image.
// Without --install (or --reinstall), it copies local files only and never downloads dependencies.
import path from "node:path";
import fs from "node:fs";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const SKILL = fs.realpathSync(path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."));
const argv = process.argv.slice(2);
const reinstall = argv.includes("--reinstall");
const install = reinstall || argv.includes("--install");
const provided = argv.filter((arg) => !arg.startsWith("--"));
if (provided.length > 1 || argv.some((arg) => arg.startsWith("--") && !["--install", "--reinstall"].includes(arg))
    || (provided.length === 0 && !fs.existsSync(path.join(process.cwd(), "START HERE.md")))) {
  console.error('usage: node "<skill>/scripts/setup.mjs" <project folder> [--install]');
  process.exit(2);
}
const requested = path.resolve(provided[0] ?? process.cwd());
function within(from, to) {
  const relative = path.relative(from, to);
  return !relative || (!path.isAbsolute(relative) && relative.split(path.sep)[0] !== "..");
}
if (within(SKILL, requested)) {
  console.error("Use a separate project folder outside the bundled skill.");
  process.exit(2);
}
directory(requested, true);
const project = fs.realpathSync(requested);
if (within(SKILL, project)) {
  console.error("Use a separate project folder outside the bundled skill.");
  process.exit(2);
}
const studio = path.join(project, "studio");
function directory(location, recursive = false) {
  if (!fs.existsSync(location)) fs.mkdirSync(location, { recursive });
  if (!fs.lstatSync(location).isDirectory()) throw new Error("Use an ordinary project directory: " + location);
}

const [maj, min] = process.versions.node.split(".").map(Number);
if (!(maj >= 24 || (maj === 22 && min >= 13) || (maj === 20 && min >= 19))) {
  console.log(`FIX   Node ${process.versions.node} is too old. Install Node 24 LTS (references/setup.md, step 1), then run this again.`);
  process.exit(2);
}
console.log(`ok    Node ${process.versions.node}`);
if (/\b(OneDrive|iCloud|Dropbox|Google Drive|Mobile Documents)\b/i.test(project)) {
  console.log(`note  ${project} looks like a cloud-synced folder. The tools add about 1 GB of small files there and syncing can break them.`);
  console.log("      Better: move this folder somewhere that doesn't sync (e.g. Documents on this computer only) and run setup again.");
}

// 2. copy the studio, adding only missing files
let added = 0;
const skip = new Set(["node_modules", ".remotion", "settings.json", ".git", "output", "work"]);
const copy = (from, to) => {
  for (const e of fs.readdirSync(from, { withFileTypes: true })) {
    if (skip.has(e.name) || e.isSymbolicLink()) continue;
    const a = path.join(from, e.name);
    const b = path.join(to, e.name);
    if (e.isDirectory()) {
      directory(b);
      copy(a, b);
    } else if (!fs.existsSync(b)) {
      fs.copyFileSync(a, b, fs.constants.COPYFILE_EXCL);
      added++;
    }
  }
};
directory(studio);
copy(path.join(SKILL, "studio"), studio);
console.log(`ok    studio at ${studio}${added ? ` (${added} files added)` : " (already there)"}`);
for (const d of ["inputs", "work", "output"]) directory(path.join(project, d));
const ignore = path.join(project, ".gitignore");
if (!fs.existsSync(ignore)) fs.copyFileSync(path.join(SKILL, "assets/package/.gitignore"), ignore, fs.constants.COPYFILE_EXCL);
console.log("ok    folders inputs/ (your reference videos, logos, voice-overs, music), work/ (studies and checks), output/ (finished videos)");

if (!install) {
  console.log("Local template ready. No packages or browser downloaded. Use --install if first-time setup is approved.");
  process.exit(0);
}

// 4. npm ci with the npm that belongs to this Node (works in any shell, no PATH or PowerShell-policy trouble)
const installed = fs.existsSync(path.join(studio, "node_modules", "remotion", "package.json"));
if (!installed || reinstall) {
  const bin = path.dirname(process.execPath);
  const cli = [path.join(bin, "node_modules", "npm", "bin", "npm-cli.js"), path.join(bin, "..", "lib", "node_modules", "npm", "bin", "npm-cli.js")].find((p) => fs.existsSync(p));
  console.log("      installing the studio's tools (npm ci): a few minutes, about 600 MB...");
  const opts = { cwd: studio, stdio: "inherit" };
  const npmArgs = ["ci", "--no-audit", "--no-fund", "--loglevel=error"];
  const r = cli ? spawnSync(process.execPath, [cli, ...npmArgs], opts) : spawnSync("npm", npmArgs, { ...opts, shell: true });
  if (r.status !== 0) {
    console.log("FIX   npm ci failed (see the lines above). Usually the internet connection: run setup again. More in references/setup.md.");
    process.exit(1);
  }
  console.log("ok    tools installed");
} else console.log("ok    tools already installed");

// 5. the doctor: browser + a rendered check image
const d = spawnSync(process.execPath, [path.join(studio, "tools", "doctor.mjs")], { cwd: project, stdio: "inherit" });
process.exit(d.status ?? 1);
