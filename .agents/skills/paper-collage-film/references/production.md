# Production playbook

## Story and timing

- Script one idea, preferably one surprising result; 90–115 spoken words often fit a 45–55 second piece. Keep major factual dates and claims traceable to sources. Avoid fabricated quotations, scenes, or archival labels.
- Prepare a cue sheet (seconds, line, visual, action, typography, sound, acceptance frame). Align the picture to important words in the actual narration, not a guessed sentence duration.
- Example structure: opening portrait and object → context → object pulled from paper → explanation with an annotated diagram → evidence → return to the opening composition with the transformed object.
- A science diagram should be accurate, explicitly schematic where not to scale, and readable without narration.

## Image generation

Batch only when a contact sheet is useful. Prefer sufficiently large, individually generated hero portraits. For asset sheets, specify a regular grid, transparent background, large gutters, each object entirely inside its cell, and no typography. Inspect the actual result; crop each cell and reject unintended neighboring pixels or poor alpha.

Prompt pattern: "Historically plausible [subject, place, period]. Black-and-white early photographic print, natural proportions, tactile grain, clean isolated silhouette on transparent background, no text, no border, no ground shadow." For scenery ask for a landscape print, no foreground character, and room for foreground cutouts. Generate separately the hero in one accent color and a page/hand/tear element if the scene calls for it.

Retain:
- source generated artwork and provenance
- distinct transparent subject, prop and foreground paper textures
- background and backing scraps
- independently typeset title and date layers; no AI-generated factual text in a prominent label
- separate hole layer, removed piece, and gripping hand when animating a rip

Do not distribute the supplied external collage-film archive, its engine, or its example assets as part of this repository. This workflow uses an independently implemented starter and new/authorized artwork.

## Material and motion

Work with three or more visible depth planes: background, hero, foreground paper. Use directional shadows, gentle ambient fill, alpha-cut silhouettes, slightly curved paper cards, grayscale warm paper, one red accent (or a different explicitly chosen accent). Avoid floating visual noise. Use image prints or prepared textures, not random clutter.

Use paper entries lasting roughly 0.2–0.5 seconds, occasional restrained rotation, folded/bent edges, and an occasional close foreground card moving past the lens. Keyframing the hand and removed piece together preserves contact. Reveal the hole beneath the removable piece, then let the camera advance or use a full-frame wipe. Never let geometry flash through a nominally opaque transition.

Plan consistent center framing and the safe area at the closest camera position. Keep all final lettering fully in frame. A cutout should land and settle rather than keep drifting. Portrait layouts need stacked titles and vertically composed layers rather than a cropped landscape scene.

## Audio and export

Cast a fitting narrator; preserve the selected voice for the whole film. Generate music and Foley separately using authorized tools rather than composing or synthesizing new musical material in code. Use a low unobtrusive music bed, distinct paper rips, page flips, slap and restrained impacts. Set important effects to visible contacts; allow a real silence or reduced score before the reveal. Mix by ear when possible and measure final loudness and peaks. Keep audio generations and signed continuation files private and local; don't commit them. Prefer approximately -16 LUFS with true peak at or below -1 dBTP for narration-led web delivery, adjusting for the brief.

Render a 5–8 second proof first, full-frame at the requested aspect and smaller resolution if necessary. Validate that the local browser can render WebGL; set an explicit Chromium executable if the system wrapper is broken. On CPU-only machines use native 720p/20–30fps as an explicitly disclosed fallback, unless native HD/60 is required. Estimate render time from the look test. Never silently substitute source resolution or FPS. The final container can be upscaled or converted to the requested playback format, but describe the source honestly.

Inspect a contact sheet at the beginning and end of each scene and at both sides of every join. Scan for missing frames, unmotivated black frames and single-frame flashes. A dark eclipse or opaque wipe may be intentional; inspect before changing. Re-render affected intervals into a new or verified resumable frame folder. Check the full MP4 decode, duration, dimensions, video frame rate, audio stream, metadata, and playback. Do not treat a successful encode as visual acceptance.

## Repository hygiene

Use `work/<slug>-qa/` for generated media, raw image assets, audio, proof stills, and temporary render sequences. Use `renders/<slug>/` for standalone MP4 delivery. Do not stage generated media, browser binaries, API keys, continuation data, dependency directories, or finished renders. Commit only the reusable templates and original workflow code.

## Motion choreography gate

A complete generated tableau is not an animated collage. Keep the actual photographed or generated subject, the paper that carries it, foreground scraps, props, labels and letters as independent renderable pieces. Proof a short sequence at a low resolution before generating the entire scene pack.

- **Form the composition.** Stage a backing sheet slide, subject cutout rise or hinge fold, a prop entry, and separate word/letter slaps. Offset their contacts (often 50–150 ms), and settle at a readable final pose. Animate departures or replacements rather than continually drifting the camera.
- **Tear as a narrative action.** Prepare matching full sheet / hole / removed silhouette / reverse paper masks from authorized artwork. Anchor the removed piece at a curl axis and keyframe its curl, position and rotation as it lifts; keep the separate gripping hand at the actual advancing edge. Reveal backing color below the opening, then clear the removed piece out of the camera path. Match the final hole and piece extents; do not merely slide a whole opaque poster.
- **Use a real join.** For a dive, stage the next set beyond a real hole, move the camera through open geometry, and preview both sides. For a wipe, hold an oversized textured paper plane fully across the lens while changing sets or moving the camera; then slide or unfold it away. Do not let an uncovered frame hit a wall or cut through a face.
- **Animate type as physical paper.** Render one alpha tile per word or letter. Use readable variable sizes, safe margins and staggered entries; reserve space above/below faces and do not let foreground cards shadow or hide eyes. Let titles settle before departure.
- **Make action specific to narration.** Use an object flip, photograph swap, paper aperture, prop, or color change for a new idea. Hold only when the narration needs a readable payoff; document the reason. Reuse the opening motif with a meaningful change at the close.
- **Inspect motion, not a single still.** Review action strips at 6–12 samples per key move and both sides of every join. Check that a hand contacts its piece, the piece curls as a real mesh, the camera travels through clear space, and no letter or face is clipped. Reject camera-only pans/zooms, flattened poster assets, or long inactive holds.

For starter JSON, run `python scripts/motion_audit.py path/to/scene.json`. The audit counts significant object-space transforms and explicit entries/exits, excluding layers tagged `role: "backdrop"` and all camera keys. It is a preflight gate, not a substitute for frame review. Each scene of 1.2 seconds or longer should have at least two independently moving layers; a hold longer than 1.4 seconds requires a new action or a documented `holdReason`. For custom renderers, produce an equivalent timeline check and proof strip. Keep the reusable motion code independent; never publish supplied reference engines, their assets, generated portrait textures, or private audio.
