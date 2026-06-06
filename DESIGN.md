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
  button:
    fontFamily: Instrument Sans
    fontSize: 16px
    fontWeight: 600
    lineHeight: 20px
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
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: 14px 28px
  button-primary-hover:
    backgroundColor: "{colors.primary-dark}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: 14px 28px
  button-secondary:
    backgroundColor: "{colors.neutral-100}"
    textColor: "{colors.on-surface}"
    typography: "{typography.button}"
    rounded: "{rounded.btn}"
    padding: 12px 24px
  button-destructive:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.button}"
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
  upload-thumb:
    backgroundColor: "{colors.neutral-400}"
    rounded: "{rounded.md}"
    aspectRatio: "92/68"
  upload-thumb-remove:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.sm}"
    width: 22px
    height: 22px
  upload-progress-bar:
    backgroundColor: "{colors.neutral-200}"
    rounded: "{rounded.pill}"
    height: 8px
  upload-progress-fill:
    backgroundColor: "{colors.primary}"
    rounded: "{rounded.pill}"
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

**Phase 1:** Design system — `DESIGN.md` + Paper strip `Design system v2 — locked` + **code** in [`design-system/`](design-system/) (CSS + TypeScript tokens). All eight review rounds locked.

**Web mockup:** [`mockup/index.html`](mockup/index.html) — Home v2 in browser (`npm run mockup`); dev bar switches connected / not connected / pair new / list.

**Phase 2 (in progress):** App screens in Paper — **Home — v2 · Hero (connected)** `Q8-0`, **Hero (not connected)** `1EG-0`, **Hero (pair new)** `1WU-0`, **Hero (offline)** `TU-0`, **List** `Q9-0`, **Info sheet** `N3-0`, **Pair new device · 10 options** `1H3-0`, **Upload — Photo grid** `2M0-0`, **Upload — Crop photo** `2M1-0`, **Upload — Progress** `2PS-0`, **Upload — Complete** `2R4-0`. v1 (`N2-0`) deprecated.

**Home — pair new (locked):** Option **03 · Three colourways** on `1H3-0` → full screen **`1WU-0`**. Red · white · teal minis with soft shadow, **Pair a PICPAK**, **Ensure your bluetooth is on**, **Pair new device** pill.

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
| 9 | App IA (2-tab) | 2-tab nav, Info sheet | **Locked** |
| 10 | Home device UX | Hero + List artboards | **In review** (v2) |
| 11 | Upload photo flow | Grid · crop · progress screens | **In review** |

When a round is **Locked**, only change it in a deliberate new round — not while passing through later steps.

**Brand personality (locked — round 1):** **Clean and joyful.** North star: **“Desk Joy.”** Tactile, friendly, premium-simple — never cold, cluttered, or gray IoT utility. Red is the heartbeat (logo, accents, primary CTAs). Warm off-white pages and white cards. Ink black for titles and active nav labels.

**Audience:** Kickstarter backers and gift recipients who want a cute photo object, not power users managing fleets of sensors.

**App structure (locked — round 9, phase 2):** Two tabs — **Home** (photos + connected device + glance stats) · **More** (account + settings). The former **Equipment** tab is removed; its data fields live on Home and in the **Info** sheet. Redesign is visual and tonal; flows and data fields stay.

**Home tab:** Device-first — **Hero** and **List** modes (segmented control). Profile avatar (top-right).

- **Hero mode (default):** Large `device-vector-*` in the device’s colourway (~220×220px). Resize by scaling padding/gap and flex screen — **chin/button/label scale per preset** (hero ~26×27px button; list mini ~9×9 at 56px — tuned in Paper, **clone `XU-0` / `VP-0`**, do not stretch clones). **Carousel:** centered active device + **~84px peek** of the next colourway on the right (e.g. white PicPak when red is active) inside an overflow-hidden strip — makes swipe obvious. Swipe through synced devices; **connected first**. **Pager:** device dots + **pair marker** (`8×8` grey **+**, same size/colour as inactive dots) always last — opens pair flow (`1WU-0`). **Pair shortcut:** `40×40` **+** button beside profile (top-right) — same destination. **View toggle** and **upload** are **icon-only** (no text labels). **Upload** icon: red when connected, greyed when not. **Profile:** circular avatar only (no red frame).
- **List mode:** Rows per synced device (mini vector + name + status pill + stats); **connected rows pinned to top**. Row meta: title → **Connected** (filled) or **Not connected** (`chip-soft` secondary pill) → one stats line (`body-sm`, `caption` color): **0 photos · 79% battery** when connected, **0 photos** when not (**W6**, locked). Tap row → Hero for that device. **Pair tile** always last: compact row (`44×44` blush square + red **+**, **Pair new PicPak**, **Add another device**, chevron) → pair flow.
- **Pair new (no devices):** Locked layout on `1WU-0` — three colourway minis, **Pair a PICPAK** headline, Bluetooth helper line, **Pair new device** CTA. No carousel, pager, swipe hint, or upload.
- **Photos:** Secondary below hero/list (phase 2 screens may crop; hero owns above-the-fold).
- **Info sheet** (`N3-0`): device name (Jakarta semibold) + `chip-soft` status + stats; **140×145** vector (sheet preset proportions, flex-built). **Disconnected:** device at **33% opacity** (matches hero carousel). Mono metadata (ID, HW/FW, serial, signal). **Refresh settings** row (`neutral-100`, chevron) → interval + door-open toggles. **Disconnect** text button (`primary`, not filled). No refresh-connection control.

**Deprecated:** Home v1 card-first layout (`N2-0`); add-device **+** on Home.

### Upload photo flow (round 11 — in review)

**Entry:** User taps **Upload** on connected Home (`Q8-0`). **OS photo picker is out of scope** for Paper; explorations start on the in-app screen immediately after photos are returned.

**Crop aspect ratio:** PicPak e-ink screen is **92:68** (landscape). Locked in [`design-system/tokens/device.ts`](design-system/tokens/device.ts) as `screenAspect: 92 / 68` (`photoCropAspect` alias). Hero device screen at ~220px width is ~190×144. **Crop UI must use this ratio** — not the 1:1 `photo-tile` grid on Home (square thumbs are library UI only).

**IA (locked direction for review):** **Grid first** — show all selected photos in a **2-column grid** (`grid-gap` 16px); **tap a thumb** to crop; **live preview** on the PicPak **screen** child updates as the crop window moves (`#C4BEB5` placeholder → photo fill). Modal chrome: **Cancel** · **Add photos** · **Done** (disabled until all cropped, or `Done · N` when ready). No bottom tab bar.

**Upload screens** (four-step):

| Screen | Artboard | Flow |
|--------|----------|------|
| **Photo grid** | `2M0-0` | After picker: **2-column grid** (`grid-gap` 16px); thumbs **92:68**; top-right **×** on every photo; tap → crop |
| **Crop photo** | `2M1-0` | PicPak live screen + **92:68** crop; **←** back to grid; **Done** when set |
| **Progress** | `2PS-0` | Full-screen **dither bloom** on device screen; carousel + batch progress bar |
| **Complete** | `2R4-0` | Batch done; dismiss to Home |

Grid chrome: **Cancel** · **Add photos** · **Done · N** (disabled until all cropped). Crop chrome: **←** back · title · **Done** (red).

**Progress screen** (`2PS-0`) — full-screen, no tab bar (`#FAF8F5`). Center: hero PicPak (`VP-0`) with **dither bloom** e-ink reveal on screen. Copy: **Uploading…**, **PicPak · Desk**, **Showing on your PicPak…**. Above footer: horizontal **photo carousel** — thumbs **92:68** (72×53); **on device** (check), **uploading** (red ring), **queued** (`neutral-300`). Footer: **Processed** + **`N of M`** + red **progress bar** on `neutral-200` track. Helper: *E-ink refresh takes a few seconds per photo*.

**Complete screen** (`2R4-0`) — full-screen celebration (`red-50` / `#FDF3F2` page). **All set!** (Jakarta display) + *Your photos are on PicPak · Desk*. PicPak screen shows **finished** e-ink photo (muted contrast, no dither). Carousel: all thumbs **92:68** with check. Footer: **6 of 6**, progress bar **100%**. Primary pill **Back to Home** (`button-primary`).

**Not in scope:** Swift/UIKit crop implementation, Lottie, OS picker, multi-device upload picker.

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
| **Body & UI** | Instrument Sans | `body-md`, `body-sm`, `label-caps`, nav |
| **Buttons & text CTAs** | Instrument Sans semibold 16/20 | `button` — `.picpak-btn`, upload bar actions, disconnect links |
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

**Code implementation:** [`design-system/README.md`](design-system/README.md) — `css/index.css` for styles, `tokens/` for TypeScript, `preview/index.html` for a live gallery. Keep `DESIGN.md` and code tokens in sync when tokens change.

### Navigation

**Locked — round 6 (option B).** Canonical layout: **your adjusted strip on Paper.**

White bar (`nav-tab-bar`) on `surface`, **no border** (no top edge). Top radius 24px, 8px internal padding — reads by contrast only. **Two equal columns** (Home · More). Former three-tab layout (Home · Equipment · More) is deprecated.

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

`photo-tile`: 16px radius; preview fill `neutral-400` / muted e-ink; **Polaroid chin** ~14px bottom bar (`border`); index badge 22×22 white tile, 8px radius, top-left 8px inset. Grid: 2 columns, `grid-gap` 16px. **Home library only (1:1).**

`upload-thumb` / `.picpak-upload-thumb`: **92:68** landscape; 16px radius; **×** remove badge top-right on every selected photo (`upload-thumb-remove`). Code: `design-system/tokens/upload.ts`, `.picpak-upload-grid`.

`upload-carousel-thumb`: fixed **72×53** on progress/complete; states **queued** · **uploading** (red ring) · **on-device** (check).

`upload-progress-bar` + fill: track `neutral-200`, fill `primary`; label **Processed** + **`N of M`**.

### List row (on strip)

`list-row`: white, 20px padding, 16px radius, **no outer border**. Instrument `body-md` + chevron. Destructive variant: `button-destructive` copy colour on same row pattern. Optional: group rows in one white card with **internal** dividers only.

### Device (design system — on strip)

**Locked — round 7.**

**Source frames (Paper):** `PICPAK - Red` (`GX-0`), `PICPAK - White` (`H2-0`), `PICPAK - Teal` (`H7-0`). Clone into layouts; do not redraw per screen.

Three colourways (`device-vector-*`). Used in device cards, picker sheet, and hero.

**Layout (absolute insets — required for resize in Paper):**

- **Body:** `106×110` base, radius 3px, `position: relative`.
- **Screen** (`device-vector-screen`): `position: absolute`; `left/top/right: 7px`; `bottom: 24px`; fill `#C4BEB5` (`neutral-400`) — **inset box grows** when the artboard frame is resized; photos / e-ink previews slot here later.
- **Button (base):** `18×18px` at **106px** width; **scales per preset** — list **~9×9** at 56px (`XU-0` on Home — v2 · List), hero **~26×27** at 220px (`VP-0` on Home — v2 · Hero). Do not assume 18px at every size.
- **PICPAK label:** scales with preset (7px base, ~10px list, ~12px hero).

**Resize:** Build with **flex column** (padding + gap + flex screen + chin row), or clone tuned masters. Do **not** `transform: scale` the group — that stretches the logo and button. Canonical list mini vectors: **`XU-0` (red), `XZ-0` (white), `Y4-0` (teal)** on `Q9-0`. See **Device vectors — scale test** for 106 / 56 / 140 / 220px specimens.

| Colourway | Body | Button | Label |
|-----------|------|--------|-------|
| Red | `red-500` | `red-700` | `neutral-50` |
| White | `neutral-50` | `neutral-200` | `red-500` |
| Teal | `teal-500` | `neutral-0` | `neutral-0` |

### App mapping (reference — phase 2 screens, not on strip)

| UI area | Tokens |
|---------|--------|
| Home hero | `device-vector-*` ~220×220px (tuned chin/button; clone `VP-0`) |
| Home list | Grouped rows; connected pinned top; mini vector ~56×58px (clone `XU-0` / `XZ-0` / `Y4-0`) |
| Home view toggle | Icon-only Hero (device) · List (lines) in `neutral-100` track |
| Home upload | Icon-only 48px circle; disabled = `neutral-100` + `neutral-300` icon |
| Home profile | 40px circle avatar on `neutral-200` — no red frame |
| Home upload | Upload affordance; disabled = `neutral-300` / `neutral-100` when not connected |
| Home mode switch | Hero · List segment on `neutral-100` / `surface` |
| Home profile | `avatar-guest` — top-right |
| Home photos (secondary) | `photo-tile` grid below fold (1:1 — not upload aspect) |
| Upload grid | `picpak-upload-grid` · `picpak-upload-thumb` **92:68** · `×` remove · `2M0-0` |
| Upload crop | `picpak-upload-crop` · live device screen · `2M1-0` |
| Upload progress | `picpak-upload-hero` · `picpak-upload-carousel` (72×53) · `picpak-upload-progress` · `2PS-0` |
| Upload complete | `picpak-upload-screen--complete` (`red-50`) · `button-primary` · `2R4-0` |
| Info sheet | Name + `chip-*` + `device-vector-*` ~140×145px; refresh settings row; disconnect text CTA |
| More rows | `list-row`, `button-destructive` |
| Picker sheet | `sheet-device-picker` |
| Login | `button-primary` |

### Buttons

**Locked — round 5.** Type: **`typography.button`** — Instrument Sans **semibold**, 16px / 20px line (Paper `1XK-0`). CSS: `.picpak-btn`, `.picpak-text-button`.

- **Primary:** Red pill — `button-primary` · `.picpak-btn--primary`
- **Compact primary:** Hero **Connect** — 14/18 semibold, `10×16` padding, 48px tall (Paper `1H1-0` · `1H2-0`) · `.picpak-btn--compact`
- **Secondary:** `neutral-100` fill, 12px corners, no border — `button-secondary` · `.picpak-btn--secondary`
- **Destructive:** Red text on white — `button-destructive` · `.picpak-btn--destructive`
- **Hero icons (Q8-0 / W8-0):** Upload `.picpak-btn--icon.picpak-btn--primary` · Info `.picpak-btn--icon-neutral` · disabled upload `.picpak-btn--disabled`

## Do's and Don'ts

**Locked — round 8.**

**Do**

- Use warm `neutral` page backgrounds; white cards read by **contrast**, not outlines.
- Show photo order badges and e-ink-style previews on Home.
- Keep UI on red + neutral ramps; **product-teal** only for hardware colourways.
- Use **accent-emphasis** (Jakarta + red) for at most one emotional phrase per screen.
- Keep all existing data fields; two-tab order is **Home · More**.
- Group More-style rows in one white card with **internal** dividers when needed.

**Don't**

- Ring every white surface with a 1px border — reads AI-generated.
- Put a stroke on the nav bar, cards, chips, list rows, or secondary buttons.
- Use `product-teal` for nav, CTAs, chips, or connection status.
- Introduce amber, forest, or orange “IoT” status colors.
- Set body copy or IDs in Plus Jakarta.
- Add heavy shadows (flat gallery UI).
- Hide battery and photo quota entirely — show glance stats on Home and full detail in Info sheet.
