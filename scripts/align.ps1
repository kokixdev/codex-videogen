param(
  [Parameter(Mandatory = $true)][string]$Audio,
  [Parameter(Mandatory = $true)][string]$Output,
  [string]$Model = 'small',
  [string]$Device = 'cpu',
  [string]$ComputeType = 'int8'
)
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$python = Join-Path $root 'voice\.venv\Scripts\python.exe'
$env:HF_HOME = Join-Path $root 'cache\huggingface'
$env:HUGGINGFACE_HUB_CACHE = Join-Path $env:HF_HOME 'hub'
$env:TRANSFORMERS_CACHE = Join-Path $env:HF_HOME 'transformers'
& $python (Join-Path $root 'voice\align_words.py') $Audio --output $Output --model $Model --device $Device --compute-type $ComputeType
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
