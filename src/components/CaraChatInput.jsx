/**
 * CaraChatInput — Cara AI chat input
 * (Figma node 2027-934 "MessageBoxCoach ST", 5 variants).
 *
 * 628px white pill with three slots — left action, middle body, right
 * Send. The five Figma variants are reachable from a small set of
 * props (no `variant` enum):
 *
 *   - Start          → `mic={true}`,  empty value          → mic + placeholder + disabled (grey) send
 *   - Writing        → `mic={true}`,  non-empty value      → mic + text       + active (emerald) send
 *   - speaking       → `speaking={true}`                   → ocean × close + `TalkingIndicator` (centred) + active send
 *   - Start no mic   → `mic={false}`, empty value          → placeholder      + disabled send
 *   - Writing no mic → `mic={false}`, non-empty value      → text             + active send
 *
 * Atomic composition: reuses `TalkingIndicator` for the speaking
 * voice-activity glyph (same primitive that powers the in-person
 * `RecordingComponent`) and the `PodcastIcon` / `ArrowUpIcon` /
 * `XIcon` icons from the icon library. The mic toggle, X cancel
 * button, and Send CTA are inlined 13/13 padded squares per Figma —
 * `IconActionButton` would add the lime-hover + tooltip chrome the
 * spec doesn't use here, so the buttons stay local.
 *
 * Send activation: the Send pill flips emerald the moment the field
 * has any non-whitespace text (or speaking is active). Empty +
 * not-speaking → black-10 disabled. Pressing Enter in the textarea
 * fires `onSend` with the trimmed value (Shift+Enter inserts a
 * newline). The textarea auto-grows up to 120px (so the outer pill
 * stays under the 160px cap Figma sets for the Writing variants).
 */

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { PodcastIcon, ArrowUpIcon, XIcon } from '../Icons'
import TalkingIndicator from './TalkingIndicator'

export default function CaraChatInput({
  // text
  value,
  defaultValue = '',
  onChange,
  placeholder = 'Answer coach ST',

  // left action — mic toggle (renders nothing when `false`)
  mic = true,
  onMicClick,

  // speech-to-text mode
  speaking = false,
  onCancelSpeaking,

  // Send
  onSend,

  disabled = false,
  className = '',
}) {
  const isControlled = value !== undefined
  const [internal, setInternal] = useState(defaultValue)
  const text = isControlled ? value : internal

  // Auto-grow the textarea up to 120px (so the 20px top + 20px bottom
  // outer padding keeps the pill under the Figma 160px cap).
  const textareaRef = useRef(null)
  useLayoutEffect(() => {
    const el = textareaRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 120)}px`
  }, [text, speaking])

  // Keep textarea height in sync if window width changes (line wraps
  // can shift between 1 and 2 lines as the row width changes).
  useEffect(() => {
    const onResize = () => {
      const el = textareaRef.current
      if (!el) return
      el.style.height = 'auto'
      el.style.height = `${Math.min(el.scrollHeight, 120)}px`
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const handleChange = (e) => {
    if (!isControlled) setInternal(e.target.value)
    onChange?.(e.target.value)
  }

  const canSend = !disabled && (speaking || text.trim().length > 0)
  const handleSend = () => {
    if (!canSend) return
    onSend?.(speaking ? null : text)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div
      className={`bg-white border border-black rounded-[10px] p-[20px] w-[628px] flex items-center max-h-[160px] ${className}`}
    >
      <div className="flex items-center justify-between w-full gap-[20px]">
        {/* Left action — mic toggle (Start / Writing) or X cancel (speaking) */}
        {speaking ? (
          <button
            type="button"
            onClick={onCancelSpeaking}
            aria-label="Stop speaking"
            className="shrink-0 inline-flex items-center justify-center size-[42px] rounded-[4px] bg-ocean text-white"
          >
            <XIcon size={16} />
          </button>
        ) : mic ? (
          <button
            type="button"
            onClick={onMicClick}
            aria-label="Start speaking"
            className="shrink-0 inline-flex items-center justify-center size-[42px] rounded-[4px] bg-white border border-ocean text-ocean"
          >
            <PodcastIcon size={16} />
          </button>
        ) : null}

        {/* Body — TalkingIndicator (speaking) or auto-grow textarea */}
        {speaking ? (
          <div className="flex-1 flex items-center justify-center">
            <TalkingIndicator />
          </div>
        ) : (
          <textarea
            ref={textareaRef}
            rows={1}
            value={text}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            disabled={disabled}
            className="flex-1 resize-none bg-transparent outline-none text-body font-regular leading-[20px] text-black placeholder:text-black-50 max-h-[120px] overflow-y-auto"
          />
        )}

        {/* Send — disabled (grey) when empty + not speaking */}
        <button
          type="button"
          onClick={handleSend}
          disabled={!canSend}
          aria-label="Send"
          className={`shrink-0 inline-flex items-center justify-center size-[42px] rounded-[4px] text-white ${
            canSend
              ? 'bg-emerald hover:bg-leaf cursor-pointer'
              : 'bg-black-10 pointer-events-none'
          }`}
        >
          <ArrowUpIcon size={16} />
        </button>
      </div>
    </div>
  )
}
