$ErrorActionPreference = 'Stop'
$repoRoot = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$cli = Join-Path $repoRoot 'tools\rea-video\.venv\Scripts\rea-video.exe'
if (-not (Test-Path -LiteralPath $cli)) {
    throw 'rea-video is not installed. Run .\scripts\install-rea-video.ps1 first.'
}
$env:PYTHONUTF8 = '1'
$env:REA_VIDEO_MODELS = Join-Path $repoRoot 'cache\rea-video\models'
$ffmpegBin = Join-Path $repoRoot 'tools\ffmpeg\bin'
if (Test-Path -LiteralPath $ffmpegBin) { $env:PATH = "$ffmpegBin;$env:PATH" }
& $cli @args
exit $LASTEXITCODE
