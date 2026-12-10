---
name: "PixelAI — Dark-First AI Creative Studio"
description: "A precision dark-first SaaS design system for PixelAI, pairing deep obsidian surfaces with electric violet-indigo gradients, crisp 1px borders, and Inter typography."
---

## Overview

PixelAI is an AI-powered image editing platform built for creators, marketers, and product teams who need studio-grade speed without desktop software bloat. The interface feels like a modern creative workstation: deep obsidian canvases (`#0B0D12`) eliminate glare so edited photography and transparent cutouts pop with maximum color accuracy, while electric violet (`#8B5CF6`) and indigo (`#6366F1`) accents reserved strictly for AI actions and primary CTAs guide the eye without visual noise.

The design language blends **Minimalism** (generous breathing room, disciplined hierarchy, zero decorative clutter) with **Tonal Layering** (subtle step-ups from `#0B0D12` to `#12151D` and `#181C27` framed by crisp `#292E3B` borders).

## Colors

The palette is dark-first by design. Deep neutral surfaces keep the user's imagery as the hero, while violet-to-indigo gradients signal AI-powered intelligence and primary actions.

- **Brand Accents:** `#8B5CF6` (`brand-violet`) and `#6366F1` (`brand-indigo`) are preserved verbatim for gradients, active AI indicators, and focus highlights.
- **Accessible Action Roles:** `primary` (`#7C3AED`) and `secondary` (`#4F46E5`) pair with `#FFFFFF` text to guarantee WCAG AA 4.5:1 contrast on solid buttons.
- **Surfaces:** Three stepped dark neutrals — `surface` (`#0B0D12`), `surface-container-low` (`#12151D`), and `surface-container` (`#181C27`) — establish clear depth without heavy drop shadows.
- **Typography & Borders:** Pure white (`#FFFFFF`) for primary headings and data, cool slate (`#9CA3AF`) for secondary metadata, and `#292E3B` (`outline-variant`) for 1px structural hairlines.

```yaml
colors:
  brand-violet: "#8B5CF6"
  brand-indigo: "#6366F1"
  surface: "#0B0D12"
  surface-container-low: "#12151D"
  surface-container: "#181C27"
  surface-container-high: "#202636"
  on-surface: "#FFFFFF"
  on-surface-variant: "#9CA3AF"
  primary: "#7C3AED"
  on-primary: "#FFFFFF"
  primary-container: "#2E1065"
  on-primary-container: "#DDD6FE"
  secondary: "#4F46E5"
  on-secondary: "#FFFFFF"
  outline: "#4B5563"
  outline-variant: "#292E3B"
  success: "#10B981"
  on-success: "#0B0D12"
  warning: "#F59E0B"
  on-warning: "#0B0D12"
  error: "#EF4444"
  on-error: "#1C1C1C"
```

## Typography

**Inter** serves as both the `headline` and `body` family for razor-sharp legibility across marketing hero copy, compact sidebar navigation, and dense inspector controls. **Source Code Pro** (`mono`) is used for pixel dimensions, file sizes, compression ratios, and slider readouts with `tabular-nums` alignment.

Icons: Lucide

```yaml
typography:
  display-lg:
    fontFamily: "Inter"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 64px
    letterSpacing: -1.2px
  display-lg-mobile:
    fontFamily: "Inter"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.6px
  headline-lg:
    fontFamily: "Inter"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.7px
  headline-lg-mobile:
    fontFamily: "Inter"
    fontSize: 26px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: "Inter"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.3px
  title-lg:
    fontFamily: "Inter"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.1px
  body-lg:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
  body-sm:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
  label-md:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
  label-sm:
    fontFamily: "Inter"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.4px
  mono-md:
    fontFamily: "Source Code Pro"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 14px
```

## Layout & Spacing

The marketing landing page uses a centered **12-column fixed-max-width grid** (`max-w-7xl`, 1280px) with 24px outer padding and 24px column gutters. The application workspace uses a **persistent 256px left sidebar** (`surface-container-low`) paired with a **64px top header** and a fluid main canvas (`surface`). Tool workspaces (AI Background Remover, Image Resizer, Image Compressor, Image Filters, Format Converter) split into a **fluid central preview stage** and a **320px–360px right inspector panel** (`surface-container`).

On tablet and mobile viewports (`< 1024px`), the sidebar collapses into a slide-over drawer triggered from the top bar, multi-column grids stack to single columns, and tool inspectors stack cleanly below the image canvas.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy is communicated through **tonal surface stepping** (`#0B0D12` → `#12151D` → `#181C27` → `#202636`) and **crisp 1px `#292E3B` borders** rather than heavy drop shadows. Subtle soft shadows (`0 8px 24px rgba(0, 0, 0, 0.35)`) are reserved for floating popovers, modals, and toast notifications, while a restrained violet glow (`0 0 24px rgba(139, 92, 246, 0.25)`) highlights primary AI action buttons on hover.

## Shapes

Rounded corners soften the technical workstation feel without becoming playful. Interactive buttons and inputs use `8px` (`DEFAULT`), standard cards and tool panels use `12px` (`md`), large hero showcases and dropzones use `16px` (`lg`), and pills/badges/avatars use `9999px` (`full`).

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, purposeful, and restrained. Hover transitions on buttons, cards, and sidebar items resolve in `150ms` (`ease-out`), while drawers, modals, and comparison sliders animate smoothly over `220ms` (`cubic-bezier(0.2, 0, 0, 1)`). Only `transform`, `opacity`, and color properties are animated; `prefers-reduced-motion` is respected across all screens.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Confident, concise, and creator-focused. Speak directly about outcomes ("Remove background in one click", "82% smaller, same crisp detail") and avoid vague hype.
- **Capitalisation:** Sentence case for headings, labels, and descriptions; Title Case for brand features and navigation items (`Background Remover`, `My Images`).
- **Action labels:** Verb-first, outcome-specific (`Start Editing Free`, `Download PNG`, `Apply Changes`, `Resize Image`).
- **Numbers & units:** Always use `tabular-nums` for dimensions (`1920 × 1080 px`), file sizes (`4.2 MB → 680 KB`), percentages (`-84%`), and credits (`1,240 credits`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Modal** → `@components/modal.html` — `modal-standard`, `modal-alert`, `modal-drawer`
- **Slider** → `@components/slider.html` — `slider-continuous`, `slider-discrete`, `slider-range`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
