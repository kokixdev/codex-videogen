---
name: threejs-day-series
description: Plan, animate, revise, and verify an original 3D episode for Potential AI's 30-day glow-up series or another vertical day series using Three.js WebGL. Use for frame-by-frame reference comparisons, richer character or foot motion, camera hits, typography-safe motion graphics, louder mixes, resumable 60 fps renders, and rendered proof stills. Not for the older Marlon animation workflow or general Remotion edits.
---

# Three.js day series

1. Verify the exact episode, reference, and latest editable project before changing it. Keep references and narration private; use original or approved art, copy and sound. Read [the production playbook](references/workflow.md) for comparisons, animation, audio, and acceptance gates.
2. Turn the reference into a frame-indexed cue sheet. Record native FPS and timestamps, each cut, protected black frames, planted feet/hand contacts, camera motion, typography, and sound. At native 30 fps, compare source frame `n` to authored 60 fps frame `2n`; inspect intervening motion without implying the source supplied an extra frame. Use independent before/peak/settle frames for an impact. Lock edits and approved audio unless the request changes them.
3. Build a real 3D staging pass (set, materials, light, silhouettes), then key weight transfer, heel/toe and hand contacts, and only then add optics, damped camera impacts, and motion graphics. Keep captions and HUD stable, reserve portrait safe areas, and synchronize sound to counted contacts. Render the next pass and compare decoded frames at the same event before taking the next change.
4. Start from or run the original [frame-driven starter](../../../engine/day-series-webgl/README.md) when you need a known-good render. Put episode source in `apps/potential-ai/projects/<slug>/`, draft chunks and two-pass QA in ignored `work/<slug>-qa/`, and approved delivery media in ignored `apps/potential-ai/exports/<slug>/`. Use a bounded single render by default, then independently check frame count, exact PTS, clean full decode, and audible, measured audio; confirm AAC packets and timestamps when retaining a previous approved mix.
5. Deliver the branch for source changes and share decoded proof stills or contact sheets in chat. Distinguish proof from the actual episode, requested effects from verified ones, and measured loudness from listening approval. Keep videos, references, voices, secrets, and generated previews out of Git.

For the older Marlon series use the [existing Marlon workflow](../glowup-animation-engine/SKILL.md); for a general Remotion edit use [Remotion best practices](../remotion-best-practices/SKILL.md).
