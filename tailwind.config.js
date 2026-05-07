/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      // ─── Colours ──────────────────────────────────────────────
      colors: {
        // Primary
        emerald:  "#147D5C",
        ocean:    "#02271F",
        black:    "#1D1D1B",
        white:    "#FFFFFF",

        // Complementary
        leaf:     "#00A75D",
        lime:     "#97F881",
        pastel:   "#C2F4C4",
        frost:    "#EBF5EB",
        moss:     "#6B9F83",
        forest:   "#124035",
        pistache: "#CBE8C5",
        pear:     "#E2FFDC",
        snow:     "#F2F6F2",
        "black-2-5": "#EDEDED",

        // Black scale
        "black-75": "#545452",
        "black-50": "#8A8A89",
        "black-25": "#C1C1C1",
        "black-10": "#E2E2E2",
        "black-5":  "#EDEDED",

        // Warning / Stop / Link
        warning: "#E1931D",
        stop:    "#D91919",
        link:    "#0038FF",

        // Overlay
        overlay: "rgba(29, 29, 27, 0.35)",
      },

      // ─── Gradients ────────────────────────────────────────────
      backgroundImage: {
        "gradient-1": "linear-gradient(135deg, #147D5C 0%, #02271F 100%)",
        "gradient-2": "linear-gradient(135deg, #C2F4C4 0%, #E4EFEA 100%)",
        "gradient-3": "linear-gradient(135deg, #124035 0%, #97F881 100%)",
        "gradient-4": "linear-gradient(135deg, #C2F4C4 0%, #6B9F83 100%)",
        "gradient-5": "linear-gradient(135deg, #6B9F83 0%, #97F881 100%)",
        "gradient-6": "linear-gradient(135deg, #EBF5EB 0%, #97F881 100%)",
        "gradient-7": "linear-gradient(135deg, #CEE8D5 0%, #E4EFEA 100%)",
        "gradient-8": "linear-gradient(135deg, #C2F4C4 0%, #EBF5EB 100%)",
        "overlay-gradient": "linear-gradient(107.57deg, rgba(29, 29, 27, 0.8) 0%, rgba(217, 217, 217, 0) 85.5%)",
      },

      // ─── Font Families ────────────────────────────────────────
      fontFamily: {
        sans: ["TT Hoves Pro", "sans-serif"],
      },

      // ─── Font Sizes & Line Heights ────────────────────────────
      fontSize: {
        "h1": ["64px", { lineHeight: "74px",   fontWeight: "600" }],
        "h2": ["40px", { lineHeight: "48px",   fontWeight: "600" }],
        "h3": ["24px", { lineHeight: "29.3px", fontWeight: "600" }],
        "h4": ["18px", { lineHeight: "21.9px", fontWeight: "600" }],
        "accent":    ["16px", { lineHeight: "20px" }],
        "semi":      ["16px", { lineHeight: "20px" }],
        "body":      ["16px", { lineHeight: "20px" }],
        "sm-strong": ["14px", { lineHeight: "18px" }],
        "sm":        ["14px", { lineHeight: "18px" }],
        "xs-strong": ["12px", { lineHeight: "14px" }],
        "xs-semi":   ["12px", { lineHeight: "14px" }],
        "xs":        ["12px", { lineHeight: "14px" }],
        "xxs-strong": ["10px", { lineHeight: "14px" }],
        "xxs-semi":   ["10px", { lineHeight: "14px" }],
        "xxs":        ["10px", { lineHeight: "14px" }],
      },

      // ─── Font Weights ─────────────────────────────────────────
      fontWeight: {
        regular:   "400",
        medium:    "500",
        demibold:  "600",
        bold:      "700",
      },

      // ─── Animations ───────────────────────────────────────────
      animation: {
        // Spin + cycle emerald→ocean→emerald→ocean each quarter turn
        'spin-color': 'spin-color 1s linear infinite',
        // Onboarding background — slowly shifting pastel↔frost
        // gradient (Figma node 1435-21389). Animates the
        // `background-position` of an oversized multi-stop gradient
        // so the pastel hot-spot drifts across the viewport without
        // any rotation artefacts / visible seams.
        'onboarding-bg': 'onboarding-bg 30s ease-in-out infinite',
        // Cara typewriter — each freshly-streamed character fades from
        // black-25 → black with a tiny upward drift so a soft gradient
        // appears at the leading edge of streaming AI replies.
        'cara-fade-in': 'cara-fade-in 0.33s cubic-bezier(0.22, 1, 0.36, 1) both',
        // Voice-experience hero background — a soft pastel→lime
        // radial bloom slowly orbiting behind the `TalkingBlock`
        // thinking state. Same direction-of-spin convention as
        // `spin-color`; 16s makes the motion calm enough that the
        // hot-spot drift reads as ambient rather than active.
        'voice-bg': 'voice-bg 16s linear infinite',
        // Cara hero — emerald → ocean linear-gradient layer slowly
        // rotating so the bright emerald hot-spot orbits the
        // backdrop's 4 corners (TL → TR → BR → BL). Same 16s/turn
        // cadence as `voice-bg` so the two motions feel related.
        'fade-bg': 'fade-bg 16s linear infinite',
        // Standard page-block reveal — generic staggered entry for
        // any page section that renders a stack of cards / rows
        // (Practice hub, list views, tabbed content, etc.). Each
        // block fades up from opacity 0 + 12px down with a soft
        // back-out bounce that overshoots its resting position by
        // ~4px before settling. Pair with an inline
        // `animation-delay` per index (e.g. `${i * 120}ms`) for the
        // "blank → one-by-one" cascade. `both` fill mode keeps
        // pre-delay items invisible until their turn.
        'block-reveal': 'block-reveal 0.55s cubic-bezier(0.34, 1.56, 0.64, 1) both',
      },
      keyframes: {
        'spin-color': {
          '0%':   { transform: 'rotate(0deg)',   color: '#147D5C' },
          '25%':  { transform: 'rotate(90deg)',  color: '#02271F' },
          '50%':  { transform: 'rotate(180deg)', color: '#147D5C' },
          '75%':  { transform: 'rotate(270deg)', color: '#02271F' },
          '100%': { transform: 'rotate(360deg)', color: '#147D5C' },
        },
        'onboarding-bg': {
          '0%':   { backgroundPosition:   '0% 50%' },
          '50%':  { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition:   '0% 50%' },
        },
        'cara-fade-in': {
          '0%':   { opacity: '0', color: '#C1C1C1', filter: 'blur(2px)', transform: 'translateY(2px)' },
          '60%':  { opacity: '1', color: '#8A8A89', filter: 'blur(0)',   transform: 'translateY(0)' },
          '100%': { opacity: '1', color: '#1D1D1B', filter: 'blur(0)',   transform: 'translateY(0)' },
        },
        'voice-bg': {
          '0%':   { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        // Combined transform — keep the translate centring intact
        // as the layer rotates (otherwise Tailwind's `top-1/2
        // left-1/2 -translate-1/2` centring is overwritten by the
        // animation's transform property).
        'fade-bg': {
          'from': { transform: 'translate(-50%, -50%) rotate(0deg)' },
          'to':   { transform: 'translate(-50%, -50%) rotate(360deg)' },
        },
        'block-reveal': {
          '0%':   { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};