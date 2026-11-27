param(
  [Parameter(Mandatory = $true)][string]$TextFile,
  [Parameter(Mandatory = $true)][string]$Output,
  [string]$Voice = 'am_michael',
  [double]$Speed = 1.1
)
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$python = Join-Path $root 'voice\.venv\Scripts\python.exe'
$env:HF_HOME = Join-Path $root 'cache\huggingface'
$env:HUGGINGFACE_HUB_CACHE = Join-Path $env:HF_HOME 'hub'
$env:TRANSFORMERS_CACHE = Join-Path $env:HF_HOME 'transformers'
& $python (Join-Path $root 'voice\synthesize.py') --text-file $TextFile --output $Output --voice $Voice --speed $Speed
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
