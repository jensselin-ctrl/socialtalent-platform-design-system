/**
 * LoadSpinner — Animated circular loading indicator
 *
 * Spins continuously and cycles colour emerald → ocean → emerald → ocean
 * at each quarter turn, matching the 4 Figma animation frames.
 * The colour animation is driven by a custom 'spin-color' keyframe in
 * tailwind.config.js which animates both transform and color together;
 * [&_path]:fill-current ensures the SVG paths follow currentColor.
 *
 * Props:
 *   size      number  — diameter in px    default: 40
 *   className string  — additional classes (e.g. positioning helpers)
 */

import LoadSpinSvg from '../Icons/svg/load-spin.svg?react'

export default function LoadSpinner({ size = 40, className = '' }) {
  return (
    <LoadSpinSvg
      width={size}
      height={size}
      aria-label="Loading"
      role="status"
      className={`animate-spin-color [&_path]:fill-current ${className}`}
    />
  )
}
