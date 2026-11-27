# Launch the legacy ranking scheduler from the video workspace.
$workingDir = (Resolve-Path -LiteralPath (Join-Path $PSScriptRoot '../../..')).Path
$scriptPath = Join-Path $PSScriptRoot 'standing_quota_scheduler.py'
$pythonPath = Join-Path $workingDir 'voice/.venv/Scripts/python.exe'
$logPath = Join-Path $PSScriptRoot 'standing_quota_scheduler.log'

Start-Process -FilePath $pythonPath -ArgumentList ('"{0}"' -f $scriptPath) -WorkingDirectory $workingDir -WindowStyle Hidden
Write-Host "Scheduler log: $logPath"
