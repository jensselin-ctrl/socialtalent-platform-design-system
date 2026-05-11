/**
 * TalkingIndicator — In-person interview voice-activity indicator
 * (Figma node 16333-57926 "Talking small no button", 5 frames).
 *
 * 4 pills (24px wide, `rounded-[12px]`) in a 40px-tall row, all
 * pills vertically centred. Frame 0 (Start) is the resting state —
 * all four pills at 24px. The animation loop cycles through
 * frames 1–4 only (Talking 1 → Talking 4 → Talking 1 …); each of
 * those frames has one 40px pill, so the cluster's max height is
 * exactly 40px throughout the loop. Pills swap heights discretely
 * (no CSS height transition) so the cluster envelope never dips
 * below 40px during the animation.
 *
 * Pass `animated={false}` and a numeric `frame` prop to render any
 * single frame statically (showcase use).
 *
 * Atomic composition: pure layout primitive — 4 `bg-ocean` `<div>`
 * pills inside a flex row. Every pill uses the single `ocean` token
 * (#02271F); only the heights change between frames.
 *
 * Frame heights (all centred vertically inside the 40px row). Each
 * Talking frame puts an adjacent **pair** of pills at 40px — the pair
 * shifts one position per frame, so at least one peak pill stays at
 * 40 throughout every smooth transition. The cluster's max envelope
 * stays locked at 40px (no breathing / bouncing during the wave):
 *   0 Start     [24, 24, 24, 24]   (resting)
 *   1 Talking 1 [40, 40, 24, 24]
 *   2 Talking 2 [24, 40, 40, 24]
 *   3 Talking 3 [24, 24, 40, 40]
 *   4 Talking 4 [40, 24, 24, 40]
 */

import { useEffect, useState } from 'react'

const FRAMES = [
  [24, 24, 24, 24], // 0 — Start (resting)
  // Talking frames each have an **adjacent pair** of pills at 40 so that
  // as the peak pair slides one position per frame, at least one pill
  // stays at 40 throughout every smooth transition — the cluster's max
  // envelope stays locked at exactly 40px with no breathing/bouncing.
  [40, 40, 24, 24], // 1 — Talking 1 (peak pair 1,2)
  [24, 40, 40, 24], // 2 — Talking 2 (peak pair 2,3)
  [24, 24, 40, 40], // 3 — Talking 3 (peak pair 3,4)
  [40, 24, 24, 40], // 4 — Talking 4 (peak pair 4,1 — wraps around)
]

// Animation cycles only through the talking frames (1–4). Start is
// the resting state and is never part of the loop.
const TALKING_FRAMES = [1, 2, 3, 4]

export default function TalkingIndicator({
  animated = true,
  frame = 0,
  intervalMs = 200,
  ariaLabel = 'Speaking',
  className = '',
}) {
  const [tick, setTick] = useState(0)

  useEffect(() => {
    if (!animated) return undefined
    const id = setInterval(() => {
      setTick((t) => (t + 1) % TALKING_FRAMES.length)
    }, intervalMs)
    return () => clearInterval(id)
  }, [animated, intervalMs])

  const index = animated
    ? TALKING_FRAMES[tick]
    : Math.max(0, Math.min(FRAMES.length - 1, frame))
  const heights = FRAMES[index]

  return (
    <div
      role="img"
      aria-label={ariaLabel}
      className={`flex h-[40px] min-h-[40px] max-h-[40px] shrink-0 items-center leading-none ${className}`}
    >
      <div className="flex h-[40px] items-center gap-[4px]">
        {heights.map((h, i) => (
          <div
            key={i}
            className="w-[24px] rounded-[12px] bg-ocean transition-[height] duration-150 ease-linear"
            style={{ height: h }}
          />
        ))}
      </div>
    </div>
  )
}
