/**
 * CaraTypewriter — streaming-text animation for Cara replies.
 *
 * Reveals an array of paragraph strings character-by-character at
 * `cps` characters/second (default 60). Every character mounts inside
 * a `<span>` running the `animate-cara-fade-in` Tailwind keyframe —
 * black-25 → black-50 → black with a 2px upward drift and a tiny
 * blur fade. With ~16ms per character and a 450ms per-char animation
 * the trailing ~28 characters are mid-fade at any moment, so a soft
 * grey→black gradient slides along the leading edge of the text as
 * it streams.
 *
 * Once a paragraph finishes, all its characters' animations have
 * already settled to `text-black` so older paragraphs render as plain
 * static text — no permanent fade tints, no permanent compositing
 * cost. (The `cara-fade-in` keyframe ends on the resting `text-black`
 * state and uses `both` fill mode so finished spans hold that state.)
 *
 * Usage:
 *   <CaraTypewriter
 *     paragraphs={[
 *       'Great, your task is to create a good behavioral question…',
 *       'Communication: The ability to effectively…',
 *     ]}
 *     onDone={() => setLoading(false)}
 *   />
 *
 * Props:
 *   paragraphs   string[]  — paragraphs to type out, in order
 *   cps          number    — characters per second (default 60)
 *   onDone       function  — fires once when streaming completes
 *   className    string    — outer wrapper className
 *
 * Atomic composition: pure layout / animation primitive — no other
 * components reused. The keyframe lives in `tailwind.config.js`
 * (`animate-cara-fade-in`) so future consumers can hook the same
 * effect onto streaming-text surfaces without re-declaring it.
 */

import { useEffect, useMemo, useRef, useState } from 'react'

export default function CaraTypewriter({
  paragraphs = [],
  cps = 79,
  onDone,
  className = '',
}) {
  // Pre-compute paragraph lengths + cumulative offsets so we can map
  // a global character index to a [paragraph, char] pair in O(1) per
  // tick. Paragraphs are joined virtually by a single newline so the
  // typewriter advances through them uninterrupted; we render each as
  // its own <p> for layout fidelity.
  const { totalChars } = useMemo(() => {
    let total = 0
    for (const p of paragraphs) total += p.length
    return { totalChars: total }
  }, [paragraphs])

  const [globalIndex, setGlobalIndex] = useState(0)
  const doneFiredRef = useRef(false)

  useEffect(() => {
    setGlobalIndex(0)
    doneFiredRef.current = false
  }, [paragraphs])

  useEffect(() => {
    if (totalChars === 0) {
      if (!doneFiredRef.current) {
        doneFiredRef.current = true
        onDone?.()
      }
      return undefined
    }
    if (globalIndex >= totalChars) {
      if (!doneFiredRef.current) {
        doneFiredRef.current = true
        onDone?.()
      }
      return undefined
    }
    const stepMs = Math.max(1, Math.round(1000 / cps))
    const id = setTimeout(() => {
      setGlobalIndex((n) => Math.min(totalChars, n + 1))
    }, stepMs)
    return () => clearTimeout(id)
    // We intentionally only re-trigger the timer on globalIndex /
    // totalChars / cps changes; onDone is read through a ref-style
    // guard so callers don't need to memoise it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [globalIndex, totalChars, cps])

  // Animation duration matches the keyframe in tailwind.config.js —
  // 330ms `cara-fade-in`. 26 streamed chars at the default 79cps
  // (~12.7ms/step) span the same window, so the gradient zone
  // softens across roughly the last 26 characters.
  const ANIM_MS = 330

  // Walk paragraphs and slice each one based on globalIndex. We need
  // to know, per paragraph, the absolute starting index of each char
  // so the keys stay stable even though we re-render every tick.
  let consumed = 0
  return (
    <div className={`flex flex-col gap-[20px] ${className}`}>
      {paragraphs.map((para, pIdx) => {
        const startAbs = consumed
        const visibleLen = Math.max(0, Math.min(para.length, globalIndex - consumed))
        consumed += para.length
        if (visibleLen === 0) return null
        return (
          <p key={pIdx}>
            {[...para.slice(0, visibleLen)].map((ch, i) => {
              const globalAbs = startAbs + i
              // Active fade window: stagger each char's fade-in by its
              // age relative to the playhead. Once a char is older
              // than ANIM_MS, the keyframe has settled to text-black
              // (`both` fill mode) so we drop the inline animation
              // entirely — turns into plain static text.
              const charsSince = globalIndex - globalAbs
              const ageMs = charsSince * (1000 / cps)
              if (ageMs > ANIM_MS) {
                return ch
              }
              return (
                <span
                  key={globalAbs}
                  className="inline animate-cara-fade-in"
                >
                  {ch}
                </span>
              )
            })}
          </p>
        )
      })}
    </div>
  )
}
