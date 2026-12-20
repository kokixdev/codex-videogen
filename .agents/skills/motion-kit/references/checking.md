# Checking a video before anyone sees it

You can't watch a video, but you can look at frames and measure motion. Do both every time; most problems people
send back are visible in one of the two.

## 1. Stills while building (each scene)

```
node studio/tools/stills.mjs <id> 4.2s 4.6s 5.0s 6.5s 8.9s
```
Writes full-size PNGs to `output/stills/<id>/` (F0126.png ...) and one labelled contact sheet `sheet.jpg` there
(frames in the order given, 3 per row for wide, 6 per row for vertical). Open the sheet; open a single PNG when you
need detail. Times can be seconds (`4.2s`) or frame numbers (`126`, `120-140`).

Ask for every moment you need in one run: each run bundles the studio first (several seconds, more on a slow
laptop) and replaces that video's previous stills.

Which moments to pick:
- the first frame of every scene, and the frame where the previous scene is half gone (the hand-off: look for two
  texts showing through each other, or a washed-out frame under a wipe);
- the middle of every entrance and move (is anything blurred, clipped, overlapping on the way?);
- the frame every group has landed (layout, spacing, alignment, text size);
- mid-count of every counter (does anything shift as it counts?);
- the last frame of the video (end card complete, URL readable).

Look for:
- text cut off at an edge, overlapping another element, or too small (`motion-basics.md` §7);
- something sitting in a corner with empty space elsewhere (unbalanced), cards with uneven padding;
- an element half-transparent or half-blurred where it should have landed (its `at` is too late or `dur` too long);
- a font that looks like Times New Roman (fonts didn't load: internet);
- an image missing or blank (wrong `staticFile` name, or a plain `<img>` instead of `Img`);
- in vertical videos: text inside the safe middle (clear of the top 220 px and bottom 380 px).

## 2. Draft render + motion check (the whole video)

```
node studio/tools/render.mjs <id> --draft
node studio/tools/check.mjs output/drafts/<id>_draft.mp4
```
A draft takes seconds (about 10 s for 18 s of video on a normal laptop). `check.mjs` prints:

| Line | Meaning | What to do |
|---|---|---|
| **still stretches** | 1 s or more where not one pixel changes (outside the last 1.5 s) | the video feels stuck there: add a `Camera` to that scene, keep the `Backdrop`, or start the next beat sooner |
| **quiet seconds** | seconds with almost no motion | fine for a deliberate calm hold (a headline being read, the end card); otherwise start the next action sooner or overlap two |
| **sudden jumps** | a frame that changes far more than the frames around it | a hard cut is fine if you meant it; otherwise something appeared, vanished, jumped or reflowed on that frame. Render stills of the two frames named (`stills.mjs <id> 423 424`) and find what changed |

Typical causes of a jump: a strong ease-out on a large wipe (its first frame covers a big area; use `EASE.inOut`), a
`Scene` with `fadeIn={0}` whose content is already visible, text that reflows (a counter gaining a digit, a word
swapped without reserving its width), an image that loads late (plain `<img>`), a `Ping` without a parent that has
`position: relative`.

The check measures the picture only. Also listen to a draft with sound when the video has music or effects (you can't
hear it: tell the person what plays when and ask them to check the sound).

## 3. Final render

```
node studio/tools/render.mjs <id>
```
Run it in the background: it draws every frame at 4x size and shrinks it back, which takes several times longer than
a draft (about 2-3 minutes for 18 s on a normal laptop; longer videos scale with length). Why: browsers put edges on
whole pixels, so slow moves (a drift, a gentle zoom, a settle) step 1 px at a time and look choppy. At 4x the steps are
a quarter pixel and the motion reads smooth. Then:
```
node studio/tools/check.mjs <id>
```
(an id means `output/<id>.mp4`). The 4x render often shows slightly more "quiet seconds" than the draft, because slow
moves become smoother; that's expected. Jumps and still stretches should match the draft.

If a final render already exists, `render.mjs` stops instead of overwriting it. Which to do:
- **you found a flaw before giving the file to anyone**: fix it and render again with `--overwrite` (versions are for
  what the person has seen);
- **the person has the file** (or asked for changes): make a new version (`new-video.mjs <id>-v2 --from=<id>`) and
  render that, so the delivered file stays as it was.

Parts only: `--frames=120-240` renders a range to `output/drafts/<id>_part.mp4` (for checking one stretch quickly).

## 4. Delivering

Give the person:
- the video and the sheet, opened on their screen (`node studio/tools/show.mjs output/<id>.mp4 output/stills/<id>/sheet.jpg`);
- the file path (`output/<id>.mp4`) and its length and format (drafts are in `output/drafts/`: the final is the one to use);
- one contact sheet of the key moments (`stills.mjs <id>` with no times gives 9 frames spread over the video);
- a short "what happens when" list (one line per scene, with times);
- anything you added that they didn't write (a label, a CTA) and anything you couldn't check (the sound).
