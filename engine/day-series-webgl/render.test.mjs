import assert from "node:assert/strict";
import test from "node:test";
import { fingerprintFor } from "./render.mjs";

test("resume fingerprint binds the actual served bytes as well as tool versions", async () => {
  const chunkConfig = { width: 360, height: 640, chunk: 60, ffprobeVersion: "test-probe-v1" };
  const bundle = { "/three.module.js": { body: Buffer.from("first module"), contentType: "text/javascript" } };
  const original = await fingerprintFor(chunkConfig, bundle);
  assert.equal(await fingerprintFor(chunkConfig, bundle), original);
  assert.notEqual(await fingerprintFor({ ...chunkConfig, ffprobeVersion: "test-probe-v2" }, bundle), original);
  bundle["/three.module.js"].body = Buffer.from("different installed module");
  assert.notEqual(await fingerprintFor(chunkConfig, bundle), original);
});
