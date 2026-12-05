param(
    [Parameter(Mandatory=$true)][string]$Narration,
    [Parameter(Mandatory=$true)][string]$Cues,
    [Parameter(Mandatory=$true)][double]$Duration,
    [Parameter(Mandatory=$true)][string]$Output
)
$ErrorActionPreference='Stop'
$invariant=[Globalization.CultureInfo]::InvariantCulture
function Format-Seconds([double]$Value) { $Value.ToString('0.000000',$invariant) }
$rows=@(Get-Content -LiteralPath $Cues -Raw | ConvertFrom-Json)
if($rows.Count -lt 1 -or $Duration -le 0){throw 'Provide at least one cue and a positive duration.'}
$inputs=for($i=0;$i -lt $rows.Count;$i++){ "[p$i]" }
$filters=@()
if($rows.Count -gt 1){$filters+='[0:a]asplit='+$rows.Count+($inputs -join '')}
$streams=@()
$last=0.0
for($i=0;$i -lt $rows.Count;$i++){
    $c=$rows[$i]
    $sourceStart=[double]$c.source_start
    $sourceEnd=[double]$c.source_end
    $start=[double]$c.target_start
    $end=[double]$c.target_end
    if($sourceStart -lt 0 -or $sourceEnd -le $sourceStart -or $start -lt $last -or $end -le $start -or $end -gt $Duration){throw "Invalid cue at row $($i+1)."}
    $last=$end
    $speed=($sourceEnd-$sourceStart)/($end-$start)
    $tempo=@()
    while($speed -gt 2){$tempo+='atempo=2';$speed/=2}
    while($speed -lt 0.5){$tempo+='atempo=0.5';$speed*=2}
    $tempo+="atempo=$(Format-Seconds $speed)"
    $fade=[Math]::Min(0.008,($end-$start)/3)
    $fadeOut=($end-$start)-$fade
    $input=if($rows.Count -gt 1){"[p$i]"}else{'[0:a]'}
    $stream="[v$i]"
    $filters+=$input+"atrim=start=$(Format-Seconds $sourceStart):end=$(Format-Seconds $sourceEnd),asetpts=PTS-STARTPTS,"+($tempo -join ',')+",afade=t=in:d=$(Format-Seconds $fade),afade=t=out:st=$(Format-Seconds $fadeOut):d=$(Format-Seconds $fade),adelay=$([math]::Round($start*1000)):all=1"+$stream
    $streams+=$stream
}
$base=$streams -join ''
if($rows.Count -gt 1){$base+="amix=inputs=$($rows.Count):normalize=0,"}
$filters+=$base+"apad,atrim=duration=$(Format-Seconds $Duration)[voice]"
ffmpeg -v error -n -i $Narration -filter_complex ($filters -join ';') -map '[voice]' -ar 48000 -ac 1 -c:a pcm_s16le $Output
if($LASTEXITCODE){throw 'Failed to align narration.'}

