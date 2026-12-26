# Three.js starter

The dependency-only starter is deliberately small and editable. Its `scene.json` is a two-second synthetic geometry smoke test, not a film template with real art. Replace the test scene with the actual film and local, authorized ImageGen artwork. Run the bundled `motion-demo.json` to inspect an independent hinged fold, curling sheet, prop entry and peel exit before authoring the film.

## Setup and render

From the repository root:

```sh
mkdir -p work/example-qa/project
cp -R .agents/skills/paper-collage-film/assets/starter/. work/example-qa/project/
cd work/example-qa/project
npm ci
npx playwright install chromium
W=480 H=270 FPS=12 node render.mjs scene.json ../proof 0 2 1
```

If Playwright's bundled browser is unavailable, use a vetted installed Chromium with `CHROMIUM_PATH=/absolute/path/to/chromium`. Use `SOFTWARE_WEBGL=1` for CPU-only rendering when needed. Never disable TLS or firewall protections to fetch a binary.

With the completed local scene file and media:
```sh
# first short test; inspect frames before running the entire render
node render.mjs scene.json ../look-test 0 5 1
# render source frames (start/end seconds, worker count)
node render.mjs scene.json ../frames 0 50 2
# resume when source and rendering parameters are unchanged
RESUME=1 node render.mjs scene.json ../frames 0 50 2
# re-render a corrected interval; omit RESUME so existing frames in the range are replaced
node render.mjs scene.json ../frames 9 11 2
```
Keep a fresh output folder if the configuration, native dimensions, or FPS change. The manifest rejects incompatible render parameters. It does not hash textures or source code; manually remove or rerender stale intervals after edits. The server exposes the working project only on loopback while capturing. The capture process writes atomic JPEG frames named `f000000.jpg`, etc.

## Configuration

All coordinates are in world units. Camera looks toward -Z; increasing layer Z moves it toward the viewer. Each scene's timing is relative to its own start. Scenes must start in order at 0, within the total duration.

| Key | Meaning |
|---|---|
| width, height, fps, duration | Requested native render dimensions, FPS, total seconds; override W/H/FPS only for preview or disclosed fallback |
| background | Base scene color |
| paperHz | Layer animation sampling rate (15 recommended); camera is evaluated continuously at output frame time |
| shadowSize | Shadow-map size, default 1024 |
| wipe | Optional local texture src or color, duration in seconds; completely covers scene switch |
| scenes[].start | Scene start in film seconds |
| scenes[].camera | Local-time camera keys: t, x, y, z, lookX, lookY, lookZ |
| scenes[].layers | Ordered set of paper pieces; each has src (local PNG/JPEG), optional color, x/y/z, w/h, rz/rx/ry (radians), bend, scale |
| enter | Optional at, duration, mode (slap, slide, rise, fold), side (left/right for slide) |
| exit | Optional at, duration, mode (fly, peel), side (left/right for fly) |
| visibleFrom / visibleUntil | Local seconds, useful for hiding a hand after a rip or activating a revealed object |
| keyframes | Array of local t and any x/y/z/rx/ry/rz/scale/curl values, easing between authored keyframes |
| pivot | Optional left/right/top/bottom hinge; x/y specify the hinge position rather than center |
| curl | Mesh curl angle in radians (0 flat), keyframable; choose curlAxis x or y |
| curlAxis | x bends across width, y bends across height; default x; use matching pivot |
| role | Optional semantic motion-audit role; mark static backdrops as backdrop |
| scenes[].holdReason | Explanation for intentional extended reveal or readability hold |
| castShadow / receiveShadow | Optional booleans for backdrops and foreground elements |

Image dimensions determine width when `w` is omitted. Do not specify an opaque texture for a cutout; use alpha PNGs. Default camera Z=10. In 16:9, at Z=0 the camera sees approximately 11.9 world units horizontally and 6.7 vertically. At closer depths the visible area is smaller. Inspect actual rendered frames for safe titles.

For a pop-up, set a hinge (e.g. pivot: bottom), then animate curl or rx from the folded position to zero; the hinge stays anchored. For a peeling sheet, use a transparent removed-piece texture over a matching hole, animate curl independently from its rigid translation, and keyframe a separate gripping hand at the edge. Example: {"pivot":"left","curlAxis":"x","keyframes":[{"t":0.1,"curl":0,"x":-1.4,"z":0.1},{"t":0.4,"curl":2.0,"x":-1.4,"z":0.15},{"t":0.8,"curl":0,"x":-3.5,"z":1.0}]}. A physically convincing rip needs a foreground piece, a background card with a hole or red backing, and a separate hand with matching keyframes. For a continuous dive through an opening rather than the starter's full-screen paper wipe, edit the renderer and stage real geometry behind the opening. Test the join; don't leave a one-frame foreground flash.

## Prepare lettering and papers

Use `python <skill-dir>/scripts/prepare_assets.py label "1919" local-assets/date.png --accent '#aa2521'` for readable headline cards. For transparent artwork use `python <skill-dir>/scripts/prepare_assets.py cutout input.png local-assets/portrait.png` to add a thin paper border. This is local preparation of authorized artwork; use ImageGen for new visual assets. Keep these local images ignored.

## Mux and verify

When the frame sequence covers the full film at its **native** render FPS:
```sh
# Example native 60 fps; match framerate to the actual frame sequence
ffmpeg -v error -framerate 60 -i ../frames/f%06d.jpg -i ../mix.wav \
  -c:v libx264 -preset fast -crf 20 -pix_fmt yuv420p \
  -c:a aac -b:a 256k -movflags +faststart -shortest ../film.mp4
python /path/to/skill/scripts/verify.py ../film.mp4 --expect-width 1920 --expect-height 1080 --expect-fps 60 --expect-duration 50 --frames ../frames --source-fps 60 --sheet ../proof.jpg
```

Explicitly disclose a source fallback. Example 720p/20 source to a 1080p/60 container:
`-framerate 20 -i ../frames/f%06d.jpg -vf scale=1920:1080:flags=lanczos,fps=60`. This is an upscale with repeated frames, not a native 1080p/60 render. Add `-i captions.srt -c:s mov_text` and explicit stream maps for selectable captions. Preserve the requested duration and verify the audio and video tracks.
