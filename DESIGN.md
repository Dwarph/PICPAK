---
version: alpha
name: PicPak
description: Visual identity for the PicPak companion app — joyful, Polaroid-shaped hardware brought to a warm red-and-white mobile UI.
colors:
  primary: "{colors.red-500}"
  primary-dark: "{colors.red-600}"
  on-primary: "#FFFFFF"
  ink: "#1A1A1A"
  surface: "{colors.neutral-0}"
  on-surface: "#1A1A1A"
  neutral: "{colors.neutral-50}"
  border: "{colors.neutral-200}"
  border-hairline: "{colors.neutral-100}"
  red-50: "#FDF3F2"
  red-100: "#F9D9D6"
  red-200: "#F2B5AF"
  red-300: "#E8877E"
  red-400: "#D85A4E"
  red-500: "#D03E32"
  red-600: "#B83228"
  red-700: "#962820"
  red-800: "#741E18"
  red-900: "#521410"
  neutral-0: "#FFFFFF"
  neutral-50: "#FAF8F5"
  neutral-100: "#F3F0EB"
  neutral-200: "#E8E4DF"
  neutral-300: "#D9D4CD"
  neutral-400: "#C4BEB5"
  neutral-500: "#A8A196"
  neutral-600: "#8A837A"
  neutral-700: "#6B655E"
  neutral-800: "#4D4843"
  neutral-900: "#2E2B28"
  product-teal: "{colors.teal-500}"
  on-product-teal: "#FFFFFF"
  teal-50: "#E8F7FB"
  teal-100: "#C5EBF4"
  teal-200: "#8FD6E8"
  teal-300: "#52BDD6"
  teal-400: "#1BA5C4"
  teal-500: "#038FB4"
  teal-600: "#027A9C"
  teal-700: "#026484"
  teal-800: "#014F6C"
  teal-900: "#013A54"
typography:
  display:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.25
  body-md:
    fontFamily: Instrument Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  body-sm:
    fontFamily: Instrument Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
  label-caps:
    fontFamily: Instrument Sans
    fontSize: 11px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: 0.08em
  accent-emphasis:
    fontFamily: Plus Jakarta Sans
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.2
  mono-sm:
    fontFamily: "SF Mono"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.4
rounded:
  sm: 8px
  md: 16px
  lg: 24px
  xl: 24px
  pill: 9999px
  btn: 12px
  polaroid: 4px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  screen: 16px
  card: 24px
  card-hero: 32px
  stack-gap: 20px
  grid-gap: 16px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.pill}"
    padding: 14px 28px
  button-primary-hover:
    backgroundColor: "{colors.primary-dark}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.pill}"
    padding: 14px 28px
  button-secondary:
    backgroundColor: "{colors.neutral-100}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.btn}"
    padding: 12px 24px
  button-destructive:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: 12px 16px
  nav-tab-bar:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.xl}"
    padding: 8px
    height: 56px
  nav-tab-active:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    padding: 8px 4px
  nav-tab-inactive:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    padding: 8px 4px
  nav-tab-indicator:
    backgroundColor: "{colors.primary}"
    rounded: "{rounded.pill}"
    width: 6px
    height: 6px
  nav-tab-spacer:
    width: 6px
    height: 6px
  card-device:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.headline-md}"
    rounded: "{rounded.lg}"
    padding: 32px
  card-connected-header:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: 24px
  chip-filled:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.md}"
    padding: 6px 10px
  chip-outline:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.md}"
    padding: 6px 10px
  chip-soft:
    backgroundColor: "{colors.neutral-100}"
    textColor: "{colors.ink}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.md}"
    padding: 6px 10px
  photo-tile:
    backgroundColor: "{colors.border}"
    rounded: "{rounded.md}"
    padding: 0px
  list-row:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: 20px
  sheet-device-picker:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.xl}"
    padding: 24px
  device-vector-red:
    backgroundColor: "{colors.red-500}"
    rounded: 3px
    width: 106px
    height: 110px
  device-vector-white:
    backgroundColor: "{colors.neutral-50}"
    rounded: 3px
    width: 106px
    height: 110px
  device-vector-teal:
    backgroundColor: "{colors.teal-500}"
    rounded: 3px
    width: 106px
    height: 110px
  device-vector-screen:
    backgroundColor: "{colors.neutral-400}"
    rounded: 1px
  avatar-guest:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
    width: 48px
    height: 56px
  page-background:
    backgroundColor: "{colors.neutral}"
  text-secondary:
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
  text-accent-emphasis:
    textColor: "{colors.primary}"
    typography: "{typography.accent-emphasis}"
---

## Overview

PicPak is a pocket Polaroid-shaped color e-ink display for desk or fridge — cycling through photos you upload. The companion app should feel like the **physical product and marketing site**: warm, confident, and quietly joyful — not a gray IoT utility panel.

**Phase 1:** Design system — `DESIGN.md` + Paper strip `Design system v2 — locked`. All eight review rounds locked. No full app screens until you sign off the strip.

## Design system review (your order)

Each round: **discuss → you decide → I update `DESIGN.md` if needed → one Paper update for that section only.**

| # | Round | Paper strip section | Status |
|---|--------|---------------------|--------|
| 1 | Brand & personality | Header (`Desk Joy`, tone) | **Locked** |
| 2 | Color palette | Core palette + ramps artboard | **Locked** |
| 3 | Typography | Jakarta + Instrument specimens | **Locked** |
| 4 | Spacing & radius | Spacing locked (05 + 08) | **Locked** |
| 5 | Buttons & CTAs | Buttons row | **Locked** |
| 6 | Navigation | Nav · B | **Locked** (strip matches your Paper adjustment) |
| 7 | Cards, chips, photo tile, device | Components + Device frames | **Locked** |
| 8 | Do's & don'ts | Strip footer | **Locked** |

When a round is **Locked**, only change it in a deliberate new round — not while passing through later steps.

**Brand personality (locked — round 1):** **Clean and joyful.** North star: **“Desk Joy.”** Tactile, friendly, premium-simple — never cold, cluttered, or gray IoT utility. Red is the heartbeat (logo, accents, primary CTAs). Warm off-white pages and white cards. Ink black for titles and active nav labels.

**Audience:** Kickstarter backers and gift recipients who want a cute photo object, not power users managing fleets of sensors.

**App structure (preserve hierarchy):** Three tabs — **Home** (photos + connected device), **Equipment** (device health + pairing), **More** (account + settings). Redesign is visual and tonal; flows and data fields stay.

## Colors

**Locked — round 2.**

**UI palette** — red, off-white, white, black for app chrome and CTAs. **Product teal** (`#038FB4`) is a separate ramp for PicPak hardware colourways — use sparingly, never for status chips or primary buttons.

### Semantic aliases (map to ramps)

| Token | Ramp step | Use |
|-------|-----------|-----|
| **primary** | `red-500` | PicPak red — brand, CTAs, nav dot, accent word, filled chips, avatar |
| **primary-dark** | `red-600` | Primary button pressed/hover |
| **neutral** | `neutral-50` | Page background (warm off-white) |
| **surface** | `neutral-0` | Cards, nav bar, sheets |
| **ink** | — | All text, outlines, badges (black `#1A1A1A`) |
| **on-primary** | — | Text on red (white) |
| **border** | `neutral-200` | Rare: same-surface dividers, nav top edge only — not card outlines |
| **border-hairline** | `neutral-100` | Internal row dividers inside a white group (optional) |
| **product-teal** | `teal-500` | PicPak product colourway — device renders, picker swatches, marketing hardware accents |
| **on-product-teal** | — | Text/icons on teal (white) |

### Red ramp (`red-50` → `red-900`)

Warm PicPak red anchored at **500** = brand red. Lighter steps are blush tints for subtle backgrounds and highlights; darker steps for pressed states, borders on red, and rare emphasis — not for body text.

| Step | Hex | Typical use |
|------|-----|-------------|
| **50** | `#FDF3F2` | Tinted page wash, error/info background |
| **100** | `#F9D9D6` | Soft highlight behind accent copy |
| **200** | `#F2B5AF` | Disabled primary, light borders on red UI |
| **300** | `#E8877E` | Secondary red accents, chart fills |
| **400** | `#D85A4E` | Hover on dark red, links on white |
| **500** | `#D03E32` | **Brand red** — primary CTAs, nav dot, chips |
| **600** | `#B83228` | Pressed primary, filled control active |
| **700** | `#962820` | Deep accent, red-on-red borders |
| **800** | `#741E18` | Rare dark chrome on red marketing |
| **900** | `#521410` | Deepest red (sparingly) |

### Off-white ramp (`neutral-0` → `neutral-900`)

Warm cream-gray anchored at **50** = page background. **0** is pure white for cards; steps **100–300** are surfaces, borders, and dividers; **400+** are muted text and disabled UI — still warm, never cool gray.

| Step | Hex | Typical use |
|------|-----|-------------|
| **0** | `#FFFFFF` | Cards, nav bar, sheets (`surface`) |
| **50** | `#FAF8F5` | **Page background** (`neutral`) |
| **100** | `#F3F0EB` | Inset wells, `chip-soft`, secondary panels |
| **200** | `#E8E4DF` | **Borders**, hairlines (`border`) |
| **300** | `#D9D4CD` | Stronger dividers, input outlines |
| **400** | `#C4BEB5` | Placeholder icons, empty states |
| **500** | `#A8A196` | Secondary / caption text |
| **600** | `#8A837A` | Tertiary labels, metadata |
| **700** | `#6B655E` | Disabled control labels |
| **800** | `#4D4843` | Rare dark UI chrome (not body copy) |
| **900** | `#2E2B28` | Deepest warm gray (sparingly; prefer `ink` for text) |

### Product teal ramp (`teal-50` → `teal-900`)

PicPak hardware colourway anchored at **500** = `#038FB4`. **Not** for app UI chrome, nav, CTAs, or status semantics — only where the physical product colour appears (device card hero tint, colourway picker, packaging illustrations, rare accent beside red).

| Step | Hex | Typical use |
|------|-----|-------------|
| **50** | `#E8F7FB` | Light wash behind device render |
| **100** | `#C5EBF4` | Soft panel behind teal hardware photo |
| **200** | `#8FD6E8` | Disabled / subtle teal UI chrome on device screens |
| **300** | `#52BDD6` | Secondary hardware accents |
| **400** | `#1BA5C4` | Hover on teal controls (device flows only) |
| **500** | `#038FB4` | **Product teal** — colourway swatch, device body |
| **600** | `#027A9C` | Pressed teal control on device screens |
| **700** | `#026484` | Deep hardware shadow / bezel |
| **800** | `#014F6C` | Dark teal chrome (sparingly) |
| **900** | `#013A54` | Deepest teal (sparingly) |

**Chips and status (monochrome):** `chip-filled` (red-500), `chip-outline` (neutral-0 + ink), `chip-soft` (neutral-100 + ink). State meaning comes from **label copy**, not chip color — e.g. “Not connected” on outline or soft, not orange/green.

## Typography

**Locked — round 3.**

| Role | Family | Tokens |
|------|--------|--------|
| **Titles** | Plus Jakarta Sans | `display`, `headline-lg`, `headline-md` |
| **Body & UI** | Instrument Sans | `body-md`, `body-sm`, `label-caps`, buttons, nav |
| **Accent** | Plus Jakarta Sans semibold + `primary` | `accent-emphasis` — one short phrase per screen max |
| **Technical** | SF Mono | `mono-sm` — IDs, firmware, signal |

**Pairing rationale:** Jakarta carries personality and hierarchy; Instrument keeps the UI quiet so red accents and photos stay focal. No script fonts.

## Layout

**Locked — round 4** — blend of spacing study **05 Soft pillow** + **08 Bold blocks**.

Mobile-first (390px logical width). **4px base, 8px rhythm.**

- **Screen gutter:** 16px (`spacing.screen`).
- **Card padding:** 24px standard (`spacing.card`); **32px** on device hero (`spacing.card-hero`) — bold but not cramped.
- **Inside cards:** 20px vertical rhythm between blocks (`spacing.stack-gap`).
- **Photo grid:** 2 columns, 16px gap (`spacing.grid-gap`).
- **Polaroid photo frames:** Slightly taller bottom padding on tile (hardware metaphor).
- **Safe areas:** Respect iOS home indicator; bottom nav fixed with 8px internal padding.
- **Equipment:** Device hero card full width; floating add control below card center.

## Elevation & Depth

**Outlines (revised):** Flat, gallery-like UI. Hierarchy through **surface contrast** (white on `neutral-50`) and spacing — **not** a 1px stroke on every card, row, and chip. That pattern reads AI-generated.

| Use stroke? | Element | Instead |
|-------------|---------|---------|
| **No** | Cards, list rows, connected header, device card, photo tile outer edge | White fill + page contrast; 16–24px radius |
| **No** | Outline chips | White fill only, or `chip-soft` (neutral-100) — no ring |
| **No** | Secondary button | White or neutral-100 fill — no box border |
| **No** | Nav bar | White bar on cream — no stroke |
| **Yes (internal)** | Stacked list inside one card | 1px `neutral-100` between rows only, not around the group |

No drop shadows. Bottom sheet: large top radius only.

## Shapes

**Locked — round 4** — blend of **05 Soft pillow** + **08 Bold blocks**.

- **Large cards / sheets:** 24px (`rounded.lg`) — soft, pillowy (from 05).
- **Lists, photos, chips, avatar:** 16px (`rounded.md`) — structured blocks (from 08).
- **Primary CTA:** Full pill (`rounded.pill`) — from 05.
- **Secondary CTA:** 12px (`rounded.btn`) — from 08.
- **Photo tiles:** 16px radius; optional Polaroid chin padding on inner image.
- **Nav bar:** White bar, top radius 24px, **no border**; active tab = ink label + `nav-tab-indicator` red dot **below** label (6px).
- **Chips:** 16px radius — red, white, or off-white fills only.

## Components

Paper artboard: **`Design system v2 — locked`** — one vertical strip (+ colour ramps on a separate artboard). Not app screens.

### Navigation

**Locked — round 6 (option B).** Canonical layout: **your adjusted strip on Paper.**

White bar (`nav-tab-bar`) on `surface`, **no border** (no top edge). Top radius 24px, 8px internal padding — reads by contrast only. Three equal columns.

**Tab structure (each column):** flex column, centered — **label on top**, **6px slot below**.

| State | Label | Below label |
|-------|--------|-------------|
| **Active** | Instrument `body-md`, **semibold**, `ink` | **Red dot** 6×6px (`nav-tab-indicator`) |
| **Inactive** | Instrument `body-md`, regular, `ink` (may use lower opacity) | **Empty 6px spacer** (same height as dot — keeps all labels on one horizontal line) |

**Do not** place the dot above the label. **Do not** offset inactive labels vertically — inactive tabs still reserve the 6px row under the text.

No black bar, no white pill on active tab.

### Chips

**Locked — round 7.**


- **Filled** (`chip-filled`): red-500 + white caps — connected / positive actions only.
- **Outline** (`chip-outline`): white fill + ink, **no stroke** — “Not connected” (reads by label, not a ring).
- **Soft** (`chip-soft`): neutral-100 + ink — secondary status without colour semantics.

### Connected header (on strip)

`card-connected-header`: white card 24px padding, 24px radius, **no outer border**. Instrument `body-md` + Jakarta semibold device name; disconnect = Instrument semibold `primary` (text button, not filled).

### Photo tile (on strip)

`photo-tile`: 16px radius; preview fill `neutral-400` / muted e-ink; **Polaroid chin** ~14px bottom bar (`border`); index badge 22×22 white tile, 8px radius, top-left 8px inset. Grid: 2 columns, `grid-gap` 16px.

### List row (on strip)

`list-row`: white, 20px padding, 16px radius, **no outer border**. Instrument `body-md` + chevron. Destructive variant: `button-destructive` copy colour on same row pattern. Optional: group rows in one white card with **internal** dividers only.

### Device (design system — on strip)

**Locked — round 7.**

**Source frames (Paper):** `PICPAK - Red` (`GX-0`), `PICPAK - White` (`H2-0`), `PICPAK - Teal` (`H7-0`). Clone into layouts; do not redraw per screen.

Three colourways (`device-vector-*`). Used in device cards, picker sheet, and hero.

**Layout (absolute insets — required for resize in Paper):**

- **Body:** `106×110` base, radius 3px, `position: relative`.
- **Screen** (`device-vector-screen`): `position: absolute`; `left/top/right: 7px`; `bottom: 24px`; fill `#C4BEB5` (`neutral-400`) — **inset box grows** when the artboard frame is resized; photos / e-ink previews slot here later.
- **Button:** `18×18px`, `position: absolute`, `left/bottom: 7px` — fixed size, does not stretch.
- **PICPAK label:** `font-size: 7px`, Jakarta bold, `position: absolute`, `right: 7px`, `bottom: 9px` — fixed size, does not stretch.

**Resize:** Drag the artboard frame corner (or set `width` / `height` together, ~**106:110** aspect). Do not scale-transform the group — that stretches the logo and button. Use Paper clones (`x-paper-clone`) at target pixel size. See **Device vectors — scale test** for 106 / 160 / 220px specimens.

| Colourway | Body | Button | Label |
|-----------|------|--------|-------|
| Red | `red-500` | `red-700` | `neutral-50` |
| White | `neutral-50` | `neutral-200` | `red-500` |
| Teal | `teal-500` | `neutral-0` | `neutral-0` |

### App mapping (reference — phase 2 screens, not on strip)

| UI area | Tokens |
|---------|--------|
| Home header | `card-connected-header` |
| Home grid | `photo-tile` × N |
| Equipment hero | `card-device` + `device-vector-*` ~140–220px |
| Equipment chips | `chip-*` |
| More rows | `list-row`, `button-destructive` |
| Picker sheet | `sheet-device-picker` |
| Login | `button-primary` |

### Buttons

**Locked — round 5.**

- **Primary:** Red pill — `button-primary`.
- **Secondary:** `neutral-100` fill, 12px corners, no border — `button-secondary` (08). Primary stays pill (05).
- **Destructive:** Red text on white — `button-destructive`.

## Do's and Don'ts

**Locked — round 8.**

**Do**

- Use warm `neutral` page backgrounds; white cards read by **contrast**, not outlines.
- Show photo order badges and e-ink-style previews on Home.
- Keep UI on red + neutral ramps; **product-teal** only for hardware colourways.
- Use **accent-emphasis** (Jakarta + red) for at most one emotional phrase per screen.
- Keep all existing data fields and tab order.
- Group More-style rows in one white card with **internal** dividers when needed.

**Don't**

- Ring every white surface with a 1px border — reads AI-generated.
- Put a stroke on the nav bar, cards, chips, list rows, or secondary buttons.
- Use `product-teal` for nav, CTAs, chips, or connection status.
- Introduce amber, forest, or orange “IoT” status colors.
- Set body copy or IDs in Plus Jakarta.
- Add heavy shadows (flat gallery UI).
- Hide battery and photo quota on Equipment.
