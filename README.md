# Codex Video Studio

Editable sources and reusable workflows for MuscleMaxx and Potential AI videos. This repo does not store finished MP4s.

## Start here

```sh
python scripts/studio.py catalog
python scripts/studio.py catalog potential-ai --json
python scripts/studio.py new musclemaxx back-day --from-post 5
python scripts/studio.py new potential-ai evening-routine
python scripts/studio.py check
```

| Area | Use it for |
|---|---|
| [MuscleMaxx](apps/musclemaxx/README.md) | Exercise projects, character art, 22 editable post templates, and the Three.js starter |
| [Potential AI](apps/potential-ai/README.md) | Narrated videos, rankings, slideshows, and Marlon series entry points |
| [.agents/skills](.agents/skills/) | One discoverable skill directory; start with [Codex Video Studio](.agents/skills/codex-videogen/SKILL.md) |
| [engine](engine/README.md) | Story Video Engine and captioning |
| [remotion](remotion/README.md) | Shared composition runtime and public asset paths |
| [scripts](scripts/legacy/README.md) | Installers and launchers; legacy experiments kept separate |
| [tools/rea-video](tools/rea-video/README.md), [rater](rater/HOWTO.md) | Local reference analysis and frame review |

Source goes in `apps/<app>/projects/<slug>/`; put generated delivery files under the app's ignored `exports/` and QA in `work/<slug>-qa/`. Use `renders/` for standalone generated output. A clean clone does not include local narration, references, or finished media unless an asset was deliberately versioned. Never stage private media or force-add generated files.

For standalone work, [Paper Collage Film](.agents/skills/paper-collage-film/SKILL.md) makes cinematic documentary and explainer films with ImageGen artwork, layered Three.js paper sets, stop-motion and a reusable renderer. [Motion Kit](.agents/skills/motion-kit/SKILL.md) creates or recreates a motion reference in a local Remotion studio, while [Zeshflow Maps](.agents/skills/zeshflow-maps/SKILL.md) makes portrait geography videos from bundled maps without tile or speech services. Follow each skill's setup and keep source separate from local outputs.

See [layout migration](docs/layout-migration.md) for the old-to-new paths and [AGENTS.md](AGENTS.md) for the agent workflow. The Story Video Engine derives from an upstream MIT-licensed project ([license](LICENSE)).
