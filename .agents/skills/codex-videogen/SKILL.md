---
name: codex-videogen
description: Work in the Codex Video Studio project to produce or edit app videos, analyze references, render Remotion or Story Video Engine projects, or add captions to an existing video.
---

# Codex Video Studio

Start at the project root and use the existing app's conventions under `apps/`. Keep app assets and ready-to-post exports with the app. Independent Story Video Engine projects can live in `renders/<slug>/`.

## Choose the workflow

- **Caption an existing MP4:** Run `python engine/subtitles/caption.py "input.mp4" "output.mp4" --style marker-highlight`. Use the [subtitle guide](../../../engine/subtitles/README.md) to add another style.
- **Build a new narrated Three.js story:** Use the [story workflow](../../../engine/docs/story_video_prompt.md) and the Story Video Engine commands in the [engine guide](../../../engine/README.md).
- **Edit or render a Remotion composition:** Read the sibling [Remotion best practices](../remotion-best-practices/SKILL.md) and use the engine guide for the compositor's entry points.
- **Analyze or recreate a reference:** Use the sibling [rea-video](../rea-video/SKILL.md) and [recreate-video](../recreate-video/SKILL.md) skills. Keep the analysis under `work/rea-analysis/<slug>/`.
- **Make a glowy split-screen weight progression short:** Use [MuscleMaxx Weight Progression](../musclemaxx-weight-progression/SKILL.md) for the continuous Three.js stickman, example exercises, synchronized weight cues, and keyframe checks.
- **Make a MuscleMaxx stickman short:** Use [MuscleMaxx Stickman](../musclemaxx-stickman/SKILL.md) for gym “what if” scripts and Three.js videos with the white-and-coral mannequin, Charlie narration, and a MuscleMaxx CTA.
- **Work on MuscleMaxx:** Use the sibling [MuscleMaxx video skill](../musclemaxx-video/SKILL.md) to pitch ideas, develop scripts and visual plans, and produce approved videos.
- **Work on the Marlon Glow-Up series:** Read the [Glow-Up production guide](../../../apps/Potential%20AI/Ready%20to%20Post%20Videos/glowup%2030%20days/production-guide.md). Use [script generation](../glowup-script-generator/SKILL.md) or the [animation engine](../glowup-animation-engine/SKILL.md) as needed.
- **Edit a celebrity face-analysis video:** Use the sibling [celebrity-face-analysis-video](../celebrity-face-analysis-video/SKILL.md).

Use `scripts/` for maintained launchers, `engine/` for reusable production code, and `work/<slug>-qa/` for previews and verification frames. Sample meaningful scenes and review representative frames before the final render. Keep the finished export in the existing app's output location or under `renders/<slug>/` for standalone projects.

