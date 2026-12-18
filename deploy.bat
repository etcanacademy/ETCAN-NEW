@echo off
cd /d "%~dp0"
if exist ".git\index.lock" del /f /q ".git\index.lock"

powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0build-and-open.ps1" -Mode IndexOnly

git add -A
git diff --cached --quiet || git commit -m "Update site %date% %time:~0,5%"
git push origin main

powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0build-and-open.ps1" -Mode OpenLast
pause