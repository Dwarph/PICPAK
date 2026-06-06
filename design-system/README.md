# PicPak design system (code)

Canonical implementation of [DESIGN.md](../DESIGN.md) for app development. Paper artboards are visual reference; **this folder is the source for engineering**.

## Structure

```
design-system/
├── tokens/           # TypeScript tokens (colors, type, spacing, device math)
├── css/              # CSS custom properties + component classes
├── preview/          # Static gallery (open in browser)
├── index.ts          # Public TS exports
└── README.md
```

## Quick start

### Web / CSS

```html
<link rel="stylesheet" href="design-system/css/index.css" />
```

```html
<body class="picpak-page">
  <button class="picpak-btn picpak-btn--primary">Login</button>
  <span class="picpak-chip picpak-chip--filled">Connected</span>
</body>
```

### TypeScript

```ts
import { colors, deviceDimensions, deviceSizes } from './design-system/index.js';

const hero = deviceDimensions(deviceSizes.hero);
// { width: 220, height: 207, padding: 15, ... }
```

Build declarations (optional):

```bash
npm run design:build
```

### Preview gallery

```bash
npm run design:preview
```

Opens `design-system/preview/index.html` — ramps, type, components, device sizes, Home chrome, **upload flow** (grid · progress · complete).

### App mockup (Home)

```bash
npm run mockup
# or: npm run mockup:serve  → http://localhost:3456/mockup/index.html (live reload)
```

Opens [`mockup/index.html`](../mockup/index.html) — full **390×844** Home shell: Hero connected / not connected, List, Pair new, bottom nav. Dev bar switches states; Hero/List toggle works. Paper refs: `Q8-0`, `Q9-0`, `1EG-0`, `1WU-0`.

## Tokens

| Layer | Files | Use |
|-------|--------|-----|
| **CSS variables** | `css/tokens.css` | `var(--picpak-primary)`, `var(--picpak-text-button-*)`, etc. |
| **TypeScript** | `tokens/*.ts` | React Native, Flutter bridges, runtime |
| **Components** | `css/components.css` | BEM-style `.picpak-*` classes |
| **Device** | `css/device.css`, `tokens/device.ts` | Hardware vector with correct resize rules |

## Device vector rules

Do **not** `transform: scale()` the whole device — it stretches the chin button and PICPAK label.

- Base frame: **106×110px**, padding **7px**, gap **9px**
- **Tuned controls:** list **9×9** button @ 56px; base **18×18** @ 106px; hero **26×27** @ 220px (see `deviceTunedControls` in `tokens/device.ts`)
- **List / pair mini (56×58):** `data-size="56"` — **3px** radius, **7px/10px** label, soft shadow (`--picpak-shadow-device-mini`); white uses drop shadow only (no inset stroke). Trio layout: `.picpak-device-minis` + `.picpak-device-minis__item` (Paper `XU-0` / `1XP-0`)
- Screen keeps **92:68** aspect as the frame grows
- Colourways: `.picpak-device--red | --white | --teal`
- Sizes: `data-size="106" | "56" | "140" | "220"`

Use `deviceDimensions(width)` in TS for custom sizes.

## Upload flow (code)

Four screens — Paper `2M0-0` · `2M1-0` · `2PS-0` · `2R4-0`. See [DESIGN.md](../DESIGN.md) — Upload photo flow.

| Screen | Classes / tokens |
|--------|------------------|
| Photo grid | `.picpak-upload-grid`, `.picpak-upload-thumb` (92:68), `.picpak-upload-thumb__remove` (×) |
| Crop | `.picpak-upload-crop`, `.picpak-upload-crop__window`, `deviceSizes` preview |
| Progress | `.picpak-upload-hero`, `.picpak-upload-carousel`, `.picpak-upload-progress` |
| Complete | `.picpak-upload-screen--complete`, `uploadPageBackground.complete` |

```ts
import { uploadCopy, uploadThumbDimensions, uploadProgressRatio } from './design-system/index.js';

uploadThumbDimensions(72); // { width: 72, height: 53 }
uploadCopy.progressCount(2, 6); // "2 of 6"
```

**Do not** use `.picpak-photo-tile` for upload — that is 1:1 with Polaroid chin for Home library only.

## Sync with DESIGN.md

1. Update [DESIGN.md](../DESIGN.md) (design.md format + prose).
2. Mirror changes in `tokens/*.ts` and `css/tokens.css`.
3. Adjust `css/components.css` if component specs change.
4. Run `npm run design:lint` on DESIGN.md.
5. Refresh `preview/index.html` if new patterns were added.

## Brand rules (summary)

- **Desk Joy** — warm, flat, no outlines on cards
- **UI:** red + off-white + white + black only
- **Teal:** hardware colourway only — never nav, CTAs, or status chips
- **Type:** Plus Jakarta (titles), Instrument Sans (UI), SF Mono (IDs)
- **Buttons:** Instrument semibold — default **16/20** (`.picpak-btn`) · compact **14/18** (`.picpak-btn--compact`, Paper `1H2-0`)
- **Nav:** 2 tabs — Home · More; red dot **below** active label
