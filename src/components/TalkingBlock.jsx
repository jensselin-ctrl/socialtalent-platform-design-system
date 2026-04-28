/**
 * TalkingBlock — Coach ST hero voice / thinking block
 * (Figma node 6092-107 "Talking blk", 18 variants).
 *
 * Big sister of the small `TalkingIndicator`. Same building blocks
 * (rounded emerald pills) but at hero scale with extra states for
 * the AI assistant's conversational lifecycle:
 *
 *   - `start`    — single 80×80 emerald disc (Figma "Start"). The
 *                  resting "tap to talk" pre-state, before Cara says
 *                  anything. Behind the scenes, Figma stacks 4 80×80
 *                  pills with `-mr-80` so they all collapse into a
 *                  single visible circle — we render one disc.
 *   - `ready`    — 4 × 80×120 emerald capsules in a 368px row with
 *                  16px gaps (Figma "Ready"). Resting state once the
 *                  conversation is live, between Cara's turns.
 *   - `talking`  — animated. Cycles through 4 wave frames with one
 *                  pill peaking at 200px and a trailing 160px,
 *                  travelling left → right across the row. Same
 *                  368px row as `ready`.
 *   - `thinking` — animated. Pulses between a vertical 80×100
 *                  capsule and a horizontal 100×80 capsule (Figma
 *                  "Thinking 1–8" + "Variant 15–18" — those 12
 *                  frames are alternating pairs of the same two
 *                  shapes, so the visible animation is a smooth
 *                  v→h→v breathing).
 *
 * Static frames (for showcases) are reachable via `animated={false}`
 * and a numeric `frame` index — same convention as `TalkingIndicator`
 * and `ThinkingIndicator`. Talking has 4 static frames (0–3),
 * Thinking has 2 (0 = vertical, 1 = horizontal).
 *
 * Atomic composition: pure layout primitive — coloured `<div>`
 * pills using the existing `bg-emerald` token. No SVG assets, no
 * other components reused. Sister to `TalkingIndicator` (small,
 * 4-pill in-person voice glyph) and `ThinkingIndicator` (Cara's
 * 5-circle reply-pending loader).
 */

import { useEffect, useState } from 'react'

// 4 talking-wave frames + 1 ready frame. Each entry is an array of
// pill heights in px (all pills are 80px wide in this row mode).
const TALKING_FRAMES = [
  [120, 160, 200, 120], // Talking 1
  [200, 120, 160, 120], // Talking 2
  [120, 160, 120, 200], // Talking 3
  [120, 200, 160, 120], // Talking 4
]

const READY_FRAME = [120, 120, 120, 120]

// Thinking has two visual frames — vertical capsule (80×100) and
// horizontal capsule (100×80). Figma's 12 thinking frames alternate
// between these two shapes; the visible motion is a v↔h breathing.
const THINKING_FRAMES = [
  { w: 80,  h: 100 }, // vertical
  { w: 100, h: 80  }, // horizontal
]

export default function TalkingBlock({
  state = 'ready',
  animated = true,
  // Static-frame index when animated={false}. For state="talking"
  // this picks 0–3; for state="thinking" it picks 0–1.
  frame = 0,
  intervalMs,
  ariaLabel,
  className = '',
}) {
  // Talking animation cadence — 200ms feels like the small
  // TalkingIndicator's cadence, scaled to a slightly more relaxed
  // 280ms here so the bigger pills don't snap distractingly.
  const talkingTick = intervalMs ?? 280
  // Thinking pulse cadence — the v↔h capsule shape change is a
  // calmer "breathing" beat, ~520ms per swap.
  const thinkingTick = intervalMs ?? 520

  const [tick, setTick] = useState(0)
  useEffect(() => {
    if (!animated) return undefined
    if (state !== 'talking' && state !== 'thinking') return undefined
    const cadence = state === 'talking' ? talkingTick : thinkingTick
    const id = setInterval(() => {
      setTick((t) => t + 1)
    }, cadence)
    return () => clearInterval(id)
  }, [animated, state, talkingTick, thinkingTick])

  // ─── Start ──────────────────────────────────────────────────
  if (state === 'start') {
    return (
      <div
        role="img"
        aria-label={ariaLabel ?? 'Tap to talk'}
        className={`inline-flex items-center justify-center ${className}`}
      >
        <div className="size-[80px] rounded-[50px] bg-emerald" />
      </div>
    )
  }

  // ─── Thinking ───────────────────────────────────────────────
  if (state === 'thinking') {
    const idx = animated
      ? tick % THINKING_FRAMES.length
      : Math.max(0, Math.min(THINKING_FRAMES.length - 1, frame))
    const { w, h } = THINKING_FRAMES[idx]
    // Lock the wrapper to the tallest shape (100px) and the widest
    // (100px) so the bounding box stays a stable 100×100. The inner
    // capsule centres within and only its own width/height
    // transition — the surrounding layout never shifts.
    return (
      <div
        role="img"
        aria-label={ariaLabel ?? 'Thinking'}
        className={`inline-flex items-center justify-center size-[100px] shrink-0 ${className}`}
      >
        <div
          className="rounded-[50px] bg-emerald transition-all duration-300 ease-in-out"
          style={{ width: w, height: h }}
        />
      </div>
    )
  }

  // ─── Ready / Talking ────────────────────────────────────────
  let heights
  if (state === 'talking') {
    const idx = animated
      ? tick % TALKING_FRAMES.length
      : Math.max(0, Math.min(TALKING_FRAMES.length - 1, frame))
    heights = TALKING_FRAMES[idx]
  } else {
    heights = READY_FRAME
  }

  return (
    <div
      role="img"
      aria-label={
        ariaLabel ?? (state === 'talking' ? 'Speaking' : 'Ready')
      }
      className={`inline-flex items-center justify-center ${className}`}
    >
      <div className="flex items-center gap-[16px] h-[200px]">
        {heights.map((h, i) => (
          <div
            key={i}
            className="w-[80px] rounded-[50px] bg-emerald transition-[height] duration-200 ease-linear"
            style={{ height: h }}
          />
        ))}
      </div>
    </div>
  )
}
