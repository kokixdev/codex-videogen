@echo off
title Potential AI Quota Scheduler
pushd "%~dp0..\..\.."
echo Logs will be appended to "%~dp0standing_quota_scheduler.log"
"voice\.venv\Scripts\python.exe" "%~dp0standing_quota_scheduler.py"
popd
pause
