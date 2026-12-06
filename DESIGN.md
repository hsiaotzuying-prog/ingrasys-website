---
name: "Ingrasys Precision Infrastructure"
description: "High-contrast white, carbon-black, and crimson-red B2B enterprise design system for AI server and liquid-cooled rack-scale infrastructure."
---

## Overview

Ingrasys Precision Infrastructure embodies enterprise-grade engineering rigor, thermal-hydraulic precision, and hyperscale AI compute authority. Designed for data center architects, cloud service providers, and enterprise infrastructure buyers, the interface pairs generous negative space and crisp editorial typography with alternating pure-white and carbon-black architectural bands.

The visual direction blends **Minimalism** and **Corporate / Modern** precision: clean structural grids, zero decorative clutter, and restrained crimson-red accents reserved strictly for primary actions, live telemetry indicators, and active states.

## Colors

The palette pairs neutral carbon-black and pure-white/cool-gray surfaces with a disciplined crimson-red primary accent. Sections alternate between deep carbon-black flagship bands (such as the Hero and technical showcase) and crisp white/cool-gray editorial bands.

- **Primary & Primary Container:** Crimson red (`#B3000F` / `#D92323`) used sparingly for primary CTAs, active navigation/tab states, key metric callouts, and high-speed interconnect indicators.
- **Light Surfaces:** Pure white (`#FFFFFF`) and cool neutral grays (`#F9F9FF`, `#F3F3FA`, `#EDEDF4`) for high-readability specifications, capability grids, and news sections.
- **Dark Surfaces:** Deep carbon blacks (`#0C0E13`, `#111318`, `#1A1C21`, `#1E2025`) for the flagship Vera Rubin NVL72 Hero and dark architectural bands, avoiding pure `#000000` to prevent text halation.

```yaml
colors:
  light:
    primary: "#B3000F"
    on-primary: "#FFFFFF"
    primary-container: "#D92323"
    on-primary-container: "#FFF2F0"
    secondary: "#A73830"
    on-secondary: "#FFFFFF"
    secondary-container: "#FD786B"
    on-secondary-container: "#700F0E"
    tertiary: "#005C8D"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#0076B2"
    on-tertiary-container: "#EFF6FF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#F9F9FF"
    on-background: "#1A1C21"
    surface: "#F9F9FF"
    surface-dim: "#D9D9E0"
    surface-bright: "#F9F9FF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F3F3FA"
    surface-container: "#EDEDF4"
    surface-container-high: "#E8E7EF"
    surface-container-highest: "#E2E2E9"
    on-surface: "#1A1C21"
    surface-variant: "#FFDAD6"
    on-surface-variant: "#5C3F3C"
    outline: "#6B6D75"
    outline-variant: "#C6C6CD"
    inverse-surface: "#2E3036"
    inverse-on-surface: "#F0F0F7"
    inverse-primary: "#FFB4AB"
  dark:
    primary: "#FFB4AB"
    on-primary: "#690005"
    primary-container: "#D92323"
    on-primary-container: "#FFF2F0"
    secondary: "#FFB4AB"
    on-secondary: "#660608"
    secondary-container: "#8A231E"
    on-secondary-container: "#FF9F94"
    tertiary: "#92CCFF"
    on-tertiary: "#003351"
    tertiary-container: "#0076B2"
    on-tertiary-container: "#EFF6FF"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#111318"
    on-background: "#E2E2E9"
    surface: "#111318"
    surface-dim: "#111318"
    surface-bright: "#37393F"
    surface-container-lowest: "#0C0E13"
    surface-container-low: "#1A1C21"
    surface-container: "#1E2025"
    surface-container-high: "#282A2F"
    surface-container-highest: "#33353A"
    on-surface: "#E2E2E9"
    surface-variant: "#2E3036"
    on-surface-variant: "#AAABB1"
    outline: "#8F9097"
    outline-variant: "#45474C"
    inverse-surface: "#E2E2E9"
    inverse-on-surface: "#2E3036"
    inverse-primary: "#BF0613"
```

## Typography

A three-role technical type system balances editorial authority with engineering legibility across English and Traditional Chinese content. **Red Hat Text** leads headlines with geometric precision, **Instrument Sans** handles body copy and UI labels, and **Red Hat Mono** formats rack telemetry, specifications, and tabular metrics.

```yaml
typography:
  display-lg:
    fontFamily: "Red Hat Text"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 64px
    letterSpacing: -1.2px
  display-lg-mobile:
    fontFamily: "Red Hat Text"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Red Hat Text"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.6px
  headline-lg-mobile:
    fontFamily: "Red Hat Text"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: "Red Hat Text"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.3px
  title-lg:
    fontFamily: "Red Hat Text"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.4px
  mono-md:
    fontFamily: "Red Hat Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.2px
```

## Layout & Spacing

Desktop layouts target **1440px** with a **1280px** max-width content container (`px-8` / `32px` page gutter on desktop, `px-4` / `16px` on mobile) and a **12-column CSS Grid**. Sections breathe with generous vertical rhythm (`96px` / `64px` section padding) and clean alignment across cards, metrics, and navigation tracks.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-md: 64px
  section-lg: 96px
  page-margin: 32px
```

## Elevation & Depth

Hierarchy relies on **tonal surface contrast** and **low-contrast crisp outlines** (`1px` `outline-variant`) rather than heavy drop shadows. Light-mode cards sit on pure white (`surface-container-lowest`) over cool-gray bands (`surface-container-low`), or on `surface-container-low` over white sections, separated by crisp hairline borders. Dark-mode interactive panels use `dark-surface-container` over `dark-surface-container-lowest` with `dark-outline-variant` hairlines.

## Shapes

Architectural, precision-machined corners keep the interface sharp and technical. Cards and containers use subtle `8px` (`DEFAULT`) to `12px` (`md`) radii, buttons and inputs use `4px` (`sm`) or `6px` crisp edges, and status/telemetry pills use `full` (`9999px`).

```yaml
rounded:
  none: 0px
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Motion conveys hardware precision: fast, linear-to-decelerating transitions for controls, and purposeful, continuous telemetry/optical flow animations strictly inside the Vera Rubin NVL72 interactive rack showcase. All other UI elements remain calm and stationary unless hovered or toggled.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  telemetry-flow:
    duration: 2400ms
    delay: 0ms
    timingFunction: linear
```

## Voice & Content Strategy

- **Tone of voice:** Authoritative, engineering-led, concise, and verifiable. Avoid marketing fluff ("reimagine", "seamlessly", "revolutionary"). Focus on rack-scale density, thermal efficiency, NVLink bandwidth, and global manufacturing scale.
- **Capitalisation & Language:** Traditional Chinese (`繁體中文`) for primary headlines, descriptions, and CTAs, paired with exact English industry terms (`Ingrasys`, `NVIDIA Vera Rubin NVL72`, `Solutions`, `Products`, `Manufacturing`, `News`, `Contact`) in Title Case.
- **Numbers & Specs:** Always use `tabular-nums` and `Red Hat Mono` for rack specs, thermal capacity, and telemetry values.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`

## Do's and Don'ts

- **Do** alternate dark carbon-black (`dark-surface`) and clean white/cool-gray (`light-surface-container-lowest` / `light-surface-container-low`) bands so the Hero stands out immediately.
- **Do** reserve red (`light-primary-container` / `light-primary`) strictly for primary CTAs, active tabs/toggles, live status indicators, and key numeric highlights.
- **Don't** use purple/blue neon gradients, glassmorphism blur blobs, or decorative numbered badges (`01 / 02 / 03`).
- **Don't** crowd cards with dense paragraphs; keep each card scannable with a clear title, 1–2 lines of concise copy, and aligned metadata.
