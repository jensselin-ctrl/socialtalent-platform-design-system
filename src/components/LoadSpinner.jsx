/**
 * LoadSpinner — Animated circular loading indicator
 *
 * variant="default" (current SVG spinner)
 *   Spins continuously and cycles colour emerald → ocean → emerald → ocean
 *   at each quarter turn, matching the 4 Figma animation frames.
 *   The colour animation is driven by a custom 'spin-color' keyframe in
 *   tailwind.config.js which animates both transform and color together;
 *   [&_path]:fill-current ensures the SVG paths follow currentColor.
 *
 * variant="leaf"
 *   Looping Lottie animation (Leaf_LL_160_json) at native 160×160 — scaled
 *   to the requested `size` via the Lottie wrapper.
 *
 * Props:
 *   variant   "default" | "leaf"  default: "default"
 *   size      number   — diameter in px    default: 40
 *   className string   — additional classes (e.g. positioning helpers)
 */

import Lottie from 'lottie-react'
import LoadSpinSvg from '../Icons/svg/load-spin.svg?react'
import leafAnimation from '../assets/Leaf_LL_160_json.json'

export default function LoadSpinner({ variant = 'default', size = 40, className = '' }) {
  if (variant === 'leaf') {
    return (
      <div
        role="status"
        aria-label="Loading"
        style={{ width: size, height: size }}
        className={className}
      >
        <Lottie animationData={leafAnimation} loop autoplay style={{ width: size, height: size }} />
      </div>
    )
  }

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
