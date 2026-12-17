# Exercise progressions

Three 30 fps split-screen clips (13.8 seconds each, with a 15.5-second curl version) share the same programmable Three.js character rig. The upper panel progresses through seven example loads. The lower panel keeps the starting load. The curl finishes with a front double-biceps comparison. The rig extracts a continuous surface from the current pose. The figures demonstrate a standing two-dumbbell supinated curl, seated front lat pulldown and standing straight-bar cable triceps pushdown.

Run `npm install` and then `npm run dev` from this directory. Open the address printed by esbuild. Use the exercise selector and scrubber to inspect a single frame. Run `npm run build` for a static version in `public`.

- `motion.js` defines the poses, equipment paths, rep timing and sound cue frames. The pulldown uses fixed-length two-bone inverse kinematics. The curl and pushdown pivot around fixed elbows.
- `rig.js` exports the character and accepts joint coordinates through `setPose`.
- `public/effects` contains the two reusable WAVs. Start each about 12 ms before its cue frame to retain the lead-in. The source is a mixed recording and the extracted cues may retain faint backing audio.
- Run `node verify-motion.js` to reproduce the geometry checks for every motion frame.

The weight numbers represent editorial examples within the comparison and the curls are labeled per dumbbell.

