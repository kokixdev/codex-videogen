# rea-video integration for Codex Video Studio

This workspace vendors the executable `rea_video` package and its agent skill. The original source remains at `Desktop\rea video`; this copy is pinned to upstream commit `124343f8acd09f2ae2e0ea4612a8d7512de4988d` and is licensed under Apache-2.0. The source project was left untouched.

## Install

From the workspace root, run once:

```powershell
.\scripts\install-rea-video.ps1
```

The installer creates an isolated environment in `tools/rea-video/.venv`, installs the local package with OCR and speech recognition, and keeps downloaded models under `cache/rea-video/models`. FFmpeg is already bundled in `tools/ffmpeg/bin` and is added to PATH by the launcher.

Check the command list:

```powershell
.\scripts\rea-video.ps1 --help
```

Use the project-local skill at `.agents/skills/rea-video/SKILL.md` for the full shot-by-shot workflow. Motion-graphics reconstruction also uses `.agents/skills/recreate-video/SKILL.md` and the local Remotion skills.

## Updating the vendored source

Copy the upstream `rea_video/` package and `skills/rea-video/` skill from the source checkout, review upstream changes, update this commit pin, then rerun the installer. Keep `LICENSE` and `NOTICE` with the package. Do not copy `.venv`, `.git`, caches, analysis outputs, or evaluation runs into this runtime package.
