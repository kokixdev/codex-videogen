# Studio layout migration

Tracked, editable files were moved; commit history and Remotion runtime paths are not rewritten.

| Before | Now |
|---|---|
| `apps/MuscleMaxx/Videos/` | `apps/musclemaxx/projects/` |
| `apps/MuscleMaxx/character/` | `apps/musclemaxx/assets/character/` |
| `apps/Potential AI/Character Assets/` | `apps/potential-ai/assets/characters/` |
| `apps/Potential AI/.agents/skills/` | `.agents/skills/` |
| MuscleMaxx production skill's `assets/posts/Post N/` | `apps/musclemaxx/templates/posts/post-NN/` |
| `renders/threejs-push-up-test/` editable source | `apps/musclemaxx/templates/threejs-push-up/` |
| Remotion root-level one-off scripts | `remotion/legacy/` |

The old ignored `Ready to Post Videos`, `Inspiration`, and `apps/Output` folders were not downloaded, moved or deleted. If they exist on a production machine, copy only the files you still need into the new ignored `exports/` or `inspiration/` folders. Old MP4s in Git history, if any, are unchanged. Running historical scripts may require adapting local paths and inputs; start new work with documented entry points.
