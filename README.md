# Codex Video Studio

| Folder | What lives there |
|---|---|
| [apps/](apps/) | MuscleMaxx and Potential AI projects, assets, and ready-to-post videos |
| [.agents/skills/](.agents/skills/) | Shared skills and the [main Codex Video Studio skill](.agents/skills/codex-videogen/SKILL.md) |
| [engine/](engine/README.md) | Production entry points, the Story Video Engine, and reusable subtitle styles |
| [remotion/](remotion/) | Remotion project, compositions, and assets |
| [scripts/](scripts/) | Installers and launchers. Older one-off scripts are in [scripts/legacy/](scripts/legacy/README.md) |
| `tools/`, `voice/`, `rater/` | Local utilities, voice tooling, and animation review |
| `renders/`, `work/`, `cache/` | Standalone projects and exports, temporary QA, and downloaded dependencies |

Run commands from the project root. See the [engine guide](engine/README.md) for Story Video Engine, Remotion, subtitle, and reference-analysis commands.

Use `work/<slug>-qa/` for disposable verification frames and `work/rea-analysis/<slug>/` for reference breakdowns. Save final app videos in the corresponding app folder and independent projects under `renders/<slug>/`.

The Story Video Engine derives from an upstream MIT-licensed project. See [LICENSE](LICENSE).

Old QA previews collected during cleanup are in [work/cleanup-review/](work/cleanup-review/README.md).
