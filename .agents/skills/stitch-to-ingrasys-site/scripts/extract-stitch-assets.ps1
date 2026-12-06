<#
.SYNOPSIS
  Extracts and deduplicates Base64 images from raw Stitch HTML exports via SHA-256
  and optionally exports DESIGN.md from a Stitch list_design_systems JSON payload.
.DESCRIPTION
  Windows PowerShell 5.1 compatible helper for the stitch-to-ingrasys-site skill.
#>
param(
  [Parameter(Mandatory = $true)]
  [string]$InputHtmlDir,

  [string]$WorkspaceRoot = (Get-Location).Path,

  [string]$OutputCleanDir = "",

  [string]$DesignSystemJsonPath = ""
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
$imgDir = Join-Path $WorkspaceRoot "assets\images"
New-Item -ItemType Directory -Force -Path $imgDir | Out-Null

if (-not [string]::IsNullOrWhiteSpace($OutputCleanDir)) {
  New-Item -ItemType Directory -Force -Path $OutputCleanDir | Out-Null
}

# Known SHA-256 (first 12 hex chars) -> semantic filename mapping
$knownHashes = @{
  "2E8BEA2614A5" = "manufacturing_automation.jpg"
  "14612352ABA6" = "datacenter_rack_aisle.jpg"
  "77E72A3EDE82" = "ai_compute_blade.jpg"
  "B66AC3F0982C" = "liquid_cooling_cdu.jpg"
}

$hashToFile = @{}
foreach ($k in $knownHashes.Keys) {
  $hashToFile[$k] = $knownHashes[$k]
}

$savedHashes = @{}
$newImgIndex = 0
$sha256 = [System.Security.Cryptography.SHA256]::Create()

try {
  $htmlFiles = Get-ChildItem -Path $InputHtmlDir -Filter "*.html" | Sort-Object Name
  if ($htmlFiles.Count -eq 0) {
    Write-Warning "No .html files found in $InputHtmlDir"
  }

  foreach ($file in $htmlFiles) {
    $content = [System.IO.File]::ReadAllText($file.FullName, $utf8NoBom)
    Write-Output "Processing $($file.Name) ($($content.Length) chars)..."

    $evaluator = {
      param($m)
      $rawExt = $m.Groups[1].Value.ToLowerInvariant()
      $ext = if ($rawExt -eq "jpeg") { "jpg" } elseif ($rawExt -eq "svg+xml") { "svg" } else { $rawExt }
      $b64 = $m.Groups[2].Value
      $bytes = [Convert]::FromBase64String($b64)
      $hashHex = [System.BitConverter]::ToString($sha256.ComputeHash($bytes)).Replace("-", "").Substring(0, 12)

      if (-not $hashToFile.ContainsKey($hashHex)) {
        $script:newImgIndex++
        $hashToFile[$hashHex] = "stitch_asset_$($script:newImgIndex)_$hashHex.$ext"
      }

      $fileName = $hashToFile[$hashHex]
      if (-not $savedHashes.ContainsKey($hashHex)) {
        $outImgPath = Join-Path $imgDir $fileName
        [System.IO.File]::WriteAllBytes($outImgPath, $bytes)
        $savedHashes[$hashHex] = $outImgPath
        Write-Output "  Saved image: assets/images/$fileName ($($bytes.Length) bytes, sha=$hashHex)"
      }

      return "assets/images/$fileName"
    }

    $cleaned = [regex]::Replace($content, 'data:image/([a-zA-Z0-9+.-]+);base64,([A-Za-z0-9+/=]+)', $evaluator)

    if (-not [string]::IsNullOrWhiteSpace($OutputCleanDir)) {
      $cleanPath = Join-Path $OutputCleanDir $file.Name
      [System.IO.File]::WriteAllText($cleanPath, $cleaned, $utf8NoBom)
      Write-Output "  Wrote clean preview: $cleanPath ($($cleaned.Length) chars)"
    }
  }

  if (-not [string]::IsNullOrWhiteSpace($DesignSystemJsonPath)) {
    if (-not (Test-Path $DesignSystemJsonPath)) {
      throw "DesignSystemJsonPath not found: $DesignSystemJsonPath"
    }
    $dsRaw = [System.IO.File]::ReadAllText($DesignSystemJsonPath, $utf8NoBom)
    $dsObj = $dsRaw | ConvertFrom-Json
    $designMd = $dsObj.designSystems[0].designSystem.theme.designMd
    if ([string]::IsNullOrWhiteSpace($designMd)) {
      throw "designMd field was empty in $DesignSystemJsonPath"
    }
    $designOut = Join-Path $WorkspaceRoot "DESIGN.md"
    [System.IO.File]::WriteAllText($designOut, $designMd, $utf8NoBom)
    Write-Output "Saved DESIGN.md ($($designMd.Length) chars)"
  }

  Write-Output "Done. Unique images extracted: $($savedHashes.Count)"
} finally {
  $sha256.Dispose()
}
