# Codex Video Studio

1. Run `python scripts/studio.py catalog <app> --json` for a bounded index, then open only that app's README and the matching [studio skill](.agents/skills/codex-videogen/SKILL.md) workflow. App IDs are `musclemaxx` and `potential-ai`.
2. Keep editable episode sources under `apps/<app>/projects/<slug>/`. Reuse assets or copy a template; don't modify a baseline to make one episode. Use `python scripts/studio.py new <app> <slug>` (add `--from-post 1`–`22` to copy a MuscleMaxx template).
3. Put references and scratch in `work/<slug>-qa/`, verified deliveries in `apps/<app>/exports/<slug>/`, and standalone generated renders in `renders/`. They're local and ignored. Don't commit MP4s, logs, caches, credentials, or user media.
4. Use documented entry points. [Remotion legacy tools](remotion/legacy/README.md) and [older scripts](scripts/legacy/README.md) are historical; don't run a batch, publishing, or destructive helper as a routine build step.
5. Run a small preview first; inspect important frames, captions and audio; decode the muxed output before handoff. Report missing media or tools accurately. Don't publish to an external service without the user's instruction covering that destination.
6. Run `python scripts/studio.py check` before handing off a repo change. For a render, also run the matching renderer's documented checks.
