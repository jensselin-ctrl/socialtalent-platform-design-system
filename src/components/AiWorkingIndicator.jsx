/**
 * AiWorkingIndicator — "AI is working in the background" status row.
 *
 * 24×24 leaf Lottie + a streaming label to its right (vertically
 * centred). The label cycles through `phrases` forever: each phrase
 * types in character-by-character using the `cara-fade-in` keyframe
 * (same grey→black gradient as `CaraTypewriter`), holds for `holdMs`,
 * then fades to blank as a whole before the next phrase begins.
 *
 * Defaults to the canonical 3-phrase sequence the chat surface uses
 * when an agent is fetching context + composing a response:
 *   Thinking → Fetching data → Building dashboard → (loop)
 *
 * Props:
 *   phrases    string[]  — phrases to cycle, in order (looped)
 *   cps        number    — chars/second for the streaming reveal (default 30)
 *   holdMs     number    — how long the full phrase stays before fading (default 4000)
 *   fadeOutMs  number    — duration of the whole-word fade-to-blank (default 380)
 *   blankMs    number    — extra still gap after fade-out, before the next
 *                          phrase begins streaming. Logo stays paused at
 *                          frame 0 throughout this gap. (default 380)
 *   className  string    — outer wrapper className
 *
 * The leaf Lottie plays while the label is on screen (typing + hold)
 * and pauses during the fade-out phase, so the logo's motion mirrors
 * the lifecycle of each phrase — moving while a word is displayed,
 * still while it disappears, then resuming as the next word begins.
 *
 * Atomic composition: reuses `LoadSpinner variant="leaf"` for the
 * animation (via its new `playing` prop) + the existing
 * `animate-cara-fade-in` keyframe (declared in `tailwind.config.js`)
 * for the per-character gradient. No new keyframes or visual
 * primitives introduced.
 */

import { useEffect, useState } from 'react'
import LoadSpinner from './LoadSpinner'

const DEFAULT_PHRASES = ['Thinking...', 'Fetching data...', 'Building dashboard...']

export default function AiWorkingIndicator({
  phrases = DEFAULT_PHRASES,
  cps = 30,
  holdMs = 4000,
  fadeOutMs = 380,
  blankMs = 380,
  className = '',
}) {
  const [phraseIdx, setPhraseIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [phase, setPhase] = useState('typing') // 'typing' | 'hold' | 'fadeOut' | 'blank'

  const phrase = phrases[phraseIdx] ?? ''

  useEffect(() => {
    let id
    if (phase === 'typing') {
      if (charIdx < phrase.length) {
        id = setTimeout(
          () => setCharIdx((c) => c + 1),
          Math.max(1, Math.round(1000 / cps)),
        )
      } else {
        setPhase('hold')
      }
    } else if (phase === 'hold') {
      id = setTimeout(() => setPhase('fadeOut'), holdMs)
    } else if (phase === 'fadeOut') {
      id = setTimeout(() => setPhase('blank'), fadeOutMs)
    } else if (phase === 'blank') {
      id = setTimeout(() => {
        setCharIdx(0)
        setPhraseIdx((i) => (i + 1) % phrases.length)
        setPhase('typing')
      }, blankMs)
    }
    return () => clearTimeout(id)
  }, [phase, charIdx, phrase.length, cps, phrases.length, holdMs, fadeOutMs, blankMs])

  const visible = phrase.slice(0, charIdx)
  const isFading = phase === 'fadeOut'
  const isHidden = phase === 'fadeOut' || phase === 'blank'

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={phrase}
      className={`flex items-center gap-[8px] ${className}`}
    >
      <LoadSpinner variant="leaf" size={24} playing={!isHidden} />
      <span
        className={`text-xs font-regular text-black leading-none ${
          isHidden ? 'opacity-0' : 'opacity-100'
        }`}
        style={isFading ? { transition: `opacity ${fadeOutMs}ms ease-out` } : undefined}
      >
        {[...visible].map((ch, i) => (
          <span key={`${phraseIdx}-${i}`} className="inline animate-cara-fade-in">
            {ch === ' ' ? ' ' : ch}
          </span>
        ))}
      </span>
    </div>
  )
}
