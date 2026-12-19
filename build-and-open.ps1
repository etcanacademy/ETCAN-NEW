param(
  [ValidateSet('IndexOnly', 'OpenLast', 'All')]
  [string]$Mode = 'All'
)

$ErrorActionPreference = 'Stop'
$root = (Get-Location).Path
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)

$sitemapLines = New-Object System.Collections.Generic.List[string]
  $sitemapLines.Add('<?xml version="1.0" encoding="UTF-8"?>')
  $sitemapLines.Add('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">')

  foreach ($item in $sorted) {
    $lastmod = if ($item.updated) { ($item.updated -split ' ')[0] } else { (Get-Date -Format 'yyyy-MM-dd') }
    $safeUrl = [System.Security.SecurityElement]::Escape($item.url)
    $sitemapLines.Add('  <url>')
    $sitemapLines.Add("    <loc>$safeUrl</loc>")
    $sitemapLines.Add("    <lastmod>$lastmod</lastmod>")
    $sitemapLines.Add('  </url>')
  }

  $sitemapLines.Add('</urlset>')
  [System.IO.File]::WriteAllLines((Join-Path $root 'sitemap.xml'), $sitemapLines, $utf8NoBom)
  Write-Host ("Generated sitemap.xml with " + $sorted.Count + " URLs")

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