$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$env:PATH = (Join-Path $root 'tools\node') + ';' + (Join-Path $root 'tools\ffmpeg\bin') + ';' + $env:PATH
$env:HF_HOME = Join-Path $root 'cache\huggingface'
$env:HUGGINGFACE_HUB_CACHE = Join-Path $env:HF_HOME 'hub'
$env:TRANSFORMERS_CACHE = Join-Path $env:HF_HOME 'transformers'
Push-Location (Join-Path $root 'remotion')
try { & (Join-Path $root 'tools\node\npm.cmd') run studio } finally { Pop-Location }
