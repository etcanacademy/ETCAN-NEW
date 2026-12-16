$ErrorActionPreference = 'Stop'
$root = (Get-Location).Path

# 1. فهرسة كل ملفات HTML في الموقع وتحديث pages.json
$htmlFiles = Get-ChildItem -Path $root -Recurse -Filter '*.html' -File | Where-Object {
  $_.FullName -notmatch '\\\.git\\' -and
  $_.FullName -notmatch '\\node_modules\\' -and
  $_.Name -ne 'pages-index.html'
}

$list = foreach ($file in $htmlFiles) {
  $rel = $file.FullName.Substring($root.Length).TrimStart('\') -replace '\\', '/'
  $parts = $rel -split '/'
  $folder = if ($parts.Length -gt 1) { $parts[0] } else { 'root' }
  $encoded = ($parts | ForEach-Object { [uri]::EscapeDataString($_) }) -join '/'
  [PSCustomObject]@{
    name = [System.IO.Path]::GetFileNameWithoutExtension($file.Name)
    path = $rel
    folder = $folder
    url = 'https://academie.etcan.fr/' + $encoded
    updated = $file.LastWriteTime.ToString('yyyy-MM-dd HH:mm')
  }
}

$list = @($list | Sort-Object path)
$list | ConvertTo-Json -Depth 3 | Set-Content -Path (Join-Path $root 'pages.json') -Encoding UTF8

# 2. تحديد آخر صفحة HTML في آخر commit ونسخ رابطها وفتحه
$diffFiles = git diff-tree --no-commit-id --name-only -r HEAD | Where-Object {
  $_ -match '\.html?$' -and $_ -ne 'pages-index.html'
}

if ($diffFiles) {
  $last = @($diffFiles)[-1]
  $encodedUrl = ($last -split '/' | ForEach-Object { [uri]::EscapeDataString($_) }) -join '/'
  $url = 'https://academie.etcan.fr/' + $encodedUrl

  Set-Clipboard -Value $url
  Write-Host '=========================================='
  Write-Host ('Copied URL: ' + $url)
  Write-Host 'Waiting 15s for Cloudflare Pages...'
  Write-Host '=========================================='
  Start-Sleep -Seconds 15
  Start-Process $url
} else {
  Write-Host 'Full site index updated and pushed.'
}