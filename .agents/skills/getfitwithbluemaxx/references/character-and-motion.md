# Canonical private vectors and motion kit

## Resolve the approved character first

The public skill does not contain the owner's character, example renders or recreation sources. Accept a user-authorized local directory, a privately delivered pack, or an explicitly authorized connected file materialized locally. Probe the actual files and use the pack's SHA-256 manifest and owner-approved handoff as the identity record. Stage under ignored `work/<slug>-qa/private/`; never add that directory, a drive ID, an access link, or the asset ZIP to the public repo. Read the pack scripts before running them. If a checksum fails, do not rebuild a “close enough” figure and call it exact.

The private pack is organized as:
- `assets/character-sheet.svg`: approved editable front, profile, three-quarter and curl source groups. No approved rear rig is implied.
- `assets/curl-rig.svg` and `assets/side-profile-rig.svg`: approved curl/strict profile editable masters.
- `assets/squat.svg`: exact anatomy defs used in the demonstrated BlueMaxx squat. It includes the quiet unloaded upper torso and specific anatomically placed cobalt highlights.
- `rigs/`: inspected editable loaded squat, neutral/rest, and expressive idle/recovery solve. These are a side-profile exercise family, not universal view-angle morphs.
- `recipe/`: a private optional reproducible **silent** worked episode source. Exact timed voice/audio is a local separately authorized input; do not promise a voiced replay just because its timing is present.

Check actual IDs/groups and full-view transforms prior to extraction. Copy the selected angle as a vector group with local defs. Use unique layer IDs and preserve local href/clip references on reuse. Use the dedicated side rig for true side movement. To create a new exercise angle, compare joint ratios, contour anchors, hand shape and camera from the authorized corresponding angle; then solve/trial motion for that angle. Do not horizontally shear or scale arms/legs to approximate perspective. Do not claim cinematic 3D, optical-flow, or clinical biomechanical accuracy.

### Visual language

True black `#000000`; dark occlusion `#050608`; off-white `#F2F5FA` and quieter slate contour seams; selective cobalt `#3B9EFF`/`#6BC0FF`; optional mint `#4EF08A` positive and coral `#F05D6E` caution. No warm accent or fill on inactive muscle. Use the authorized paths' established strokes and highlight geometry; scale from a 1080×1920 logical viewBox, not view-dependent thickening per frame. Use a clean licensed local face and deterministic sizes, or outlined text with rights checked. Assure that the encoder resolves that same font. Use thin leaders and outline-first equipment. Reveal caption focus words as they arrive, leave already-spoken words dimmed/steady, and softly resolve a new word over a few frames when it helps focus. Hide future words for a progressive hook; if line stability warrants a muted future preview, mark it intentional and never highlight future speech. Avoid card stacks, pill buttons, splashy shockwave rings, heavy vignettes and duplicate branding. A timer/dial, fine illustrative chart, progression marks and an example phone UI are content, not decoration. Use empty space around the athlete and keep captions away from moving limbs and platform overlays.

## Compose safely

Build `pose(t)` separately from `camera(t)`. Evaluate native time directly. Articulate fixed limb lengths with joint rotations and a two-link solve. Solve in local coordinates, then apply camera globally to subject, floor/rack and owned props. Pin the planted shoe during loading or resting. Use a stable elbow bend branch, contact-lock the palm on the thigh during brace; detect unreachable target instead of stretching. Decouple pelvis and torso within the stylized anatomy; ease through near-max flexion with mapped smooth contours. Load shares the actual grip joint, not a separately animated bar track; transitioning to rest requires a supported bar/pinned rack or a clearly time-separated cut. An unloaded figure never pantomimes keeping a weight stuck to its hands. Use motion arcs and pivots tied to anatomy rather than moving individual lines by eye.

Build expressive inserts from the same rig and world landmarks: isolate plate/hand motion or follow the actual grip path with a restrained arc, without independently shifting the weight. Separate acceleration, loaded deceleration, lockout and a controlled stall from decorative speed lines. In supported recovery, solve a stable hip/foot contact before lifting a hand or changing the head and shoulder pose; return the hand to a plausible support. Use cutaways for time jumps instead of interpolating incompatible contacts. Keep the approved vector silhouette whether framed wide or tight; tune contrast on the focused contour, not by flashing the whole canvas.

For each pose family verify all generated key states: fixed limb radii, planted shoe/floor, grip error, locked brace palm error, separate torso/head/shoulder signals, no knee/hip cusp, ankle gaps, self-intersection in visible outlines, hand behind rack when expected, no ground/prop penetration, readable active muscle, and safe silhouette at the deepest pose. Numeric invariants test the rig; review the actual encoded visual before calling it good.

## Small original vector components

The [component code](../scripts/components.py) supplies pure SVG builders and time math. Treat them as starting points; assemble new shapes around the script.

| Component | Inputs and behavior | Check |
|---|---|---|
| Breath / brace / recovery | Quiet asymmetric chest phases, independent head/shoulder pivots, subtle distal finger pressure; planted feet and elbow solve; release palm, then natural upright settle. | Hold early/late contact, no whole-body scale breathing or repeated identical beats. |
| Sweat | Anchor to live forehead, tether first, then release along a tangent, fall, taper and fade. Stagger event sizes/timing and describe a real scene phase. | No copied masks, rain-like repeats or teleport as camera moves. Clear transient state at intended seam or carry it across correctly. |
| Active-region fill | Use the true skinned muscle path as clip; fill with advancing wave/outline; fade inactive tissue. | No spill, wrong anatomy or unstable border with the subject flexed. |
| Dial + roller | Shared elapsed-time value yields hand angle, arc fraction, digits and timer label. Roll consecutive glyphs inside a fixed clip; use explicit counts/durations. | Arc/numbers match; settle a rep count on the actual completed top/contact event near its spoken anchor. Mark compressed time and illustrative data. |
| Leaders + equipment | Stagger geometry traces; text/anchor attach to object and update together. Use base/overlap groups for occlusion. | Person is never cropped by an equipment-only reveal mask. |
| Trace / stats | Draw only verified observations or label examples; guide connects to moving knot, count and highlight anchor on words. Let nearby text rest. | No animated chart implies efficacy or a steady reading hold swallowed by effects. |
| Focus + transitions | Use small local directional blur on the outgoing/incoming secondary glyphs, around a visible focus event; follow with legible hold. Carry a repeated shape across a motivation-led transition. | Avoid full-screen directional blur, focus loss behind moving limbs, jump/freeze, or a fake FOLEY impact at an editorial cut. |

Preserve visual hierarchy: one primary movement, one subordinate motion, and low-amplitude expressive detail. Customize path, ease, color and role; don't reuse the same gesture and tempo on every shot.
