@echo off
cd /d "%~dp0"
if exist ".git\index.lock" del /f /q ".git\index.lock"

git add -A
git commit -m "Update site %date% %time:~0,5%"
git push origin main

set "LAST_URL="
for /f "delims=" %%F in ('git diff-tree --no-commit-id --name-only -r HEAD ^| findstr /i "\.html$"') do (
    set "LAST_URL=https://academie.etcan.fr/%%F"
)

if defined LAST_URL (
    powershell -NoProfile -Command "Set-Clipboard -Value '%LAST_URL%'"
    echo ==========================================
    echo Copied URL: %LAST_URL%
    echo Waiting 15s for Cloudflare Pages to deploy...
    timeout /t 15 /nobreak >nul
    start "" "%LAST_URL%"
) else (
    echo ==========================================
    echo No HTML file found in the latest commit.
    echo ==========================================
)
pause