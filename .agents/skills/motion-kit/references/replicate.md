# Recreating a video, then making it theirs

## Contents
1. The reference
2. Study it
3. Read and measure
4. Build, one scene at a time
5. Make it theirs
6. Sound
7. Render, check, deliver
8. Notes rounds
9. When something goes wrong

All commands run from the project folder. `F123` always means frame 123 of the study's `reference.mp4`: the sheets,
the tools and the code all count the same frames, so nothing drifts.

## 1. The reference

- The person puts the video file in `inputs/` (MP4 or MOV; any size, frame rate or length). Tell them exactly that:
  "Put the video in the `inputs` folder inside this project folder, then tell me its name."
- Only a link? Many apps can save a post's video (download or "save video"), and screen recordings work too (record
  it playing full screen, then trim). Use only videos they may use (SKILL.md §7). Don't download from sites yourself
  unless the person asks you to and the site allows it.
- Long video, only part wanted: study just that part (`--start` / `--end`, below). Replicas of 5-40 s go best.
- Pick ids: the study gets the reference's name (`watch`), the replica `my-<study>` (`my-watch`). The tools refuse a
  video with the same name as a study, so a render and a reference never get mixed up.

## 2. Study it

```
node studio/tools/study.mjs "inputs/<file>" --id=<study> [--start=12 --end=31.5]
```
A few seconds for a short video. It makes `work/<study>/`:

| File | What it is |
|---|---|
| `reference.mp4` | the reference at a steady frame rate. Every F number means a frame of this file |
| `overview.jpg` | the whole video on one sheet: the first frame of every scene plus frames spread over it. **Look first** |
| `sheets/F0000-0029.jpg` ... | every frame, 30 per sheet, labelled `F<n>` (and `<s>S` on whole seconds). Red label = a cut, orange = a jump |
| `sound.jpg` | the loudness frame by frame (blue), sound hits (yellow lines, labelled), cuts (red) |
| `audio.wav` | its sound, lined up with frame 0 |
| `study.json` | the numbers: size, frame rate, scenes with their background colour, cuts, jumps, holds, hits, loudness |
| `BREAKDOWN.md` | the breakdown to fill in (written once; running the study again never overwrites it) |

What the words mean: a **cut** is a frame where the whole picture changes (a new scene starts there). A **jump** is
something changing in one frame (a pop, a swap, or a cut between two similar scenes: if a new layout starts there,
treat it as a scene start). A **hold** is 6+ frames where nothing moves (a faint fade or a small settle breaks a
hold; a very slow drift can still read as one, so look when it matters). A **hit** is a sudden sound (a click, a pop,
a word starting).

Open `overview.jpg` for the person (`node studio/tools/show.mjs work/<study>/overview.jpg`) and say in a few plain
lines what happens: "4 scenes: the logo builds (0-2 s), three phones slide in (2-5 s), ..." Then fill in
`BREAKDOWN.md` from the sheets, scene by scene. Every row is something the build copies, so be exact:
- the background (colour from study.json, or measured);
- every element: what it is, where (px), font / size / weight / colour, the frame it first shows, how it enters (from
  where, over which frames), how and when it leaves;
- every move: element, `F..` to `F..`, from where to where, and its curve (from `measure.mjs --fit`, §3);
- the sound in that scene.
Look at the first frame of every cut, every entrance and every word: most mistakes hide there (a word half bright, a
scene starting a frame early). Then show the person a short plan (SKILL.md §3).

## 3. Read and measure

**Look closer** at any frames, with coordinates:
```
node studio/tools/look.mjs <study> 96-120 --every=4          a sheet of those frames
node studio/tools/look.mjs <study> 110 --crop=600,300,700,240 --grid     one frame, cut out and enlarged, with a
                                                              grid in the video's own pixels (labels every 100/50/20/10 px)
```
Writes `work/look/...jpg`. `<study>` can also be a video id (its render in `output/`) or any file.

**Measure** an element over frames, inside a box that holds only that element (read the box off a `--grid` look):
```
node studio/tools/measure.mjs <study> --box=x,y,w,h --frames=96-130 [--ink=dark|light|#RRGGBB] [--fit] [--code=mx]
```
Inside the box, every pixel that differs from the box's edge colour is "ink". `--ink=dark` counts only darker pixels
(dark text on light), `light` only lighter, `#RRGGBB` only pixels near that colour (one coloured element among
others). Per frame it prints:
- `x0 y0 x1 y1`: the ink box (x1/y1 one past the last pixel, so width = x1 - x0); `cx cy` its centre;
- `mx my`: the weighted centre, to a fraction of a pixel. Best for tracking a move;
- `w h`: the box size (a scale animation shows here); `colour`: the solid ink colour (hex); `amt`: how much ink,
  1 = the fullest frame (a fade shows here: `--fit=amt`).

**Curves.** For a move, measure from 2-3 frames before it starts to 2-3 frames after it lands, inside one scene,
with `--fit` (or `--fit=mx`, `--fit=w`, `--fit=amt` for a column). It prints the best matching curves, each with its
error and the line of code to paste, for example `ramp(f, 12, 30, 400, 0, "cubicOut")`; `use:` picks the simplest
that fits. Each fit finds its own start and end values, so a move that is still settling on the last frame, or that
leaves the frame, still gets the right numbers. Which column:
- a slide or a camera move: `mx` / `my` (the element's centre);
- a pop or a scale: `w` (or `h`). Frames before it appears count as 0, and the fit also prints the line as a scale
  (`settle(f, 6, 0, 1, {...})` for `transform: scale(...)`);
- a fade: `amt` (it follows the opacity: 0 = not there, 1 = full);
- a spring (an overshoot, a bounce) prints as `settle(...)`.
If nothing fits within about 1-2 px, the move has two parts (fit each), or something else enters the box (make the
box smaller), or it rides on a camera move (measure the camera on something still, and subtract). A range across a
cut is refused: moves never run across a cut. `--code=mx` prints the measured values as a `track([...])` path that
follows them exactly.

**Fonts.** Ask the person if they know the font. Otherwise compare letter shapes zoomed in (`a g R t y 1`) with
candidates. Free look-alikes: SF Pro or Helvetica -> Inter; Circular, Gilroy, Graphik -> Plus Jakarta Sans, DM Sans,
Manrope or Figtree; Product Sans -> Outfit or Poppins; Montserrat and Poppins are themselves free; serif titles ->
Instrument Serif or Playfair Display; mono -> JetBrains Mono or Geist Mono. A font the person owns (.otf/.ttf/.woff2)
can be used exactly (`localFont` in `kit/replica.js`). In the video's file:
```jsx
import { localFont } from "../../kit/replica.js";
const TITLE = localFont("Brand Sans", "fonts/BrandSans-Bold.woff2", { weight: "700" });
```
**Font size**: put the word in at a guessed size, measure the same word in ours (`measure.mjs --ours=<id> --box=...
--frames=<a still frame>`), then size x (reference height / our height). One round lands within a pixel. If the width
still differs, the letter spacing differs: `letterSpacing` += (reference width - our width) / (letters - 1).
**Text colour**: thin text (under about 60 px) measures darker or lighter than its CSS colour, because of
anti-aliasing: set the colour, measure ours, and correct it once by the difference.

**Positions**: place the element, measure ours, move it by the difference of the centres (`cx` or `mx`), repeat
once. Text boxes in the browser include line height and side bearings, so always correct by measuring, not by
calculating.

## 4. Build, one scene at a time

```
node studio/tools/new-video.mjs my-<study> --like=<study>          (add --3d for 3D objects: references/3d.md)
```
It registers the video with the reference's exact size, frame rate and length, records the reference for
`compare.mjs` and `check.mjs`, and writes `studio/src/videos/my-<study>/Video.jsx` with one `<Span>` per scene, each
on the scene's background with a grey "not built yet" note.

How the code reads (frames, not seconds; `kit/replica.js`):
```jsx
const f = useCurrentFrame();                        // the frame being drawn; inside <Span> too, it stays absolute
ramp(f, 12, 30, -400, 0, "cubicOut")               // a value moving from F12 to F30 on a curve
keys(f, [[12, -400, "cubicOut"], [30, 0], [80, 0, "expoIn"], [92, 1500]])   // several moves, like keyframes
settle(f, 40, 0, 1, { zeta: 0.45, w: 0.32 })       // a spring (from measure.mjs --fit)
const X = track([[78, 1621], [80, 1402.5], [84, 1188]]);   // outside the component; X(f) follows measured points
<Span from={75} to={149}>...</Span>                 // a scene that exists only on those frames (both included)
```
Curve names: `linear`, `sineIn/Out/InOut`, `quad...`, `cubic...`, `quart...`, `quint...`, `expo...`, `circIn/Out`,
`backIn/Out`, `ease`, `easeIn`, `easeOut`, `easeInOut`, `easyEase` (After Effects' default), or `[x1, y1, x2, y2]`
for any bezier.

Patterns (positions in px of the video frame; `position: "absolute"` inside the scene):
```jsx
// slide in with a fade
<div style={{ position: "absolute", left: 960, top: 540, transform: `translate(-50%, -50%) translateX(${ramp(f, 12, 30, -80, 0, "cubicOut")}px)`,
  opacity: ramp(f, 12, 22, 0, 1, "linear"), fontFamily: TITLE, fontSize: 96, fontWeight: 800, color: "#111" }}>Launch day</div>
// pop with overshoot
transform: `scale(${settle(f, 40, 0, 1, { zeta: 0.45, w: 0.32 })})`
// rise from behind a line (mask): the outer box clips
<div style={{ position: "absolute", left, top, overflow: "hidden" }}><div style={{ transform: `translateY(${ramp(f, 20, 36, 110, 0, "expoOut")}%)` }}>Text</div></div>
// wipe on
clipPath: `inset(0 ${ramp(f, 50, 70, 100, 0, "cubicInOut")}% 0 0)`
// counter
{Math.round(ramp(f, 30, 75, 0, 128, "cubicOut"))}%
// typing
{text.slice(0, Math.floor(ramp(f, 10, 40, 0, text.length, "linear")))}
// a camera push on the whole scene: wrap it
<AbsoluteFill style={{ transform: `scale(${ramp(f, 75, 149, 1, 1.08, "sineInOut")})`, transformOrigin: "50% 50%" }}>...</AbsoluteFill>
// a logo or picture (copy it from inputs/ to studio/public/ first)
<Img src={staticFile("logo.png")} style={{ position: "absolute", left: 860, top: 480, height: 120 }} />
```
(`Img` and `staticFile` come from `remotion`.) Blur in or out: `filter: blur(${ramp(...)}px)`. Shadows, gradients and
rounded corners are plain CSS. For more building blocks (word-by-word titles, cards, bars), see
`references/building.md` §3; those count in seconds.

**Fast moves** (over about 45 px a frame): zoom into those frames of the reference (`look.mjs <study> 61-66 --crop=...
--zoom=2`). If the moving element is smeared along its path, the reference has motion blur: copy it by wrapping the
element (below). If its edges stay crisp, leave the blur out: a recreation copies the reference.
```jsx
<DirBlur x={speedBlur(speed((t) => X(t), f))}>...</DirBlur>       // blur along the move, from its speed
```

**The compare loop** (after every change that matters):
```
node studio/tools/compare.mjs my-<study> 96 104 112 120 [--box=x,y,w,h] [--hq]
```
Each row: REF | OURS | MIX (50/50: an offset shows as a double edge) | DIFF (bright = different) with a score. Under
1.5 is a match, under 5 close (anti-aliasing, a substitute font), more: look. An exact copy of flat graphics scores
0-0.3; compression noise in a busy reference adds 1-2. A frame with only the background on it that scores over 0.5
means the background colour is a little off: measure it (the last column of `measure.mjs` is the colour around the
box) and use that. Without frames it takes the first, middle and last frame of every scene. `--box` zooms into an
area; `--hq` draws ours at 4x like the final render (slower, for the last checks). Pick the frames where things
happen: first frames of entrances, the middle of moves, landings. Fix the biggest difference first. Remove the grey
note when a scene is done. Now and then, open a sheet for the person (`show.mjs`): "the original on the left, mine
next to it".

## 5. Make it theirs

Change only what the person asked to change, and keep the reference's language:
- **Text**: their exact words, in the reference's font, size, weight and colour, on the same centre (or the same left
  edge, if the reference is left-aligned), with the same rhythm (words that appeared 4 frames apart still do). Longer
  text: same size if it fits; otherwise the smallest size cut that fits. A move travels further on the same frames
  and the same curve. Don't re-time anything: the sound stays in sync.
- **Logos**: their real file only (SVG or PNG, ask for it). Never draw, trace or generate one. Fit it to the original
  logo's height (or its box), centred where the original's centre was.
- **Product, screenshots, photos**: their own files, at least the size shown (ideally 2x). The kit doesn't generate
  pictures or faces.
- **Colours**: their brand hex codes in the places the reference's colours were.
- **Numbers and names**: theirs and real. Never invent a stat, a customer or a review.
- **Boxes around new text** (a button, a pill, a tag): keep the reference's padding, so the box grows or shrinks with
  the text and stays centred where it was. A box of fixed size in a layout (a card in a row) keeps its size, and the
  text is fitted inside it.
After the changes, compare and check scores rise where the content changed (2-5, more for longer text): judge only the
parts that didn't change. Record every change in `PROGRESS.md`.

## 6. Sound

`sound.mjs` builds one soundtrack per video (`work/sound/<id>.wav`, exactly the video's length) and attaches it, so
every render has it. Peaks stay at or under -1.5 dB. It draws `work/sound/<id>.jpg`: the reference's sound above (blue),
the new soundtrack below (green), muted spans in red, each voice as a bar marked VOICE. Open it and look.

| They want | Command |
|---|---|
| the reference's own sound | `node studio/tools/sound.mjs <id> make` |
| the reference's sound with its voice line swapped for theirs | `... make --mute=147-240 --voice=inputs/their-line.mp3` |
| their own music (and their voice) | `... make --music=inputs/song.mp3 [--start=12.5] [--voice=inputs/line.mp3 --mute=147-240 --at=150]` |
| no sound | `node studio/tools/sound.mjs <id> none` |

- `--mute=a-b`: the frames of the old line (read them off `sound.jpg`: the hits mark where words start; give a few
  frames of margin). Several: `--mute=60-110,200-240` with `--voice=a.mp3,b.mp3`.
- The new line starts where the old one started (found inside the muted span), at the old line's loudness. Override
  with `--at=<frame>` or `--at=2.4s`, and `--gain=-3` (dB). Silence at the start of their file is trimmed.
- **Music under the old voice**: muting the line also mutes the music under it (a hole shows on the picture). Tell
  the person and offer: `--duck=-15` instead (the music continues quieter; the old voice can still be faintly heard),
  or their own music under their voice.
- The person makes the voice-over with a tool they like (for example ElevenLabs, or their own recording) and saves an
  MP3 or WAV in `inputs/`. Keep it about as long as the old line, or the pictures it belongs to won't match.
- `--music-gain=-3` turns the music down. `node studio/tools/sound.mjs <id> show` prints the current soundtrack.
- A version for their brand or product with the original's sound: say once that the original's music may not be
  theirs to use commercially, and offer their own (`--music`).
- Frame and loudness checks don't replace listening: say what you did ("their line starts at 4.9 s, where the old one started") and ask the person to
  listen to the draft.

## 7. Render, check, deliver

1. Draft (seconds): `node studio/tools/render.mjs <id> --draft`, then
   `node studio/tools/check.mjs output/drafts/<id>_draft.mp4 --ref`. It checks the size, frame rate, length and colour
   tags, finds still stretches and sudden jumps the reference doesn't have, and against the reference: every cut in
   the same frame, how close each second looks, and whether the sound is in sync. Fix every `FIX` line.
2. Last compare at 4x on the key moments: `node studio/tools/compare.mjs <id> <8-12 frames> --hq`.
3. Final (minutes, in the background): `node studio/tools/render.mjs <id>`. It draws every frame at 4x and shrinks it,
   so slow moves glide instead of stepping a pixel at a time. Then `node studio/tools/check.mjs <id> --ref`.
4. Deliver: save a sheet of 4 key moments next to the video (`node studio/tools/compare.mjs <id> <4 frames> --hq
   --keep` -> `output/<id>_compare-1.jpg`) and open both for the person (`node studio/tools/show.mjs output/<id>.mp4
   output/<id>_compare-1.jpg`). Say where the file is (`output/<id>.mp4`, its length and size; drafts are in
   `output/drafts/`, the final is the one to post), one line per change, and anything that isn't exact and why (a
   substitute font, a different 3D model). Ask them to watch it with the sound on. If they will post it: a credit line
   for the original creator (and for a 3D model, if its licence asks).

A flaw found before the person has the file: fix it and render again with `--overwrite`. Once they have it, changes
are a new version (§8).

## 8. Notes rounds

The person watches and writes notes ("at 0:05 the logo is too small"). Each round:
1. `node studio/tools/new-video.mjs <id>-v2 --from=<id>`: a copy with the same reference and soundtrack. The delivered
   file and code stay as they were.
2. Turn each note into a frame number (seconds x fps), look at those frames (`look.mjs`, `compare.mjs`), fix only what
   the notes touch. `references/review-notes.md` maps common notes ("too fast", "choppy", "pops in") to fixes. If a
   note is unclear, pick the likeliest reading, build it, and say in one line how you read it.
3. Draft, check, final, and reply with one line per note saying what changed.

## 9. When something goes wrong

| What you see | Do this |
|---|---|
| study: "HDR video" | colours look washed out: ask for a normal (SDR) export of the video if they can get one |
| study: "the frame rate varies" | fine: the reference copy is made steady; use its frame numbers everywhere |
| study finds no cuts but there are scene changes | they're fades, wipes or cuts between similar frames (orange jumps): add `<Span>`s by hand at the frames you see |
| compare: "ours is resized to compare" | the video's size differs from the reference's: fix width/height in `src/videos.js` |
| compare scores stay around 3-5 on text | usually the font (a substitute) or the size: measure both and correct (§3) |
| ours looks right in stills but the check says a cut is late | a `<Span>`'s from/to is off by the frames it says |
| a still or render fails with "could not be drawn" | the message names the problem (a typo, a wrong import); fix the video's code and run again |
| text renders in a serif font | the font didn't load: check the font's import name and weights, and the internet connection |
| sound out of sync after a picture change | make the soundtrack again (`sound.mjs <id> make ...` with the same options) and render again |
| a render takes very long | normal for the final at 4x (minutes); use drafts while building; 3D is slower still |
