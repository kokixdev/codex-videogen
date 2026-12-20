// Serve just the staged scene and its documented local resources over loopback.
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { randomUUID } from "node:crypto";

const REQUIRE = new Map([
  ["vendor/three.min.js", "application/javascript; charset=utf-8"],
  ["offline_map.js", "application/javascript; charset=utf-8"],
  ["geo.json", "application/json; charset=utf-8"],
]);
const OPTIONAL = new Map([
  ["words.json", "application/json; charset=utf-8"],
  ["assets/earth_merc.jpg", "image/jpeg"],
  ["assets/earth_globe.jpg", "image/jpeg"],
  ["assets/region.jpg", "image/jpeg"],
  ["assets/region_meta.json", "application/json; charset=utf-8"],
  ["assets/broll.jpg", "image/jpeg"],
  ["assets/cameo.png", "image/png"],
]);
const CSP = "default-src 'none'; script-src 'self' 'unsafe-inline'; connect-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'";

export async function openLocalScene(htmlPath) {
  const file = path.resolve(htmlPath);
  const root = fs.realpathSync(path.dirname(file));
  const catalog = new Map([
    ["index.html", { name: path.basename(file), mime: "text/html; charset=utf-8", required: true }],
    ...[...REQUIRE, ...OPTIONAL].map(([name, mime]) => [name, { name, mime, required: REQUIRE.has(name) }]),
  ]);
  const prefix = "/" + randomUUID() + "/";
  const scoped = (name) => {
    const candidate = path.join(root, name);
    try {
      return fs.realpathSync(candidate) === candidate && fs.lstatSync(candidate).isFile() ? candidate : null;
    } catch (err) {
      if (err.code === "ENOENT" || err.code === "ENOTDIR") return null;
      throw err;
    }
  };
  for (const entry of catalog.values()) {
    if (entry.required && !scoped(entry.name)) throw new Error("Missing local scene asset: " + entry.name);
  }

  let host;
  const server = http.createServer((req, res) => {
    res.setHeader("Content-Security-Policy", CSP);
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Cache-Control", "no-store");
    const route = (req.url || "").split("?")[0];
    if (req.headers.host !== host || !["GET", "HEAD"].includes(req.method) || !route.startsWith(prefix)) {
      res.writeHead(404).end();
      return;
    }
    const entry = catalog.get(route.slice(prefix.length));
    if (!entry) { res.writeHead(404).end(); return; }
    try {
      const target = scoped(entry.name);
      if (!target) { res.writeHead(entry.required ? 404 : 204).end(); return; }
      res.setHeader("Content-Type", entry.mime);
      if (req.method === "HEAD") { res.writeHead(200).end(); return; }
      const stream = fs.createReadStream(target, { flags: fs.constants.O_RDONLY | (fs.constants.O_NOFOLLOW ?? 0) });
      stream.on("error", () => {
        if (!res.headersSent) res.writeHead(404).end();
        else res.destroy();
      });
      res.on("close", () => stream.destroy());
      stream.pipe(res);
    } catch {
      res.writeHead(404).end();
    }
  });
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });
  host = "127.0.0.1:" + server.address().port;
  return {
    url: "http://" + host + prefix + "index.html",
    close: async () => {
      const closed = new Promise((resolve) => server.close(resolve));
      server.closeAllConnections();
      await closed;
    },
  };
}
