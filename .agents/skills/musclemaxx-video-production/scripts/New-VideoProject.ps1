param(
    [Parameter(Mandatory=$true)][ValidateRange(1,22)][int]$Post,
    [Parameter(Mandatory=$true)][string]$Destination
)
$ErrorActionPreference = 'Stop'
$root = (Resolve-Path (Join-Path $PSScriptRoot '../../../..')).Path
$source = Join-Path $root ("apps/musclemaxx/templates/posts/post-{0:D2}" -f $Post)
$resolved = [IO.Path]::GetFullPath($Destination)
if (Test-Path -LiteralPath $resolved) { throw "Choose a new project folder: $resolved" }
foreach ($file in Get-ChildItem -LiteralPath $source -Recurse -File) {
    $target = Join-Path $resolved ([IO.Path]::GetRelativePath($source,$file.FullName))
    [IO.Directory]::CreateDirectory((Split-Path $target)) | Out-Null
    Copy-Item -LiteralPath $file.FullName -Destination $target
}
Write-Output $resolved

