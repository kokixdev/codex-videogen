# Motion basics: what makes motion graphics feel smooth and clear

These are the basics that matter most, learned from real review rounds on launch videos. Each rule names the
complaint it prevents, so you can recognise it in someone's notes. They are about how things move, not about a
particular look: they apply to any brand and any concept.

## Contents
1. Smooth beats fast (timing numbers)
2. Never stuck, never popping
3. One idea at a time
4. What has landed stays put
5. A short video's shape
6. Things that belong together move together
7. Readable at a glance
8. Which ease for what
9. The camera
10. Colour, emphasis, dimming
11. Sound
12. First-draft checklist

## 1. Smooth beats fast

The note people send most: "the animations are too fast… they appear fast and then they just stay". Motion that
lands in a few frames looks cheap; motion that takes its time and settles softly looks expensive. When unsure, go longer.

| What | Duration | Ease |
|---|---|---|
| An element entering (rise + fade) | 0.6-1.0 s, rising 20-40 px | `EASE.out` (quick start, long soft settle) |
| Words appearing one by one | 0.12-0.16 s apart, each 0.7-0.9 s | `EASE.out` |
| A group of cards or items | 0.15-0.25 s apart | `EASE.out` |
| A move from one place to another (glide) | 0.8-1.6 s; longer for longer distances (twice the distance = about 1.4x the time) | `EASE.inOut` |
| A counter or bar filling | 1.2-2.0 s | `EASE.inOut` |
| A full-screen wipe or hand-off to a new scene | 0.7-1.0 s | `EASE.inOut` |
| A scene's slow camera zoom | the whole scene, about 4-6 % | `EASE.soft` |
| A ping (ring that rings out) | 0.8-1.0 s | `EASE.out` |
| A button press | dip 0.1 s, back 0.4 s | out, then soft |

No bounces, overshoots, spins or slams. Things arrive and settle; nothing springs past its spot and back.

## 2. Never stuck, never popping

- **Something always moves.** A frame where nothing moves for a second reads as "stuck" or "frozen", even when the
  text is still being read. Keep a slow camera zoom/drift on every scene (`Camera`) and a living background
  (`Backdrop`), and don't leave more than about 1 s between one action and the next.
- **Overlap actions.** Start the next entrance while the last one is still settling. A burst of moves followed by a
  long hold feels like "fast, then stuck"; the same moves spread out and overlapping feel smooth.
- **Nothing pops in or out.** Every appearance is eased (fade + move, a wipe, a draw). Every exit is a move off the
  frame or a hand-off to the next scene. Nothing vanishes on one frame while it is in view.
- **Scenes hand over.** Let the next scene start 0.3-0.6 s before the last one ends (they overlap in the `Scene` list),
  or let one object carry from one scene into the next. Never fade to an empty background between scenes.
- **No ghosted text at a hand-over.** Two text layouts cross-fading on top of each other look like a mistake. Let the
  outgoing text leave first (`Enter out={...}`: it lifts and fades in 0.45 s) and bring the new text in as it goes,
  or put the new text where the old one isn't. A scene that a wipe covers (a panel coming up over it) keeps full
  strength until it is fully covered: `fadeOut={0}` and `to` = the end of the wipe.
- **No stop inside a move.** When a move passes through a point on its way somewhere (a push that turns into a dive),
  it keeps its speed through that point. Easing to a stop and starting again reads as a stutter.

## 3. One idea at a time

"It moves at the same time the other thing appears, and it gets confusing." Two new things at once means neither is
understood.
- Sequence the beats: each reveal is finished, or clearly under way, before the next starts.
- Reading time: hold text on screen for about **0.3 s per word + 1 s** before it moves or leaves. A title holds about
  0.7 s after its last word lands before it moves anywhere.
- A new element appears near where the eye already is (next to what was just read) and moves in the reading
  direction, not in an empty corner.
- If something on screen can't be understood without words, add a short label (2-4 words) and say you added it.

## 4. What has landed stays put

- **No late changes.** A highlight arrives with its word (the `Words` highlight does this); never highlight a word
  after the line has landed, and never shift the neighbouring words afterwards. "If you highlight after, it seems like
  a bug."
- **No standing rings.** A ring left around something after a ping looks like a bug. Pings ring out and disappear.
- **Rings and pops are centred** on what they mark (`Ping` scales from its centre).
- **Final text holds still.** End-card text, URLs and labels don't drift with a camera zoom after they arrive if that
  makes them look like they are changing shape; a very slow (1-2 %) zoom of the whole card is fine.
- **Counters don't push their neighbours.** A number that gains a digit must not shift what's beside it (`Counter`
  reserves its widest width).

## 5. A short video's shape

For 15-45 s videos (launches, promos, explainers, social clips):

| Part | Length | What it does |
|---|---|---|
| Hook | 0-3 s | the most interesting line or picture first; the first element starts entering by 0.15 s (frame 0 may be the background as it starts to move, but no empty opening second) |
| The idea | 3-5 s | what this is, in one sentence on screen |
| 2-3 beats | 4-7 s each | one point per beat, shown working (a product UI, a chart, steps), not described |
| Payoff | 3-5 s | the result, the number, the "so what" (the biggest type in the video) |
| End card | 3-5 s | logo or name, URL or call to action, on screen for 3 s or more |

**Short videos (under 15 s)**: hook and idea together in the first 3-4 s (one headline), one beat that shows it
(4-5 s), end card 3 s. Leave out the separate payoff; the beat ends on the result.

Rules of thumb: one idea per scene; scenes 3-7 s; a vertical (9:16) video for Reels/TikTok/Shorts keeps text inside the
middle of the frame (clear of the top 220 px and the bottom 380 px, where the apps put their buttons and captions).

## 6. Things that belong together move together

- **One curve.** A counter and the bar, ring or line it describes use the same start, length and ease, so they arrive
  together (`Counter` and `Bar` with the same `at`/`dur`/`ease`).
- **Changes happen when the cause gets there.** A step lights up when the progress line reaches it, a sound plays when
  a thing lands: compute the moment with `whenReaches(fraction, at, dur, ease)` instead of guessing a time.
- **Honest numbers.** Counters start from 0 (or the real starting value) and each bar grows in proportion to its value.
  Figures that aren't real get a small "Example data" label.
- **Give a fill a little story.** A bar or progress line that just fills is "boring": let something happen along the
  way (steps lighting up, a value counting, a label changing).

## 7. Readable at a glance

Sizes at 1080 px (the kit scales them with `useUnit()`):

| Text | Size | Weight |
|---|---|---|
| Headline | 100-130 px | 700 |
| Scene title | 64-80 px | 700 |
| The key number (payoff) | 160-220 px | 800 |
| Body / card text | 30-40 px (never under 26) | 500 |
| Labels, small caps | 24-28 px (never under 24) | 600 |

- **One accent colour** for what the eye should follow (highlights, active states, the button). Everything else
  stays neutral.
- **Solid colours for text.** A secondary text tone is a solid darker grey (or the dark ink at about 70 %), never
  see-through text on a busy background.
- **Clear ground under text.** Text on a busy area gets a card or a soft plain area behind it.
- **Cards hug their content** with equal padding on all sides.
- Short lines: 2-6 words per line for headlines; break long headlines into two lines (`\n` in `Words`).

## 8. Which ease for what

| Ease | Feel | Use for |
|---|---|---|
| `EASE.out` | quick start, long soft landing | entrances, words, pings: anything arriving |
| `EASE.outSoft` | gentler arrival | large objects arriving, highlight pills |
| `EASE.inOut` | slow, fast, slow | moves from rest to rest: glides, counters, bars, wipes, sweeps |
| `EASE.soft` | very gentle in and out | camera zooms, fades |
| `EASE.in` | slow start, leaves fast | leaving (rare: prefer hand-offs) |
| `EASE.linear` | constant | only for endless motion (a scrolling background, a rotating loader) |

A sweep or scan that crosses the screen is one `inOut` from a standstill: slow start, fast middle, slow end ("start
slow, in the middle fast, end slow"). Things it passes start when it reaches them.

## 9. The camera

- Every scene has a slow camera: a zoom of about 4-6 % over the scene (`zoom={[1.06, 1]}` pull-out or
  `[1, 1.05]` push-in) plus a tiny drift. It keeps still layouts alive.
- A new scene may continue the previous scene's push: start it slightly zoomed in (about 1.1-1.25x) and ease to 1x
  over 1.5 s from its first word. Not more ("not so heavily zoomed in").
- Moving the camera from one card to the next: a slow constant drift under the whole sequence with each move eased on
  top, so the camera never fully stops between cards.

## 10. Colour, emphasis, dimming

- **Colour changes are wipes, not cross-fades.** A cross-fade from grey to the accent shows a muddy mix for a few
  frames; wipe the coloured version in from the left over 0.4 s (`Reveal`).
- **Dim what's done.** When attention moves on, ease finished elements to about 60 % opacity and leave them there.
  Don't remove them, and don't blur them (people dislike the blur).
- **Emphasis**: a highlight pill on the key word, the key number as the biggest type, a ping when something lands.
  One emphasis at a time.

## 11. Sound (if the video has sound)

- Music under everything, faded in (0.3 s) and out (1.5 s) (`Music`). Pick music whose energy matches the cuts; put
  the payoff on a strong beat if you can (shift the payoff scene or `startAt`).
- Sound effects on events, not everywhere: a soft whoosh when a headline or panel enters, a small click or pop when
  something lands or is pressed, a riser before the payoff. Keep them a little under the music in loudness and land
  them on the exact frame of their event (`Sfx at={...}`, use `whenReaches` for timed events).
- Never use songs or sounds the person doesn't have the rights to. They supply the files.

## 12. First-draft checklist

Before showing anything, check the stills and the motion check (`references/checking.md`) for:
- [ ] the first element entering by 0.15 s; nothing still for a second or more (except the final hold)
- [ ] no ghosted text at scene hand-overs (look at the overlap frames)
- [ ] entrances 0.6 s or longer, settling softly; no pops, bounces or snaps
- [ ] one new thing at a time; every text held long enough to read
- [ ] highlights arrive with their words; nothing shifts after it lands; no rings left standing
- [ ] linked numbers and bars on one curve; example figures labelled
- [ ] text sizes as in §7; one accent colour; nothing small and grey on a busy area
- [ ] scenes hand over without an empty frame; the URL / call to action stays 3 s or more
