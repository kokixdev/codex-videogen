# rea-video in Codex Video Studio

This folder vendors the executable `rea_video` package from [JuneYaooo/rea-video](https://github.com/JuneYaooo/rea-video). The agent workflow is in [`../../.agents/skills/rea-video/SKILL.md`](../../.agents/skills/rea-video/SKILL.md); its Codex Video Studio integration guide is in that skill's `references/` folder.

The local tool supports shot decomposition, metadata probing, OCR, speech recognition, audio stems, frame tiles, agent review, reports, comparison, and code-based remake planning. Use the project launcher so FFmpeg, UTF-8 output, and the workspace model-cache path are configured:

```powershell
.\scripts\install-rea-video.ps1
.\scripts\rea-video.ps1 --help
```

The package snapshot is pinned to upstream commit `124343f8acd09f2ae2e0ea4612a8d7512de4988d`. See [`UPSTREAM.md`](UPSTREAM.md) before updating it. The original source checkout remains unchanged at `Desktop\rea video`. License and attribution notices are kept alongside the copied package.
