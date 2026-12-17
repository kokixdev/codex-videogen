# Production

## Start from an editable example

From the repo root, run `python scripts/studio.py new musclemaxx <slug> --from-post 1`. The skill’s `scripts/New-VideoProject.ps1 -Post 1 -Destination <new project path>` remains available. The selected post brings its own exact rig, environment, font and license, palette, compositor, timing, and editable audio tracks. A clean checkout includes the editable timing and source. Supply any untracked effects, narration, or mix locally. Replace them when producing a different video.

From `source`, run `npm ci` and `npm run dev` for a preview. With Chrome and FFmpeg available, `npm run render` writes the MP4. The 540 × 960 composition is rendered as a 720 × 1280 MP4 at 30 fps.

## Animate and compare

- Sample reference and recreation at identical times. Sample more densely around the first and last frame of a reveal, grip change, landing, count change, or abrupt camera move.
- Key camera orbit, horizontal span, target, elevation, pan, and roll per shot. Keep the distinction between a hard cut and a move inside the shot.
- Key run-up, contact, effort, and recovery. Pin wrists and feet where they bear weight. Check that a head or torso clears the bar in three dimensions and that the projected head remains inside the frame after compositing.
- Treat captions, chapter labels, set badges, rep grids, graphs, and exercise selectors as separately timed layers. Keep the original aspect ratio of miniature render crops. Apply brief exposure or motion blur only to fast movement.
- Preview first and correct the observed differences. Review close-ups and contacts again in the corrected export. Keep the user’s blue accents editable.

## Narration and effects

Generate one approved ElevenLabs take. Mark spoken word times and retime individual phrases with pitch-preserving tempo changes and short fades to land on camera and effect cues. Keep a short tail for the final word. If the closing line needs more space, extend the final hold.

When revoicing a mixed reference, separate speech from background and effects, keep the bed at the original timing, and duck it lightly under the new dialogue. Source separation can leave remnants of the old mix. Listen for old speech, doubled effects, clipped consonants, and peaks. Keep aligned voice, background/effects, and the master AAC mix separate. Update `musclemaxx-captions.json` where present and the timed transcript for Post 1. Check the spoken and visible app name.

## Verify and deliver

Decode the finished export and probe dimensions, FPS, frame count, and audio duration. Check the final file after muxing. Templates that expose `node render.mjs --check-head` use the same projected framing as the final render. Review selected frames visually even when that check passes. Deliver the final MP4, editable project, and timed transcript.

Use `scripts/Mix-Soundtrack.ps1` with the aligned WAVs and final duration to reproduce the approved compression, background ducking, and AAC mix.

For examples with config.json, author the camera and graphics as shot rows and cue arrays there. For earlier individually keyed examples, adjust timeline.js. Treat times as seconds, convert a time to a capture frame using the 30 fps clock, and keep each timeline's total frame count and audio trim in agreement. When the final CTA extends the hold, freeze the final 3D pose while letting captions continue to advance.

For a new take, scripts/Fit-Narration.ps1 accepts an ordered JSON array with source_start, source_end, target_start, and target_end in seconds. It writes the timeline-aligned mono WAV with pitch-preserving tempo changes. Pair that with the prepared background through scripts/Mix-Soundtrack.ps1.
