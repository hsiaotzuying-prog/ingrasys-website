---
name: local-preview-and-qa
description: >-
  Starts a zero-dependency local static HTTP server on Windows using PowerShell
  HttpListener (avoiding broken Windows Store python stubs) and runs a full
  6-page browser QA verification of the Ingrasys website. Use when previewing
  the site locally, verifying visual changes, or testing interactive controls
  across all pages.
---

# Local Preview Server & 6-Page Browser QA

Use this skill whenever you need to preview or verify changes to the Ingrasys multi-page website on Windows.

## Step 1: Start the Zero-Dependency Preview Server

On Windows environments without a working Python or Node runtime, launch the PowerShell `.NET HttpListener` server via [start-preview-server.ps1](./scripts/start-preview-server.ps1) as a background daemon (`IsDaemon: true`):

```powershell
powershell -ExecutionPolicy Bypass -File .agents/skills/local-preview-and-qa/scripts/start-preview-server.ps1 -Port 8765 -Root "."
```

- Default URL: `http://127.0.0.1:8765/`
- Supports `.html`, `.css`, `.js`, `.jpg`, `.jpeg`, `.png`, `.svg`, `.webp`, `.json`, `.md` with UTF-8 headers and path-traversal protection.
- If port `8765` is already serving this workspace, reuse it or pass a different `-Port`.

## Step 2: Run Browser Verification Checklist (1440×900 Desktop)

Delegate visual and interactive QA to the `browser` subagent pointing at `http://127.0.0.1:8765/`.

> **Important timing note**: External CDN assets (Tailwind Play CDN / Google Fonts) may delay the browser `load` event. Instruct the browser subagent to use `waitUntil: 'domcontentloaded'` and wait for visible key selectors if default `page.goto` times out.

Verify all 6 pages and confirm **zero console errors** and **zero failed/404 network requests**:

1. **`index.html`**:
   - Carbon-black Hero (`#111318`), white/cool-gray alternating bands, crimson accents (`#D92323` / `#B3000F`), Material Symbols, and 2 images (`manufacturing_automation.jpg`, `datacenter_rack_aisle.jpg`) render cleanly.
   - Vera Rubin NVL72 tabs (`液冷機櫃全景`, `NVLink 光流互連`, `散熱歧管拓樸`) update `#sim-active-caption` and `#sim-description`.
   - Play/Pause button (`#sim-toggle-btn`) toggles between `運行中` and `已暫停`.
2. **`solutions.html`** (also test `?layer=cooling` if routing changed):
   - Architecture layer tabs (`運算節點層`, `液冷散熱層`, `高速互連層`) switch panels exclusively and load `ai_compute_blade.jpg`, `liquid_cooling_cdu.jpg`, `datacenter_rack_aisle.jpg`.
3. **`products.html`** (also test `?category=cooling` if routing changed):
   - Category tabs filter cards and update `#prod-count` (`顯示 3 項產品` ↔ `顯示 1 項產品`), and all 3 product images render cleanly.
4. **`manufacturing.html`**:
   - Hero image (`manufacturing_automation.jpg`) and 4 regional base cards align in a 4-column grid.
5. **`news.html`**:
   - Category filter tabs filter articles; clicking a news card opens `#ingrasys-modal` with full article text and closes cleanly via `關閉視窗` or `Escape`.
6. **`contact.html?topic=cdu`**:
   - `#solution-topic` pre-selects `cdu`; submitting required fields reveals `#form-feedback` with a generated `IG-XXXX` code.
   - Clicking a footer legal link (`隱私權政策`, `使用條款`, `ESG 與法規聲明`) opens and closes `#ingrasys-modal` cleanly.

## Step 3: Validation Gate

Only report QA passed when all 6 pages report PASS, zero 404/failed requests, zero console errors, and screenshots confirm clean layout.
