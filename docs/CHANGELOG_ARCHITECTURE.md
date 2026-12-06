# 重大改動與架構變更紀錄（Architecture & Major Changes Log）

> 本文件依據 [AGENTS.md](../AGENTS.md) 第 1 條規則維護。  
> 凡屬**重大功能改動、架構調整、工具與 Skill 新增、部署架構變更**，皆須於此按時間倒序（最新在最上）記錄。

---

## 變更紀錄範本（新增紀錄請複製此區塊）

```markdown
## [YYYY-MM-DD] <變更標題>

- **變更類型**：`Architecture` | `Major Feature` | `Refactor` | `Tooling / Skill` | `Deployment`
- **關聯 Session ID**：`<conversation-id>`
- **變更摘要**：簡述做了什麼與為什麼要改。
- **架構影響**：說明對目錄結構、資料流、跨頁契約、相依性或部署方式的影響。
- **受影響檔案**：
  - `path/to/file` — 異動說明
- **驗證方式與結果**：說明如何驗證（例如本機預覽、瀏覽器 QA、腳本實測）及結果。
```

---

## [2026-12-06] 完成 GitHub Pages 正式上線部署與封裝 `github-pages-deploy` Skill

- **變更類型**：`Deployment` / `Tooling / Skill`
- **關聯 Session ID**：`3edc346b-68bb-4751-a330-b0231a5f4a9b`
- **變更摘要**：
  透過 `winget` 安裝 GitHub CLI (`gh` 2.106.1) 並完成裝置授權登入（帳號 `hsiaotzuying-prog`），建立公開 Repository `hsiaotzuying-prog/ingrasys-website`，透過 GitHub Git Data API（免本機 `git.exe`）原子性推送全站檔案至 `main` 分支，成功啟用 **GitHub Pages**（HTTPS 強制加密）上線；並依 `AGENTS.md` 第 3 條規則將此免 Git 部署腳本封裝為第 5 個 Workspace Skill `github-pages-deploy`。
- **架構影響**：
  - 正式託管架構落定於 GitHub Pages（`https://hsiaotzuying-prog.github.io/ingrasys-website/`，`build_type=legacy`，來源 `main` 分支 `/` 根目錄，搭配 `.nojekyll` 停用 Jekyll）。
  - 新增 `.agents/skills/github-pages-deploy/` Skill 與 `scripts/deploy-github-pages.ps1`，未來可直接透過 `gh api` 更新網站而無需本機安裝 Git 或 UAC 管理員權限。
- **受影響檔案**：
  - `.agents/skills/github-pages-deploy/SKILL.md` — 新增 GitHub Pages 免 Git 部署 Skill 指南
  - `.agents/skills/github-pages-deploy/scripts/deploy-github-pages.ps1` — 新增可重複執行之 `gh` Git Data API 推送與 Pages 啟用腳本
  - `AGENTS.md` — 登記 `github-pages-deploy` 至既有 Skills 索引表
  - `docs/CHANGELOG_ARCHITECTURE.md`、`docs/SPEC_CHANGES.md`、`PROJECT_ARCHITECTURE_AND_SESSIONS.md` — 同步更新部署狀態與架構說明
- **驗證方式與結果**：
  - GitHub Pages 狀態確認為 `built`（`https_enforced: true`）。
  - 實測全部 6 個正式頁面（`/`、`solutions.html`、`products.html`、`manufacturing.html`、`news.html`、`contact.html`）與核心靜態資源（`assets/js/main.js`、`assets/images/manufacturing_automation.jpg`）皆回傳 `HTTP 200 OK`。

---

## [2026-12-06] 建立專案治理規則、變更紀錄體系與 4 個 Workspace Skills

- **變更類型**：`Architecture` / `Tooling / Skill`
- **關聯 Session ID**：`cba325b1-89ca-4cc4-af42-0dc8a7966a51`
- **變更摘要**：
  將前兩次 Session 累積的 Stitch 匯入流程、PowerShell 本機伺服器、6 頁 QA 流程、UI/規格同步準則整理成專案專屬 Antigravity Workspace Skills，並建立常駐專案規則（`AGENTS.md`）與獨立的架構／規格變更紀錄檔。
- **架構影響**：
  - 新增專案根目錄治理檔 `AGENTS.md`（Antigravity 自動載入為常駐規則）。
  - 新增 `docs/` 目錄存放長期治理文件（`CHANGELOG_ARCHITECTURE.md`、`SPEC_CHANGES.md`）。
  - 新增 `.agents/skills/` 目錄，將重複使用的工作流與 PowerShell 工具腳本模組化封裝為 4 個 Skills（含 2 支可執行腳本）。
  - 不更動網站前端 HTML/CSS/JS/圖片執行路徑，維持對 GitHub Pages 零影響。
- **受影響檔案**：
  - `AGENTS.md` — 新增專案治理與自動化紀錄規範
  - `docs/CHANGELOG_ARCHITECTURE.md` — 新增重大改動與架構變更紀錄檔
  - `docs/SPEC_CHANGES.md` — 新增規格基線與規格變更紀錄檔
  - `.agents/skills/stitch-to-ingrasys-site/SKILL.md` 與 `scripts/extract-stitch-assets.ps1` — 新增 Stitch 匯入與圖片去重抽離 Skill
  - `.agents/skills/local-preview-and-qa/SKILL.md` 與 `scripts/start-preview-server.ps1` — 新增本機預覽伺服器與 6 頁瀏覽器 QA Skill
  - `.agents/skills/ingrasys-content-and-ui-update/SKILL.md` — 新增內容、UI 與設計 Token 同步維護 Skill
  - `.agents/skills/skill-authoring-for-new-tools/SKILL.md` — 新增「新工具必寫成 Skill」的標準作業程序 Skill
  - `PROJECT_ARCHITECTURE_AND_SESSIONS.md` — 同步更新專案目錄結構與 Skills／治理體系說明
- **驗證方式與結果**：檢查全部檔案路徑、YAML Frontmatter 格式與 PowerShell 腳本語法皆通過。

---

## [2026-12-06] GitHub Pages 靜態託管前置準備（新增 `.nojekyll`）

- **變更類型**：`Deployment`
- **關聯 Session ID**：`3edc346b-68bb-4751-a330-b0231a5f4a9b`
- **變更摘要**：
  因應使用者選定以 GitHub Pages 進行上線部署，盤點本機缺少 `git`/`gh`（具 `winget`），並於根目錄建立 `.nojekyll` 確保靜態資源不被 Jekyll 過濾或轉譯。
- **架構影響**：
  - 確認全站 6 頁與資源皆採純相對路徑，支援 GitHub Pages 子路徑（`/<repo>/`）託管。
  - 待使用者決定以 `winget` 自動安裝 CLI 推送或以瀏覽器手動上傳。
- **受影響檔案**：
  - `.nojekyll` — 新增空白控制檔
- **驗證方式與結果**：確認 `.nojekyll` 建立於根目錄且全站無根絕對路徑依賴。

---

## [2026-12-06] 初始網站架構建置：從 Google Stitch MCP 重構為 6 頁靜態企業官網

- **變更類型**：`Architecture` / `Major Feature` / `Refactor`
- **關聯 Session ID**：`6eb864e3-c4d0-47bb-bb40-619abcb69dbb`、`3edc346b-68bb-4751-a330-b0231a5f4a9b`、`3129ed4a-9084-4396-a7b4-d84e0c62453c`
- **變更摘要**：
  完成 Stitch 遠端 MCP 連線設定，從專案 `projects/8520321721738580347` 依序下載 Design System 與 6 個 1440px 畫面，並進行全面工程化重構為純靜態多頁應用（MPA）。
- **架構影響**：
  - **圖片去重抽離**：將原始 HTML 內嵌 Base64 圖片透過 SHA-256 去重抽離為 `assets/images/` 下 4 張本地 JPEG，`index.html` 體積由 ~2.50 MB 縮減至 51.7 KB（約減少 98%）。
  - **共用資源分層**：抽離 `assets/js/tailwind-config.js`、`assets/css/styles.css`、`assets/js/main.js`（單一 IIFE + 防禦性 DOM 偵測 7 大模組）與 `DESIGN.md`。
  - **跨頁路由與互動補齊**：統一 6 頁相對路徑導覽，新增 URL 深層連結（`?layer=`、`?category=`、`?topic=`、`#article-*`）、新聞閱讀 Modal、法規聲明 Modal 與表單確認單號回饋。
- **受影響檔案**：
  - `index.html`, `solutions.html`, `products.html`, `manufacturing.html`, `news.html`, `contact.html`
  - `DESIGN.md`
  - `assets/js/tailwind-config.js`, `assets/js/main.js`, `assets/css/styles.css`
  - `assets/images/{ai_compute_blade,datacenter_rack_aisle,liquid_cooling_cdu,manufacturing_automation}.jpg`
- **驗證方式與結果**：
  於本機 PowerShell `HttpListener`（`http://127.0.0.1:8765/`）由瀏覽器 QA 子代理完成 1440×900 桌面版逐頁驗證，6/6 頁全數 PASS、0 Console 錯誤、0 404 請求。
