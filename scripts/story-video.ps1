param(
  [Parameter(Mandatory = $true)]
  [ValidateSet('vendor', 'voice', 'render', 'sound', 'encode')]
  [string]$Action,
  [string]$VideoDir = 'renders/episode-01',
  [string]$OutputDir,
  [string]$At,
  [double]$Total = 0,
  [int]$From = -1,
  [int]$To = -1,
  [int]$Fps = 30,
  [int]$Quality = 90,
  [switch]$Gpu,
  [switch]$Cover,
  [switch]$Force
)
$ErrorActionPreference = 'Stop'
$root = [System.IO.Path]::GetFullPath((Split-Path -Parent $PSScriptRoot))
$python = Join-Path $root 'voice\.venv\Scripts\python.exe'
if (-not (Test-Path -LiteralPath $python)) {
  throw 'Video engine is not installed. Run scripts\install-video-engine.ps1 first.'
}
$env:FFMPEG = Join-Path $root 'tools\ffmpeg\bin\ffmpeg.exe'
$env:PLAYWRIGHT_BROWSERS_PATH = Join-Path $root 'cache\playwright'
$env:HF_HOME = Join-Path $root 'cache\huggingface'
$env:HUGGINGFACE_HUB_CACHE = Join-Path $env:HF_HOME 'hub'
$env:TRANSFORMERS_CACHE = Join-Path $env:HF_HOME 'transformers'

function Resolve-VideoPath([string]$Path) {
  if ([System.IO.Path]::IsPathRooted($Path)) { $full = [System.IO.Path]::GetFullPath($Path) }
  else { $full = [System.IO.Path]::GetFullPath((Join-Path $root $Path)) }
  $rootPrefix = $root.TrimEnd('\') + '\'
  if (-not $full.Equals($root, [System.StringComparison]::OrdinalIgnoreCase) -and -not $full.StartsWith($rootPrefix, [System.StringComparison]::OrdinalIgnoreCase)) {
    throw "Video files must stay inside this workspace so the renderer can load engine/ assets: $full"
  }
  return $full
}
function Invoke-Engine([string[]]$Arguments) {
  & $python @Arguments
  if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
}

Push-Location $root
try {
  $videoPath = Resolve-VideoPath $VideoDir
  if ($Action -eq 'voice' -and -not (Test-Path -LiteralPath $videoPath)) { New-Item -ItemType Directory -Force -Path $videoPath | Out-Null }
  switch ($Action) {
    'vendor' {
      Invoke-Engine @((Join-Path $root 'engine\fetch_vendor.py'))
    }
    'voice' {
      Invoke-Engine @((Join-Path $root 'engine\voice.py'), $videoPath)
    }
    'sound' {
      if ($Total -le 0) {
        $timingPath = Join-Path $videoPath 'timing.js'
        if (-not (Test-Path -LiteralPath $timingPath)) { throw "Missing timing file: $timingPath" }
        $timingText = Get-Content -LiteralPath $timingPath -Raw
        $jsonText = $timingText -replace '^\s*window\.TIMING\s*=\s*', '' -replace ';\s*$', ''
        $timing = $jsonText | ConvertFrom-Json
        $Total = [double]$timing.voice_end + 3.5
      }
      Invoke-Engine @((Join-Path $root 'engine\sound.py'), $videoPath, ([string]$Total))
    }
    'render' {
      $page = Join-Path $videoPath 'film.html'
      if ($Cover) { $page += '#cover' }
      if (-not (Test-Path -LiteralPath ($page -replace '#cover$', ''))) { throw "Film page not found: $page" }
      if (-not $OutputDir) { $OutputDir = if ($Cover) { Join-Path $videoPath 'cover' } else { Join-Path $videoPath 'frames' } }
      $outPath = Resolve-VideoPath $OutputDir
      $renderArgs = @((Join-Path $root 'engine\render.py'), $page, $outPath, '--fps', ([string]$Fps), '--quality', ([string]$Quality))
      if ($At) { $renderArgs += @('--at', $At) }
      if ($From -ge 0) { $renderArgs += @('--from', ([string]$From)) }
      if ($To -ge 0) { $renderArgs += @('--to', ([string]$To)) }
      if ($Gpu) { $renderArgs += '--gpu' }
      if ($Force) { $renderArgs += '--force' }
      Invoke-Engine $renderArgs
      if ($Cover) {
        $coverFrame = Join-Path $outPath 'at_0.00.jpg'
        if (-not (Test-Path -LiteralPath $coverFrame)) { throw "Cover render did not create $coverFrame" }
        Copy-Item -LiteralPath $coverFrame -Destination (Join-Path $videoPath 'cover.jpg') -Force
      }
    }
    'encode' {
      Invoke-Engine @((Join-Path $root 'engine\encode.py'), $videoPath)
    }
  }
} finally {
  Pop-Location
}