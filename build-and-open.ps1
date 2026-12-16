param(
  [ValidateSet('IndexOnly', 'OpenLast', 'All')]
  [string]$Mode = 'All'
)

$ErrorActionPreference = 'Stop'
$root = (Get-Location).Path
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)

if ($Mode -eq 'IndexOnly' -or $Mode -eq 'All') {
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
      name    = [System.IO.Path]::GetFileNameWithoutExtension($file.Name)
      path    = $rel
      folder  = $folder
      url     = 'https://academie.etcan.fr/' + $encoded
      updated = $file.LastWriteTime.ToString('yyyy-MM-dd HH:mm')
    }
  }

  $list = @($list | Sort-Object path)
  $jsonText = $list | ConvertTo-Json -Depth 3
  [System.IO.File]::WriteAllText((Join-Path $root 'pages.json'), $jsonText, $utf8NoBom)
  Write-Host ("Indexed HTML pages: " + $list.Count)
}

if ($Mode -eq 'OpenLast' -or $Mode -eq 'All') {
  $diffFiles = git diff-tree --no-commit-id --name-only -r HEAD | Where-Object {
    $_ -match '\.html?$' -and $_ -ne 'pages-index.html' -and $_ -ne 'pages.json'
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
    Write-Host 'No other HTML page in latest commit; index updated.'
  }
}