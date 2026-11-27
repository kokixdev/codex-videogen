# Video engine

Run these commands from the project root.

## Caption an existing video

```powershell
python engine/subtitles/caption.py "input.mp4" "output.mp4" --style marker-highlight --language en
```

See the [subtitle guide](subtitles/README.md) for setup and adding styles.

## Story Video Engine

The [story workflow](docs/story_video_prompt.md) covers planning, scene construction, script review, and the film page contract. The [upstream results](docs/PROOF.md) record the original examples.

```powershell
.\scripts\install-video-engine.ps1
$video = 'renders/my-video'
.\scripts\story-video.ps1 -Action voice -VideoDir $video
.\scripts\story-video.ps1 -Action render -VideoDir $video -OutputDir "$video/stills" -At '0,12,24'
.\scripts\story-video.ps1 -Action sound -VideoDir $video
.\scripts\story-video.ps1 -Action render -VideoDir $video
.\scripts\story-video.ps1 -Action encode -VideoDir $video
```

The installer uses the local Python and FFmpeg tools, `voice/.venv/`, and Chrome or Chromium. The engine encodes at 30 fps, so use the default frame rate for a full render.

## Remotion

Compositions and assets live under [remotion/](../remotion/). Use `studio.ps1` to preview compositions and `render-starter.ps1` to render by composition ID.

```powershell
.\scripts\install-remotion.ps1
.\scripts\studio.ps1
.\scripts\render-starter.ps1 -Composition PotentialAIStoryVideo -Output renders/potential-ai-story.mp4
```

## Reference analysis

```powershell
.\scripts\install-rea-video.ps1
.\scripts\rea-video.ps1 --help
```

Use the [reference analysis workflow](../.agents/skills/rea-video/SKILL.md) and [reconstruction workflow](../.agents/skills/recreate-video/SKILL.md). Save breakdowns and frame-based motion specifications under `work/rea-analysis/<slug>/`.
