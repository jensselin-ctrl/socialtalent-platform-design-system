/**
 * LoadSpinner — Animated circular loading indicator
 *
 * Uses the LoadSpin SVG arc rotated continuously via CSS animation.
 * Colour is inherited from the parent's text colour or overridden via className.
 *
 * Props:
 *   size      number  — diameter in px    default: 40
 *   className string  — use for colour overrides, e.g. 'text-ocean'
 */

import LoadSpinSvg from '../Icons/svg/Loadspin.svg?react'

export default function LoadSpinner({ size = 40, className = '' }) {
  return (
    <LoadSpinSvg
      width={size}
      height={size}
      aria-label="Loading"
      role="status"
      className={`animate-spin text-emerald [&_path]:fill-current ${className}`}
    />
  )
}
