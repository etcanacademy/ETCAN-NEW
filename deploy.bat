@echo off
git add -A
git commit -m "Update site %date% %time:~0,5%"
git push origin main
pause