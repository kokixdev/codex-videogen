---
name: motion-kit
description: Recreate a user-supplied motion reference frame by frame or build a local Remotion promo from a brief, with frame measurement, 2D and 3D components, audio alignment, and render QA. Use for an animated product, brand, or typography video, or when Motion Kit is requested.
---

# Motion Kit

Choose either to recreate a reference the user can use, or to build a new animation from a brief. Preserve the reference dimensions, frame rate, and duration when they matter.

## Start in Codex

- Work in a separate project folder, not inside this skill. In Codex Video Studio, put editable app work in the selected app's project. Keep private inputs and QA under `work/` and final deliverables in ignored exports.
- Read `PROGRESS.md` when resuming. Use [the template](assets/PROGRESS-template.md) for a new project when it helps.
- Copy the local Remotion template using [setup](references/setup.md). Copying doesn't install anything. Use existing tools where available; get approval before downloading packages, a render browser, or a system runtime. No separate assistant subscription or connector is needed.
- Inspect stills and share useful previews in the requested channel. Only open a local viewer on request.
- Use only the user's own or licensed footage, music, marks, and fonts, supplied as local files. An ElevenLabs voice take is optional and must be requested or approved separately before generation.

## 1. Which route?

Once set up, if they haven't said, ask: "Do you have a video you'd like to recreate and make your own, or shall we
make one from your idea?" Options: **Recreate a video I like** / **Make one from my idea**. Note the answer in
`PROGRESS.md`.

## 2. Recreate a video (the full guide: `references/replicate.md`)

Each stage ends with something you show the person. Tick it off in `PROGRESS.md`.

1. **The reference.** Ask for the video file in `inputs/` (MP4 or MOV). Then ask, in one short question:
   - what it's for (practice, a post showing the recreation, or a version for their brand or product);
   - what to change (the words, logos and names, colours, the product, the voice line, the ending);
   - the sound: the original's, the original's with its voice line replaced by theirs, their own music, or none.
   Logos, images, voice files and 3D models go in `inputs/`. Never draw or invent a logo: ask for the real file.
   If it's for their brand or product and they keep the original's sound, say once that the original's music may not
   be theirs to use commercially, and offer their own music instead.
2. **Study**: `node studio/tools/study.mjs "inputs/<file>" --id=<study>` (`--start=` / `--end=` for part of a long
   video). It makes labelled sheets of every frame, finds the cuts, holds and sound hits, and starts
   `work/<study>/BREAKDOWN.md`. Look at the sheets, fill in the breakdown, and show the person the overview sheet with
   a short plain summary of the scenes.
3. **Plan**: a table in the chat: scene, frames, what's on screen, what's copied exactly, what changes. List what you
   need from them (logo files, their text, a voice file, a 3D model). Ask "Anything to change before I build?" and
   build when they say go.
4. **Build**: `node studio/tools/new-video.mjs my-<study> --like=<study>` (add `--3d` for 3D objects:
   `references/3d.md`). It copies the reference's size, frame rate and length, with one block per scene. Build one
   scene at a time and compare it with the reference (`node studio/tools/compare.mjs my-<study> <frames>`) until the
   sheets match. Measure, don't guess (`measure.mjs`).
5. **Make it theirs**: their words, logo, product and colours, in the reference's style and timing.
6. **Sound**: `node studio/tools/sound.mjs <id> make ...`: the original's sound, with its voice line swapped for
   theirs, or their own music. Every render then carries it.
7. **Render, check, deliver**: a draft and `check.mjs --ref`, then the final render in the background, the check
   again. Share the video and a comparison sheet with them, with one line per change.

## 3. Make one from a brief

1. **Brief.** Ask only what's missing:
   - what it's for and where it will be shown (a site, LinkedIn, Instagram/TikTok: that decides the format);
   - the format: wide (1920x1080), vertical (1080x1920) or square (1080x1080); the length (default 20-30 s);
   - the exact words to show. Use them word for word; anything you add (a label, a call to action) is listed as
     "added by me";
   - the look: brand colours (hex), logo file, font, or "the default neutral look" (`studio/src/kit/theme.js` and
     `fonts.js`; one look per project folder);
   - the end card: the product or company name, logo, web address, call to action. Never invent a company name;
   - music: a file of theirs in `inputs/`, or none.
2. **Plan** in the chat: a table of scenes (from-to seconds, what's on screen, how it moves), shaped as in
   `references/motion-basics.md` §5 (hook, the idea, 2-3 beats, payoff, end card), one idea per scene. Show it and go
   on unless they want changes.
3. **Build**: `node studio/tools/new-video.mjs "<name>" --format=wide --seconds=24`. Read `references/building.md`
   (the kit, patterns, Remotion rules) and the example video (`studio/src/videos/example/Video.jsx`, which uses every
   block). Set the brand in `theme.js` and `fonts.js` first. Build one scene at a time and check its stills.
4. **Check** (`references/checking.md`): stills at every scene change, mid-move and landing; a draft render and
   `check.mjs`. Fix what you see.
5. **Render** the final in the background, check it, and share the video and a stills sheet with them,
   with a short list of what happens when. Music: `node studio/tools/sound.mjs <id> make --music=inputs/<song>`.

## 4. Notes rounds (both routes)

People answer with notes ("at 0:05 the logo is too small", "it feels choppy"). For each round:
1. A new version as a copy, so the delivered one stays: `node studio/tools/new-video.mjs <id>-v2 --from=<id>`.
2. Map each note to its fix (`references/review-notes.md`). Change only what the notes touch. If a note is unclear,
   pick the likeliest reading, build it, and say in one line how you read it.
3. Check, render, and reply with one line per note saying what changed.
Never change or overwrite a file the person already has. A flaw you find before they have it: fix it and render
again with `--overwrite`.

## 5. The standards

- **Timing to the frame.** In a recreation, every cut, every word's first frame and every move's start and end come
  from the reference's own frame numbers (the sheets are labelled `F123`). Two frames late feels wrong even when
  nobody can say why.
- **Measure, don't eyeball.** Positions, sizes and curves come from `measure.mjs`, on the reference and on ours.
  Aim for within 1 px. The 50/50 mix in `compare.mjs` shows any offset as a double edge.
- **Look at the first frame of every cut, entrance and word.** Most mistakes hide there.
- **Smooth.** The final render draws every frame at 4x and shrinks it, so slow moves glide. In a recreation, copy
  the reference's motion blur (or its lack of it). From a brief: fast moves (over about 45 px a frame) get a speed
  blur, entrances take 0.6-1.0 s with a soft settle, something always moves, and nothing pops in or out
  (`references/motion-basics.md`).
- **Changes keep the reference's language**: its font, size, rhythm and centre; longer text travels further on the
  same frames, so the sound stays in sync.
- **Real assets only**: real logo files, their real text and numbers. Never invent a stat, a customer or a review.
- **Sound**: a swapped voice line lands where the old one started; peaks stay at or under -1.5 dB.
- **Keep every version.**

## 6. Honest limits (say them when they matter)

- Check still frames, timings, and loudness directly. Ask the user to watch a draft when audio or perceptual timing needs feedback.
- Filmed footage (people, real places) can't be redrawn in code. Use their own clips as video files, or leave those
  parts out. Graphics, text, shapes, screenshots, logos and 3D objects can all be rebuilt.
- Use a local MP3 or WAV for the voice-over. No paid audio generation is required.
- Default fonts are local system fonts. Match an exact reference font only with a licensed local copy; otherwise use a substitute.
- Rights: recreating a video to learn, or posting "I recreated this", is common: credit the original creator. Reuse
  the original's sound only where they're allowed to; a commercial version needs its own music.
- The Remotion runtime has a free licence for eligible users, including individuals. Check [Remotion's terms](https://www.remotion.dev/docs/license/pricing) when an organisation is rendering.

## 7. Commands (run from the project folder)

| What | Command |
|---|---|
| Set up / repair this computer | `node "<skill>/scripts/setup.mjs" "<project>"` (see [setup](references/setup.md)) |
| Is everything working? | `node studio/tools/doctor.mjs` |
| Study a reference | `node studio/tools/study.mjs "inputs/<file>" --id=<study> [--start=s --end=s]` |
| Look closer at frames | `node studio/tools/look.mjs <study \| id \| file> 100-160 [--every=2] [--crop=x,y,w,h] [--grid]` |
| Measure an element | `node studio/tools/measure.mjs <study \| file \| --ours=id> --box=x,y,w,h --frames=a-b [--ink=dark] [--fit]` |
| New video | `node studio/tools/new-video.mjs my-<study> --like=<study>` or `"<name>" --format=wide --seconds=20` (`--3d`) |
| Next version | `node studio/tools/new-video.mjs <id>-v2 --from=<id>` |
| Ours against the reference | `node studio/tools/compare.mjs <id> [frames] [--box=x,y,w,h] [--hq] [--keep]` |
| Stills of ours | `node studio/tools/stills.mjs <id> [frames or 2.5s ...] [--hq]` |
| Soundtrack | `node studio/tools/sound.mjs <id> make [--mute=a-b --voice=<file>] [--music=<file>]` / `none` |
| Draft render (fast) | `node studio/tools/render.mjs <id> --draft` -> `output/drafts/<id>_draft.mp4` |
| Final render (4x, smooth) | `node studio/tools/render.mjs <id>` -> `output/<id>.mp4` (minutes: in the background) |
| Check a render | `node studio/tools/check.mjs <id \| file.mp4> [--ref]` |
| Show the person a picture or video | `node studio/tools/show.mjs <path> [more ...]` (opens it on their screen) |
| Live preview (optional) | in `studio/`: `npm run studio` (Windows PowerShell: `npm.cmd run studio`), open http://localhost:3000 |

Videos are listed in `studio/src/videos.js`. Frame-exact helpers are in `studio/src/kit/replica.js`, 3D in
`studio/src/kit/three.jsx`, motion blocks in `studio/src/kit/motion.jsx`.
