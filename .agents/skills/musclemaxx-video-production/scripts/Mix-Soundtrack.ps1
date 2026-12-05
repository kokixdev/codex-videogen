param(
    [Parameter(Mandatory=$true)][string]$Narration,
    [Parameter(Mandatory=$true)][string]$Background,
    [Parameter(Mandatory=$true)][double]$Duration,
    [Parameter(Mandatory=$true)][string]$Output
)
$ErrorActionPreference = 'Stop'
if ($Duration -le 0) { throw 'Duration must be positive.' }
$seconds = $Duration.ToString('0.000000',[Globalization.CultureInfo]::InvariantCulture)
$mix = '[0:a]highpass=f=65,acompressor=threshold=.19:ratio=2.1:attack=12:release=100:makeup=1.28,aformat=channel_layouts=stereo,apad,asplit=2[v][key];[1:a]volume=.83,apad[b];[b][key]sidechaincompress=threshold=.048:ratio=1.55:attack=19:release=160[duck];[v][duck]amix=inputs=2:normalize=0,alimiter=limit=.88:level=false'
ffmpeg -v error -n -i $Narration -i $Background -filter_complex $mix -t $seconds -ar 48000 -c:a aac -b:a 256k $Output
if ($LASTEXITCODE) { throw 'FFmpeg could not prepare the mix.' }

