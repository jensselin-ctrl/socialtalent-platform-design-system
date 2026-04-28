/**
 * TalkingIndicator — In-person interview voice-activity indicator
 * (Figma node 16333-57926 "Talking small no button", 5 frames).
 *
 * 4 pills (24px wide, `rounded-[12px]`) in a 40px-tall row. Frame 0
 * (Start) is the resting state — all four pills at 24px, vertically
 * centred. The animation loop cycles through frames 1–4 only
 * (Talking 1 → Talking 4 → Talking 1 …); Start is never part of the
 * cycle, it's just where the indicator sits when nobody's speaking.
 *
 * Pass `animated={false}` and a numeric `frame` prop to render any
 * single frame statically (showcase use).
 *
 * Atomic composition: pure layout primitive — 4 coloured `<div>`
 * pills inside a flex row. No new SVG assets, no other components
 * reused. Colour tokens are the existing palette (`ocean`, `black`,
 * `lime`, `moss`, `leaf`); Figma's spec calls out `#659A7E` for moss
 * which is within rounding of the design-system `moss` token
 * (`#6B9F83`) — the system token wins so the indicator stays in the
 * same family as all other moss-coloured surfaces.
 *
 * Frame data (all centred vertically inside the 40px row):
 *   0 Start     [ocean 24, lime 24, moss 24, leaf 24]   (resting)
 *   1 Talking 1 [leaf 24,  black 32, lime 40, moss 24]
 *   2 Talking 2 [moss 40,  leaf 24,  black 32, lime 24]
 *   3 Talking 3 [lime 24,  moss 32,  leaf 24,  black 40]
 *   4 Talking 4 [black 24, lime 40,  moss 32,  leaf 24]
 */

import { useEffect, useState } from 'react'

// All five frames; index 0 is the resting "Start" frame.
const FRAMES = [
  // 0 — Start (resting)
  [
    { bg: 'bg-ocean', h: 24 },
    { bg: 'bg-lime',  h: 24 },
    { bg: 'bg-moss',  h: 24 },
    { bg: 'bg-leaf',  h: 24 },
  ],
  // 1 — Talking 1
  [
    { bg: 'bg-leaf',  h: 24 },
    { bg: 'bg-black', h: 32 },
    { bg: 'bg-lime',  h: 40 },
    { bg: 'bg-moss',  h: 24 },
  ],
  // 2 — Talking 2
  [
    { bg: 'bg-moss',  h: 40 },
    { bg: 'bg-leaf',  h: 24 },
    { bg: 'bg-black', h: 32 },
    { bg: 'bg-lime',  h: 24 },
  ],
  // 3 — Talking 3
  [
    { bg: 'bg-lime',  h: 24 },
    { bg: 'bg-moss',  h: 32 },
    { bg: 'bg-leaf',  h: 24 },
    { bg: 'bg-black', h: 40 },
  ],
  // 4 — Talking 4
  [
    { bg: 'bg-black', h: 24 },
    { bg: 'bg-lime',  h: 40 },
    { bg: 'bg-moss',  h: 32 },
    { bg: 'bg-leaf',  h: 24 },
  ],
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
  const pills = FRAMES[index]

  return (
    <div
      role="img"
      aria-label={ariaLabel}
      className={`flex h-[40px] min-h-[40px] max-h-[40px] shrink-0 items-center leading-none ${className}`}
    >
      <div className="flex h-[40px] items-center gap-[4px]">
        {pills.map((p, i) => (
          <div
            key={i}
            className={`w-[24px] rounded-[12px] ${p.bg} transition-[height] duration-150 ease-linear`}
            style={{ height: p.h }}
          />
        ))}
      </div>
    </div>
  )
}
