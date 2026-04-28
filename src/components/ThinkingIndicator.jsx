/**
 * ThinkingIndicator — Cara AI "thinking" loader
 * (Figma node 2023-875 "Thinking", 5 frames `01`–`05`).
 *
 * Five 24px circles with an 8px gap. Each frame paints the row with
 * the same five complementary-palette colours (pear → pistache → moss
 * → forest → ocean) but rotates them right by one position relative
 * to the previous frame, producing a soft "wave" of light/dark dots
 * across the row. Used as Cara's reply-pending indicator inside the
 * chat surface — sister of `TalkingIndicator` (in-person interview
 * voice-activity glyph) and `LoadSpinner` (generic spinner).
 *
 *   Frame 0  ◯   ◯◯  ◐  ●  ●
 *   Frame 1  ●   ◯   ◯◯ ◐  ●
 *   Frame 2  ●   ●   ◯  ◯◯ ◐
 *   Frame 3  ◐   ●   ●  ◯  ◯◯
 *   Frame 4  ◯◯  ◐   ●  ●  ◯
 *
 * The animation loop cycles Frame 0 → 4 → 0 …; pass `animated={false}`
 * with a `frame` index for a static frame in showcases.
 *
 * Atomic composition: pure layout primitive — no SVG assets, no other
 * components reused. The circles are coloured `<span>`s using existing
 * palette tokens (`bg-pear`, `bg-pistache`, `bg-moss`, `bg-forest`,
 * `bg-ocean`).
 */

import { useEffect, useState } from 'react'

const COLOURS = ['bg-pear', 'bg-pistache', 'bg-moss', 'bg-forest', 'bg-ocean']
const FRAMES = COLOURS.length // 5

// Frame N: rotate the COLOURS array right by N positions.
function colourFor(circleIndex, frame) {
  const offset = (circleIndex - frame + FRAMES * 2) % FRAMES
  return COLOURS[offset]
}

export default function ThinkingIndicator({
  animated = true,
  frame = 0,
  intervalMs = 200,
  ariaLabel = 'Thinking',
  className = '',
}) {
  const [tick, setTick] = useState(0)
  useEffect(() => {
    if (!animated) return
    const id = setInterval(() => setTick((t) => (t + 1) % FRAMES), intervalMs)
    return () => clearInterval(id)
  }, [animated, intervalMs])

  const activeFrame = animated ? tick : Math.max(0, Math.min(frame, FRAMES - 1))

  return (
    <div
      role="img"
      aria-label={ariaLabel}
      className={`inline-flex gap-[8px] items-center ${className}`}
    >
      {Array.from({ length: FRAMES }).map((_, i) => (
        <span
          key={i}
          className={`size-[24px] rounded-full ${colourFor(i, activeFrame)}`}
          aria-hidden="true"
        />
      ))}
    </div>
  )
}
