@echo off
chcp 65001 >nul
cd /d "%~dp0"
if exist ".git\index.lock" del /f /q ".git\index.lock"

git add -A

echo ==========================================
echo الروابط الجاهزة للصفحات المرفوعة:
set "LAST_URL="
for /f "delims=" %%F in ('git diff --cached --name-only --diff-filter=AM ^| findstr /i "\.html$"') do (
    echo https://academie.etcan.fr/%%F
    set "LAST_URL=https://academie.etcan.fr/%%F"
)
echo ==========================================

git commit -m "Update site %date% %time:~0,5%"
git push origin main

if defined LAST_URL (
    echo %LAST_URL%| clip
    echo تم نسخ الرابط التالي إلى الحافظة تلقائيا:
    echo %LAST_URL%
)
pause