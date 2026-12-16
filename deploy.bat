@echo off
cd /d "%~dp0"
if exist ".git\index.lock" del /f /q ".git\index.lock"

powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$root = (Get-Location).Path;" ^
  "$htmlFiles = Get-ChildItem -Path$root -Recurse -Filter '*.html' -File | Where-Object {" ^
  "  $_.FullName -notmatch '\\\.git\\' -and " ^
  "  $_.FullName -notmatch '\\node_modules\\' -and " ^
  "  $_.Name -ne 'pages-index.html'" ^
  "};" ^
  "$list = foreach ($file in$htmlFiles) {" ^
  "  $rel = $file.FullName.Substring($root.Length).TrimStart('\') -replace '\\', '/';" ^
  "  $parts =$rel -split '/';" ^
  "  $folder = if ($parts.Length -gt 1) {$parts[0] } else { 'root' };" ^
  "  $encoded = ($parts \vert{} ForEach-Object { [uri]::EscapeDataString($_) }) -join '/';" ^
  "  [PSCustomObject]@{" ^
  "    name = [System.IO.Path]::GetFileNameWithoutExtension($file.Name);" ^
  "    path = $rel;" ^
  "    folder = $folder;" ^
  "    url = 'https://academie.etcan.fr/' + $encoded;" ^
  "    updated = $file.LastWriteTime.ToString('yyyy-MM-dd HH:mm')" ^
  "  }" ^
  "};" ^
  "$list = @($list | Sort-Object path);" ^
  "$list | ConvertTo-Json -Depth 3 | Set-Content -Path 'pages.json' -Encoding UTF8;"

git add -A
git commit -m "Update site %date% %time:~0,5%"
git push origin main

powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "$files = git diff-tree --no-commit-id --name-only -r HEAD \vert{} Where-Object {$_ -match '\.html?$' -and$_ -ne 'pages-index.html' };" ^
  "if ($files) {" ^
  "  $last = @($files)[-1];" ^
  "  $encoded = ($last -split '/' \vert{} ForEach-Object { [uri]::EscapeDataString($_) }) -join '/';" ^
  "  $url = 'https://academie.etcan.fr/' +$encoded;" ^
  "  Set-Clipboard -Value $url;" ^
  "  Write-Host '==========================================';" ^
  "  Write-Host ('Copied URL: ' + $url);" ^
  "  Write-Host 'Waiting 15s for Cloudflare Pages...';" ^
  "  Write-Host '==========================================';" ^
  "  Start-Sleep -Seconds 15;" ^
  "  Start-Process $url;" ^
  "} else {" ^
  "  Write-Host 'Full site index updated and pushed.';" ^
  "}"

pause