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
 *   Looping Lottie animation (`Logo_loop.json`) at native 160×160 — scaled
 *   to the requested `size` via the Lottie wrapper. The source file is a
 *   designer-prepared continuous 120-frame loop at 60fps (2s) with no
 *   still tail, so the logo never holds still mid-loop. Any visible pause
 *   comes from the consumer toggling the `playing` prop (e.g.
 *   `AiWorkingIndicator` pausing it during fade-out).
 *
 * Props:
 *   variant   "default" | "leaf"  default: "default"
 *   size      number   — diameter in px    default: 40
 *   playing   boolean  — leaf only; pauses/resumes the Lottie playback
 *                        without losing position (used by
 *                        `AiWorkingIndicator` to halt the logo while
 *                        the label is hidden between phrases).  default: true
 *   className string   — additional classes (e.g. positioning helpers)
 */

import { useEffect, useRef } from 'react'
import Lottie from 'lottie-react'
import LoadSpinSvg from '../Icons/svg/load-spin.svg?react'
import leafAnimation from '../assets/Logo_loop.json'

export default function LoadSpinner({ variant = 'default', size = 40, playing = true, className = '' }) {
  const lottieRef = useRef(null)

  useEffect(() => {
    if (variant !== 'leaf') return
    const inst = lottieRef.current
    if (!inst) return
    if (playing) inst.play()
    // Snap back to frame 0 on pause so the still state always shows
    // the loop's start position (instead of freezing mid-motion).
    else inst.goToAndStop(0, true)
  }, [playing, variant])

  if (variant === 'leaf') {
    return (
      <div
        role="status"
        aria-label="Loading"
        style={{ width: size, height: size }}
        className={className}
      >
        <Lottie
          lottieRef={lottieRef}
          animationData={leafAnimation}
          loop
          autoplay={playing}
          style={{ width: size, height: size }}
        />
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
