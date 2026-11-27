---
name: musclemaxx-weight-progression
description: Create, revise, or render short MuscleMaxx split-screen weight-progression videos in Codex VideoGen with the smooth glowing Three.js stickman, an unchanged-load comparison, synchronized weight effects, and verified exercise keyframes. Use for this specific gym video series and for extending it with new exercises.
---

# MuscleMaxx weight progression

Use the [editable template](assets/template/) for the glowing split-screen series. It includes bench press, seated lat pulldown, standing supinated dumbbell curl, and straight-bar triceps cable pushdown. The curl has a front double-biceps ending. For a new movement, read [production and verification](references/production.md).

## Produce an episode

1. Copy the contents of the template into the episode's source directory under `apps/MuscleMaxx/Videos/<slug>/`. Work on the copy so the skill remains a clean starter. Reuse the continuous Three.js rig in `rig.js` and the same bright circular head, dark silhouette outline and charcoal gym. Give both figures identical soft full-body glow and identical head glow. Use gold and gray labels to distinguish the lanes. The [bench frame](references/ref-early.png) and [mirror finish](references/ref-final.png) show the inspiration. The [series overview](references/review-progression.jpg) shows the rebuilt versions.
2. Set the starting weight, increment and comparison load in the scene. Show the current load and trajectory in the upper panel. Keep the starting weight visible in the lower panel. Mark dumbbell weights per hand. Change the modeled resistance and the label on the same frame, with the lifter at rest for the change.
3. Grow only the featured muscle. Use the target-specific growth profile in the rig and keep unrelated muscle volumes, joint lengths, and head size fixed. The progression labels describe the example loads and reps. Avoid framing the layout as proof that one rep range is superior.
4. Use source-backed pose anchors and controlled returns. Extract and inspect the start, midpoint, end position, return, weight transitions and final pose. The render script checks equipment attachment and captures these frames. For another movement, add checks specific to its joints and equipment.
5. Use the [sound workflow](references/audio.md) for reuse, timing or new extraction. The default edit uses the supplied weight effects. The template is a 9:16, 30 fps comparison series with optional 1–2 second final poses.
6. Run the geometry checks and render. Compare the look with the reference, inspect the captured poses, and verify the encoded file. When asked to stage final posts, copy only the verified MP4s under `apps/MuscleMaxx/Ready to Post Videos/musclemaxx-stickman/<batch>/`. Keep editable source under `Videos` and QA under repo `work`. Staging means saving files to that folder.

```powershell
npm ci
npm run verify
npm run render -- all --checks-only
npm run render -- all
```

Run from the copied template. A single slug in place of `all` renders one exercise. See [production and verification](references/production.md) for dependencies, output options and supported render modes.


For curl episodes that show physical weight changes, use the [two-rack curl storyboard](references/two-rack-curl.md) as a starting point.
