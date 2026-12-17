# Marlon: 30 Days to Ascend

Start with the [script generator](../../../../.agents/skills/glowup-script-generator/SKILL.md) and [animation stages](../../../../.agents/skills/glowup-animation-engine/SKILL.md). Editable compositions and continuity code live in [the Remotion series sources](../../../../remotion/src/glowup30days/); check [Root.tsx](../../../../remotion/src/Root.tsx) for registered composition IDs. If the desired episode isn't registered, wire its source into the renderer deliberately rather than relying on a historical patch script.

For a new episode, scaffold a project and keep its approved script, timeline and continuity notes there. Bring in the matching narration and reference assets from authorized local files. Preview key shots before rendering and muxing. Stage the result under the ignored `apps/potential-ai/exports/glowup-30-days/`.

Original machine-specific renders and QA scripts are reference material only; see [Remotion legacy](../../../../remotion/legacy/README.md).
