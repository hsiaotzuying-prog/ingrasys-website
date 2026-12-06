---
name: stitch-to-ingrasys-site
description: >-
  Syncs or imports UI screens and the design system from Google Stitch MCP
  (project projects/8520321721738580347) into the Ingrasys multi-page static
  website, including sequential MCP downloading, SHA-256 Base64 image
  deduplication, shared asset extraction, and relative route unification. Use
  when pulling updates from Stitch, adding new Stitch screens, or re-syncing
  DESIGN.md and page HTML from Stitch.
---

# Stitch to Ingrasys Static Website Workflow

Use this runbook whenever importing or syncing designs from Google Stitch into this workspace.

## Prerequisites

- Verify the `stitch` MCP server is connected (`~/.gemini/config/mcp_config.json` uses Streamable HTTP `https://stitch.googleapis.com/mcp` with `X-Goog-Api-Key`).
- **Security**: Never copy API keys from `~/.gemini/config/mcp_config.json` into any workspace file.

## Step 1: Discover Project Screens & Design System

1. Call `stitch` MCP `get_project` with `{"name": "projects/8520321721738580347"}` and `list_screens` with `{"projectId": "8520321721738580347"}`.
2. Record screen resource names (`htmlCode.name`) and target filenames (`index.html`, `solutions.html`, `products.html`, `manufacturing.html`, `news.html`, `contact.html`, or any newly added page).

## Step 2: Download Sequentially (Critical)

- **Do NOT fire concurrent `download_file` / `list_design_systems` calls against Stitch MCP.** Parallel requests can trigger `failed to read body: context canceled` and drop the server session.
- Download `list_design_systems` first, then call `download_file` **one screen at a time**, waiting for each call to finish before starting the next.

## Step 3: Extract `DESIGN.md` & Deduplicate Embedded Base64 Images

Stitch exports embed full JPEG images as `data:image/jpeg;base64,...` inside every HTML file (causing 2.5–3.1 MB single files). Use the helper script [extract-stitch-assets.ps1](./scripts/extract-stitch-assets.ps1) to extract `DESIGN.md` (if provided) and deduplicate Base64 images via SHA-256 into `assets/images/`:

```powershell
powershell -ExecutionPolicy Bypass -File .agents/skills/stitch-to-ingrasys-site/scripts/extract-stitch-assets.ps1 `
  -InputHtmlDir "<path-to-raw-stitch-html-dir>" `
  -WorkspaceRoot "." `
  -OutputCleanDir "<path-to-clean-preview-dir>"
```

Optional: pass `-DesignSystemJsonPath "<path-to-list_design_systems-json>"` to update `DESIGN.md` automatically.

## Step 4: Integrate Clean HTML into Workspace Architecture

For each updated or new page:
1. Replace inline `<script id="tailwind-config">` with `<script src="assets/js/tailwind-config.js"></script>` (update `tailwind-config.js` first if `DESIGN.md` tokens changed).
2. Replace inline `<style>` blocks with `<link rel="stylesheet" href="assets/css/styles.css">` (merge any new keyframes/rules into `styles.css`).
3. Replace inline bottom `<script>` blocks with `<script src="assets/js/main.js"></script>` (merge any new interactive behavior into `main.js` using defensive DOM detection).
4. Normalize all internal links to flat relative paths (`index.html`, `solutions.html`, `products.html`, `manufacturing.html`, `news.html`, `contact.html`) and preserve cross-page deep links (`?layer=`, `?category=`, `?topic=`, `#article-*`, `#privacy`, `#terms`, `#compliance`).
5. Preserve semantic accessibility attributes (`aria-current="page"`, `role="tablist"/"tab"/"tabpanel"`, `data-component-*`, `data-design-text-token`).

## Step 5: Verify & Record Changes

1. Run the `local-preview-and-qa` skill to verify all pages in the browser.
2. Record architecture or spec changes in `docs/CHANGELOG_ARCHITECTURE.md`, `docs/SPEC_CHANGES.md`, and `PROJECT_ARCHITECTURE_AND_SESSIONS.md` per `AGENTS.md`.
