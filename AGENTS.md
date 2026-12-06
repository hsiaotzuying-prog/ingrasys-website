---
description: Ingrasys 企業官網專案治理規範：強制紀錄重大架構改動、規格變更與新工具 Skill 化。
---

# 專案開發與治理規則（Ingrasys Web Project Rules）

本規則適用於 `AIProject_IngrasysWeb_Practice1` 工作區及其所有子目錄，所有 AI 代理與開發者在本專案執行任務時**必須遵守**以下規範。

---

## 1. 重大改動與架構變更紀錄（強制）

凡進行**重大功能改動**或**影響系統架構的變更**（例如：新增／刪除頁面、變更目錄結構、導入建置工具或前端框架、重構共用 CSS/JS 模組、變更資料流／路由／跨頁參數規則、變更託管或部署架構、調整外部 CDN／第三方相依等），在完成實作後**必須**同步更新以下 Markdown 文件：

1. **[docs/CHANGELOG_ARCHITECTURE.md](./docs/CHANGELOG_ARCHITECTURE.md)**：依範本新增一筆變更紀錄（含日期、影響範圍、變更原因、架構影響、受影響檔案與驗證結果）。
2. **[PROJECT_ARCHITECTURE_AND_SESSIONS.md](./PROJECT_ARCHITECTURE_AND_SESSIONS.md)**：同步更新對應的系統架構圖、目錄結構、模組說明或部署狀態，確保文件與程式碼一致。

---

## 2. 規格更動紀錄（強制）

凡涉及**任何規格層面的變更**，包含但不限於：
- **設計規格**：色彩 Token、字體與字級、間距、圓角、動效參數、明暗色帶與視覺原則（同步更新 `DESIGN.md` 與 `assets/js/tailwind-config.js`）。
- **產品／技術數據規格**：如 Vera Rubin NVL72 GPU 數量、頻寬、功耗（`130kW+`）、PUE、CDU 散熱量（`400kW`）、ORv3 規格、製造據點資訊等。
- **頁面與互動規格**：URL Query/Hash 深層連結契約（`?layer=`、`?category=`、`?topic=`、`#article-*`）、表單欄位與驗證規則、Modal 行為、無障礙（ARIA）規格。
- **部署與環境規格**：託管平台、靜態路徑契約、`.nojekyll` 或建置流程設定。

**必須**於 **[docs/SPEC_CHANGES.md](./docs/SPEC_CHANGES.md)** 記錄本次規格變更（包含變更前、變更後、原因與受影響檔案），並確認所有相關頁面與設定檔已同步更新。

---

## 3. 新生成工具必須寫成 Skill（強制）

每當本專案**新生成、撰寫或導入任何可重複使用的工具、腳本、自動化流程或專屬工作流**（例如：PowerShell/Python 處理腳本、圖片壓縮工具、部署腳本、測試驗證腳本、資料轉換器、MCP 整合流程等），**必須**：

1. 依據 **`.agents/skills/skill-authoring-for-new-tools/SKILL.md`** 規範，於 **`.agents/skills/<skill-name>/`** 建立對應的 Workspace Skill（包含規範的 YAML Frontmatter `name`、`description` 與操作／驗證步驟）。
2. 將可執行腳本置於該 Skill 目錄下的 `scripts/` 資料夾（例如 `.agents/skills/<skill-name>/scripts/`），並在 `SKILL.md` 中以相對路徑連結與說明呼叫方式。
3. 於 `docs/CHANGELOG_ARCHITECTURE.md` 與 `PROJECT_ARCHITECTURE_AND_SESSIONS.md` 登記新增的 Skill 與工具。

---

## 4. 專案既有 Skills 索引（遇相關任務優先啟用）

執行下列任務前，應優先讀取並遵循對應的 Workspace Skill：

| Skill 名稱 | 路徑 | 適用情境 |
| :--- | :--- | :--- |
| `stitch-to-ingrasys-site` | `.agents/skills/stitch-to-ingrasys-site/SKILL.md` | 從 Google Stitch MCP 同步或匯入設計稿、Design System 與圖片去重抽離 |
| `local-preview-and-qa` | `.agents/skills/local-preview-and-qa/SKILL.md` | 啟動本機無依賴靜態預覽伺服器並執行 6 頁瀏覽器 QA 驗證 |
| `ingrasys-content-and-ui-update` | `.agents/skills/ingrasys-content-and-ui-update/SKILL.md` | 更新頁面文案、產品規格、新聞、表單或設計系統 Token，維持跨頁一致與設計規範 |
| `github-pages-deploy` | `.agents/skills/github-pages-deploy/SKILL.md` | 透過 GitHub CLI (`gh`) Git Data API 免本機 Git 一鍵推送並發布／驗證 GitHub Pages |
| `skill-authoring-for-new-tools` | `.agents/skills/skill-authoring-for-new-tools/SKILL.md` | 新生成工具、腳本或自動化流程時，將其封裝為標準 Antigravity Skill |

---

## 5. 技術與安全底線

- **純相對路徑契約**：全站 HTML、CSS、JS、圖片引用一律使用相對路徑（不得以 `/` 開頭），以相容 GitHub Pages 子路徑部署與本機預覽。
- **嚴禁提交機密資訊**：切勿將真實 API Key（如 `X-Goog-Api-Key`）、Token 或帳密寫入本工作區任何檔案。
- **設計系統紀律**：遵循 `DESIGN.md`（深碳黑與白／冷灰交替色帶、緋紅僅限主 CTA／啟用狀態／遙測指標、禁用霓虹漸層與玻璃霧面光暈）。
