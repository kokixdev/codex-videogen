$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$env:PATH = (Join-Path $root 'tools\node') + ';' + (Join-Path $root 'tools\ffmpeg\bin') + ';' + $env:PATH
$env:npm_config_cache = Join-Path $root 'cache\npm'
Push-Location (Join-Path $root 'remotion')
try { & (Join-Path $root 'tools\node\npm.cmd') install } finally { Pop-Location }
