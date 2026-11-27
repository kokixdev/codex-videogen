$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$basePython = Join-Path $root 'tools\python\python.exe'
$venvDir = Join-Path $root 'voice\.venv'
$venvPython = Join-Path $venvDir 'Scripts\python.exe'
$cache = Join-Path $root 'cache'
$env:PIP_CACHE_DIR = Join-Path $cache 'pip'
$env:PLAYWRIGHT_BROWSERS_PATH = Join-Path $cache 'playwright'

if (-not (Test-Path -LiteralPath $basePython)) { throw "Workspace Python not found: $basePython" }
if (-not (Test-Path -LiteralPath $venvPython)) {
  & $basePython -m venv $venvDir
  if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
}
& $venvPython -m pip install --upgrade pip
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
& $venvPython -m pip install --cache-dir $env:PIP_CACHE_DIR -r (Join-Path $root 'voice\requirements.txt')
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
& $venvPython -m pip install --cache-dir $env:PIP_CACHE_DIR -r (Join-Path $root 'engine\requirements.txt')
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
$chromeCandidates = @()
if ($env:ProgramFiles) { $chromeCandidates += Join-Path $env:ProgramFiles 'Google\Chrome\Application\chrome.exe' }
if (${env:ProgramFiles(x86)}) { $chromeCandidates += Join-Path ${env:ProgramFiles(x86)} 'Google\Chrome\Application\chrome.exe' }
if ($env:LOCALAPPDATA) { $chromeCandidates += Join-Path $env:LOCALAPPDATA 'Google\Chrome\Application\chrome.exe' }
$installedChrome = $chromeCandidates | Where-Object { $_ -and (Test-Path -LiteralPath $_) } | Select-Object -First 1
if ($installedChrome) {
  Write-Output "Using installed Chrome: $installedChrome"
} else {
  & $venvPython -m playwright install chromium
  if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
}
$env:FFMPEG = Join-Path $root 'tools\ffmpeg\bin\ffmpeg.exe'
& $venvPython (Join-Path $root 'engine\fetch_vendor.py')
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
Write-Output 'Story Video Studio is installed in this workspace.'
Write-Output "Python: $venvPython"
Write-Output "Browser cache: $env:PLAYWRIGHT_BROWSERS_PATH"