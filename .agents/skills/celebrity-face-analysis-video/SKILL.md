---
name: celebrity-face-analysis-video
description: Brainstorm, script, illustrate, build, and verify short-form Celebrity Face Analysis videos in the Potential AI style using Remotion, generated imagery, and ElevenLabs voiceover.
---

# Celebrity Face Analysis Video Workflow

Use this skill for new or revised short-form face-analysis videos in the `celebrity-face-analysis` project. It captures the current design language and production lessons from Post 1.

## Project defaults

- Work in `C:/Users/myoun/Desktop/codex-videogen/apps/Potential AI/Ready to Post Videos/celebrity-face-analysis`. Each finished episode belongs in its own `Post N` folder; use Post 1 as the implementation reference.
- Use the existing Remotion project at `C:/Users/myoun/Desktop/codex-videogen/remotion` unless the user names a different build setup.
- Default to vertical 9:16, 720 × 1280, 30 fps; follow any explicit output spec in the request.
- Read [the design system](references/design-system.md) for the approved palette, portrait treatment, cards, typography, framing, and motion.
- Read [the idea and script questionnaire](references/ideation-questionnaire.md) when developing a new episode or changing its narrative.
- Apply [script voice and framing](references/script-writing-style.md) to every audience-facing narration.
- Read [production and verification](references/remotion-production-qa.md) before generating assets, integrating narration, rendering, or pruning old QA artifacts.
- Read [voice and audio](references/voice-and-audio.md) when producing narration.

## Standard workflow

1. Inspect the target episode folder and existing Remotion components before editing. Prefer the current approved project and user-provided references. Do not reopen or compare against an older source video unless the user asks.
2. For a new episode, offer a compact, multiple-choice creative questionnaire and 3–5 distinct concept directions. Mark a recommended option and show the inferred defaults. Use answers already present in the request; do not repeat questions the user has answered. If they say “continue” or “use your judgment,” choose the strongest option and proceed.
3. Turn the selected direction into a sourced claim outline, hook, short narration script, beat-by-beat visual plan, and asset list. Keep the spoken narration direct, casual, and self-contained; write the visual plan separately from spoken words. Use familiar looksmaxxing terms plainly, avoid opaque meme jargon, and do not frame a feature as something “people call” the subject or as a Reddit discovery. Keep every post standalone. Pair each spoken claim with the frame or illustration that explains it. Never invent measurements, rankings, or scientific conclusions; ask for or find support for factual claims.
4. Generate only the assets the storyboard needs. Use the ImageGen skill for new or edited still images. Use ElevenLabs Creative Studio for narration, with the default voice and delivery in [voice and audio](references/voice-and-audio.md). Avoid generating unnecessary variations; estimate before long or multi-generation work.
5. Build editable Remotion components and SVG illustrations. Animate changes continuously with easing and staged reveals; register feature guides to facial landmarks, and keep the feature being discussed visible in the frame.
6. Render to the episode folder, run the checks in [production and verification](references/remotion-production-qa.md), and inspect the keyframes around every guide reveal, transition, crop change, and CTA. Report actual findings and link the render, source, and final QA summary.
7. When the user asks to remove old run debris, use `scripts/prune-superseded-qa.py` in dry-run mode first. It can delete only the named redundant checkpoint files inside an episode’s `verification` folder. Preserve the final video, source, generated assets, narration, numeric audit tables, dense review sheets, final keyframes, and final QA report.

For the visual and motion rules, do not substitute generic defaults: read the references above when they apply.

<!-- Keep this repository skill in sync with the copy beside the celebrity-face-analysis project. -->

