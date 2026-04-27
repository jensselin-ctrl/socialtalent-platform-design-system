/**
 * NpsSmileyButton — NPS survey smiley face button
 *
 * Props:
 *   state       "nonExisting" | "sad" | "somewhatSad" | "neutral" | "somewhatHappy" | "happy"
 *               default: "nonExisting"
 *   size        "big" | "small"   default: "big"
 *   selected    boolean — false = outlined, true = filled   default: false
 *   darkMode    boolean — when true, swaps the colour palette for the
 *                 dark-mode interview-assistant theme (Figma node
 *                 16982-40985). Light-mode mappings stay unchanged.
 *               default: false
 *   disabled    boolean   default: false
 *   ariaLabel   string — overrides default accessible label (WCAG 4.1.2)
 *   onClick     function
 *   buttonType  string    default: "button"
 *   className   string
 */

import HappyFaceSvg from '../Icons/svg/face-happy.svg?react'
import NeutralFaceSvg from '../Icons/svg/face-neutral.svg?react'
import SadFaceSvg from '../Icons/svg/face-sad.svg?react'
import SomewhatHappyFaceSvg from '../Icons/svg/face-somewhat-happy.svg?react'
import SomewhatSadFaceSvg from '../Icons/svg/face-somewhat-sad.svg?react'

// Design-token colours (matching tailwind.config.js)
const COLORS = {
  nonExisting:  '#0038FF', // link
  sad:          '#D91919', // stop
  somewhatSad:  '#E1931D', // warning
  neutral:      '#124035', // forest
  somewhatHappy:'#147D5C', // emerald
  happy:        '#00A75D', // leaf
}

// Dark-mode palette (Figma node 16982-40985 "NpsSmilysDarkmode").
// Sad / somewhatSad keep their stop/warning colours (red & orange read
// fine on black). The remaining states swap to the lighter end of the
// palette so they keep contrast against the dark background.
const DARK_COLORS = {
  nonExisting:  '#C1C1C1', // black-25 — light grey ring + diagonal
  sad:          '#D91919', // stop (unchanged)
  somewhatSad:  '#E1931D', // warning (unchanged)
  neutral:      '#FFFFFF', // white
  somewhatHappy:'#97F881', // lime
  happy:        '#00A75D', // leaf
}

// Face-glyph colour for the filled (selected) state. White face works
// on saturated discs (red, orange, leaf); black/ocean reads better on
// the light-coloured discs (white neutral, lime somewhat-happy) where
// a white face would disappear into the disc.
const FILLED_FACE_LIGHT = '#FFFFFF' // light-mode default
const DARK_FILLED_FACE = {
  nonExisting:  '#C1C1C1', // grey glyph on white disc (mirrors outlined)
  sad:          '#FFFFFF',
  somewhatSad:  '#FFFFFF',
  neutral:      '#1D1D1B', // black face on white disc
  somewhatHappy:'#02271F', // ocean face on lime disc
  happy:        '#FFFFFF',
}

// Button size vs face size matches Figma: face is always 4px smaller than button
// so the coloured background shows as a 2px outer ring in the filled state.
const SIZES = { big: 72, small: 32 }
const FACE_SIZES = { big: 68, small: 28 }

const DEFAULT_LABELS = {
  nonExisting:  'Not applicable',
  sad:          'Very dissatisfied',
  somewhatSad:  'Dissatisfied',
  neutral:      'Neutral',
  somewhatHappy:'Satisfied',
  happy:        'Very satisfied',
}

const FACE_SVGS = {
  happy:        HappyFaceSvg,
  neutral:      NeutralFaceSvg,
  sad:          SadFaceSvg,
  somewhatHappy:SomewhatHappyFaceSvg,
  somewhatSad:  SomewhatSadFaceSvg,
}

// Ring path shared by all face SVGs — used for the nonExisting inline variant
const RING_PATH = 'M56 30C56 15.6406 44.3594 4 30 4C15.6406 4 4 15.6406 4 30C4 44.3594 15.6406 56 30 56V60C13.4315 60 0 46.5685 0 30C0 13.4315 13.4315 0 30 0C46.5685 0 60 13.4315 60 30C60 46.5685 46.5685 60 30 60V56C44.3594 56 56 44.3594 56 30Z'

function SmileyFaceSvg({ state, selected, darkMode, buttonSize, faceSize }) {
  const palette = darkMode ? DARK_COLORS : COLORS
  const color = palette[state]
  // Outlined glyphs use the state colour; filled glyphs use white in
  // light mode and a per-state colour in dark mode (so white / lime
  // discs don't lose their face SVG to a white glyph).
  const filledFaceColor = darkMode ? DARK_FILLED_FACE[state] : FILLED_FACE_LIGHT
  const elementColor = selected ? filledFaceColor : color

  // nonExisting has no SVG file — render inline using the same ring path as face SVGs
  if (state === 'nonExisting') {
    // Filled nonExisting: dark mode shows a white disc (so the disc
    // background is white, not the state colour); light mode follows
    // the existing convention of disc = state colour.
    const filledDiscColor = darkMode ? '#FFFFFF' : color
    const inner = (
      <svg width={faceSize} height={faceSize} viewBox="0 0 60 60" fill="none">
        <path d={RING_PATH} fill={elementColor} />
        <line x1="10" y1="10" x2="50" y2="50" stroke={elementColor} strokeWidth="4" strokeLinecap="round" />
      </svg>
    )
    if (selected) {
      return (
        <div
          aria-hidden="true"
          className="flex items-center justify-center"
          style={{ backgroundColor: filledDiscColor, borderRadius: '50%', width: buttonSize, height: buttonSize }}
        >
          {inner}
        </div>
      )
    }
    return <div aria-hidden="true">{inner}</div>
  }

  const FaceSvg = FACE_SVGS[state]

  if (selected) {
    // Filled: full-size coloured disc background, face SVG at faceSize (4px smaller)
    // so the coloured outer ring is visible — matches Figma exactly.
    return (
      <div
        aria-hidden="true"
        className="flex items-center justify-center"
        style={{ backgroundColor: color, borderRadius: '50%', width: buttonSize, height: buttonSize }}
      >
        <FaceSvg
          width={faceSize}
          height={faceSize}
          style={{ color: filledFaceColor }}
          className="[&_path]:fill-current [&_circle]:fill-current"
        />
      </div>
    )
  }

  // Outlined: face SVG at faceSize, all fills → state colour
  return (
    <FaceSvg
      width={faceSize}
      height={faceSize}
      style={{ color }}
      className="[&_path]:fill-current [&_circle]:fill-current"
      aria-hidden="true"
    />
  )
}

export default function NpsSmileyButton({
  state = 'nonExisting',
  size = 'big',
  selected = false,
  darkMode = false,
  disabled = false,
  ariaLabel,
  onClick,
  buttonType = 'button',
  className = '',
}) {
  const buttonSize = SIZES[size]
  const faceSize = FACE_SIZES[size]

  const classes = [
    'inline-flex items-center justify-center transition-opacity rounded-full',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-black',
    disabled ? 'opacity-40 pointer-events-none' : 'cursor-pointer',
    className,
  ].filter(Boolean).join(' ')

  return (
    <button
      type={buttonType}
      onClick={onClick}
      disabled={disabled}
      aria-pressed={selected}
      aria-label={ariaLabel ?? DEFAULT_LABELS[state]}
      className={classes}
      style={{ width: buttonSize, height: buttonSize }}
    >
      <SmileyFaceSvg
        state={state}
        selected={selected}
        darkMode={darkMode}
        buttonSize={buttonSize}
        faceSize={faceSize}
      />
    </button>
  )
}
