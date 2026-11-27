param(
  [switch]$SkipRender
)
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$python = Join-Path $root 'voice\.venv\Scripts\python.exe'
$voiceEngine = Join-Path $root 'engine\voice.py'
$ffmpeg = Join-Path $root 'tools\ffmpeg\bin\ffmpeg.exe'
$videoDir = Join-Path $root 'renders\qoves-eyes'
$audioTarget = Join-Path $root 'remotion\public\qoves-eyes\narration.wav'
$audioFinal = Join-Path $videoDir 'narration-final.wav'
if (-not (Test-Path -LiteralPath $python)) { throw 'The local voice environment is missing. Run scripts\install-voice.ps1 first.' }
& $python $voiceEngine $videoDir
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
& $ffmpeg -hide_banner -loglevel error -y -i (Join-Path $videoDir 'narration.wav') -af 'atempo=0.942' -t 62 -ar 48000 -ac 1 $audioFinal
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
Copy-Item -LiteralPath $audioFinal -Destination $audioTarget -Force
if (-not $SkipRender) { & (Join-Path $PSScriptRoot 'render-qoves-eyes.ps1') }
