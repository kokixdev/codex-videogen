# Video rater

Prepare a video with the workspace Python environment and keep transcription models in this workspace:

```powershell
$env:FFMPEG = (Resolve-Path .\tools\ffmpeg\bin\ffmpeg.exe).Path
$env:HF_HOME = (Join-Path (Get-Location) 'cache\huggingface')
$env:HUGGINGFACE_HUB_CACHE = Join-Path $env:HF_HOME 'hub'
$env:TRANSFORMERS_CACHE = Join-Path $env:HF_HOME 'transformers'
& .\voice\.venv\Scripts\python.exe .\rater\rate_prep.py .\renders\my-video\my-video.mp4
```

The script writes a `rate_<video>` folder next to the video with the first frame, hook and ending sheets, a full contact sheet, and `metrics.md` / `metrics.json`. Add `--prev <previous-video.mp4>` to compare a sequel with its previous episode, or `--out <analysis-folder>` to choose the report location.

Listen to the first 10 seconds yourself, then give `rater/RATER_PROMPT.md` and the generated analysis folder to Codex for a visual and pacing review.