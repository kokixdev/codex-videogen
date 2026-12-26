---
name: codex-videogen
description: Work in the Codex Video Studio project to produce or edit app videos, analyze references, render Remotion or Story Video Engine projects, or add captions to an existing video.
---

# Codex Video Studio

From the root, run `python scripts/studio.py catalog <app> --json`, then start with [MuscleMaxx](../../../apps/musclemaxx/README.md) or [Potential AI](../../../apps/potential-ai/README.md). Keep editable projects in the app's `projects/`, final media in its ignored `exports/`, and transient previews under `work/`.

## Choose the workflow

- **Caption an existing MP4:** Run `python engine/subtitles/caption.py "input.mp4" "output.mp4" --style marker-highlight`. Use the [subtitle guide](../../../engine/subtitles/README.md) to add another style.
- **Build a new narrated Three.js story:** Use the [story workflow](../../../engine/docs/story_video_prompt.md) and the Story Video Engine commands in the [engine guide](../../../engine/README.md).
- **Edit or render a Remotion composition:** Read the sibling [Remotion best practices](../remotion-best-practices/SKILL.md) and use the engine guide for the compositor's entry points.
- **Analyze or recreate a reference:** Use the sibling [rea-video](../rea-video/SKILL.md) and [recreate-video](../recreate-video/SKILL.md) skills. Keep the analysis under `work/rea-analysis/<slug>/`.
- **Make a glowy split-screen weight progression short:** Use [MuscleMaxx Weight Progression](../musclemaxx-weight-progression/SKILL.md) for the continuous Three.js stickman, example exercises, synchronized weight cues, and keyframe checks.
- **Make a MuscleMaxx stickman short:** Use [MuscleMaxx Stickman](../musclemaxx-stickman/SKILL.md) for gym “what if” scripts and Three.js videos with the white-and-blue mannequin, Charlie narration, and a MuscleMaxx CTA.
- **Make a 2D Get Fit with Yeti reel:** Use [Get Fit with Yeti](../getfitwithyeti-skill/SKILL.md) for the mascot masters, form-fix cel animation, and 60 fps reference analysis.
- **Make a black-and-cobalt anatomical monoline reel:** Use [Get Fit with BlueMaxx](../getfitwithbluemaxx/SKILL.md) for the ecorché figure, selective muscle highlights, and native 60 fps workflow.
- **Make a manga consistency reel:** Use [MuscleMaxx Manga](../musclemaxx-manga/SKILL.md) for six manga formats, RGBA cutouts, timing, and 60 fps visual QA.
- **Make a 4K physique breakdown:** Use [MuscleMaxx Physique](../musclemaxx-physique/SKILL.md) for editorial cutouts, scorecards, captions, and native 4K render checks.
- **Work on MuscleMaxx:** Use the sibling [MuscleMaxx video skill](../musclemaxx-video/SKILL.md) to pitch ideas, develop scripts and visual plans, and produce approved videos.
- **Make or revise a 3D episode for a 30-day series:** Use the [Three.js day-series workflow](../threejs-day-series/SKILL.md) for frame-matched motion, character detail, and verified WebGL output.
- **Work on the Marlon Glow-Up series:** Read the [Glow-Up production guide](../../../apps/potential-ai/projects/glowup-30-days/README.md). Use [script generation](../glowup-script-generator/SKILL.md) or the [animation engine](../glowup-animation-engine/SKILL.md) as needed.
- **Edit a celebrity face-analysis video:** Use the sibling [celebrity-face-analysis-video](../celebrity-face-analysis-video/SKILL.md).

For standalone videos, [Paper Collage Film](../paper-collage-film/SKILL.md) provides an ImageGen-first, tactile 3D collage documentary workflow and offline frame renderer. [Motion Kit](../motion-kit/SKILL.md) provides a local frame-by-frame Remotion workflow; [Zeshflow Maps](../zeshflow-maps/SKILL.md) provides offline vector maps and globe scenes. Copy the matching studio into a working project before editing.

Use `scripts/` for maintained launchers, `engine/` for reusable production code, and `work/<slug>-qa/` for previews and verification frames. Sample meaningful scenes and review representative frames before the final render. Run `python scripts/studio.py check` for a repository-only check. Keep the finished export in the app’s ignored `exports/` or under `renders/<slug>/` for standalone renders.

