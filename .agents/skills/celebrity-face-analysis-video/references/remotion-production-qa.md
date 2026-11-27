# Remotion production and verification

## Project setup

- Inspect the episode's `package.json`, Remotion entry point, source component, current audio, and render command before changing code. Reuse the established Remotion workspace and existing reusable components.
- Keep scene timing, composition size, voice timing, portrait transforms, and SVG feature coordinates explicit and editable. Record material changes in the episode's `reconstruction.md` and `motion-spec.json` when those files exist.
- Use one coordinate model for the portrait and its SVG measurement overlays. If the portrait pans or zooms, apply the same transform to guides; verify geometry at the final rendered size.

## Motion and composition checks

- Use easing for zoom, pan, card reveal, measurement line draw, endpoint markers, numeric readouts, captions, and section handoffs. Keep animations continuous across adjacent frames; do not change crop, scale, or feature position abruptly.
- Build separate React/SVG components for reusable feature guides, cards, labels, and animated metric callouts. Use path stroke drawing rather than showing finished lines instantly.
- Keep the named feature fully visible at the moment it is discussed. Review headroom and the portrait bottom edge across every eye/brow/beard stage; ensure captions or metrics do not collide with the feature or each other.
- For each key change, extract frames before, during, and after the animation and inspect them at final resolution. Review consecutive contact sheets through all affected segments; choose additional frames whenever a transition or guide moves.

## Required final checks

1. Render the final composition to the requested episode folder and verify output dimensions, frame rate, duration, codec, and frame count with available media metadata tools.
2. Run the project's all-frame motion scan over consecutive decoded frames. Investigate spikes and any unexpected single-frame flashes; do not treat a zero-spike result as proof of correct content.
3. Run the facial-feature alignment audit over all visible guide frames. Confirm expected guide, feature, caption, and spoken beat correspond. Inspect maximum-error cases visually and do not claim alignment for frames that were not measured.
4. Generate an indexed dense contact-sheet set for all guide-visible frames and full-resolution keyframes for hook, each feature reveal, crop/scene transitions, and CTA. Inspect the affected sequences visually.
5. Update `verification/final-qa.md` with the actual frame counts, motion results, feature offsets/tolerance, exact visual segments inspected, and any remaining limits. Keep prior run reports out of the final package unless the user asks for history.
6. Verify the final MP4 and source paths, and validate ZIP integrity/hash equality if packaging or mirroring the output.

Do not claim millisecond visual review when the render is frame-based. At 30 fps, inspect every rendered frame with the automated checks and use visually inspected key sequences to confirm what the graphics actually show.

## Safe QA cleanup

When the user asks to remove obsolete run clutter, use `scripts/prune-superseded-qa.py --project "<episode folder>"` to review the exact candidate list. It is dry-run by default. Only after the user has asked for cleanup, rerun with `--delete`. The allowlist removes redundant `alignment-frame-###.png`, `alignment-frame-sheet-#.jpg`, and `feature-alignment-final.jpg` intermediates inside that episode's `verification` folder. It never removes source, assets, narration, code, MP4 exports, numeric audits, dense sheets, final keyframes, or `final-qa.md`.
