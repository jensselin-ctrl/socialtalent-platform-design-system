# CLAUDE.md — SocialTalent Platform Design System

## Project Overview

This is the **SocialTalent Platform Design System** — a React + Vite project that codifies all visual standards (colors, typography, icons, gradients) for the SocialTalent product. It is the single source of truth for design tokens and UI building blocks.

---

## Tech Stack

| Layer | Tool |
|---|---|
| Framework | React 19.2.0 |
| Build Tool | Vite 7.3.1 |
| Styling | Tailwind CSS 3.4.19 |
| CSS Processing | PostCSS + Autoprefixer |
| Linting | ESLint 9 (flat config) |
| Module System | ES Modules (`"type": "module"`) |
| Package Manager | npm |
| SVG imports | vite-plugin-svgr (SVGs imported as React components via `?react`) |

---

## Commands

```bash
npm run dev        # Start dev server with HMR
npm run build      # Production build (outputs to dist/)
npm run preview    # Preview production build locally
npm run lint       # Run ESLint
```

---

## Project Structure

```
src/
├── main.jsx              # React entry point (StrictMode)
├── App.jsx               # Root component / design token showcase
├── index.css             # @tailwind directives + @font-face declarations
├── App.css               # App-level styles
├── components/
│   ├── index.js          # Barrel export for all components
│   ├── Button.jsx        # Button component
│   └── RoundFilledButton.jsx  # Round media-control button
├── Icons/
│   ├── index.jsx         # Icon library — all icons exported here
│   └── svg/              # Raw SVG files (import via ?react, not directly)
├── Fonts/
│   ├── TT_Hoves_Pro_Regular.woff2
│   ├── TT_Hoves_Pro_Medium.woff2
│   └── TT_Hoves_Pro_DemiBold.woff2
└── assets/
```

---

## Design Tokens (Tailwind)

All design tokens live in `tailwind.config.js`. Always use these tokens — never hardcode hex values or raw pixel sizes.

### Colors

| Token | Value | Usage |
|---|---|---|
| `emerald` | `#147D5C` | Primary brand, CTAs |
| `ocean` | `#02271F` | Dark backgrounds, deep accents |
| `black` | `#1D1D1B` | Default text |
| `white` | `#FFFFFF` | Backgrounds |
| `leaf` | `#00A75D` | Accent |
| `lime` | `#97F881` | Highlight accent |
| `warning` | `#E1931D` | Warning states |
| `stop` | `#D91919` | Error/danger states |
| `link` | `#0038FF` | Links |
| `overlay` | `rgba(29,29,27,0.35)` | Modal overlays |

**Gray scale:** `black-75`, `black-50`, `black-25`, `black-10`, `black-5`

**Complementary palette:** `pastel`, `frost`, `moss`, `forest`, `pistache`, `pear`

**Gradients:** `gradient-1` through `gradient-8` (all 135deg, emerald-based), `overlay-gradient`

### Typography

Font family: **TT Hoves Pro** (custom, loaded via `@font-face` in `index.css`)

| Token | Size | Weight |
|---|---|---|
| `h1` | 64px | demibold (600) |
| `h2` | 40px | demibold (600) |
| `h3` | 24px | demibold (600) |
| `h4` | 18px | demibold (600) |
| `accent` / `semi` / `body` | 16px | varies |
| `sm-strong` / `sm` | 14px | varies |
| `xs-strong` / `xs-semi` / `xs` | 12px | varies |
| `xxs-strong` / `xxs-semi` / `xxs` | 10px | varies |

**Font weight tokens:** `regular` (400), `medium` (500), `demibold` (600), `bold` (700)

Usage example:
```jsx
<h1 className="text-h1 font-demibold text-emerald">Heading</h1>
<p className="text-body font-regular text-black">Body copy</p>
```

---

## Icon System

All icons are in `src/Icons/index.jsx`. Import from there — never import SVGs directly in product code.

### Usage

```jsx
import { ArrowRightIcon, HomeIcon, CheckIcon } from './Icons'

<ArrowRightIcon />                          // Default: size=24, color=currentColor
<ArrowRightIcon size={16} color="#147D5C" />
<ArrowRightIcon size={32} className="opacity-50" />
```

### Icon API (all icons share this interface)

| Prop | Type | Default |
|---|---|---|
| `size` | number | `24` |
| `color` | string | `"currentColor"` |
| `className` | string | `""` |

All icons render with `aria-hidden="true"` — pair with visible text or an `aria-label` on the parent for accessibility.

### How the icon system works internally

- SVGs live in `src/Icons/svg/` and are imported as React components via `?react` (vite-plugin-svgr): `import MySvg from './svg/name.svg?react'`
- The `wrap()` function in `index.jsx` turns a raw SVG component into a sized, colourable icon. It applies `[&_path]:fill-current [&_circle]:fill-current [&_rect]:fill-current [&_polygon]:fill-current [&_ellipse]:fill-current` so all SVG shapes inherit `currentColor` and respond to `text-{color}` or the `color` prop.
- **Do NOT use `wrap()` for filled icons that need two-tone theming** (e.g. `RoundFilledButton`). Import the raw `?react` SVG directly in the component instead — see the Filled Icons section below.

### Special Icons

- `LogoHorizontal` / `LogoTextUnder` — accept `width` prop instead of `size`
- `BetaIcon` — inline badge component, no size/color props

### Filled (self-contained) SVG icons

The media-control filled icons (`pause-filled`, `play-filled`, `rec-filled`, `slide-left`, `slide-right`) are **self-contained**: each SVG includes its own dark circle background (`#1D1D1B`) plus a white inner shape. They are designed to be themed at the component level, not via `wrap()`.

To apply two-tone lime/ocean theming, import the raw SVG directly and use Tailwind arbitrary variant selectors on the SVG element:

```jsx
import PlayFilledSvg from '../Icons/svg/play-filled.svg?react'

// circle+path icons (pause, play, moveLeft, moveRight):
<PlayFilledSvg className="[&_circle]:fill-lime [&_path]:fill-ocean group-hover:[&_circle]:fill-ocean group-hover:[&_path]:fill-lime" />

// rec-filled has TWO circles and no path — target by child order:
import RecFilledSvg from '../Icons/svg/rec-filled.svg?react'
<RecFilledSvg className="[&_circle:first-child]:fill-lime [&_circle:last-child]:fill-ocean group-hover:[&_circle:first-child]:fill-ocean group-hover:[&_circle:last-child]:fill-lime" />
```

Add `group` to the parent button and `transition-colors` to the SVG for a smooth hover transition.

### Icon Categories

Brand, Content Types (Course, Certificate, Learning Path), Navigation, Arrows & Direction, Actions (Add, Edit, Delete, etc.), Content/Media (Video, Article, Podcast), Status/Feedback (Warning, Lock, Star), Levels (Fundamentals → Expert), Third-party Logos (Google, Microsoft, Teams, Zoom, browsers, App Stores), Media Controls (pause, play, rec, move-left, move-right — bare + filled variants)

---

## Components

All components live in `src/components/` and are exported from `src/components/index.js`.

```jsx
import { Button, RoundFilledButton } from './components'
```

---

### Button

General-purpose button used throughout the platform.

```jsx
<Button>Label</Button>
<Button variant="secondary" size="small" iconRight={<ArrowRightIcon />}>Label</Button>
<Button alt intent="danger" disabled>Delete</Button>
<Button intent="ghost" iconOnly={<ArrowRightIcon />} />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `variant` | `"primary"` \| `"secondary"` | `"primary"` | |
| `size` | `"normal"` \| `"small"` | `"normal"` | |
| `intent` | `"default"` \| `"danger"` \| `"ghost"` | `"default"` | |
| `alt` | boolean | `false` | Switches to ocean/lime colour scheme |
| `iconLeft` | JSX | — | Icon rendered before label |
| `iconRight` | JSX | — | Icon rendered after label |
| `iconOnly` | JSX | — | Icon-only button (no children rendered) |
| `disabled` | boolean | `false` | |
| `onClick` | function | — | |
| `buttonType` | string | `"button"` | Maps to HTML `type` attribute |
| `className` | string | `""` | |

**Colour scheme summary:**
- Default primary: emerald bg → emerald-dark on hover
- Default secondary: emerald border/text → filled on hover
- Alt primary: ocean bg → lime bg on hover
- Alt secondary: ocean border/text
- Danger: stop-coloured border/text
- Ghost/transparent: no background or border, text only

---

### RoundFilledButton

60×60 circular media-control button. The SVG provides its own circle — the button has no background of its own.

```jsx
<RoundFilledButton type="pause" />
<RoundFilledButton type="play" />
<RoundFilledButton type="rec" />
<RoundFilledButton type="moveLeft" />
<RoundFilledButton type="moveRight" />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `type` | `"pause"` \| `"play"` \| `"rec"` \| `"moveLeft"` \| `"moveRight"` | `"pause"` | |
| `disabled` | boolean | `false` | Applies `opacity-40 pointer-events-none` |
| `onClick` | function | — | |
| `buttonType` | string | `"button"` | |
| `className` | string | `""` | |

**Colours:** lime circle + ocean icon shape by default; inverts to ocean + lime on hover (`transition-colors`).

Uses the self-contained filled SVGs directly (bypasses `wrap()`) with Tailwind `group`/`group-hover:` two-tone targeting — see Filled Icons section above.

---

## Fonts

Custom font: **TT Hoves Pro** — loaded via `@font-face` in `src/index.css` from `src/Fonts/`.

- Do not use system fonts or Google Fonts in this project.
- All font files are WOFF2 with `font-display: swap`.
- Reference weights with Tailwind tokens (`font-regular`, `font-medium`, `font-demibold`, `font-bold`).

---

## Code Conventions

- **JSX files** use `.jsx` extension (not `.tsx` — no TypeScript)
- **ES Modules** throughout (`import`/`export`, no CommonJS)
- **Tailwind classes only** for styling — no inline styles except for dynamic `color` in Icon wrappers
- **No hardcoded colors or sizes** — always use Tailwind design tokens
- ESLint rule: `no-unused-vars` ignores variables starting with uppercase or containing underscores

---

## Git

- **Main branch:** `main`
- **Remote name:** `Socialtalent-platform-design-system`
- **Remote URL:** `https://github.com/jensselin-ctrl/Socialtalent-platform-design-system.git`
- Claude worktrees are created under `.claude/worktrees/`

---

## Key Files

| File | Purpose |
|---|---|
| `tailwind.config.js` | All design tokens (colors, type, gradients) |
| `src/Icons/index.jsx` | Icon library — single source of truth |
| `src/Icons/svg/` | Raw SVG assets — import via `?react`, never directly |
| `src/components/index.js` | Components barrel export |
| `src/components/Button.jsx` | Button component |
| `src/components/RoundFilledButton.jsx` | Round media-control button |
| `src/index.css` | Font loading + Tailwind directives |
| `src/App.jsx` | Root component / component showcase |
| `vite.config.js` | Build configuration (includes vite-plugin-svgr) |
| `eslint.config.js` | Linting rules (flat config) |
