# Building a video: the studio, the kit, patterns, Remotion rules

## Contents
1. The project folder
2. How a video is put together
3. The kit (every building block)
4. Patterns (copy and adapt)
5. Brand, fonts, images, logos
6. Sound
7. Remotion rules (what breaks renders)
8. Versions

## 1. The project folder

```
<project>/
  START HERE.md, AGENTS.md
  PROGRESS.md                where things stand (read it first in every chat)
  inputs/                    the person's files: reference videos, logos, images, voice-overs, music (as they gave them)
  work/                      studies of references (work/<study>/), soundtracks (work/sound/), look/compare/measure output
  output/                    finished videos (<id>.mp4); drafts in drafts/, stills in stills/<id>/
  studio/                    the Remotion project (made by setup)
    src/videos.js            the list of videos: id, component, frames, fps, size (+ ref, sound, gl)
    src/videos/<id>/Video.jsx   one folder per video
    src/kit/                 motion.jsx (building blocks), replica.js (frame-exact moves), three.jsx (3D),
                             theme.js (colours, BRAND), fonts.js (the font)
    public/                  files a video uses (copy them here from inputs/): staticFile("logo.png")
    tools/                   study, look, measure, compare, sound, stills, render, check, new-video, show, doctor
  .agents/skills/motion-kit/ this skill
```

`new-video.mjs --format=` makes `wide` 1920x1080, `vertical` 1080x1920 or `square` 1080x1080, at 30 fps (a replica
copies its reference's size and frame rate instead). One `Video.jsx` can be registered twice (two lines in `videos.js`
with different sizes) when its layout adapts with `useTall()`.

## 2. How a video is put together

```jsx
import React from "react";
import { AbsoluteFill } from "remotion";
import { Backdrop, Camera, Enter, Scene, THEME, Words, useUnit, useTall } from "../../kit/index.js";

export default function Video() {
  return (
    <AbsoluteFill>
      <Backdrop />                                             {/* living background under every scene */}
      <Scene from={0} to={4.5} fadeIn={0} fadeOut={0.5}><Hook /></Scene>
      <Scene from={4.0} to={9.5}><Point1 /></Scene>              {/* starts 0.5 s before the last ends */}
      <Scene from={9.0} to={14} fadeOut={0}><EndCard /></Scene>
    </AbsoluteFill>
  );
}

function Hook() {
  const u = useUnit();                                         // multiply every size by u
  return (
    <Camera zoom={[1.06, 1]}>                                  {/* slow pull-out over the scene */}
      <AbsoluteFill style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
        <Words text="Your headline here" highlight="here" at={0.2} style={{ fontSize: 120 * u, fontWeight: 700, letterSpacing: -2 * u }} />
        <Enter at={1.3}><div style={{ fontSize: 40 * u, color: THEME.muted, marginTop: 30 * u }}>A line under it</div></Enter>
      </AbsoluteFill>
    </Camera>
  );
}
```

- **Times are seconds, counted from the start of the scene** a component sits in. Moving a whole scene = change its
  `from`/`to` only.
- **Sizes are px at 1080 and multiplied by `useUnit()`** so the same layout works in every format. Use `useTall()` to
  stack things vertically in 9:16 (`flexDirection: tall ? "column" : "row"`) and to break headlines into two lines.
- Lay out with flexbox (`AbsoluteFill` + `display: flex`); use absolute positions only for things that move freely.
- Keep the video's timeline readable: put the times you reuse in constants at the top (`const FILL_AT = 2.5`), and
  describe the scenes in a comment at the top of the file (the example does).

## 3. The kit (`studio/src/kit/motion.jsx`)

All imported from `"../../kit/index.js"`. Times in seconds (scene time), sizes in px at 1080 (scaled for you).

**Time and easing**
| Name | What it does |
|---|---|
| `EASE.out / outSoft / inOut / soft / in / linear` | the eases (which for what: `motion-basics.md` §8) |
| `useTime()` | seconds since the scene started |
| `useSceneLength()` | the scene's length in seconds |
| `progress(t, at, dur, ease)` | 0..1 between `at` and `at+dur`, eased: the basis of every custom animation |
| `keys(t, [[0, 0], [0.8, 1, EASE.out], [3, 1], [3.6, 0]])` | keyframes; the ease sits on the key it arrives at |
| `whenReaches(frac, at, dur, ease)` | when an eased move reaches `frac` of its way: start what it drives then |
| `mix(a, b, p)`, `clamp01(v)` | blend two numbers; clamp to 0..1 |
| `useUnit()`, `useTall()` | size multiplier; true for vertical videos |

**Structure**
| Component | Props (defaults) | Use |
|---|---|---|
| `Scene` | `from, to` (s, video time), `fadeIn=0.4, fadeOut=0.4` | a part of the video; its children's clock starts at 0 |
| `Camera` | `zoom=[1.05,1], drift=[0,-6]` (px/s), `at=0, dur` (= scene), `ease=soft` | slow zoom + drift so a scene never stands still |
| `Backdrop` | `color, glow, strength=0.11, speed=1` | background with soft drifting glows (put it first, outside the scenes) |
| `Card` | `pad=40, style` | white rounded card with a shadow |

**Entrances and moves**
| Component | Props (defaults) | Use |
|---|---|---|
| `Enter` | `at, dur=0.9, y=28, x=0, scale=1, blur=0, ease=out, out, outDur=0.45` | rise/slide + fade in; `out` = time to leave again |
| `Reveal` | `at, dur=0.7, from="left"/"right"/"top"/"bottom", ease=inOut` | a wipe that uncovers its children |
| `Words` | `text` ("\n" = new line), `at, stagger=0.14, dur=0.8, y=22, blur=6, highlight, hlColor, hlInk, style` | headline word by word; `highlight` = a word or phrase that arrives on an accent pill |
| `Glide` | `from=[x,y], to=[x,y]` (frame px, centre of the child), `at, dur=1.1, ease=inOut, arc=0, scale=[1,1]` | move something along a gentle curve |
| `Ping` | `at, x="50%", y="50%", size=140, color, dur=0.9, width=4`; `fit, spread=28, radius=999` | one ring that rings out and disappears, inside a `position: relative` parent; `fit` = in the parent's own shape (buttons, pills, cards) |
| `usePress(at, depth=0.95)` | returns a scale | a button being clicked: `transform: scale(press)` |

**Numbers and charts**
| Component | Props (defaults) | Use |
|---|---|---|
| `Counter` | `from=0, to, at, dur=1.4, ease=inOut, decimals=0, prefix, suffix, align="left", style` | a counting number that keeps its width |
| `Bar` | `value` (0..1), `at, dur=1.2, ease=inOut, width=600, height=14, color, track, vertical` | a bar that fills; same `at/dur/ease` as its Counter |

**Sound**: `Music` (`src, volume=0.8, fadeIn=0.3, fadeOut=1.5, startAt=0`), `Sfx` (`src, at, volume=0.6`); files in
`studio/public`.

Anything the kit doesn't have, build from `useTime()` + `progress()` / `keys()` with inline styles (transform, opacity,
clipPath, SVG `strokeDashoffset` for drawing lines). Add a reusable piece to `motion.jsx` only when two videos need it.

## 4. Patterns (copy and adapt)

All of these are in the example video (`studio/src/videos/example/Video.jsx`) except where noted.

**Headline with a highlighted word** (example `Title`): `Words` with `highlight`, an eyebrow `Enter` before it, a
subtitle `Enter` about 1 s after the last word, `Camera zoom={[1.08, 1]}`.

**Cards one after another** (example `Steps`): map over the items, `Enter at={0.55 + i * 0.18} y={130} dur={1.0}`,
a `Ping` as each lands (`at + 0.55`).

**Progress line that lights each step** (example `Steps`): one `progress(t, FILL_AT, FILL_DUR, EASE.inOut)` for the
line; each step's moment is `whenReaches((i + 0.5) / n, FILL_AT, FILL_DUR, EASE.inOut)`; light the icon then with a
0.3 s fade and a `Ping`.

**Big number with a chart** (example `Numbers`): bars with staggered starts (`BAR_AT(i) = 0.9 + i * 0.12`), the
`Counter` on the tallest bar's exact `at/dur/ease`, an "EXAMPLE DATA" label for made-up figures.

**End card** (example `EndCard`): a dark panel wiping up over the last scene (`Reveal from="bottom"` on `EASE.inOut`;
the scene under it has `fadeOut={0}` and ends when the wipe ends), the logo (or a drawn ring), the name word by word,
the URL, a button with `usePress` and a `Ping fit` (a ring in the button's own pill shape). Hold 3 s or more; the
camera's slow zoom keeps the hold alive. No company name given: use the product or feature name; a call to action
that already holds the URL replaces the URL line.

**A screenshot or product image** (not in the example): copy it to `studio/public/`, then
```jsx
<Enter at={0.4} y={60} scale={0.96}>
  <Img src={staticFile("app.png")} style={{ width: 1200 * u, borderRadius: 24 * u, boxShadow: THEME.shadow, display: "block" }} />
</Enter>
```
Point at a detail with a slow push-in (`Camera zoom={[1, 1.15]} origin="70% 40%"`) and a `Ping` at the spot.

**A list that builds** (not in the example): rows `Enter at={0.4 + i * 0.25} x={-30} y={0}`; tick each one with a small
accent dot that scales in (`progress`) when its row lands; dim earlier rows to 0.6 opacity as the next one arrives.

**Moving one thing from scene to scene**: put it outside the two `Scene`s (directly in the video's `AbsoluteFill`)
and drive it with `Glide` or `keys()` on video time (`useCurrentFrame() / fps`), so it never disappears at the cut.

**A word that changes** ("for designers" → "for teams"): stack both words in one spot; wipe the old one out to the
top (`Reveal` in reverse, or `keys` on clipPath) while the new one rises in, 0.5 s, `EASE.inOut`; reserve the wider
word's width so the line doesn't jump.

## 5. Brand, fonts, images, logos

- **Colours**: `studio/src/kit/theme.js`. Set `accent` to the brand's main colour, `ink`/`dark` to its darkest,
  `bg` to a light neutral. Keep one accent. Check text contrast on the accent (`accentInk` white or near-black).
  The theme is shared by every video in this project folder (the example and the doctor's check image take it on too,
  and so would a re-render of an older video): one brand per folder.
- **Name, URL, call to action, logo**: `BRAND` in `theme.js`. `logo` is a file in `studio/public` (SVG or PNG with
  transparency), e.g. `"logo.svg"`; the example end card shows it instead of the drawn ring.
- **Font**: `studio/src/kit/fonts.js` uses local system fonts by default. An approved local font (.woff2/.ttf/.otf)
  can go in `studio/public/fonts/`. Load it with `localFont` from `kit/replica.js` or the equivalent:
  ```js
  import { staticFile, continueRender, delayRender } from "remotion";
  const h = delayRender("font");
  const face = new FontFace("Brand", `url(${staticFile("fonts/Brand-Bold.woff2")})`, { weight: "700" });
  face.load().then((f) => { document.fonts.add(f); continueRender(h); });
  export const FONT = "Brand, sans-serif";
  ```
- **Images**: `<Img src={staticFile("name.png")} />` (Remotion's `Img` waits until the picture has loaded; a plain
  `<img>` can render blank). Use the person's own images only; screenshots should be sharp at the size shown
  (at least the shown size, ideally 2x).
- **Icons**: `lucide-react` is installed: `import { Rocket } from "lucide-react"`, `<Rocket size={44 * u} strokeWidth={2} />`
  (names on lucide.dev).

## 6. Sound

- Put the files in `studio/public/` (e.g. `music/track.mp3`, `sfx/whoosh.wav`); mp3, wav, m4a and aac work.
- Music: `<Music src="music/track.mp3" volume={0.7} startAt={12} />` directly in the video's `AbsoluteFill` (not inside
  a Scene), so it runs the whole video. `startAt` skips into the song (seconds).
- Effects: `<Sfx src="sfx/whoosh.wav" at={4.0} volume={0.5} />` inside the scene whose event it marks (`at` is scene
  time). For an event at a computed moment, `at={whenReaches(...)}`.
- Previews and stills are silent; listen to the draft render. If music clips or effects are lost, lower `volume`.
- The person supplies music they have the rights to. Don't download songs from the internet.
- A replica's sound is made differently: `sound.mjs` builds one soundtrack from the reference's own sound (or their
  music) and the render lays it under the picture (`references/replicate.md` §6). A video uses one way or the other:
  when `videos.js` gives it a `sound`, the render ignores `<Music>`/`<Sfx>` inside it.

## 7. Remotion rules (what breaks renders)

Remotion renders each frame separately, in several browser tabs at once, in any order. So:
- **Everything is a function of the frame.** Animate only from `useTime()` / `useCurrentFrame()`. No CSS transitions
  or `@keyframes`, no `setTimeout`/`setInterval`, no `useState` timers: they render differently every time.
- **No `Math.random()`**: use `random("seed-" + i)` from `remotion` (the same value on every render).
- **Assets through `staticFile()`** from `studio/public`, never absolute disk paths. Remote URLs work but slow renders
  and break offline; download the file into `public/` instead.
- **`Img` for pictures, `@remotion/media`'s `Audio`/`Video`** (the kit's `Music`/`Sfx` use it) for media.
- **Keep heavy effects modest**: big `filter: blur()` on large areas and many box-shadows slow renders; blur only
  small things or only during a move.
- **Errors**: when `stills.mjs` or `render.mjs` fails, the message says what broke: a typo or a wrong import
  name shows its file and line; a problem while drawing names the frame and the reason. Fix and run again. "No video
  called X" lists the ids that exist.
- The live preview (`npm run studio` in `studio/`, then http://localhost:3000) is optional; the tools are enough.

## 8. Versions

- A new video: `node studio/tools/new-video.mjs "<name>" --format=vertical --seconds=20` (blank start) or
  `--from=example` (start from the example and change it).
- Every revision after a delivery is a new version: `node studio/tools/new-video.mjs <id>-v2 --from=<id>`. The
  delivered file (`output/<id>.mp4`) and its code stay as they were; `render.mjs` refuses to overwrite a final file
  (use `--overwrite` only for a file nobody has seen yet).
- Finished videos keep their id in the file name; tell the person which file is the latest.
