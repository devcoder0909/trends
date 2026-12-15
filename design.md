---
version: 1.0
name: Odisha-College-Directory-SaaS
description: A crisp, light-theme-only, zero-gradient SaaS design system for an institutional-grade College & Exam Directory. Built on pure white (`#ffffff`) and cool-slate (`#f8fafc`) surfaces with 1px hairline borders (`#e2e8f0`) and Deep Institutional Teal (`#0f766e`) as the single brand action color. Typography pairs Inter (weight 500/600, tight tracking on headings) with JetBrains Mono for tabular NIRF ranks, seat counts, and fee figures. No gradients, no glassmorphism, no neon accents, and no dark-mode hero blocks.

colors:
  primary: "#0f766e"
  primary-active: "#115e59"
  primary-soft: "#f0fdfa"
  primary-border: "#99f6e4"
  primary-disabled: "#94a3b8"
  ink: "#0f172a"
  body: "#475569"
  body-strong: "#1e293b"
  muted: "#64748b"
  muted-soft: "#94a3b8"
  hairline: "#e2e8f0"
  hairline-soft: "#f1f5f9"
  canvas: "#ffffff"
  surface-soft: "#f8fafc"
  surface-card: "#ffffff"
  surface-strong: "#f1f5f9"
  on-primary: "#ffffff"
  semantic-success: "#15803d"
  semantic-success-soft: "#f0fdf4"
  semantic-warning: "#b45309"
  semantic-warning-soft: "#fffbeb"
  semantic-danger: "#b91c1c"
  semantic-danger-soft: "#fef2f2"
  semantic-info: "#0369a1"
  semantic-info-soft: "#f0f9ff"

typography:
  display-lg:
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: 40px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.8px
  display-md:
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: -0.6px
  display-sm:
    fontFamily: "'Inter', sans-serif"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: -0.4px
  title-lg:
    fontFamily: "'Inter', sans-serif"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: -0.2px
  title-md:
    fontFamily: "'Inter', sans-serif"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: 0
  title-sm:
    fontFamily: "'Inter', sans-serif"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0
  body-md:
    fontFamily: "'Inter', sans-serif"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0
  body-strong:
    fontFamily: "'Inter', sans-serif"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.55
    letterSpacing: 0
  body-sm:
    fontFamily: "'Inter', sans-serif"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  caption:
    fontFamily: "'Inter', sans-serif"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0
  caption-strong:
    fontFamily: "'Inter', sans-serif"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0.3px
  number-display:
    fontFamily: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0
  button:
    fontFamily: "'Inter', sans-serif"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0
  nav-link:
    fontFamily: "'Inter', sans-serif"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0

rounded:
  none: 0px
  xs: 4px
  sm: 6px
  md: 8px
  lg: 12px
  xl: 16px
  pill: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  base: 16px
  md: 20px
  lg: 24px
  xl: 32px
  xxl: 48px
  section: 64px

components:
  top-nav-light:
    backgroundColor: "{colors.canvas}"
    borderBottom: "1px solid {colors.hairline}"
    textColor: "{colors.ink}"
    typography: "{typography.nav-link}"
    height: 60px
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: 10px 16px
    height: 40px
  button-primary-active:
    backgroundColor: "{colors.primary-active}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
  button-primary-disabled:
    backgroundColor: "{colors.primary-disabled}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
  button-secondary:
    backgroundColor: "{colors.canvas}"
    border: "1px solid {colors.hairline}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: 10px 16px
    height: 40px
  button-ghost:
    backgroundColor: transparent
    textColor: "{colors.body}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: 8px 12px
    height: 36px
  button-tertiary-text:
    backgroundColor: transparent
    textColor: "{colors.primary}"
    typography: "{typography.button}"
  hero-band-light:
    backgroundColor: "{colors.surface-soft}"
    borderBottom: "1px solid {colors.hairline}"
    textColor: "{colors.ink}"
    typography: "{typography.display-lg}"
    padding: 48px 24px
  directory-card:
    backgroundColor: "{colors.surface-card}"
    border: "1px solid {colors.hairline}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: 20px
  stat-card:
    backgroundColor: "{colors.surface-card}"
    border: "1px solid {colors.hairline}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: 16px 20px
  data-table-row:
    backgroundColor: "{colors.canvas}"
    borderBottom: "1px solid {colors.hairline-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    padding: 12px 16px
  text-input:
    backgroundColor: "{colors.canvas}"
    border: "1px solid {colors.hairline}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: 10px 14px
    height: 40px
  filter-pill:
    backgroundColor: "{colors.surface-strong}"
    border: "1px solid transparent"
    textColor: "{colors.body-strong}"
    typography: "{typography.caption-strong}"
    rounded: "{rounded.pill}"
    padding: 6px 12px
  filter-pill-active:
    backgroundColor: "{colors.primary-soft}"
    border: "1px solid {colors.primary-border}"
    textColor: "{colors.primary}"
    typography: "{typography.caption-strong}"
    rounded: "{rounded.pill}"
    padding: 6px 12px
  badge-ownership-govt:
    backgroundColor: "{colors.semantic-success-soft}"
    textColor: "{colors.semantic-success}"
    typography: "{typography.caption-strong}"
    rounded: "{rounded.xs}"
    padding: 2px 8px
  badge-ownership-private:
    backgroundColor: "{colors.surface-strong}"
    textColor: "{colors.body-strong}"
    typography: "{typography.caption-strong}"
    rounded: "{rounded.xs}"
    padding: 2px 8px
  badge-rank:
    backgroundColor: "{colors.primary-soft}"
    textColor: "{colors.primary}"
    typography: "{typography.number-display}"
    rounded: "{rounded.xs}"
    padding: 2px 8px
  logo-frame:
    backgroundColor: "{colors.surface-soft}"
    border: "1px solid {colors.hairline}"
    rounded: "{rounded.md}"
    size: 48px
  footer-light:
    backgroundColor: "{colors.surface-soft}"
    borderTop: "1px solid {colors.hairline}"
    textColor: "{colors.body}"
    typography: "{typography.body-sm}"
    padding: 48px 24px
---

## Overview

This design system defines a **light-theme-only, zero-gradient, professional SaaS** interface for a structured College & Exam Directory. Inspired by high-trust data products (Stripe Docs, Linear Light, institutional financial directories), every surface relies on clean contrast, 1px hairline borders, and disciplined whitespace rather than decorative effects.

The single brand action color is **Deep Institutional Teal** (`{colors.primary}` — `#0f766e`), paired with crisp slate neutrals (`#ffffff`, `#f8fafc`, `#0f172a`). There are **no gradients**, **no dark hero blocks**, **no neon/purple AI-slop glows**, and **no glassmorphism blurs**.

**Key Characteristics:**
- **Light theme only:** Pure white (`{colors.canvas}`) cards over a subtle cool-slate floor (`{colors.surface-soft}`).
- **Zero gradients:** Every background, button, badge, and divider uses a flat solid hex value.
- **Structured SaaS geometry:** Consistent `8px` (`{rounded.md}`) for controls/inputs and `12px` (`{rounded.lg}`) for cards—no oversized bubbly 24px+ radii on functional SaaS panels.
- **Tabular precision:** All NIRF ranks, seat counts, cutoffs, and fee figures render in `JetBrains Mono` with `tabular-nums`.
- **Restrained color budget:** Teal (`#0f766e`) is reserved strictly for primary CTAs, active filter states, and key links.

## Colors

### Brand & Action
- **Primary Teal** (`{colors.primary}` — `#0f766e`): Primary buttons, active navigation indicators, primary links, and active filter borders.
- **Primary Active** (`{colors.primary-active}` — `#115e59`): Hover/pressed state on primary buttons.
- **Primary Soft** (`{colors.primary-soft}` — `#f0fdfa`): Subtle flat tint for active filter pills and NIRF rank badges.
- **Primary Border** (`{colors.primary-border}` — `#99f6e4`): 1px border for active filter pills and selected states.
- **Primary Disabled** (`{colors.primary-disabled}` — `#94a3b8`): Disabled button background.

### Surfaces (Flat Solid Only)
- **Canvas** (`{colors.canvas}` — `#ffffff`): Card backgrounds, top navigation, modals, table rows, and inputs.
- **Surface Soft** (`{colors.surface-soft}` — `#f8fafc`): Main page floor, hero band, logo containers, and footer.
- **Surface Strong** (`{colors.surface-strong}` — `#f1f5f9`): Inactive filter pills, table headers, and secondary hover states.

### Hairlines & Dividers
- **Hairline** (`{colors.hairline}` — `#e2e8f0`): Default 1px border for cards, inputs, top nav, and section dividers.
- **Hairline Soft** (`{colors.hairline-soft}` — `#f1f5f9`): Subtle internal row dividers inside tables and cards.

### Text
- **Ink** (`{colors.ink}` — `#0f172a`): Page headings, card titles, primary values, and active nav items.
- **Body Strong** (`{colors.body-strong}` — `#1e293b`): Subheadings, table labels, and emphasized metadata.
- **Body** (`{colors.body}` — `#475569`): Default paragraph copy, descriptions, and secondary table cells.
- **Muted** (`{colors.muted}` — `#64748b`): Captions, timestamps, helper text, and domain labels.
- **Muted Soft** (`{colors.muted-soft}` — `#94a3b8`): Placeholders and disabled text.
- **On Primary** (`{colors.on-primary}` — `#ffffff`): Text on `{colors.primary}` buttons.

### Semantic Status
- **Success** (`{colors.semantic-success}` — `#15803d` on `{colors.semantic-success-soft}` `#f0fdf4`): Government ownership badges, verified status.
- **Warning** (`{colors.semantic-warning}` — `#b45309` on `{colors.semantic-warning-soft}` `#fffbeb`): Upcoming deadlines, provisional data.
- **Danger** (`{colors.semantic-danger}` — `#b91c1c` on `{colors.semantic-danger-soft}` `#fef2f2`): Closed applications, validation errors.
- **Info** (`{colors.semantic-info}` — `#0369a1` on `{colors.semantic-info-soft}` `#f0f9ff`): Exam/counselling notices (JoSAA, OJEE, NEET).

## Typography

### Font Family
- **UI & Headings:** `Inter` (`-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`).
- **Tabular Data & Codes:** `JetBrains Mono` (`ui-monospace, SFMono-Regular, Menlo, monospace`) with `font-variant-numeric: tabular-nums`.

### Hierarchy

| Token | Size | Weight | Line Height | Tracking | Use |
|---|---|---|---|---|---|
| `{typography.display-lg}` | 40px | 600 | 1.15 | -0.8px | Directory page H1 |
| `{typography.display-md}` | 32px | 600 | 1.2 | -0.6px | Category / Hub H1 |
| `{typography.display-sm}` | 24px | 600 | 1.25 | -0.4px | Section headings |
| `{typography.title-lg}` | 20px | 600 | 1.3 | -0.2px | Modal / drawer titles |
| `{typography.title-md}` | 16px | 600 | 1.35 | 0 | College card titles |
| `{typography.title-sm}` | 14px | 600 | 1.4 | 0 | Filter group labels, table headers |
| `{typography.body-md}` | 15px | 400 | 1.55 | 0 | Standard prose |
| `{typography.body-sm}` | 13px | 400 | 1.5 | 0 | Card metadata, table cells |
| `{typography.caption}` | 12px | 400 | 1.4 | 0 | Helper text, footnotes |
| `{typography.caption-strong}` | 11px | 600 | 1.4 | 0.3px | Badges, uppercase tags |
| `{typography.number-display}` | 14px | 500 | 1.4 | 0 | NIRF rank, fees, seats |
| `{typography.button}` | 14px | 600 | 1.2 | 0 | Buttons and CTAs |
| `{typography.nav-link}` | 14px | 500 | 1.4 | 0 | Top navigation links |

## Layout

### Spacing System
- **Base unit:** 4px.
- **Tokens:** `{spacing.xxs}` 4px · `{spacing.xs}` 8px · `{spacing.sm}` 12px · `{spacing.base}` 16px · `{spacing.md}` 20px · `{spacing.lg}` 24px · `{spacing.xl}` 32px · `{spacing.xxl}` 48px · `{spacing.section}` 64px.

### Grid & Container
- **Max content width:** `1280px` (`max-w-7xl`) centered with `16px`–`32px` horizontal padding.
- **Directory grid:** `1` column on mobile (`< 640px`), `2` columns on tablet (`640px–1024px`), `3` columns on desktop (`>= 1024px`), with `16px` (`gap-4`) or `20px` (`gap-5`) gutters.
- **Detail pages:** 2-column split (`8/4` or `2fr/1fr`) for main content + sticky summary sidebar.

## Elevation & Depth

| Level | Treatment | Use |
|---|---|---|
| Base Floor | Flat `{colors.surface-soft}` (`#f8fafc`), no shadow | Page background |
| Card Default | Flat `{colors.canvas}` + `1px solid {colors.hairline}` | College cards, filter bars, tables |
| Card Hover | Border shifts to `#cbd5e1` + `0 1px 3px rgba(15, 23, 42, 0.06)` | Interactive cards |
| Dropdown / Popover | `1px solid {colors.hairline}` + `0 4px 12px rgba(15, 23, 42, 0.08)` | Select menus, search autocomplete |

**No decorative shadows:** Never use colored shadows, glowing borders, or multi-layered drop shadows.

## Shapes

| Token | Value | Use |
|---|---|---|
| `{rounded.xs}` | 4px | Ownership & rank badges |
| `{rounded.sm}` | 6px | Small icon buttons, compact tags |
| `{rounded.md}` | 8px | Buttons, inputs, selects, logo frames |
| `{rounded.lg}` | 12px | Directory cards, stat cards, table containers |
| `{rounded.xl}` | 16px | Modals and drawers |
| `{rounded.pill}` | 9999px | Filter pills and status chips |

## Components

- **`top-nav-light`**: Sticky `60px` white bar with `1px solid {colors.hairline}` bottom border, brand mark left, flat text links center, search/action button right.
- **`directory-card`**: Pure white (`#ffffff`), `1px solid {colors.hairline}`, `12px` radius, `20px` padding. Header row pairs a `48px` `{component.logo-frame}` with college name, city, and ownership badge; body shows 2–3 key streams/exams; footer shows NIRF/fee highlight + single action link.
- **`filter-pill` / `filter-pill-active`**: Flat pill toggles (`#f1f5f9` inactive, `#f0fdfa` + `#99f6e4` border active) for quick stream/ownership filtering.
- **`button-primary`**: Solid `{colors.primary}` (`#0f766e`), `40px` height, `8px` radius, `14px` semibold white text. No gradients, no scale-bounce animations.
- **`data-table-row`**: Clean `1px` bottom border (`{colors.hairline-soft}`), `12px 16px` padding, left-aligned text, right-aligned `JetBrains Mono` numbers.

## Do's and Don'ts (Anti-AI-Slop Rules)

### Do
- Use flat solid colors and `1px` hairline borders (`#e2e8f0`) to define hierarchy.
- Keep `{colors.primary}` (`#0f766e`) to at most 10% of the viewport—buttons, active pills, and links.
- Use `tabular-nums` (`JetBrains Mono`) for every rank, seat count, fee, and percentage.
- Keep card content scannable: max 3–4 data points per directory card.

### Don't
- **No gradients anywhere:** Never use `linear-gradient`, `radial-gradient`, or gradient text on headings, buttons, or hero banners.
- **No AI-slop aesthetics:** Never use indigo/purple/pink neon accents, floating decorative blobs, `backdrop-filter: blur()` glass cards, or emoji-heavy headings.
- **No dark-mode marketing heroes:** Keep the entire experience cohesive in light mode.
- **No heavy shadows:** Stick to `1px` borders with subtle `rgba(15, 23, 42, 0.06)` hover elevation at most.
