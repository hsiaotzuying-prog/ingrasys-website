# Ingrasys 企業官網重構專案 — Sessions 重要紀錄與系統架構說明

> **專案工作區**：`AIProject_IngrasysWeb_Practice1`  
> **Antigravity Project ID**：`02eebc24-f696-4fd5-9dd7-0f18249fab1c`  
> **Stitch 設計來源**：`projects/8520321721738580347`（Ingrasys 官網首頁 UI/UX 重構）  
> **文件整理日期**：2026-12-06  

---

## 目錄

1. [專案總覽](#1-專案總覽)
2. [所有 Sessions 重要項目紀錄](#2-所有-sessions-重要項目紀錄)
   - [2.1 Sessions 總覽表](#21-sessions-總覽表)
   - [2.2 Session 1：Stitch MCP 通訊設定與連線驗證](#22-session-1stitch-mcp-通訊設定與連線驗證)
   - [2.3 Session 2：Stitch 專案匯入、多頁網站建置與上線準備](#23-session-2stitch-專案匯入多頁網站建置與上線準備)
   - [2.4 Subagent Session 2a：瀏覽器 QA 自動化驗證](#24-subagent-session-2a瀏覽器-qa-自動化驗證)
   - [2.5 Session 3：專案紀錄彙整與架構文件化](#25-session-3專案紀錄彙整與架構文件化)
3. [專案架構詳細說明](#3-專案架構詳細說明)
   - [3.1 整體系統架構圖](#31-整體系統架構圖)
   - [3.2 目錄結構與檔案職責](#32-目錄結構與檔案職責)
   - [3.3 頁面架構與跨頁資訊流](#33-頁面架構與跨頁資訊流)
   - [3.4 設計系統與樣式分層架構](#34-設計系統與樣式分層架構)
   - [3.5 前端互動邏輯架構（`main.js`）](#35-前端互動邏輯架構mainjs)
   - [3.6 媒體資產與外部相依](#36-媒體資產與外部相依)
4. [部署架構、現況待辦與演進建議](#4-部署架構現況待辦與演進建議)

---

## 1. 專案總覽

本專案旨在透過 **Google Antigravity + Stitch MCP（Model Context Protocol）** 工作流，將 Google Stitch 平台上的 B2B 企業級設計專案 **`projects/8520321721738580347`（Ingrasys 官網首頁 UI/UX 重構）** 轉化為可實際運作、結構清晰、具備完整跨頁導覽與前端互動能力的多頁式靜態官網。

- **品牌與產品主軸**：**Ingrasys Precision Infrastructure**，聚焦次世代 **NVIDIA Vera Rubin NVL72** 機櫃級 AI 超算架構、**Direct-to-Chip 全液冷散熱與 400kW CDU**、**Open Rack v3 (ORv3) 儲存機櫃**，以及跨洲 **L11/L12 智慧製造與交付能量**。
- **技術選型**：零建置依賴（Zero-Build）的純靜態多頁應用（Multi-Page Application, MPA），結合 **HTML5 語意化標記 + Tailwind CSS（Play CDN 搭配自訂 Design Tokens）+ Vanilla CSS 遙測動畫 + 原生 ES5/ES6 JavaScript（無框架）**。
- **目前狀態**：
  - ✅ Stitch MCP 遠端連線設定與驗證完成
  - ✅ 1 套 Design System（`DESIGN.md`）與 6 個桌面版頁面（1440px）完整下載、重構與整合完成
  - ✅ 4 張高解析度圖片去重抽離、共用 CSS / JS / Tailwind 設定抽離完成
  - ✅ 本機靜態預覽伺服器驗證與 6 頁瀏覽器 QA 測試全數通過（0 Console 錯誤、0 404）
  - ✅ 專案治理規則（`AGENTS.md`）、架構／規格變更紀錄（`docs/`）與 5 個專案 Workspace Skills（`.agents/skills/`）建立完成
  - ✅ **已正式上線**：GitHub Pages 託管於 `https://hsiaotzuying-prog.github.io/ingrasys-website/`（Public Repository：`https://github.com/hsiaotzuying-prog/ingrasys-website`，強制 HTTPS，全站 6 頁實測 HTTP 200 OK）

---

## 2. 所有 Sessions 重要項目紀錄

### 2.1 Sessions 總覽表

本專案在 Antigravity 中共包含 **3 個主對話 Session** 與 **1 個由主對話啟動的子代理（Subagent）Session**：

| 順序 | Session 類型 | Conversation ID | 標題 / 角色 | 建立與更新時間 (UTC+8) | 狀態 | 核心目標與產出 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | 主對話 | `6eb864e3-c4d0-47bb-bb40-619abcb69dbb` | Stitch MCP 通訊設定方法 | 17:01:23 – 17:10:01 | 已完成 (`IDLE`) | 完成 Stitch 遠端 MCP Server 設定教學、排解未重新載入問題，並成功列出 Stitch 專案清單 |
| **2** | 主對話 | `3edc346b-68bb-4751-a330-b0231a5f4a9b` | MCP Stitch Project Webpage Creation | 17:12:01 – 17:50:33 | 進行中 (`RUNNING` / 等待部署決策) | 連線 Stitch 專案下載設計系統與 6 個頁面、完成多頁網站工程重構、啟動本機伺服器驗證、規劃 GitHub Pages 上線並建立 `.nojekyll` |
| **2a** | 子代理 (`browser`) | `3129ed4a-9084-4396-a7b4-d84e0c62453c` | Website QA Verifier | 17:37:08 – 17:41:48 | 已完成 (`IDLE`) | 於 1440×900 桌面視口逐頁檢驗 6 個頁面視覺、圖片載入、網路請求與全部互動元件，全數 PASS |
| **3** | 主對話 | `cba325b1-89ca-4cc4-af42-0dc8a7966a51` | Project Sessions Summary And Architecture | 17:48:30 – 目前 | 進行中（本對話） | 盤點全專案 Sessions 歷程與程式碼結構，產出本總結與架構說明文件 |

---

### 2.2 Session 1：Stitch MCP 通訊設定與連線驗證

- **Session ID**：`6eb864e3-c4d0-47bb-bb40-619abcb69dbb`
- **時間**：2026-12-06 17:01:23 – 17:10:01 (UTC+8)

#### 重要事項與決策
1. **確認 Antigravity MCP 設定檔位置與傳輸機制**：
   - 查核 Antigravity 客製化文件（`agy-customizations`、`mcp_servers.md`），確認全域設定檔路徑為 `C:\Users\<user>\.gemini\config\mcp_config.json`（工作區層級則為 `<workspace>/.agents/mcp_config.json`）。
   - 確認 Google Stitch 官方遠端 MCP 採用 **Streamable HTTP** 端點 `https://stitch.googleapis.com/mcp`，並以 HTTP Header `X-Goog-Api-Key` 進行金鑰驗證：
     ```json
     {
       "mcpServers": {
         "stitch": {
           "url": "https://stitch.googleapis.com/mcp",
           "headers": {
             "X-Goog-Api-Key": "YOUR_STITCH_API_KEY"
           }
         }
       }
     }
     ```
   > **資安提醒**：`mcp_config.json` 存放於本機使用者目錄 `~/.gemini/config/`，切勿將內含真實 `X-Goog-Api-Key` 的設定檔複製或提交至公開 Git Repository。
2. **排查設定完成後工具未載入的問題**：
   - 使用者設定完 `mcp_config.json` 後，於原對話查詢專案清單時，代理端尚未取得 Stitch 工具清單。
   - 診斷原因：設定檔語法與路徑皆正確，但原有對話建立於 MCP Server 掛載前，需於 Antigravity **MCP Servers** 面板點擊 **Refresh** 確認連線並重載工具上下文。
3. **成功驗證 Stitch MCP 連線**：
   - 系統重載後成功載入 Stitch MCP 工具組，呼叫 `list_projects` 取得目標專案資訊：
     - **專案名稱**：`Ingrasys 官網首頁 UI/UX 重構`
     - **專案 ID**：`projects/8520321721738580347`
     - **類型 / 權限**：`DESIGN_V2` / `PRIVATE`（`OWNER`）
     - **建立 / 最後更新時間**：`2026-12-06 16:16:44` / `16:40:31` (UTC+8)

---

### 2.3 Session 2：Stitch 專案匯入、多頁網站建置與上線準備

- **Session ID**：`3edc346b-68bb-4751-a330-b0231a5f4a9b`
- **時間**：2026-12-06 17:12:01 – 17:50:33 (UTC+8)

#### 階段 A：盤點 Stitch 資源與連線穩定化
1. **盤點專案內容**：呼叫 `get_project` 與 `list_screens`，確認 Stitch 畫布包含 **1 套 Design System** 與 **6 個桌面版（1440px）畫面**：
   - `Ingrasys — Design System`（`node_1863552330684510574`）
   - `Ingrasys — 官網首頁`（`node_17577233850400334375`，1440×3653）
   - `Ingrasys — Solutions`（`node_6390872042443892824`，1440×3087）
   - `Ingrasys — Products`（`node_5841334638439021722`，1440×1877）
   - `Ingrasys — Manufacturing`（`node_11724421271231152538`，1440×1376）
   - `Ingrasys — News`（`node_16231582348666802247`，1440×1101）
   - `Ingrasys — Contact`（`node_16621138954911582878`，1440×1335）
2. **遇錯與排除（並發超時 → 逐一依序下載）**：
   - 初期同時並發呼叫 7 個 Stitch MCP 工具（1 次 `list_design_systems` + 6 次 `download_file`），觸發遠端 MCP Server 連線中斷（`failed to read body: context canceled`）。
   - 使用者於 Antigravity 介面重新連線 `stitch` MCP 後，代理改為**嚴格逐一依序呼叫（Sequential Download）**，順利完成 Design System 與全部 6 個畫面原始 HTML 的下載。

#### 階段 B：原始碼分析與工程化重構
對下載的 6 份原始 HTML 進行靜態剖析後，做出以下關鍵工程優化：
1. **內嵌 Base64 圖片去重抽離（大幅瘦身）**：
   - 原始 Stitch 匯出檔將高解析度 JPEG 以 `data:image/jpeg;base64,...` 直接寫死在各 HTML 內，導致 `index.html`（~2.50 MB）、`solutions.html`（~3.10 MB）、`products.html`（~3.10 MB）檔案極為龐大且多頁重複載入同一批圖檔。
   - 透過 **SHA-256 雜湊去重**，將跨頁重複的 9 處 Base64 圖片收斂為 **4 張語意化命名的本地 JPEG 圖片**存入 `assets/images/`，使 `index.html` 體積從 ~2.50 MB 降至 **51.7 KB**（縮減約 98%）。
2. **抽離共用設計系統設定、樣式與互動腳本**：
   - 從 Stitch `list_design_systems` 匯出完整設計規範至根目錄 `DESIGN.md`。
   - 將重複出現在每頁 `<head>` 的 Tailwind 擴充設定抽離為 `assets/js/tailwind-config.js`。
   - 將字體堆疊、Material Symbols 排版修正、NVL72 SVG 遙測動畫與 `prefers-reduced-motion` 規則抽離為 `assets/css/styles.css`。
   - 將分散於 6 頁底部的內嵌 `<script>` 整併並擴充為單一共用腳本 `assets/js/main.js`。
3. **統一跨頁路由與補齊互動體驗**：
   - 原始 Stitch 首頁導覽使用單頁錨點（`#solutions`、`#products`），子頁卻指向不存在的相對路徑（`../ingrasys-homepage/IngrasysHomepage.html` 等）；重構後全面統一為根目錄扁平相對路徑（`index.html`、`solutions.html`、`products.html`、`manufacturing.html`、`news.html`、`contact.html`）。
   - 實作跨頁參數直達（Deep Linking）：`solutions.html?layer=`、`products.html?category=`、`contact.html?topic=`、`news.html#article-1~3`。
   - 新增原先設計稿缺乏的互動閉環：**新聞全文閱讀彈窗（Article Reader Modal）**、**頁尾法規聲明彈窗（隱私權政策／使用條款／ESG 與法規聲明）**、**聯絡表單模擬送出單號回饋（`IG-xxxx`）**、**行動版選單 ESC 關閉與無障礙焦點管理**。

#### 階段 C：本機靜態伺服器與瀏覽器 QA 驗證
- 嘗試執行 `python -m http.server 8765` 時發現 Windows 本機 `python.exe` 為 Microsoft Store Stub，遂改用 **PowerShell 內建 .NET `System.Net.HttpListener`** 於 `http://127.0.0.1:8765/` 啟動本機預覽伺服器（背景任務 `task-109`，含完整 UTF-8 與圖片 MIME 對應）。
- 委派 `browser` 子代理執行端對端檢驗（詳見 2.4 節），全數通過。

#### 階段 D：部署上線規劃（進行中）
1. 使用者提出網站上線需求後，先盤點本機環境：未安裝 `git`、`gh`、`node`、`vercel`、`netlify`、`wrangler`，但系統內建 `winget`。
2. 代理先建議 Netlify / Vercel 外掛或拖曳發布包；使用者明確選擇採用 **GitHub Pages**。
3. 代理已完成前置準備：
   - 確認全站內部連結與靜態資源皆採用**相對路徑**，部署至 GitHub Pages 子路徑（`https://<user>.github.io/<repo>/`）亦不會斷鏈。
   - 於工作區根目錄建立空白 `.nojekyll` 檔案，避免 GitHub Pages 預設啟用 Jekyll 造成靜態檔案處理異常。
4. **目前等待使用者於 Session 2 確認的兩項決策**：
   - 是否透過 `winget` 自動安裝 Git 與 GitHub CLI 協助推播並啟用 Pages，或改由瀏覽器手動上傳／提供指令自行操作。
   - 使用新建 Public Repository 或推送至既有 Repository。

---

### 2.4 Subagent Session 2a：瀏覽器 QA 自動化驗證

- **Session ID**：`3129ed4a-9084-4396-a7b4-d84e0c62453c`（父對話：`3edc346b-68bb-4751-a330-b0231a5f4a9b`）
- **時間**：2026-12-06 17:37:08 – 17:41:48 (UTC+8)
- **測試環境**：`http://127.0.0.1:8765/`，桌面版視口 `1440×900`

#### 逐頁驗證結果摘要（6/6 全數 PASS）

| 頁面 | 驗證項目 | 結果 | 關鍵觀測數據 |
| :--- | :--- | :--- | :--- |
| `index.html` | 視覺色帶、字體、Material Symbols、2 張圖片、NVL72 三視角切換與暫停/播放 | **PASS** | 圖片尺寸均為 `521×224`；切換分頁後 `#sim-active-caption` 與 `#sim-description` 正確切換；播放鈕於 `運行中` / `已暫停` 間正確切換 |
| `solutions.html` | 頂部導覽切換、3 個架構分層分頁（運算節點層／液冷散熱層／高速互連層）與圖片載入 | **PASS** | 3 個 `tabpanel` 互斥顯示正確，3 張圖片均以 `591×288` 正常呈現 |
| `products.html` | 類別篩選分頁（`AI 運算平台` / `液冷 CDU` / `全部產品`）、`#prod-count` 計數與 3 張產品圖 | **PASS** | 計數正確由 `顯示 3 項產品` → `顯示 1 項產品` → `顯示 3 項產品`；3 張圖尺寸均為 `362×192` |
| `manufacturing.html` | Hero 圖片載入與 4 個區域製造基地卡片排版 | **PASS** | Hero 圖片 `624×320` 正常顯示；4 張據點卡片並排於 4 欄網格且等寬對齊 |
| `news.html` | 分類篩選（`產品與技術` / `全部動態`）與文章閱讀彈窗開關 | **PASS** | 篩選正確（1 篇／3 篇）；點擊「擴展北美與亞太 AI 液冷產線」正確開啟全文 `dialog`，點擊 `關閉視窗` 正常關閉 |
| `contact.html?topic=cdu` | Query 參數預選、表單送出單號回饋、頁尾「隱私權政策」彈窗 | **PASS** | 下拉選單自動預選 `cdu`；送出後顯示確認單號 `IG-6743`；頁尾法規彈窗開關正常 |

- **網路與主控台檢核**：全站 **0 Console 錯誤、0 失敗/404 請求**。
- **效能觀察筆記**：初次載入 `index.html` 使用預設 `waitUntil: 'load'` 時，因等待外部 CDN（Tailwind Play CDN / Google Fonts）子資源曾觸發 10 秒導覽逾時；改以 `waitUntil: 'domcontentloaded'` 後即迅速完成且所有資源皆完整呈現（此現象也作為第 4 節「未來轉為 Build-time CSS」的優化依據）。

---

### 2.5 Session 3：專案紀錄彙整、架構文件化與 Skills 治理體系建置

- **Session ID**：`cba325b1-89ca-4cc4-af42-0dc8a7966a51`（本對話）
- **時間**：2026-12-06 17:48:30 – 目前
- **重要產出**：
  1. 透過 Antigravity `ConversationService` API 與本地 Transcripts 完整盤點所有 Sessions，產出總覽架構與歷程文件 `PROJECT_ARCHITECTURE_AND_SESSIONS.md`。
  2. 建立常駐專案治理規則 **`AGENTS.md`**，強制要求：重大／架構改動必寫入 `docs/CHANGELOG_ARCHITECTURE.md`、規格更動必寫入 `docs/SPEC_CHANGES.md`、任何新生成工具必封裝為 Workspace Skill。
  3. 整理專案內可重複使用的流程與腳本，於 `.agents/skills/` 建立 **4 個 Workspace Skills** 與 **2 支 Windows PowerShell 5.1 工具腳本**（`stitch-to-ingrasys-site`、`local-preview-and-qa`、`ingrasys-content-and-ui-update`、`skill-authoring-for-new-tools`）。

---

## 3. 專案架構詳細說明

### 3.1 整體系統架構圖

```mermaid
flowchart TD
    subgraph DesignSource["設計來源層 (Google Stitch MCP)"]
        ST_DS["Ingrasys Design System<br/>node_1863552330684510574"]
        ST_SC["6 Screens (1440px)<br/>Home / Solutions / Products<br/>Manufacturing / News / Contact"]
    end

    subgraph Workspace["專案工作區 (AIProject_IngrasysWeb_Practice1)"]
        GOV["治理與自動化層<br/>AGENTS.md / docs/CHANGELOG & SPEC<br/>.agents/skills/* (5 Skills + 3 PS1 Tools)"]
        DOC["設計與專案文件<br/>DESIGN.md / PROJECT_ARCHITECTURE_AND_SESSIONS.md"]
        CFG["部署標記<br/>.nojekyll"]

        subgraph Pages["多頁 HTML 視圖層 (MPA)"]
            P1["index.html<br/>首頁 + NVL72 SVG 模擬"]
            P2["solutions.html<br/>架構分層解析"]
            P3["products.html<br/>產品目錄與規格矩陣"]
            P4["manufacturing.html<br/>全球製造基地"]
            P5["news.html<br/>新聞中心"]
            P6["contact.html<br/>諮詢表單與據點"]
        end

        subgraph SharedAssets["共用前端資源層 (assets/)"]
            TW_CFG["assets/js/tailwind-config.js<br/>Design Tokens (色票/字級/間距/動效)"]
            CSS["assets/css/styles.css<br/>字體堆疊 / Icon 修正 / SVG 遙測動畫"]
            JS["assets/js/main.js<br/>7 大互動模組 + 共用無障礙彈窗"]
            IMG["assets/images/ (4 張去重 JPEG)<br/>ai_compute_blade / datacenter_rack_aisle<br/>liquid_cooling_cdu / manufacturing_automation"]
        end
    end

    subgraph RuntimeCDN["瀏覽器執行期外部相依 (CDN)"]
        CDN_TW["Tailwind Play CDN<br/>(plugins=forms,container-queries)"]
        CDN_FONT["Google Fonts<br/>Red Hat Text / Instrument Sans<br/>Red Hat Mono / Noto Sans TC"]
        CDN_ICON["Google Material Symbols Outlined"]
    end

    subgraph Hosting["執行與部署層"]
        LOCAL["本機預覽伺服器<br/>PowerShell HttpListener :8765"]
        GHP["GitHub Pages (已上線)<br/>hsiaotzuying-prog.github.io/ingrasys-website/"]
    end

    ST_DS -->|匯出規範| DOC
    ST_DS -->|Token 映射| TW_CFG
    ST_SC -->|重構路由與語意標記| Pages
    ST_SC -->|SHA-256 去重抽離| IMG

    Pages --> TW_CFG
    Pages --> CSS
    Pages --> JS
    Pages --> IMG
    Pages --> CDN_TW
    Pages --> CDN_FONT
    Pages --> CDN_ICON

    Workspace --> LOCAL
    Workspace --> GHP
    CFG -.->|停用 Jekyll| GHP
```

---

### 3.2 目錄結構與檔案職責

```text
AIProject_IngrasysWeb_Practice1/
├── .nojekyll                               # GitHub Pages 標記：停用 Jekyll，直接提供原始靜態檔
├── AGENTS.md                               # Antigravity 常駐專案治理規則（架構/規格紀錄與新工具 Skill 化）
├── DESIGN.md                               # Stitch 匯出之完整設計系統規範（色票/字體/間距/原則）
├── PROJECT_ARCHITECTURE_AND_SESSIONS.md    # 本文件：全專案 Sessions 紀錄與系統架構詳解
├── docs/
│   ├── CHANGELOG_ARCHITECTURE.md           # 重大改動與架構變更紀錄（ADR / 里程碑）
│   └── SPEC_CHANGES.md                     # 規格基線 v1.0 與規格變更紀錄
├── .agents/
│   └── skills/
│       ├── stitch-to-ingrasys-site/        # Skill：Stitch MCP 依序下載、圖片去重抽離與頁面整合
│       │   ├── SKILL.md
│       │   └── scripts/extract-stitch-assets.ps1
│       ├── local-preview-and-qa/           # Skill：PowerShell 無依賴預覽伺服器與 6 頁瀏覽器 QA
│       │   ├── SKILL.md
│       │   └── scripts/start-preview-server.ps1
│       ├── ingrasys-content-and-ui-update/ # Skill：文案、設計 Token、產品/新聞規格跨頁同步準則
│       │   └── SKILL.md
│       ├── github-pages-deploy/            # Skill：透過 gh Git Data API 免本機 Git 發布 GitHub Pages
│       │   ├── SKILL.md
│       │   └── scripts/deploy-github-pages.ps1
│       └── skill-authoring-for-new-tools/  # Skill：新生成工具自動封裝為標準 Skill 的作業程序
│           └── SKILL.md
├── index.html                              # 首頁（含 Vera Rubin NVL72 互動式 SVG 機櫃動畫）
├── solutions.html                          # 解決方案頁（3 層系統架構分頁切換 + 4 階段交付流程）
├── products.html                           # 產品線頁（動態類別篩選 + 系統規格對照表）
├── manufacturing.html                      # 全球製造頁（跨洲智慧製造與 4 大區域基地）
├── news.html                               # 新聞中心頁（類別篩選 + 全文閱讀 Modal）
├── contact.html                            # 聯絡我們頁（URL 預選諮詢項目 + 企業詢價表單 + 據點）
└── assets/
    ├── css/
    │   └── styles.css                      # 共用樣式、Material Symbols 修正與 NVL72 遙測動畫
    ├── js/
    │   ├── tailwind-config.js              # Tailwind CSS 自訂 Design Tokens 設定檔
    │   └── main.js                         # 全站共用的 7 大互動邏輯與無障礙彈窗模組
    └── images/
        ├── ai_compute_blade.jpg            # 高密度 AI 運算節點托盤實景圖（743.6 KB）
        ├── datacenter_rack_aisle.jpg       # 超大規模資料中心液冷機櫃走道實景圖（913.2 KB）
        ├── liquid_cooling_cdu.jpg          # 液對液冷卻分配單元 CDU 實景圖（589.2 KB）
        └── manufacturing_automation.jpg    # 自動化 L11/L12 伺服器組裝產線實景圖（873.3 KB）
```

#### 檔案體積與職責明細

| 檔案路徑 | 大小 (Bytes) | 核心職責 |
| :--- | ---: | :--- |
| `index.html` | 51,705 | 品牌主入口、Hero 與內聯 Vera Rubin NVL72 向量機櫃模擬舞台（560×400 SVG）、核心亮點、4 類解決方案、製造亮點、最新動態與聯絡橫幅 |
| `solutions.html` | 28,607 | 全棧 AI 解決方案：KPI 指標卡、3 層架構互動切換面板、四階段交付流程（Stage 1–4）、架構諮詢 CTA |
| `products.html` | 23,235 | 硬體產品組合：4 類篩選頁籤、即時品項計數器、3 款主力硬體卡片、核心系統規格矩陣表 |
| `contact.html` | 18,593 | 企業諮詢表單（姓名／企業信箱／公司／諮詢項目／專案備註）與台灣總部、北美營運中心聯絡資訊 |
| `news.html` | 16,615 | 新聞與技術發布列表：3 類篩選頁籤與 3 篇可點擊開啟全文彈窗的互動卡片 |
| `manufacturing.html` | 16,198 | 跨洲智慧製造介紹與 4 大區域製造／燒機驗證基地展示 |
| `assets/js/main.js` | 19,561 | 單一 IIFE 共用腳本，封裝全站 7 大前端互動模組、文章資料與法規彈窗 |
| `assets/js/tailwind-config.js` | 5,840 | 將 `DESIGN.md` 的 Light/Dark 色票、圓角、間距、字級與過渡曲線注入 `globalThis.tailwind.config` |
| `assets/css/styles.css` | 1,538 | 平滑捲動、字體預設、Material Symbols 尺寸防跑版、SVG 遙測動畫與降動效支援 |
| `DESIGN.md` | 9,929 | 設計系統單一事實來源（Single Source of Truth） |
| `.nojekyll` | 0 | GitHub Pages 靜態發布控制檔 |
| `assets/images/*.jpg` (×4) | 3,194,165 | 4 張經 SHA-256 去重抽離之高解析度實景圖片（總計約 3.05 MB） |

---

### 3.3 頁面架構與跨頁資訊流

#### 共通頁面骨架（Page Shell）
6 個 HTML 頁面均遵循一致的三段式彈性佈局（`<div class="min-h-screen flex flex-col">`）：
1. **Sticky Top Header（`h-20`, `sticky top-0 z-40`）**：
   - 左側：SVG 幾何品牌標誌 + `INGRASYS` Wordmark（連結回 `index.html`）。
   - 中央（`lg:flex`）：5 個主導覽連結（`Solutions` / `Products` / `Manufacturing` / `News` / `Contact`），當前頁面以 `aria-current="page"` 與 `text-light-primary` 標示啟用狀態。
   - 右側：主要紅色 CTA 按鈕「聯絡我們」+ 行動版漢堡選單按鈕（`#mobile-menu-btn`）與折疊抽屜（`#mobile-nav-drawer`）。
2. **Main Content（`<main class="flex-1">`）**：
   - 採用 **明暗色帶交替（Alternating Architectural Bands）** 節奏：深碳黑 Hero（`bg-dark-surface`, `#111318`）→ 純白區塊（`bg-light-surface-container-lowest`, `#FFFFFF`）→ 冷灰區塊（`bg-light-surface-container-low`, `#F3F3FA`）→ 深碳黑強調帶／CTA 橫幅。
   - 容器統一使用 `max-w-[1344px] mx-auto px-gutter-md md:px-page-margin`（在 32px 頁邊距下形成 1280px 內容寬度與 12 欄 CSS Grid）。
3. **Dark Footer（`bg-dark-surface-container-lowest`, `#0C0E13`）**：
   - 12 欄網格分為：品牌簡介（4 欄）、SOLUTIONS 捷徑（2 欄）、COMPANY 捷徑（2 欄）、GLOBAL HEADQUARTERS 聯絡地址與信箱（4 欄）。
   - 底部版權列附帶 3 個法規聲明連結（`#privacy`、`#terms`、`#compliance`），點擊後由 `main.js` 動態開啟共用 Modal。

#### 跨頁深層連結與狀態傳遞（Cross-Page Deep Linking）

本專案雖為無框架多頁靜態網站，但透過 **URL Query Parameters** 與 **Hash Anchors** 串起完整的跨頁使用者旅程：

```mermaid
flowchart LR
    HOME["index.html"]
    SOL["solutions.html"]
    PROD["products.html"]
    MFG["manufacturing.html"]
    NEWS["news.html"]
    CONTACT["contact.html"]

    HOME -->|"?category=compute / storage"| PROD
    HOME -->|"?layer=cooling"| SOL
    HOME -->|"#article-1 ~ #article-3"| NEWS
    HOME -->|"?topic=nvl72 / storage"| CONTACT
    HOME --> MFG

    SOL -->|"?topic=nvl72"| CONTACT
    PROD -->|"?topic=nvl72 / cdu / storage"| CONTACT
    NEWS -->|"Modal CTA: ?topic=manufacturing / cdu"| CONTACT
    NEWS -->|"Modal CTA: ?category=storage"| PROD

    FOOTER["全站 Footer"] -->|"?category=cooling / storage"| PROD
    FOOTER -->|"#privacy / #terms / #compliance"| MODAL["共用無障礙 Modal"]
```

| 目標頁面 | 支援參數 / Hash | 參數值 | 頁面載入時自動觸發行為 |
| :--- | :--- | :--- | :--- |
| `solutions.html` | `?layer=` | `compute` \| `cooling` \| `fabric` | 自動切換至對應架構分層頁籤並顯示其 `tabpanel` |
| `products.html` | `?category=` | `all` \| `compute` \| `cooling` \| `storage` | 自動套用產品篩選並更新 `#prod-count` 計數文字 |
| `news.html` | `#article-` | `#article-1` \| `#article-2` \| `#article-3` | 自動開啟對應新聞全文閱讀 Modal，並透過 `history.replaceState` 同步網址 Hash |
| `contact.html` | `?topic=` | `nvl72` \| `cdu` \| `storage` \| `manufacturing` | 自動預選 `#solution-topic` 下拉選單對應項目（表單送出重置後亦保留該預選值） |
| 全站任意頁 | `#privacy` / `#terms` / `#compliance` | 法規聲明鍵值 | 攔截點擊事件，透過共用 Modal 顯示隱私權政策、使用條款或 ESG 與法規聲明 |

#### 6 個頁面區塊拆解一覽

1. **`index.html`（首頁）**
   - **Section 1 — Dark Hero & Vera Rubin NVL72 Showcase**：左側為狀態徽章、Display 標題、雙 CTA 與 3 項關鍵數據（`72x Rubin GPUs`、`260 TB/s NVLink`、`100% Direct-to-Chip 液冷`）；右側為 `#nvl72-showcase` 互動機櫃舞台（3 視角 Tab + 播放／暫停控制 + 560×400 精密 SVG 機櫃結構圖，包含 `#layer-thermal` 雙側液冷歧管、`#layer-compute-upper`/`#layer-compute-lower` 12 組可視化節點指示燈、`#layer-switch-spine` NVLink 第六代交換矩陣、`#layer-optical` 8 條高速光流路徑）。
   - **Section 2 — Rack-Scale Engineering（白底）**：3 欄技術亮點卡（高密度運算架構、Direct-to-Chip 全液冷散熱、L12 機櫃級整合與驗證）。
   - **Section 3 — Solutions & Products（冷灰底）**：4 欄方案入口卡（機櫃級 AI 超算系統、液冷散熱與 CDU、高吞吐儲存伺服器、超大規模雲端機櫃），各自深層導流至對應子頁。
   - **Section 4 — Global Manufacturing（深碳黑）**：左欄製造優勢與指標（`10+` 據點、`100%` 出廠燒機），右欄 2 張實景圖（`manufacturing_automation.jpg`、`datacenter_rack_aisle.jpg`）。
   - **Section 5 — Latest News & Contact Banner（白底 + 內嵌深色 CTA 卡片）**：3 欄新聞卡片（直連 `news.html#article-1~3`）與底部預約架構諮詢橫幅。
2. **`solutions.html`（解決方案）**
   - Dark Hero + 4 項指標卡（`130kW+`、`260 TB/s`、`< 1.12 PUE`、`L12`）。
   - 互動架構分層解析（`#sol-panel-compute` / `#sol-panel-cooling` / `#sol-panel-fabric`），各含重點條列與對應實景圖。
   - 4 階段部署交付流程（Stage 1 評估 → Stage 2 L11/L12 組裝 → Stage 3 測漏與 72 小時燒機 → Stage 4 防震專櫃現地部署）。
   - 深色架構諮詢 CTA 橫幅。
3. **`products.html`（產品線）**
   - Dark Hero（Hardware Portfolio）。
   - 可篩選產品網格（`IG-NVL72 液冷運算機櫃`、`IG-CDU 400kW 分配單元`、`IG-ORv3 雲端儲存機櫃`）與即時筆數顯示 `#prod-count`。
   - 響應式規格對照表（`Specifications Matrix`：型號系列、架構定位、散熱方式、單櫃功耗／容量）。
4. **`manufacturing.html`（全球智慧製造）**
   - Dark Hero（左文右圖 `manufacturing_automation.jpg`）。
   - 4 欄區域基地卡片（台灣桃園研發與製造總部、北美德州與墨西哥基地、歐洲捷克與匈牙利基地、高功率液冷燒機中心）。
5. **`news.html`（最新動態）**
   - Dark Hero（Newsroom & Insights）。
   - 3 類篩選器（全部動態／產品與技術／製造與永續）與 3 則新聞卡片（點擊即開啟全文閱讀器 Modal，無須跳頁）。
6. **`contact.html`（聯絡我們）**
   - Dark Hero（Contact Ingrasys）。
   - 12 欄雙區佈局：左側 7 欄為 HTML5 驗證諮詢表單（`#contact-form`，含 `#solution-topic` 預選與 `#form-feedback` 狀態回饋）；右側 5 欄為台灣桃園總部與北美加州／德州營運中心聯絡卡片。

---

### 3.4 設計系統與樣式分層架構

本專案嚴格執行 **Design Tokens 驅動（Token-Driven Styling）**，由 `DESIGN.md` 定義語意規範，再透過 `assets/js/tailwind-config.js` 與 `assets/css/styles.css` 落地執行：

1. **雙主題語意色票層（`tailwind-config.js`）**：
   - **Light Palette**：純白基底 `#FFFFFF`（`light-surface-container-lowest`）、冷灰層級 `#F9F9FF` / `#F3F3FA` / `#EDEDF4`、深炭文字 `#1A1C21`、細框線 `#C6C6CD`（`light-outline-variant`）。
   - **Dark Palette**：避免純黑 `#000000` 造成文字暈光，改採深碳黑 `#0C0E13` / `#111318` / `#1A1C21` / `#1E2025`，搭配柔和淺灰文字 `#E2E2E9` 與 `#AAABB1`。
   - **克制的緋紅主色（Crimson Accent）**：`#B3000F`（`light-primary`）與 `#D92323`（`primary-container`），嚴格限定用於主要 CTA、啟用中頁籤、遙測指標與關鍵數據。
   - **無陰影高對比層次**：不使用重度 Drop Shadow 或漸層光暈，改以**表面色階對比 + 1px 細框線（Hairline Border）** 建立工程級視覺秩序。
2. **三角色字體系統（Typography）**：
   - **Display / Headline**：`Red Hat Text` + `Noto Sans TC`（幾何權威感標題，如 `display-lg: 56px/64px`、`headline-lg: 36px/44px`）。
   - **Body / UI Label**：`Instrument Sans` + `Noto Sans TC`（清晰易讀的內文與按鈕標籤）。
   - **Technical Specs / Telemetry**：`Red Hat Mono` 搭配 `tabular-nums`（等寬數字對齊，用於規格數據、日期與遙測代碼）。
3. **精密圓角、間距與動效 Token**：
   - 圓角：`rounded-sm (4px)` 用於按鈕與表單輸入框、`rounded (8px)` 與 `rounded-md (12px)` 用於卡片與容器、`rounded-full` 用於狀態徽章。
   - 間距語意：`gutter-xs (4px)` 至 `gutter-xl (32px)`、`section-md (64px)`、`section-lg (96px)`、`page-margin (32px)`。
   - 動效參數：`state-change (150ms ease-out)`、`surface-enter (280ms cubic-bezier(0.2, 0, 0, 1))`、`telemetry-flow (2400ms linear)`。
4. **專用 CSS 動畫與保護層（`assets/css/styles.css`）**：
   - 強制規範 `.material-symbols-outlined` 為 `1em × 1em` 行內塊，避免字型載入前產生版面抖動（CLS）。
   - 透過 SVG `stroke-dasharray` + `stroke-dashoffset` 實作 `opticalFlow`（1.8s 光流脈衝）、`coolantFlow`（2.4s 液冷進回水循環）與 `nodePulse`（2.2s GPU 節點呼吸燈）。
   - 支援 `.sim-paused` 透過 `animation-play-state: paused` 即時凍結所有模擬動畫，並以 `@media (prefers-reduced-motion: reduce)` 尊重使用者的系統降動效偏好。

---

### 3.5 前端互動邏輯架構（`main.js`）

`assets/js/main.js` 採用 **單一 IIFE（Immediately Invoked Function Expression）+ 防禦性 DOM 特徵偵測（Feature Detection）** 架構：所有頁面皆引入同一支腳本，各模組啟動前先檢查目標 DOM 是否存在，不存在則靜默跳過，確保零執行期錯誤且免去多頁腳本拆分負擔。

| 模組編號 | 模組名稱 | 偵測目標 DOM / 屬性 | 核心職責與實作細節 |
| :---: | :--- | :--- | :--- |
| **1** | **Mobile Navigation Drawer** | `#mobile-menu-btn`、`#mobile-nav-drawer` | 切換行動版選單開合、同步 `aria-expanded` 與 `menu`/`close` 圖示、點擊連結自動收合、按 `Escape` 關閉並歸還焦點至選單鈕 |
| **2** | **Vera Rubin NVL72 Simulation** | `#nvl72-showcase`、`#sim-toggle-btn`、`[data-sim-view]` | 切換 3 種視角（`rack` / `nvlink` / `thermal`）動態調整 `#layer-optical`、`#layer-thermal`、`#layer-switch-spine` 的透明度並更新說明文案；控制動畫暫停／恢復與 `aria-pressed` |
| **3** | **Solutions Layer Switcher** | `[data-sol-tab]`、`#sol-panel-*` | 3 層架構頁籤互斥切換（設定 `hidden` 屬性與 `aria-selected`），並於載入時解析 `?layer=` 自動跳轉 |
| **4** | **Products Category Filter** | `[data-prod-filter]`、`[data-prod-cat]`、`#prod-count` | 依分類即時顯示／隱藏產品卡、重算並更新「顯示 N 項產品」，並支援 `?category=` 參數初始化 |
| **5** | **News Filter & Article Reader** | `[data-news-filter]`、`[data-news-cat]`、`#article-*` | 依新聞分類篩選卡片；內建 3 篇完整中文新聞資料物件（`newsArticles`），攔截 `#article-1~3` 點擊並呼叫共用 Modal 呈現全文與導購 CTA；載入時亦偵測 `window.location.hash` 自動開啟 |
| **6** | **Contact Form & Topic Pre-select** | `#contact-form`、`#solution-topic`、`#form-feedback` | 解析 `?topic=` 自動預選下拉項目；攔截 `submit` 事件產生模擬案件編號 `IG-XXXX` 透過 `aria-live="polite"` 顯示確認訊息，重置表單並保留預選項目 |
| **7** | **Shared Accessible Modal & Legal Docs** | 動態建立 `#ingrasys-modal`、攔截 `#privacy` / `#terms` / `#compliance` | 採懶載入（Lazy DOM Creation）建立單一共用無障礙彈窗（`role="dialog"`, `aria-modal="true"`），鎖定背景捲動、支援點擊遮罩或按 `Escape` 關閉、關閉後還原開啟前焦點（`lastFocusedEl.focus()`） |

---

### 3.6 媒體資產與外部相依

#### 本地去重圖片對照表

| 檔名 (`assets/images/`) | 原始 SHA-256 前 12 碼 | 檔案大小 | 使用頁面 |
| :--- | :--- | ---: | :--- |
| `ai_compute_blade.jpg` | `77E72A3EDE82` | 743.6 KB | `solutions.html`（運算節點層）、`products.html`（IG-NVL72） |
| `liquid_cooling_cdu.jpg` | `B66AC3F0982C` | 589.2 KB | `solutions.html`（液冷散熱層）、`products.html`（IG-CDU 400kW） |
| `datacenter_rack_aisle.jpg` | `14612352ABA6` | 913.2 KB | `index.html`（製造區）、`solutions.html`（高速互連層）、`products.html`（IG-ORv3） |
| `manufacturing_automation.jpg` | `2E8BEA2614A5` | 873.3 KB | `index.html`（製造區）、`manufacturing.html`（Hero 主圖） |

#### 外部 CDN 相依（需網際網路連線）
1. **Tailwind CSS Play CDN**：`https://cdn.tailwindcss.com?plugins=forms,container-queries`（於瀏覽器端即時編譯自訂 `tailwind-config.js` 的 Utility Classes）。
2. **Google Fonts**：`Instrument Sans`、`Noto Sans TC`、`Red Hat Mono`、`Red Hat Text`（`display=swap`）。
3. **Material Symbols Outlined**：`https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block`。

---

## 4. 部署架構、現況待辦與演進建議

### 4.1 當前部署狀態（GitHub Pages — 已正式上線）
- **正式上線網址**：`https://hsiaotzuying-prog.github.io/ingrasys-website/`（`https_enforced: true`，狀態 `built`）
- **GitHub Repository**：`https://github.com/hsiaotzuying-prog/ingrasys-website`（Public，`main` 分支 `/` 根目錄）
- **靜態相容性**：全站皆為純靜態 HTML/CSS/JS/JPG 並配置 `.nojekyll`，所有資源引用皆採用純相對路徑，已實測 6 個頁面與靜態資源於子路徑 `/ingrasys-website/` 皆回傳 HTTP 200 OK。
- **後續更新方式**：使用 `.agents/skills/github-pages-deploy/scripts/deploy-github-pages.ps1` 即可透過 `gh` Git Data API 一鍵推送新版本並自動觸發 GitHub Pages 重建。

### 4.2 後續正式上線（Production）演進建議

目前架構非常適合快速原型驗證與企業展示站點；若後續進入長期維護與正式對外商轉，建議依序規劃以下升級：

1. **將 Tailwind Play CDN 改為編譯期 CSS（Build-time Tailwind）**：
   - 目前依賴瀏覽器執行期載入 `cdn.tailwindcss.com` 動態生成樣式，偶發會受外部網路延遲影響（QA 測試中曾觀測到 `load` 事件超時）。導入 Tailwind CLI 或 Vite 建置流程，可產出極小化的靜態 CSS 並消除執行期編譯成本。
2. **共用元件模板化（消除多頁 Header / Footer 重複）**：
   - 目前 6 個 HTML 各自維護一份導覽列與頁尾結構；導入輕量級靜態站點產生器（如 Astro、Eleventy 或 Vite + HTML Partials）即可將 Header / Footer 與 `DESIGN.md` 元件抽離為單一模板。
3. **表單串接真實後端接收服務**：
   - 目前 `contact.html` 表單為前端模擬回饋（產生 `IG-XXXX` 編號但未實際寄送資料）；部署於純靜態空間（如 GitHub Pages）時，可串接 **Formspree**、**Web3Forms** 或企業自建 Webhook API 以真實收集業務詢價單。
4. **圖片格式與載入最佳化**：
   - 4 張本地 JPEG 合計約 3.05 MB，建議轉檔為 **WebP / AVIF** 並搭配 `loading="lazy"` 與明確 `width`/`height` 屬性，可顯著改善行動網路下的 LCP 與載入速度。
5. **擴充雙語切換與資料外置**：
   - 若未來需提供純英文版或更頻繁更新新聞與產品規格，可將 `main.js` 內的 `newsArticles` 與規格表資料外置為獨立 JSON 檔，便於非工程人員維護。
