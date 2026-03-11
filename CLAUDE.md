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
├── Icons/
│   ├── index.jsx         # Icon library — all 113+ icons exported here
│   └── svg/              # Raw SVG files (do not import directly)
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

All icons are in `src/Icons/index.jsx`. Import from there — never import SVGs directly.

### Usage

```jsx
import { ArrowRight, HomeIcon, CheckIcon } from './Icons'

<ArrowRight />                          // Default: size=24, color=currentColor
<ArrowRight size={16} color="#147D5C" />
<ArrowRight size={32} className="opacity-50" />
```

### Icon API (all icons share this interface)

| Prop | Type | Default |
|---|---|---|
| `size` | number | `24` |
| `color` | string | `"currentColor"` |
| `className` | string | `""` |

All icons render with `aria-hidden="true"` — pair with visible text or an `aria-label` on the parent for accessibility.

### Special Icons

- `LogoHorizontal` / `LogoTextUnder` — accept `width` prop instead of `size`
- `BetaIcon` — inline badge component, no size/color props

### Icon Categories

Brand, Content Types (Course, Certificate, Learning Path), Navigation, Arrows & Direction, Actions (Add, Edit, Delete, etc.), Content/Media (Video, Article, Podcast), Status/Feedback (Warning, Lock, Star), Levels (Fundamentals → Expert), Third-party Logos (Google, Microsoft, Teams, Zoom, browsers, App Stores)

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
| `src/index.css` | Font loading + Tailwind directives |
| `src/App.jsx` | Root component / token demo |
| `vite.config.js` | Build configuration |
| `eslint.config.js` | Linting rules (flat config) |
