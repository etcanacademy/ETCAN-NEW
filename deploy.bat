@echo off
cd /d "%~dp0"
if exist ".git\index.lock" del /f /q ".git\index.lock"

git add -A

powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$staged = git diff --cached --name-only --diff-filter=AM | Where-Object { $_ -match '\.html?$' -and $_ -ne 'pages-index.html' };" ^
  "if ($staged) {" ^
  "  $jsonPath = 'pages.json';" ^
  "  $items = @();" ^
  "  if (Test-Path $jsonPath) {" ^
  "    try { $raw = Get-Content $jsonPath -Raw; if ($raw.Trim()) { $items = @($raw | ConvertFrom-Json) } } catch { $items = @() }" ^
  "  }" ^
  "  foreach ($f in $staged) {" ^
  "    $enc = ($f -split '/' | ForEach-Object { [uri]::EscapeDataString($_) }) -join '/';" ^
  "    $u = 'https://academie.etcan.fr/' + $enc;" ^
  "    $items = @($items | Where-Object { $_.url -ne $u });" ^
  "    $entry = [PSCustomObject]@{ name = ([System.IO.Path]::GetFileNameWithoutExtension($f)); url = $u; date = (Get-Date -Format 'yyyy-MM-dd HH:mm') };" ^
  "    $items = @($entry) + @($items);" ^
  "  }" ^
  "  $items | ConvertTo-Json -Depth 3 | Set-Content -Path $jsonPath -Encoding UTF8;" ^
  "  git add pages.json;" ^
  "}"

git commit -m "Update site %date% %time:~0,5%"
git push origin main

powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$files = git diff-tree --no-commit-id --name-only -r HEAD | Where-Object { $_ -match '\.html?$' -and $_ -ne 'pages-index.html' };" ^
  "if ($files) {" ^
  "  $last = @($files)[-1];" ^
  "  $encoded = ($last -split '/' | ForEach-Object { [uri]::EscapeDataString($_) }) -join '/';" ^
  "  $url = 'https://academie.etcan.fr/' + $encoded;" ^
  "  Set-Clipboard -Value $url;" ^
  "  Write-Host '==========================================';" ^
  "  Write-Host ('Copied URL: ' + $url);" ^
  "  Write-Host 'Waiting 15s for Cloudflare Pages...';" ^
  "  Write-Host '==========================================';" ^
  "  Start-Sleep -Seconds 15;" ^
  "  Start-Process $url;" ^
  "} else {" ^
  "  Write-Host 'No new/updated HTML page found in the latest commit.';" ^
  "}"

pause