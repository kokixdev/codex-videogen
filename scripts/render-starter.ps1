param(
  [string]$Composition = 'Starter',
  [string]$Output = 'renders/starter-preview.mp4'
)
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$renderCli = Join-Path $root 'remotion\node_modules\.bin\remotion.cmd'
if (-not (Test-Path -LiteralPath $renderCli)) { throw 'Remotion is not installed. Run scripts\install-remotion.ps1 first.' }
if ([System.IO.Path]::IsPathRooted($Output)) { $outputPath = [System.IO.Path]::GetFullPath($Output) }
else { $outputPath = [System.IO.Path]::GetFullPath((Join-Path $root $Output)) }
$outputParent = Split-Path -Parent $outputPath
New-Item -ItemType Directory -Force -Path $outputParent | Out-Null
$env:PATH = (Join-Path $root 'tools\node') + ';' + (Join-Path $root 'tools\ffmpeg\bin') + ';' + $env:PATH
$env:npm_config_cache = Join-Path $root 'cache\npm'
Push-Location (Join-Path $root 'remotion')
try {
  & $renderCli render src/index.ts $Composition $outputPath
  if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
} finally { Pop-Location }