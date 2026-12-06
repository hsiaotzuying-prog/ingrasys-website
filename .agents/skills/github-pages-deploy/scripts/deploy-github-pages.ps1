param(
  [string]$Owner = "",
  [string]$Repo = "ingrasys-website",
  [string]$Branch = "main",
  [string]$CommitMessage = "Update Ingrasys website",
  [string]$WorkspaceRoot = (Get-Location).Path,
  [switch]$EnablePages
)

$ErrorActionPreference = "Stop"

# Locate GitHub CLI
$gh = "C:\Program Files\GitHub CLI\gh.exe"
if (-not (Test-Path $gh)) {
  $cmd = Get-Command gh -ErrorAction SilentlyContinue
  if ($cmd) { $gh = $cmd.Source }
}
if (-not $gh -or -not (Test-Path $gh)) {
  throw "GitHub CLI (gh) not found. Install via: winget install --id GitHub.cli --exact --silent"
}

# Verify auth and infer owner if omitted
$authStatus = & $gh auth status 2>&1
if ($LASTEXITCODE -ne 0) {
  throw "GitHub CLI is not authenticated. Run: & `"$gh`" auth login --hostname github.com --git-protocol https --web"
}
if ([string]::IsNullOrWhiteSpace($Owner)) {
  $userJson = & $gh api user | ConvertFrom-Json
  $Owner = $userJson.login
}

$WorkspaceRoot = [System.IO.Path]::GetFullPath($WorkspaceRoot).TrimEnd('\')
$tmpDir = Join-Path ([System.IO.Path]::GetTempPath()) ("gh_pages_deploy_" + [Guid]::NewGuid().ToString("N"))
New-Item -ItemType Directory -Force -Path $tmpDir | Out-Null

try {
  # 1. Create public repository if missing
  $repoExists = $false
  try {
    & $gh api "repos/$Owner/$Repo" 2>$null | Out-Null
    if ($LASTEXITCODE -eq 0) { $repoExists = $true }
  } catch {}

  if (-not $repoExists) {
    Write-Host "Creating public repository $Owner/$Repo..."
    & $gh repo create $Repo --public --add-readme --description "Ingrasys AI Infrastructure & Vera Rubin NVL72 Official Website"
    if ($LASTEXITCODE -ne 0) { throw "Failed to create repository $Owner/$Repo" }
    Start-Sleep -Seconds 3
  } else {
    Write-Host "Using existing repository $Owner/$Repo"
  }

  # 2. Fetch current branch HEAD
  $refJson = & $gh api "repos/$Owner/$Repo/git/ref/heads/$Branch" | ConvertFrom-Json
  $headSha = $refJson.object.sha
  $commitJson = & $gh api "repos/$Owner/$Repo/git/commits/$headSha" | ConvertFrom-Json
  $baseTreeSha = $commitJson.tree.sha
  Write-Host "Current $Branch HEAD: $headSha"

  # 3. Upload workspace files as Git blobs (exclude .git and OS junk)
  $files = Get-ChildItem -Path $WorkspaceRoot -Recurse -File -Force | Where-Object {
    $_.FullName -notmatch "\\\.git\\" -and $_.Name -notin @(".DS_Store", "Thumbs.db")
  }

  $treeEntries = @()
  foreach ($f in $files) {
    $relPath = $f.FullName.Substring($WorkspaceRoot.Length + 1).Replace('\', '/')
    $bytes = [System.IO.File]::ReadAllBytes($f.FullName)
    $b64 = [Convert]::ToBase64String($bytes)
    $blobPayload = @{ content = $b64; encoding = "base64" } | ConvertTo-Json -Compress
    $blobFile = Join-Path $tmpDir "blob.json"
    [System.IO.File]::WriteAllText($blobFile, $blobPayload, [System.Text.UTF8Encoding]::new($false))
    $blobRes = & $gh api -X POST "repos/$Owner/$Repo/git/blobs" --input $blobFile | ConvertFrom-Json
    if ($LASTEXITCODE -ne 0) { throw "Failed to create blob for $relPath" }
    $treeEntries += @{
      path = $relPath
      mode = "100644"
      type = "blob"
      sha  = $blobRes.sha
    }
    Write-Host "  Blob: $relPath ($($bytes.Length) bytes) -> $($blobRes.sha.Substring(0,8))"
  }

  # 4. Create new tree & atomic commit
  $treePayload = @{
    base_tree = $baseTreeSha
    tree      = $treeEntries
  } | ConvertTo-Json -Depth 5 -Compress
  $treeFile = Join-Path $tmpDir "tree.json"
  [System.IO.File]::WriteAllText($treeFile, $treePayload, [System.Text.UTF8Encoding]::new($false))
  $newTree = & $gh api -X POST "repos/$Owner/$Repo/git/trees" --input $treeFile | ConvertFrom-Json
  if ($LASTEXITCODE -ne 0) { throw "Failed to create Git tree" }

  $commitPayload = @{
    message = $CommitMessage
    tree    = $newTree.sha
    parents = @($headSha)
  } | ConvertTo-Json -Depth 5 -Compress
  $commitFile = Join-Path $tmpDir "commit.json"
  [System.IO.File]::WriteAllText($commitFile, $commitPayload, [System.Text.UTF8Encoding]::new($false))
  $newCommit = & $gh api -X POST "repos/$Owner/$Repo/git/commits" --input $commitFile | ConvertFrom-Json
  if ($LASTEXITCODE -ne 0) { throw "Failed to create Git commit" }

  # 5. Fast-forward branch ref
  $refUpdate = & $gh api -X PATCH "repos/$Owner/$Repo/git/refs/heads/$Branch" -f "sha=$($newCommit.sha)" | ConvertFrom-Json
  if ($LASTEXITCODE -ne 0) { throw "Failed to update refs/heads/$Branch" }
  Write-Host "Pushed commit $($refUpdate.object.sha) to $Owner/$Repo ($Branch)"

  # 6. Optionally enable GitHub Pages
  if ($EnablePages) {
    $pagesReady = $false
    try {
      & $gh api "repos/$Owner/$Repo/pages" 2>$null | Out-Null
      if ($LASTEXITCODE -eq 0) { $pagesReady = $true }
    } catch {}
    if (-not $pagesReady) {
      Write-Host "Enabling GitHub Pages on $Branch (/)..."
      & $gh api -X POST "repos/$Owner/$Repo/pages" -f "build_type=legacy" -f "source[branch]=$Branch" -f "source[path]=/" | Out-Null
    }
  }

  $pagesInfo = & $gh api "repos/$Owner/$Repo/pages" | ConvertFrom-Json
  Write-Host "Pages Status: $($pagesInfo.status) | Live URL: $($pagesInfo.html_url)"
} finally {
  if (Test-Path $tmpDir) { Remove-Item -Recurse -Force $tmpDir }
}
