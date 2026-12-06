---
name: github-pages-deploy
description: >-
  Deploys or updates the Ingrasys static website on GitHub Pages via GitHub CLI
  (gh) Git Data API without requiring a local git installation. Use whenever
  publishing website changes to GitHub Pages, initializing a new Pages repo, or
  verifying the live GitHub Pages deployment status.
---

# GitHub Pages Zero-Git Deployment (`gh` API)

This skill publishes the workspace directly to GitHub and enables/updates **GitHub Pages** using **GitHub CLI (`gh`)** and the GitHub Git Data API (blobs -> tree -> atomic commit -> branch ref update). It works on Windows even when local `git.exe` is unavailable or blocked by UAC elevation.

## Prerequisites

1. Ensure `.nojekyll` exists at the repository root and all HTML/CSS/JS/image paths are relative (never starting with `/`).
2. Verify `gh` is installed (`C:\Program Files\GitHub CLI\gh.exe`) and authenticated:
   ```powershell
   & "C:\Program Files\GitHub CLI\gh.exe" auth status
   ```
   If not signed in, run device authentication:
   ```powershell
   & "C:\Program Files\GitHub CLI\gh.exe" auth login --hostname github.com --git-protocol https --web
   ```
3. **Important:** Free GitHub accounts require a **Public** repository to host GitHub Pages (Private repos require GitHub Pro / Team / Enterprise).

## Deploy / Publish Changes

Run the bundled PowerShell script [deploy-github-pages.ps1](./scripts/deploy-github-pages.ps1) from the workspace root:

```powershell
powershell -ExecutionPolicy Bypass -File .\.agents\skills\github-pages-deploy\scripts\deploy-github-pages.ps1 `
  -Repo "ingrasys-website" `
  -CommitMessage "Update Ingrasys website" `
  -EnablePages
```

### Parameters
- `-Owner`: GitHub username/org (optional; auto-detected from `gh api user`).
- `-Repo`: Target repository name (default: `ingrasys-website`).
- `-Branch`: Target branch (default: `main`).
- `-CommitMessage`: Commit message for the atomic tree push.
- `-WorkspaceRoot`: Local directory to publish (default: current working directory).
- `-EnablePages`: Switch to enable GitHub Pages (`legacy`, `main` `/`) if not already enabled.

## Validation Steps

1. Confirm the Pages build status transitions from `building` to `built`:
   ```powershell
   & "C:\Program Files\GitHub CLI\gh.exe" api repos/hsiaotzuying-prog/ingrasys-website/pages
   ```
2. Verify HTTP `200` on all 6 pages and key static assets (e.g., `index.html`, `solutions.html`, `products.html`, `manufacturing.html`, `news.html`, `contact.html`, `assets/js/main.js`, `assets/images/manufacturing_automation.jpg`).
3. Never commit secrets (`mcp_config.json`, real `X-Goog-Api-Key`, or auth tokens) into the workspace before running the script.
