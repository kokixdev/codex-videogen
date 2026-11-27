# Production and verification

## Starter map

- `rig.js` is the shared continuous-body rig. Call `new CharacterRig(scene, bodyColor, headColor)`, `setPose(pose, growth)` and `setGlow(amount)`. Positions are local coordinates with Y up. Pose keys are hips, shoulders, head and left/right Shoulder, Elbow, Hand, Hip, Knee and Ankle. Keep joints within the mesh grid. The body is a smooth union of tapered capsules, meshed with Marching Cubes. Its outline uses the WebGL stencil buffer to leave the filled silhouette clear. Preserve stencil support on the renderer and clear between viewports.
- `exercises/motion.js` defines the weight steps, timeline and pose drivers. Start there for a new curl, pushdown or cable exercise. Update the picker in `exercises/public/index.html` and add or adapt equipment in `exercises/main.js`. The bench composition is separate in `bench-press/main.js`, with original reference cue positions in its JSON.
- `exercises/verify-motion.js` is the baseline numerical test. For a new movement, select assertions that describe its actual setup, pivots, contact and range.
- `render.mjs` bundles standalone HTML, captures deterministic frames, writes keyframe JPEGs and cue metadata, mixes reusable sound cues, encodes H.264/AAC and decodes the result as a final check.

## Form and visual checks

- **Bench press** has a fixed upper-arm length and forearm length. Both hands stay on the bar throughout each rep. Verify bottom, mid-press, reach, return and each plate seating. The opening has a 40 kg comparison and a month-seven 70 kg bench.
- **Lat pulldown** uses fixed-length two-bone IK. Anchor thighs beneath pads, start with nearly straight arms and guide the bar in front to the upper chest. Verify cable clearance at the head, lower body stability, grip and reciprocal stack travel.
- **Dumbbell curl** uses stationary elbows and a supinated grip. Verify both weights stay centered on the hands with no torso swing. Use per-hand labels. At the final cut, hold a symmetrical front double-biceps pose with elbows out and hands higher than elbows. Inspect the approach and hold, and keep weights out of the flex shot.
- **Triceps cable pushdown** uses a straight bar, elbows near the sides, forearms near horizontal at the beginning, and near-full elbow extension at the bottom. Verify that the torso stays stable, the cable remains attached and the stack rises as the handle descends.

For new exercises, validate the direction and joint range against a reputable form reference, then test the fixed pivots and hand/equipment contacts numerically. The current form references are the [NSCA strength and conditioning manual](https://www.nsca.com/contentassets/116c55d64e1343d2b264e05aaf158a91/basics_of_strength_and_conditioning_manual.pdf) and [ACE dumbbell curl guidance](https://www.acefitness.org/resources/everyone/blog/5605/10-minute-biceps-workout/).

Inspect the sampled frames yourself. Numerical tests catch joint drift and broken links. Visual review catches clipping, silhouette seams, awkward camera angles, out-of-frame equipment and hard-to-read labels.

## Run and deliver

Install Node.js, FFmpeg and FFprobe. On Windows the render script can use installed Chrome or Edge. On other platforms, or if discovery fails, run `npx playwright-core install chromium` or set `CHROME_PATH` to a Chromium browser executable.

From the copied template:

```powershell
npm ci
npm run verify
npm run render -- dumbbell-curl --checks-only
npm run render -- dumbbell-curl
npm run render -- all --out=out/episode
```

The default output is `renders/` with MP4s, interactive HTML and `qa/<exercise>/` containing keyframes and timing data. Play the HTML using its playback control. The final MP4 uses sample-placed cue audio. Keep QA and intermediate video out of the ready-to-post folder.

Match the proven portrait format of 720 × 1280 at 30 fps if the user does not request different export settings. The example videos last 13.8 seconds, with 15.5 seconds for the curl. If the timing changes, keep the export frame count, cue times and audio stem duration in sync.

