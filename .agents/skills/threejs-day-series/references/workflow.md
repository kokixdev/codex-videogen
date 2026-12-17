# Production playbook

## Intake and comparison

- Identify the approved episode, frame rate, dimensions, duration, and accepted audio or overlay version. Store private input and QA files locally in ignored directories. Don't copy a reference's soundtrack, frames, artwork, or character identity into the reusable code. Don't swap the latest editable version for a similarly named legacy template.
- `ffprobe -v error -show_streams -select_streams v:0 <reference>` is just intake. Use `-show_frames -show_entries frame=pts,duration,pict_type` to find native-frame times and variable rate; an encoder I-frame is not necessarily an editorial keyframe. Frame-accurate seeking should decode the source rather than trust a nearby keyframe seek.
- Use half-open shot intervals `[start, end)`, a single integer output frame clock, and labels like `anticipate`, `heel`, `plant`, `press`, and `release`. Mark intentional dark or blank beats and audio sync points. For native 30 → authored 60, anchor the observed source at even output frames; author the odd frames with continuous animation. For VFR/non-integer ratios use actual source PTS and record which output frame was chosen; don't pretend an interpolated sample was observed.
- Put paired source/current images beside each other at the same phase and crop. Compare silhouette, pose, crop, camera trajectory, logo/caption padding, then readability and effects. Inspect before/first/peak/settle around cues, both sides of each transition, first/last, and a full-speed decoded review. Write what actually changed and what still differs. Reference comparisons stay private; handoff proof is generated output only.

## Animate in layers

| Pass | Author | Check on decoded frames |
| --- | --- | --- |
| Set and character | Real scene scale, foreground/middle/background, lit surface response, repeatable materials, contrast on key silhouette | Feet don't float, props don't block the face or action, room has depth under a dolly |
| Acting | Articulated shoulders/elbows/wrists and hips/knees/ankles/toes; breathe and settle with phase lag; planted targets are in world space | Root passes over planted foot without skate; heel strikes and toe push-off are readable; hands actually meet surfaces |
| Camera | Separate shot lens, dolly/orbit/parallax, framing, and corner safety; no viewport-specific baked crops | Character and relevant prop read at the target portrait size; check center and extremal poses |
| Motion graphics | Project anchors from the 3D set; layer glyphs separately; short bounded impulse + damped settle; use an accent only if it misses protected UI | No repeated flashing, scaling captions, edge gaps, or motion leaking across the cut; visible effect has a beginning, peak and end |
| Audio | Time Foley to the physical cue; stem the narration, music, and Foley; check on headphones and a phone/small speaker | Dialogue is clear at ordinary listening level; true peak and delivered audio timing pass; no unintended clicks at cuts |

Compute positions from the frame number rather than wall time or the previously drawn frame. Seed any procedural texture or particle randomness. Test rendering a frame, a distant frame, then the same frame again. “Repeatable” means the same renderer, hardware/graphics mode, font setup, and build; it doesn't mean GPU vendors are pixel-identical.

## Delivery gates

- Use local locked dependencies and trusted editable sources. Render bounded independent chunks, not a continuous recording of a live browser. Bake no external URLs or reference files into the production page. Start with a fast portrait preview; run the actual full target size only after framing and motion are approved. Chunk manifests must bind exact frame ranges to render settings/inputs and content hashes. On a mismatch regenerate the affected chunk; on a source/settings change use a new output folder.
- Assemble once in the agreed format (typically MP4 H.264 with yuv420p, 60 fps, AAC stereo at 48 kHz). Verify frame `n` has PTS exactly `n/60` with integer ticks, including both sides of chunk seams. Verify audio duration and full stream decode, not just container metadata. The starter's CLI can also compare the encoded AAC packet SHA-256 hashes, PTS, DTS, time base and durations against an existing accepted mix. To retain a mix without altering it, stream-copy audio and verify rather than re-encode or normalize the approved mix silently.
- A new spoken mix and the enclosed synthetic Foley demo are distinct. Set a narration-first loudness target against the approved episode and its delivery platform, then measure the *encoded* result after listening. Treat integrated LUFS and dBTP as measurements, not proof of speech intelligibility. The starter's instrumental/foley target is -18 LUFS, within 2 LU, at or below -1 dBTP after encode. Never report that target as a publishing platform requirement or as verified dialogue.
- Export three or more **decoded** proofs (ideally establishing, interaction, and payoff), plus frames at any effect that needs review. Keep source comparison imagery and audio out of shared screenshots unless authorized for that exact destination. In chat, include concise notes about what to look at. Never call a generic synthetic proof the user's actual revised episode.

Technical references: [Three.js WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer), [Playwright Chromium launch](https://playwright.dev/docs/api/class-browsertype), and [FFmpeg frame and packet inspection](https://ffmpeg.org/ffprobe-all.html).
