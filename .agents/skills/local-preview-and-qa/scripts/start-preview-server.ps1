<#
.SYNOPSIS
  Zero-dependency local static HTTP server for Windows PowerShell 5.1+ using .NET HttpListener.
.DESCRIPTION
  Serves the Ingrasys static website workspace on http://127.0.0.1:<Port>/ with proper UTF-8
  and image MIME types and path-traversal protection.
#>
param(
  [int]$Port = 8765,
  [string]$Root = (Get-Location).Path
)

Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

$resolvedRoot = [System.IO.Path]::GetFullPath($Root).TrimEnd('\')
$prefix = "http://127.0.0.1:$Port/"

$mimeTypes = @{
  ".html" = "text/html; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".js"   = "application/javascript; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".jpg"  = "image/jpeg"
  ".jpeg" = "image/jpeg"
  ".png"  = "image/png"
  ".webp" = "image/webp"
  ".svg"  = "image/svg+xml"
  ".ico"  = "image/x-icon"
  ".md"   = "text/markdown; charset=utf-8"
  ".txt"  = "text/plain; charset=utf-8"
}

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add($prefix)
$listener.Start()
Write-Output "Serving $resolvedRoot at $prefix"

try {
  while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    try {
      $reqPath = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath.TrimStart('/'))
      if ([string]::IsNullOrEmpty($reqPath)) {
        $reqPath = "index.html"
      }

      $candidate = [System.IO.Path]::GetFullPath((Join-Path $resolvedRoot ($reqPath -replace '/', '\')))
      $insideRoot = $candidate.Equals($resolvedRoot, [System.StringComparison]::OrdinalIgnoreCase) -or
                    $candidate.StartsWith($resolvedRoot + "\", [System.StringComparison]::OrdinalIgnoreCase)

      if ($insideRoot -and (Test-Path -LiteralPath $candidate -PathType Leaf)) {
        $ext = [System.IO.Path]::GetExtension($candidate).ToLowerInvariant()
        $ctx.Response.ContentType = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { "application/octet-stream" }
        $bytes = [System.IO.File]::ReadAllBytes($candidate)
        $ctx.Response.ContentLength64 = $bytes.Length
        $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
      } else {
        $ctx.Response.StatusCode = 404
        $notFound = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
        $ctx.Response.ContentType = "text/plain; charset=utf-8"
        $ctx.Response.ContentLength64 = $notFound.Length
        $ctx.Response.OutputStream.Write($notFound, 0, $notFound.Length)
      }
    } finally {
      $ctx.Response.OutputStream.Close()
    }
  }
} finally {
  $listener.Stop()
  $listener.Close()
}
