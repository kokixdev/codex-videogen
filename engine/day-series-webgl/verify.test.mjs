import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { writeDemoWav } from "./foley.mjs";
import { aacPresentationSignature, verifyIdenticalAAC, verifyMedia } from "./verify.mjs";

const ffmpeg = process.env.FFMPEG ?? "ffmpeg";
const run = args => execFileSync(ffmpeg, ["-hide_banner", "-nostdin", "-loglevel", "error", ...args]);

test("AAC equivalence notices presentation edits with the same timed packet bytes", () => {
  const fixture = {
    streams: [{ codec_name: "aac", extradata_hash: "SHA256:configuration",
      sample_rate: "48000", channels: 2, time_base: "1/48000", start_pts: 0, duration_ts: 1024 }],
    packets: [{ pts: -1024, dts: -1024, duration: 1024, data_hash: "SHA256:payload",
      side_data_list: [{ side_data_type: "Skip Samples", skip_samples: 1024, discard_padding: 0 }] }],
  };
  const signature = aacPresentationSignature(fixture);
  const trim = structuredClone(fixture);
  trim.packets[0].side_data_list[0].skip_samples = 512;
  assert.notDeepEqual(aacPresentationSignature(trim), signature);
  const config = structuredClone(fixture);
  config.streams[0].extradata_hash = "SHA256:different";
  assert.notDeepEqual(aacPresentationSignature(config), signature);
});

test("verification reads all decoded frame PTS and distinguishes unchanged AAC", t => {
  const folder = mkdtempSync(join(tmpdir(), "day-series-test-"));
  t.after(() => rmSync(folder, { recursive: true, force: true }));
  const wav = join(folder, "synthetic.wav");
  const video = join(folder, "proof.mp4");
  const copy = join(folder, "copy.mp4");
  const changed = join(folder, "changed.mp4");
  writeDemoWav(wav, { frameCount: 18, fps: 60, cues: [] });
  run(["-f", "lavfi", "-i", "color=c=blue:s=180x320:r=60:d=0.3", "-i", wav, "-c:v", "libx264",
    "-threads", "1", "-pix_fmt", "yuv420p", "-bf", "0", "-c:a", "aac",
    "-video_track_timescale", "60000", "-movie_timescale", "60000", video]);
  const expect = { frames: 18, width: 180, height: 320 };
  assert.equal(verifyMedia(video, expect).decodedFrames, 18);
  assert.equal(verifyMedia(video, expect).presentedAudioSamples, 14400);
  assert.throws(() => verifyMedia(video, { ...expect, frames: 19 }), /duration/);
  assert.throws(() => verifyMedia(video, { ...expect, width: 182 }), /dimensions/);
  assert.throws(() => verifyMedia(video, { ...expect, audio: false }), /streams/);

  // This fixture keeps 60 fps and the same frame count and duration but moves one PTS.
  const irregular = join(folder, "irregular.mp4");
  run(["-i", video, "-c", "copy", "-bsf:v",
    "setts=pts=if(eq(N\\,4)\\,PTS+200\\,PTS):dts=DTS:duration=DURATION", irregular]);
  assert.throws(() => verifyMedia(irregular, expect), /PTS is not exactly/);

  run(["-i", video, "-c", "copy", "-video_track_timescale", "60000", "-movie_timescale", "60000", copy]);
  assert.ok(verifyIdenticalAAC(copy, video) > 0);
  run(["-i", video, "-c:v", "copy", "-af", "volume=0.5", "-c:a", "aac", changed]);
  assert.throws(() => verifyIdenticalAAC(changed, video), /AAC packet bytes/);
});
