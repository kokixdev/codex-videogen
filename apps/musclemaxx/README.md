# MuscleMaxx

| Task | Start with |
|---|---|
| Scope a new exercise short | [MuscleMaxx videos](../../.agents/skills/musclemaxx-video/SKILL.md) |
| Match a specific camera, motion, timing, or mannequin | [Production skill and asset map](../../.agents/skills/musclemaxx-video-production/references/asset-map.md) |
| Make a Three.js stickman episode | [Stickman workflow](../../.agents/skills/musclemaxx-stickman/SKILL.md) and [starter source](templates/threejs-push-up/) |
| Make a split-screen progression | [Weight progression skill](../../.agents/skills/musclemaxx-weight-progression/SKILL.md) |
| Use the blue mascot | [Canonical character image](assets/character/character.jpeg) |
| Edit a previous episode | [Editable projects](projects/) |

`python scripts/studio.py new musclemaxx <slug> --from-post 5` copies only versioned template files into a new project. From the copied `source/` folder, install its lockfile and use its package scripts. Local narration/audio may need to be supplied separately; do not reproduce old audio by assumption. The original Windows PowerShell template copier is still supported.

Use `exports/<slug>/` for verified local deliveries (ignored). Keep scripts, relevant timing and asset credits with the project.
