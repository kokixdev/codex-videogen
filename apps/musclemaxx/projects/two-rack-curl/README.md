# MuscleMaxx two-rack dumbbell curl

These are the editable Three.js sources for a 24-second 9:16 comparison. The upper lane performs two curls per round and moves from 8 kg to 12 kg to 16 kg per hand. The lower lane performs five curls per round at 8 kg per hand. Both use the same full-body glow. Only the biceps profile changes size.

Install Node.js, FFmpeg and FFprobe. Run `npm ci` in this directory, then run `npm run verify` to render the keyframes or `npm run render` for the full video. Set `CHROME_PATH` to a Chromium-capable browser if the renderer cannot find one. To override the output directory, use `npm run render -- --out=example-output`.

- `timeline.js` defines the full round schedule, rep counts and audio marker frames.
- `main.js` drives the lifter, matching rack slots, dumbbell pickup and release, return walk and final double-biceps pose.
- `rig.js` is the shared rig with a continuous skin, full-body glow and muscle-specific growth.
- `public/effects` contains the reusable 44.1 kHz weight WAVs. The renderer places them using the cue frames in the timeline with 12 ms of lead-in.
- `renders/qa` includes the exact-frame grabs, timing data, effects-only WAV and picture intermediate. Review the visual poses in addition to the numeric checks.
