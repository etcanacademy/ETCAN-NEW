param(
  [ValidateSet('IndexOnly', 'OpenLast', 'All')]
  [string]$Mode = 'All'
)

$ErrorActionPreference = 'Stop'
$root = (Get-Location).Path
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
$baseUrl = 'https://academie.etcan.fr'

if ($Mode -eq 'IndexOnly' -or $Mode -eq 'All') {
  $pagesPath = Join-Path $root 'pages.json'
  if (-not (Test-Path $pagesPath)) {
    throw "pages.json not found at $pagesPath"
  }

  $pages = Get-Content -Path $pagesPath -Raw -Encoding UTF8 | ConvertFrom-Json
  $items = @($pages)

  $sitemapLines = New-Object System.Collections.Generic.List[string]
  $sitemapLines.Add('<?xml version="1.0" encoding="UTF-8"?>')
  $sitemapLines.Add('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">')

  $count = 0
  foreach ($item in $items) {
    if (-not $item.url) { continue }

    $rawUrl = [string]$item.url
    $fullUrl = if ($rawUrl -match '^https?://') {
      $rawUrl
    } else {
      $baseUrl + '/' + $rawUrl.TrimStart('/')
    }

    $lastmod = if ($item.updated) {
      ([string]$item.updated -split ' ')[0]
    } else {
      (Get-Date -Format 'yyyy-MM-dd')
    }

    $safeUrl = [System.Security.SecurityElement]::Escape($fullUrl)
    $sitemapLines.Add('  <url>')
    $sitemapLines.Add("    <loc>$safeUrl</loc>")
    $sitemapLines.Add("    <lastmod>$lastmod</lastmod>")
    $sitemapLines.Add('  </url>')
    $count++
  }

  $sitemapLines.Add('</urlset>')
  [System.IO.File]::WriteAllLines((Join-Path $root 'sitemap.xml'), $sitemapLines, $utf8NoBom)
  Write-Host ("Generated sitemap.xml with " + $count + " URLs")
}

if ($Mode -eq 'OpenLast' -or $Mode -eq 'All') {
  $diffFiles = git diff-tree --no-commit-id --name-only -r HEAD | Where-Object {
    $_ -match '\.html?$' -and $_ -ne 'pages-index.html' -and $_ -ne 'pages.json'
  }

  if ($diffFiles) {
    $last = @($diffFiles)[-1]
    $encodedUrl = ($last -split '/' | ForEach-Object { [uri]::EscapeDataString($_) }) -join '/'
    $url = $baseUrl + '/' + $encodedUrl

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