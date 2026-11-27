$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$python = Join-Path $root 'tools\python\python.exe'
$venvPython = Join-Path $root 'voice\.venv\Scripts\python.exe'
$env:HF_HOME = Join-Path $root 'cache\huggingface'
$env:HUGGINGFACE_HUB_CACHE = Join-Path $env:HF_HOME 'hub'
$env:TRANSFORMERS_CACHE = Join-Path $env:HF_HOME 'transformers'
$env:PIP_CACHE_DIR = Join-Path $root 'cache\pip'

if (-not (Test-Path -LiteralPath $venvPython)) {
  & $python -m venv (Join-Path $root 'voice\.venv')
}
& $venvPython -m pip install --upgrade pip
& $venvPython -m pip install --cache-dir $env:PIP_CACHE_DIR -r (Join-Path $root 'voice\requirements.txt')

Write-Output 'Voice environment installed in voice\.venv.'
Write-Output "Model cache: $env:HF_HOME"
