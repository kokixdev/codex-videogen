# Review notes: what people say, what it usually means, the fix

People watch and send notes in their own words, often with a time ("at 0:06 ..."). Find the moment
(`stills.mjs <id> 6s 6.3s 6.6s`), match the note to a row, make the fix, and check that nothing else changed.

Rules for every round:
- **Change only what the notes touch.** Keep timing, look and wording they didn't mention exactly as it was.
- **"Like before, but..." means keep everything they liked** (same start time, same look) and change only the named
  property. "Same starting point, slower" means the same `at`, a longer `dur`.
- **Unclear note?** Pick the reading that fits their earlier notes, build it, and say in one line how you read it.
  People prefer seeing a version to answering questions.
- **Make a new version** (`new-video.mjs <id>-v2 --from=<id>`), then reply with one line per note saying what changed.

| The note says | What it usually means | Fix |
|---|---|---|
| "too fast", "make the animations longer" | entrances or moves land in under about 0.5 s | lengthen 1.5-2x (entrances 0.8-1.0 s, glides 1.0-1.6 s), keep `EASE.out` for entrances so they settle softly |
| "it appears fast and then just stays", "stuck", "lasts too long" | a burst of moves, then a long hold | overlap the actions, start the next beat sooner, make sure `Camera` and `Backdrop` run; cut the hold |
| "not smooth" (one move named) | the move starts or stops abruptly, or stops halfway and restarts | `EASE.inOut` for moves from rest to rest; no stop inside a move; longer duration |
| "choppy", "laggy", "like frame drops" (nothing specific) | slow moves stepping 1 px at a time in a draft | send the final 4x render (`render.mjs <id>`), not a draft |
| "confusing", "I don't understand X" | two things happen at once, or something has no label | one new thing at a time (move the second one 0.5-1 s later); add a 2-4 word label and say you added it |
| "boring" (a fill, a list, a static card) | nothing happens while it fills or holds | add a small story: items light up as a line passes, a value counts, a check mark, a ping, a slow push-in |
| "it disappears", "it just vanishes" | something fades out in place or is cut | keep it on screen, move it off the frame, or hand it to the next scene |
| "it moves / changes after it appears" | a late highlight, a reflow, a parent zoom | highlight with the word (`Words highlight`), reserve widths (`Counter` does), keep final text out of strong zooms |
| "the highlight looks like a bug" | the word is highlighted after the line landed | the highlight arrives with its word (`Words highlight="..."`), nothing in the line moves after |
| "there's an outline that stays" | a ring left standing after a ping | remove it; pings ring out and disappear |
| "not centred" | a ring or icon positioned from its corner, or uneven padding | centre with flexbox or `translate(-50%, -50%)`; equal padding on all sides |
| "hard to read", "too small" | type sized for a slide, thin grey text, a busy background | sizes from `motion-basics.md` §7; solid darker text colour; a card or clear area behind the text |
| "too much text" | body copy on screen | keep the title, drop the description, make the title bigger |
| "the numbers go up too early / late" | the counter isn't tied to what drives it | one shared `at/dur/ease` with its bar; start when the cause reaches it (`whenReaches`) |
| "start from zero" | counters starting from a big number or all counting to the same moment | each counts from 0 to its own value; bars in proportion |
| "make the logo / CTA stay longer" | end card under 3 s | hold 3-5 s; extend the last Scene and the video's `seconds` in `videos.js` |
| "shorter, but don't make it faster" | a beat too many | remove a whole beat (or a scene) and keep every speed; move later scenes earlier by the same amount |
| "the colour change looks bad" | a cross-fade between two colours shows a muddy mix | wipe the new colour in from one side (`Reveal`, 0.4 s) |
| "more emphasis on X" | X has the same weight as everything else | dim the rest to about 60 %, make X about 10-15 % bigger, a highlight pill or a ping on it |
| "the text should appear with the music / beat" | events are not on the beat | find the beat times in the music (ask the person or use the BPM: beat = 60 / BPM s) and move the `at` values onto them |
| "the music is too loud / quiet", "cut the music" | levels | `volume` on `Music` (0.4-0.8), or remove it |
| "add a sound when X" | a sound effect on an event | `Sfx at={...}` on the exact moment; the person supplies or approves the sound file |
| "make it like the other one" | reuse a scene's style | copy the pattern from that scene (same eases, timings, sizes) rather than inventing a new one |

When a note removes something, render that stretch again and check it with `check.mjs`: taking an element out often
leaves a still stretch where it used to move. Fill the gap with the background or the camera, not a new element.
