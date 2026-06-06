# PicPak

Design exploration repo for the **PicPak** companion app — Desk Joy visual system, Paper artboards, CSS/TypeScript tokens, and an interactive Home mockup in the browser.

There is no production app in this repo yet. Use it to review specs, preview components, and prototype Home flows before implementation.

## Prerequisites

- **Node.js** 18+ and **npm** (for scripts, dev server, and design lint/build)
- **Python 3** (optional, for static file serving without live reload)
- **macOS** `open` command is used by some npm scripts; on Linux/Windows, open the linked paths in your browser manually

## Setup

```bash
git clone <repo-url>
cd PikPak
npm install
```

## Commands

| Command | What it does |
|---------|----------------|
| `npm run design:lint` | Lint [DESIGN.md](DESIGN.md) with `@google/design.md` |
| `npm run design:build` | Compile TypeScript tokens to `design-system/dist/` |
| `npm run design:preview` | Open the design-system component gallery |
| `npm run mockup` | Open the Home mockup HTML file directly |
| `npm run mockup:serve` | Dev server with **live reload** on port **3456** (recommended) |
| `npm run mockup:serve:static` | Static server only (no reload) |

### Design spec lint

```bash
npm run design:lint
```

Canonical product/design spec: [DESIGN.md](DESIGN.md). Update this first when locking tokens, screens, or copy.

### Build TypeScript tokens

```bash
npm run design:build
```

Output goes to `design-system/dist/`. Optional for browsing CSS; useful if you import tokens from TypeScript in another project.

### Design system preview

```bash
npm run design:preview
```

Opens [design-system/preview/index.html](design-system/preview/index.html) — color ramps, typography, buttons, chips, device vectors, Home chrome, upload flow specimens.

More detail: [design-system/README.md](design-system/README.md).

### Home mockup (interactive)

**Recommended** — dev server with live reload (mockup + design-system CSS):

```bash
npm run mockup:serve
```

Opens **http://localhost:3456/mockup/index.html** and refreshes when you edit files under `mockup/` or `design-system/css/`.

Static server without reload:

```bash
npm run mockup:serve:static
```

Or open the file directly (CSS may not load unless paths resolve):

```bash
npm run mockup
```

The mockup is a **390×844** phone shell with:

- **Hero** — draggable PicPak carousel, meta, upload/connect, pager
- **List** — synced devices card (toggle in the header)
- **Pair new** — pairing screen (via `+`, pager `+`, or swipe past last device)
- **Bottom nav** — Home · More

Below the phone, the **Synced PicPaks** editor lets you add/remove devices and set **name**, **connection status**, and **colourway** (red / white / teal). Changes rebuild the carousel and list live. **Restore defaults** resets the three-device setup from the Paper artboards.

Hide the editor: add `?dev=0` to the URL  
Example: `http://localhost:3456/mockup/index.html?dev=0`

## Repository layout

```
PikPak/
├── DESIGN.md              # Locked design spec (design.md + prose)
├── design-system/         # CSS tokens, components, TS tokens, preview gallery
│   ├── css/               # Link design-system/css/index.css in web apps
│   ├── tokens/            # TypeScript token modules
│   └── preview/           # Static component gallery
├── mockup/                # Home v2 browser mockup
│   ├── index.html
│   ├── home.css
│   └── home.js
├── Refs/                  # Reference screenshots (if present)
└── package.json
```

## Using the design system in code

**CSS** — link the entry stylesheet:

```html
<link rel="stylesheet" href="design-system/css/index.css" />
```

**TypeScript** — import from the package path in this repo:

```ts
import { colors, deviceDimensions, deviceSizes } from './design-system/index.js';
```

See [design-system/README.md](design-system/README.md) for component class names, device vector rules, and upload flow classes.

## Workflow

1. Lock changes in **DESIGN.md** and Paper artboards.
2. Mirror tokens in `design-system/tokens/` and `design-system/css/`.
3. Run `npm run design:lint`.
4. Update `design-system/preview/` and/or `mockup/` to validate in the browser.
5. `npm run design:build` when TS consumers need updated declarations.

## Paper references (Home v2)

| Screen | Artboard |
|--------|----------|
| Hero · connected | `Q8-0` |
| Hero · not connected | `1EG-0` |
| Hero · pair new | `1WU-0` |
| List | `Q9-0` |

Full screen list and upload flow IDs are documented in [DESIGN.md](DESIGN.md).
