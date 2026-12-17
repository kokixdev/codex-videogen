# Potential AI

| Task | Start with |
|---|---|
| Create or revise a narrated post | [Video production skill](../../.agents/skills/potential-ai-video-production/SKILL.md), with its bundled branding, font and audio |
| Rank characters or looks | [Ranking workflow](../../.agents/skills/potential-ai-ranking-video-generator/SKILL.md) and [face-analysis workflow](../../.agents/skills/celebrity-face-analysis-video/SKILL.md) |
| Produce stills or a slideshow | [Slideshow workflow](../../.agents/skills/potential-ai-slideshow-generator/SKILL.md) |
| Make or revise a Three.js 30-day episode | [Three.js day-series skill](../../.agents/skills/threejs-day-series/SKILL.md), with a [runnable WebGL starter](../../engine/day-series-webgl/README.md) |
| Work on the Marlon series | [Glow-up project guide](projects/glowup-30-days/README.md), [character notes](assets/characters/glowup-american/README.md) |
| Select an existing composition | [Remotion registry](../../remotion/src/Root.tsx) and [Remotion commands](../../remotion/README.md) |

`python scripts/studio.py new potential-ai <slug>` creates a local editable brief under `projects/`. Put raw references under `inspiration/`, local QA under the root `work/`, and checked outputs under `exports/<slug>/`; those folders aren't committed. Keep Remotion public asset IDs stable for existing compositions.
