# 規格基線與規格變更紀錄（Specification Baseline & Changes Log）

> 本文件依據 [AGENTS.md](../AGENTS.md) 第 2 條規則維護。  
> 凡涉及**設計系統規格、產品與技術數據規格、頁面與 URL 互動契約、無障礙與部署規格**之任何更動，皆須同步更新本文件。

---

## 一、現行規格基線（Baseline v1.0 — 2026-12-06）

### 1.1 設計系統規格（Design System — 來源：`DESIGN.md`）
- **系統名稱**：`Ingrasys Precision Infrastructure`（Minimalism + Corporate / Modern）
- **色彩契約**：
  - Primary / Container：`#B3000F` / `#D92323`（嚴格限用於主要 CTA、啟用中頁籤、狀態點、遙測高亮）
  - Light Surfaces：`#FFFFFF`、`#F9F9FF`、`#F3F3FA`、`#EDEDF4`；Text `#1A1C21`；Border `#C6C6CD`
  - Dark Surfaces：`#0C0E13`、`#111318`、`#1A1C21`、`#1E2025`（禁用純黑 `#000000`）；Text `#E2E2E9` / `#AAABB1`；Border `#45474C`
- **字體契約**：
  - Headline / Display：`Red Hat Text` + `Noto Sans TC`（`display-lg: 56/64px`, `headline-lg: 36/44px`, `headline-md: 24/32px`）
  - Body / Label：`Instrument Sans` + `Noto Sans TC`（`body-lg: 18/28px`, `body-md: 15/24px`, `body-sm: 13/20px`）
  - Telemetry / Specs：`Red Hat Mono` + `tabular-nums`（`mono-md: 13/20px`）
- **版面與動效契約**：
  - 目標桌面寬度 `1440px`，內容最大寬度 `1280px`（`max-w-[1344px]` + `32px` 頁邊距），12 欄網格。
  - 圓角：`sm=4px`（按鈕／輸入框）、`DEFAULT=8px`、`md=12px`（卡片／容器）、`full=9999px`（狀態徽章）。
  - 動效：`state-change=150ms ease-out`、`surface-enter=280ms cubic-bezier(0.2,0,0,1)`、`telemetry-flow=2400ms linear`；支援 `prefers-reduced-motion: reduce`。

### 1.2 核心產品與工程數據規格（顯示於全站文案與表格）

| 型號 / 系統 | 架構定位 | 散熱方式 | 關鍵效能 / 容量規格 | 呈現頁面 |
| :--- | :--- | :--- | :--- | :--- |
| **IG-NVL72** (`NVIDIA Vera Rubin NVL72`) | 機櫃級 AI 超算系統（18 運算托盤 + 9 交換矩陣） | 100% Direct-to-Chip 全液冷 | `72 GPUs` · `260 TB/s` NVLink 6th-Gen · `130kW+` / Rack · 目標 `PUE < 1.12` | `index.html`, `solutions.html`, `products.html` |
| **IG-CDU-400** | 排級液對液冷卻分配單元 | 雙迴路閉環熱交換 | `400kW` Thermal · `N+1` 冗餘變頻幫浦 · 自動漏液隔離 · Redfish/SNMP | `solutions.html`, `products.html`, `news.html` |
| **IG-ORv3-S6** | 高吞吐 AI 資料儲存機櫃（OCP Open Rack v3） | 氣冷 / 混合液冷可選 | `45kW` · `48V DC Busbar` · `PCIe Gen5/Gen6 NVMe` 全快閃 | `index.html`, `products.html`, `news.html` |
| **全球製造與交付** | 跨洲 L11/L12 智慧製造與燒機驗證 | 百萬瓦級冰水循環燒機測試 | `10+` 全球據點（台灣桃園、北美德州/墨西哥、歐洲捷克/匈牙利）· `100%` 出廠前 72 小時滿載燒機 | `index.html`, `solutions.html`, `manufacturing.html`, `news.html` |

### 1.3 跨頁 URL 路由與互動契約（Deep Linking & Interactive Specs）

| 頁面 | 參數 / 錨點 | 合法值 | 預期行為 |
| :--- | :--- | :--- | :--- |
| `solutions.html` | `?layer=` | `compute`, `cooling`, `fabric` | 自動切換對應架構分層頁籤與 `tabpanel` |
| `products.html` | `?category=` | `all`, `compute`, `cooling`, `storage` | 自動篩選產品卡片並更新 `#prod-count`（「顯示 N 項產品」） |
| `news.html` | `#article-` | `#article-1`, `#article-2`, `#article-3` | 自動開啟對應文章閱讀 Modal（`#ingrasys-modal`） |
| `contact.html` | `?topic=` | `nvl72`, `cdu`, `storage`, `manufacturing` | 自動預選 `#solution-topic`；表單必填：`full-name`、`work-email`、`company-name`；送出顯示 `IG-XXXX` 回饋 |
| 全站頁面 | `#privacy`, `#terms`, `#compliance` | 法規文件鍵值 | 開啟共用無障礙 Modal 顯示對應政策文字 |

### 1.4 聯絡與企業資訊規格
- **台灣總部**：台灣桃園市桃園區興華路 12 號 / `contact@ingrasys.com`
- **北美營運中心**：San Jose, CA & Houston, TX, USA / `na-sales@ingrasys.com`
- **版權年份**：`© 2026 Ingrasys Technology Inc. All rights reserved.`

---

## 二、規格變更紀錄（Spec Change History）

### 變更紀錄範本（新增紀錄請複製此區塊）

```markdown
## [YYYY-MM-DD] <規格變更標題>

- **規格類別**：`Design Token` | `Product / Tech Spec` | `Routing / Interaction` | `Content / Legal` | `Deployment`
- **關聯 Session ID**：`<conversation-id>`
- **變更前**：描述原本規格。
- **變更後**：描述調整後的新規格。
- **變更原因**：說明需求來源或調整理由。
- **同步更新檔案**：
  - `path/to/file` — 同步調整說明
```

---

## [2026-12-06] 確立 GitHub Pages 正式託管與 HTTPS 發布規格

- **規格類別**：`Deployment`
- **關聯 Session ID**：`3edc346b-68bb-4751-a330-b0231a5f4a9b`
- **變更前**：網站僅於本機 PowerShell `HttpListener`（`http://127.0.0.1:8765/`）預覽，尚未建立遠端 Repository 與正式託管網址。
- **變更後**：
  - **託管平台**：GitHub Pages（`build_type=legacy`，來源 `main` 分支 `/` 根目錄，`.nojekyll` 啟用）
  - **Repository**：`https://github.com/hsiaotzuying-prog/ingrasys-website`（Public，支援免費 GitHub Pages）
  - **正式上線網址**：`https://hsiaotzuying-prog.github.io/ingrasys-website/`（`https_enforced: true`）
  - **發布方式**：透過 `.agents/skills/github-pages-deploy/scripts/deploy-github-pages.ps1` 呼叫 `gh api` 原子性推送至 `main`
- **變更原因**：依使用者要求以 GitHub Pages 方式正式上線（考量免費帳號限制後採用 Public Repository）。
- **同步更新檔案**：
  - `.agents/skills/github-pages-deploy/SKILL.md`、`.agents/skills/github-pages-deploy/scripts/deploy-github-pages.ps1`
  - `AGENTS.md`、`docs/CHANGELOG_ARCHITECTURE.md`、`docs/SPEC_CHANGES.md`、`PROJECT_ARCHITECTURE_AND_SESSIONS.md`

---

## [2026-12-06] 建立專案規格基線 v1.0（Stitch 匯入與跨頁互動契約定案）

- **規格類別**：`Design Token` / `Product / Tech Spec` / `Routing / Interaction` / `Deployment`
- **關聯 Session ID**：`3edc346b-68bb-4751-a330-b0231a5f4a9b`、`cba325b1-89ca-4cc4-af42-0dc8a7966a51`
- **變更前**：Stitch 原始匯出稿為 6 份獨立 HTML（首頁採 `#anchor` 導覽、子頁採 `../ingrasys-*/Ingrasys*.html` 斷裂路徑，且新聞／法規連結無對應彈窗）。
- **變更後**：確立上述 **Baseline v1.0** 全站設計系統 Token、產品規格矩陣、扁平相對路徑路由、URL Query/Hash 深層連結契約、共用無障礙彈窗與 GitHub Pages `.nojekyll` 部署規格。
- **變更原因**：將設計原型轉化為可跨頁運作、可部署上線且具備一致工程規格的企業官網。
- **同步更新檔案**：
  - `DESIGN.md`、`assets/js/tailwind-config.js`、`assets/css/styles.css`、`assets/js/main.js`
  - `index.html`、`solutions.html`、`products.html`、`manufacturing.html`、`news.html`、`contact.html`
  - `.nojekyll`、`docs/SPEC_CHANGES.md`
