param(
  [string]$Output = '..\renders\qoves-eyes\qoves-eyes-blue.mp4'
)
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$cli = Join-Path $root 'remotion\node_modules\.bin\remotion.cmd'
if (-not (Test-Path -LiteralPath $cli)) { throw 'Remotion is not installed. Run scripts\install-remotion.ps1 first.' }
if ([System.IO.Path]::IsPathRooted($Output)) { $outPath = [System.IO.Path]::GetFullPath($Output) }
else { $outPath = [System.IO.Path]::GetFullPath((Join-Path $PSScriptRoot $Output)) }
New-Item -ItemType Directory -Force -Path (Split-Path -Parent $outPath) | Out-Null
$env:PATH = (Join-Path $root 'tools\node') + ';' + (Join-Path $root 'tools\ffmpeg\bin') + ';' + $env:PATH
$env:npm_config_cache = Join-Path $root 'cache\npm'
Push-Location (Join-Path $root 'remotion')
try {
  & $cli render src/index.ts QovesEyesStudy $outPath --codec h264 --crf 16 --pixel-format yuv420p
  if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
} finally { Pop-Location }
