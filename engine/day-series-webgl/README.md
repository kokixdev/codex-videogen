# Frame Lab: Three.js starter for a vertical day series

An original 4-second motion study, not a copy or replacement of a production episode. It plants a foot, reaches to a physical switch, and releases into a lit wide shot. It uses procedural materials, a simple articulated rig, three authored cameras, a damped impact and 3D-projected ring, separate unshaken typography, and synthesized cue-aligned Foley. It requires no reference assets or credentials.

## Run from a checkout

Requires Node 22+, FFmpeg with libx264 and AAC, ffprobe, and Chromium with WebGL2. Install the pinned browser or set `CHROMIUM_EXECUTABLE` to an approved local executable. Run on an isolated media worker. After dependencies are installed, the page loads only the allowlisted local bundle.

```sh
cd engine/day-series-webgl
npm ci
npx playwright install chromium
npm test
npm run render -- --out ../../work/frame-lab --width 360 --chunk 60
npm run verify -- ../../work/frame-lab/motion-study.mp4 240 360 640
```

The standard render is 360×640 for quick comparison. Try `--width 720` for 720×1280 in a **different** output directory. Start with the default single renderer and software-backed WebGL2. `--gpu` is opt-in and needs a compatible environment; results may differ across graphics backends. If Chromium is already installed, `CHROMIUM_EXECUTABLE=/path/to/chromium npm run render -- …` skips Playwright's browser download requirement. Use `FFMPEG` and `FFPROBE` if those binaries are not on PATH.

For an intentional resumable run, add `--max-new-chunks 1`, then rerun without that limit using the same output, width, and chunk length. The renderer validates each cached chunk's range, SHA-256 and timestamps before reuse. The fingerprint covers the bytes actually served to Chromium, the audio and video scripts, and the recorded tool versions. Use a new output directory for any fingerprint change. Use a fresh output directory when changing the browser binary, GPU/driver, operating environment, or installed fonts; a version string does not fingerprint all of those inputs. If an interrupted process leaves an empty `.render-lock`, first verify no render is running, then remove that lock directory before resuming. Do not rename part files as complete outputs.

The final verification JSON includes the output hash, actual decoded count, dimensions, video time base, presented audio sample count, integrated loudness and true peak. An existing approved AAC mix, including its decoder configuration and codec-delay trimming, can be compared by appending `--compare-aac /path/to/approved.mp4` to the verify command; re-encoding an otherwise similar mix does not count as identical.

## Inspect representative decoded frames

In the checkout root, extract the approach, impact, and release frames after running the commands above:

```sh
ffmpeg -v error -i work/frame-lab/motion-study.mp4 \
  -vf "select='eq(n,62)+eq(n,126)+eq(n,188)'" -fps_mode vfr \
  work/frame-lab/proof-%02d.png
```

Compare other specific cue frames as needed. The generic plan protects two intentional black frames before the final cut. The [production skill](../../.agents/skills/threejs-day-series/SKILL.md) explains how to build a private cue sheet and what counts as a successful on-view comparison.

## Adapt

- `timeline.mjs`: shot ranges, native/output clock mapping, protected screen regions, contact timings, and effect bounds.
- `scene.mjs`: procedural texturing, articulated targets, cameras, light and projected effects. Render state is a pure function of a frame plus the fixed plan.
- `index.html`: stable editorial overlays outside the effect region.
- `foley.mjs`: original, cue-driven tones for smoke tests. Replace with an approved episode mix for a real release, not a source soundtrack.
- `render.mjs` and `verify.mjs`: bounded capture, verified resume, exact frame timestamps, and clean H.264/AAC decode.

Use the [Potential AI workspace](../../apps/potential-ai/README.md) for editable episode projects. Keep private references, audio, QA images and exports outside Git.
