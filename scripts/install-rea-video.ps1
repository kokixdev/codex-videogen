$ErrorActionPreference = 'Stop'
$repoRoot = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$toolRoot = Join-Path $repoRoot 'tools\rea-video'
$python = Join-Path $toolRoot '.venv\Scripts\python.exe'
$bootstrapPython = Join-Path $repoRoot 'tools\python\python.exe'
$env:PYTHONUTF8 = '1'
$env:PIP_CACHE_DIR = Join-Path $repoRoot 'cache\pip'
New-Item -ItemType Directory -Force -Path $env:PIP_CACHE_DIR | Out-Null

if (-not (Test-Path -LiteralPath $python)) {
    if (-not (Test-Path -LiteralPath $bootstrapPython)) {
        throw "Bundled Python is missing: $bootstrapPython"
    }
    & $bootstrapPython -m venv (Join-Path $toolRoot '.venv')
    if ($LASTEXITCODE -ne 0) { throw 'Could not create the rea-video virtual environment.' }
}

$python = Join-Path $toolRoot '.venv\Scripts\python.exe'
& $python -m pip install --upgrade pip setuptools wheel
if ($LASTEXITCODE -ne 0) { throw 'Could not prepare pip in the rea-video environment.' }
$packageSpec = $toolRoot + '[ocr,asr]'
& $python -m pip install --editable $packageSpec
if ($LASTEXITCODE -ne 0) { throw 'Could not install rea-video with OCR and speech recognition.' }

# rapidocr-onnxruntime may add GUI OpenCV; keep the headless package expected by rea-video.
& $python -m pip uninstall -y opencv-python
& $python -m pip install --force-reinstall --no-deps 'opencv-python-headless>=4.8,<5'
if ($LASTEXITCODE -ne 0) { throw 'Could not restore opencv-python-headless.' }

& (Join-Path $PSScriptRoot 'rea-video.ps1') --help
if ($LASTEXITCODE -ne 0) { throw 'rea-video installed, but its command did not start.' }
Write-Host 'rea-video is installed in tools/rea-video/.venv with OCR and ASR enabled.'
