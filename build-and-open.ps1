param(
  [ValidateSet('IndexOnly', 'OpenLast', 'All')]
  [string]$Mode = 'All'
)

$ErrorActionPreference = 'Stop'
$root = (Get-Location).Path
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)

if ($Mode -eq 'IndexOnly' -or $Mode -eq 'All') {
  $excludeDirs = @('.git', '.github', 'node_modules', '.wrangler', 'doc', 'docs')
  $excludeFiles = @(
    'index.html',
    '404.html',
    'contact.html',
    'blog.html',
    'temoignages.html',
    'pages-index.html',
    'sitemap.html'
  )

  $categoryLabels = @{
    'tr'    = 'Tarbiya'
    'ar'    = 'Langue arabe'
    'games' = 'Jeux éducatifs'
    'root'  = 'Autres pages'
  }

  $htmlFiles = Get-ChildItem -Path $root -Recurse -Filter '*.html' -File | Where-Object {
    $rel = $_.FullName.Substring($root.Length).TrimStart('\', '/') -replace '\\', '/'
    $parts = $rel -split '/'
    $inExcludedDir = $false
    if ($parts.Length -gt 1) {
      foreach ($part in $parts[0..($parts.Length - 2)]) {
        if ($excludeDirs -contains $part.ToLower()) {
          $inExcludedDir = $true
          break
        }
      }
    }
    (-not $inExcludedDir) -and ($excludeFiles -notcontains $_.Name.ToLower())
  }

  $list = foreach ($file in ($htmlFiles | Sort-Object LastWriteTime -Descending)) {
    $rel = $file.FullName.Substring($root.Length).TrimStart('\', '/') -replace '\\', '/'
    $parts = $rel -split '/'
    $folderKey = if ($parts.Length -gt 1) { $parts[0].ToLower() } else { 'root' }
    $category = if ($categoryLabels.ContainsKey($folderKey)) { $categoryLabels[$folderKey] } else { $parts[0] }
    $encoded = ($parts | ForEach-Object { [uri]::EscapeDataString($_) }) -join '/'

    $raw = Get-Content -Path $file.FullName -Raw -Encoding UTF8 -ErrorAction SilentlyContinue
    $title = ''

    if ($raw -match '(?is)<h1[^>]*>(.*?)</h1>') {
      $title = ($matches[1] -replace '<[^>]+>', '' -replace '\s+', ' ').Trim()
    }
    if (-not $title -and $raw -match '(?is)<title[^>]*>(.*?)</title>') {
      $title = ($matches[1] -replace '\s+', ' ').Trim()
      $title = ($title -replace '\s*[\|\-—]\s*ETCAN.*$', '').Trim()
    }
    if (-not $title) {
      $base = [System.IO.Path]::GetFileNameWithoutExtension($file.Name) -replace '[-_]+', ' '
      $title = (Get-Culture).TextInfo.ToTitleCase($base.ToLower())
    }

    [PSCustomObject]@{
      title    = $title
      url      = '/' + $rel
      fullUrl  = 'https://academie.etcan.fr/' + $encoded
      category = $category
      folder   = $folderKey
      updated  = $file.LastWriteTime.ToString('yyyy-MM-dd HH:mm')
    }
  }

  $list = @($list)
  $jsonText = $list | ConvertTo-Json -Depth 3
  [System.IO.File]::WriteAllText((Join-Path $root 'pages.json'), $jsonText, $utf8NoBom)
  Write-Host ("Indexed HTML pages: " + $list.Count)
  
  # توليد sitemap.xml تلقائياً للروابط العامة
  $sitemapLines = New-Object System.Collections.Generic.List[string]
  $sitemapLines.Add('<?xml version="1.0" encoding="UTF-8"?>')
  $sitemapLines.Add('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">')

  foreach ($item in $sorted) {
    $lastmod = ($item.updated -split ' ')[0]
    $safeUrl = [System.Security.SecurityElement]::Escape($item.url)
    $sitemapLines.Add('  <url>')
    $sitemapLines.Add("    <loc>$safeUrl</loc>")
    $sitemapLines.Add("    <lastmod>$lastmod</lastmod>")
    $sitemapLines.Add('  </url>')
  }

  $sitemapLines.Add('</urlset>')
  [System.IO.File]::WriteAllLines((Join-Path $root 'sitemap.xml'), $sitemapLines, $utf8NoBom)
  Write-Host ("Generated sitemap.xml with " + $sorted.Count + " URLs")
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