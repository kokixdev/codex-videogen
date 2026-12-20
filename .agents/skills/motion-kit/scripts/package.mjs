// Package the skill as one zip that extracts into a ready project folder (Windows "Extract All" and macOS both make a
// folder named after the zip, so the zip itself has no top folder).
//   node "<skill>/scripts/package.mjs" --out=<folder> [--name="Motion Kit"]
// The zip:
//   .agents/skills/motion-kit/                this skill (without node_modules, dev/ or CHANGELOG.md)
//   START HERE.md, AGENTS.md                  from assets/package/
//   inputs/README.md                          from assets/package/inputs/
// Opening the extracted folder in Codex loads the skill from its .agents/skills. Plain Node, no other tools.
import path from "node:path";
import fs from "node:fs";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

const SKILL = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SKILL_NAME = path.basename(SKILL);
const flags = Object.fromEntries(process.argv.slice(2).filter((a) => a.startsWith("--")).map((a) => {
  const [k, ...v] = a.slice(2).split("=");
  return [k, v.length ? v.join("=") : true];
}));
if (!flags.out) {
  console.error('usage: node scripts/package.mjs --out=<folder> [--name="Motion Kit"]');
  process.exit(1);
}
const name = flags.name || "Motion Kit";
if (typeof flags.out !== "string" || typeof name !== "string" || !/^[A-Za-z0-9][A-Za-z0-9 _-]{0,79}$/.test(name)) {
  console.error("Use a destination folder and a simple ZIP name without paths.");
  process.exit(2);
}
const outDir = path.resolve(flags.out);
fs.mkdirSync(outDir, { recursive: true });
const zipPath = path.join(outDir, `${name}.zip`);

// ---- what goes in: [path inside the zip, file on disk]
const SKIP = new Set(["node_modules", ".git", ".DS_Store", "Thumbs.db", ".remotion", "dev", "CHANGELOG.md", "settings.json", "work", "output", "cache"]);
const SOURCE_EXT = new Set([".md", ".txt", ".js", ".jsx", ".mjs", ".ts", ".tsx", ".json"]);
const entries = [];
const walk = (dir, rel) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    if (SKIP.has(e.name) || e.name.startsWith(".env") || e.isSymbolicLink()) continue;
    const abs = path.join(dir, e.name);
    const r = `${rel}/${e.name}`;
    if (e.isDirectory()) walk(abs, r);
    else if (e.isFile() && (SOURCE_EXT.has(path.extname(e.name)) || e.name === ".gitignore")) entries.push([r, abs]);
  }
};
walk(SKILL, `.agents/skills/${SKILL_NAME}`);
const P = path.join(SKILL, "assets", "package");
entries.unshift([".gitignore", path.join(P, ".gitignore")], ["START HERE.md", path.join(P, "START HERE.md")], ["AGENTS.md", path.join(P, "AGENTS.md")], ["inputs/README.md", path.join(P, "inputs", "README.md")]);

// ---- a small zip writer (deflate, UTF-8 names)
const CRC = new Uint32Array(256).map((_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc32 = (buf) => {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};
const now = new Date();
const dosTime = (now.getHours() << 11) | (now.getMinutes() << 5) | Math.floor(now.getSeconds() / 2);
const dosDate = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();

const parts = [];
const central = [];
const sourceBytes = entries.reduce((size, [, file]) => size + fs.statSync(file).size, 0);
if (sourceBytes > 30 * 1024 * 1024) {
  console.error("Source exceeds 30 MiB: check the skill folder for extra files.");
  process.exit(1);
}
let offset = 0;
for (const [zname, abs] of entries) {
  const data = fs.readFileSync(abs);
  const deflated = zlib.deflateRawSync(data, { level: 9 });
  const store = deflated.length >= data.length;
  const body = store ? data : deflated;
  const crc = crc32(data);
  const nameBuf = Buffer.from(zname, "utf8");
  const local = Buffer.alloc(30);
  local.writeUInt32LE(0x04034b50, 0);
  local.writeUInt16LE(20, 4);
  local.writeUInt16LE(0x0800, 6); // UTF-8 names
  local.writeUInt16LE(store ? 0 : 8, 8);
  local.writeUInt16LE(dosTime, 10);
  local.writeUInt16LE(dosDate, 12);
  local.writeUInt32LE(crc, 14);
  local.writeUInt32LE(body.length, 18);
  local.writeUInt32LE(data.length, 22);
  local.writeUInt16LE(nameBuf.length, 26);
  local.writeUInt16LE(0, 28);
  parts.push(local, nameBuf, body);
  const cen = Buffer.alloc(46);
  cen.writeUInt32LE(0x02014b50, 0);
  cen.writeUInt16LE(20, 4);
  cen.writeUInt16LE(20, 6);
  cen.writeUInt16LE(0x0800, 8);
  cen.writeUInt16LE(store ? 0 : 8, 10);
  cen.writeUInt16LE(dosTime, 12);
  cen.writeUInt16LE(dosDate, 14);
  cen.writeUInt32LE(crc, 16);
  cen.writeUInt32LE(body.length, 20);
  cen.writeUInt32LE(data.length, 24);
  cen.writeUInt16LE(nameBuf.length, 28);
  cen.writeUInt32LE(offset, 42);
  central.push(cen, nameBuf);
  offset += local.length + nameBuf.length + body.length;
}
const cenSize = central.reduce((s, b) => s + b.length, 0);
const end = Buffer.alloc(22);
end.writeUInt32LE(0x06054b50, 0);
end.writeUInt16LE(entries.length, 8);
end.writeUInt16LE(entries.length, 10);
end.writeUInt32LE(cenSize, 12);
end.writeUInt32LE(offset, 16);
fs.writeFileSync(zipPath, Buffer.concat([...parts, ...central, end]), { flag: "wx" });

const mb = fs.statSync(zipPath).size / 1024 / 1024;
console.log(`${zipPath}: ${entries.length} files, ${mb.toFixed(2)} MB`);
if (mb > 30) {
  console.error("over 30 MB: something big got in (check for renders or node_modules inside the skill folder)");
  process.exit(1);
}
