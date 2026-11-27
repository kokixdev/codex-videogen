$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$env:PATH = (Join-Path $root 'tools\node') + ';' + (Join-Path $root 'tools\ffmpeg\bin') + ';' + $env:PATH
$env:HF_HOME = Join-Path $root 'cache\huggingface'
$env:HUGGINGFACE_HUB_CACHE = Join-Path $env:HF_HOME 'hub'
$env:TRANSFORMERS_CACHE = Join-Path $env:HF_HOME 'transformers'

Write-Output "Workspace: $root"
& (Join-Path $root 'tools\node\node.exe') --version
& (Join-Path $root 'tools\node\node.exe') (Join-Path $root 'tools\node\node_modules\npm\bin\npm-cli.js') --version
& (Join-Path $root 'tools\python\python.exe') --version
& (Join-Path $root 'tools\ffmpeg\bin\ffmpeg.exe') -version | Select-Object -First 1
& (Join-Path $root 'tools\ffmpeg\bin\ffprobe.exe') -version | Select-Object -First 1

if (Test-Path (Join-Path $root 'voice\.venv\Scripts\python.exe')) {
  & (Join-Path $root 'voice\.venv\Scripts\python.exe') -c "import kokoro, kokoro_onnx, faster_whisper, playwright, soundfile; print('Video engine Python imports: OK')"
} else {
  Write-Output 'Video engine environment not installed yet; run scripts/install-video-engine.ps1.'
}
