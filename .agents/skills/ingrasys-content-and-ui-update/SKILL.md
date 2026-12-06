---
name: ingrasys-content-and-ui-update
description: >-
  Guides safe updates to Ingrasys website pages, design tokens, product
  specifications, news articles, contact topics, and cross-page navigation
  while keeping DESIGN.md, tailwind-config.js, main.js, all 6 HTML pages, and
  governance logs synchronized. Use when editing UI, copy, specs, products,
  news, or adding new pages to this website.
---

# Ingrasys Content, UI & Specification Update Procedure

Use this checklist whenever modifying pages, copy, hardware specs, design tokens, or interactive components in this repository.

## 1. Respect the Design System (`DESIGN.md`)

Before editing visual elements, verify compliance with `DESIGN.md`:
- **Surface rhythm**: Alternate dark carbon-black (`bg-dark-surface`, `#111318`) with pure white (`bg-light-surface-container-lowest`, `#FFFFFF`) and cool gray (`bg-light-surface-container-low`, `#F3F3FA`). Never use pure `#000000`.
- **Crimson restraint**: Reserve `#B3000F` / `#D92323` strictly for primary CTAs, active tabs/nav states, telemetry highlights, and key numeric callouts.
- **Forbidden styles**: No purple/blue neon gradients, no glassmorphism blur blobs, no decorative `01 / 02 / 03` badges, no heavy drop shadows.
- **Typography & numbers**: Traditional Chinese copy paired with exact English product terms; use `font-mono` + `tabular-nums` for specs, dates, and telemetry values.

## 2. Synchronized Touchpoints by Change Type

| Change Type | Files That Must Stay Synchronized |
| :--- | :--- |
| **Design Token change** | `DESIGN.md` ↔ `assets/js/tailwind-config.js` ↔ `assets/css/styles.css` |
| **Header / Footer / New Page** | All HTML files (`index.html`, `solutions.html`, `products.html`, `manufacturing.html`, `news.html`, `contact.html`) — preserve `aria-current="page"` on active desktop & mobile nav links and keep paths strictly relative |
| **Product specs / categories** | `products.html` (cards + Specifications Matrix table), `index.html` (Highlights & Solutions cards), `solutions.html` (KPI cards), and `assets/js/main.js` (if adding a new `?category=` value, update the allowed category whitelist) |
| **News article add / edit** | `news.html` (cards + `data-news-cat`), `index.html` (Latest News 3-column preview), and `assets/js/main.js` (`newsArticles` dictionary keyed by `article-N`) |
| **Contact topic add / edit** | `contact.html` (`#solution-topic` `<option>` values) and any `?topic=` links across pages |
| **Legal / ESG modal copy** | `assets/js/main.js` (`legalDocs`: `privacy`, `terms`, `compliance`) |

## 3. Accessibility & Path Hygiene

- All new interactive controls must include proper ARIA attributes (`role="tablist"`, `aria-selected`, `aria-expanded`, `aria-live="polite"`, or `aria-label`).
- Keep every `href` and `src` relative (e.g., `assets/images/...`, `products.html?category=...`) so GitHub Pages subpath hosting works without rewriting URLs.

## 4. Mandatory Verification & Governance Logging

1. Verify updated pages via the `local-preview-and-qa` skill.
2. Per `AGENTS.md`:
   - Record any **specification change** (tokens, product numbers, routes, form fields, legal copy) in `docs/SPEC_CHANGES.md`.
   - Record any **major or architecture-impacting change** (new page, refactored JS/CSS module, new dependency) in `docs/CHANGELOG_ARCHITECTURE.md` and `PROJECT_ARCHITECTURE_AND_SESSIONS.md`.
