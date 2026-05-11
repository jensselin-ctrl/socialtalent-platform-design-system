/**
 * TalkingToCara — Cara chat voice-input control
 * (Figma node 17331-40618 "Talking to Cara", 2 variants).
 *
 * Sister of `RecordingComponent` (in-person interview), built for the
 * Cara chat surface. A 4-pill `TalkingIndicator` on the left + a
 * 48px `RoundFilledButton` on the right. Two states:
 *
 *   - `recording={false}` (Paused) — indicator at rest (Start frame,
 *      all 24px pills), button shows the microphone glyph
 *      (`RoundFilledButton type="speaking"`). Tapping the button
 *      starts recording.
 *   - `recording={true}` (Recording) — indicator cycles through the
 *      canonical Talking 1 → 4 animation (each frame has one 40px
 *      pill, pills snap discretely so the cluster envelope stays a
 *      constant 40px), button flips to the up-arrow Send glyph
 *      (`RoundFilledButton type="send"`). Tapping the button submits
 *      the recording (fires `onSend` and stops).
 *
 * Atomic composition: pure assembly of existing primitives —
 * `TalkingIndicator` (the small 4-pill voice glyph also used by
 * `RecordingComponent` and the speaking variant of `CaraChatInput`)
 * + `RoundFilledButton` (48px, `speaking` / `send` types from the
 * Cara family). No new SVG assets, no inline styling primitives.
 *
 * Layout: `inline-flex gap-[42px] items-end` — same 42px gap and
 * bottom-baseline as the in-person `RecordingComponent`. Indicator
 * column is fixed at 108px (4 × 24 + 3 × 4 gaps), right button is
 * 48px, total component width 198px.
 *
 * Controlled or uncontrolled, matching `RecordingComponent`.
 *
 * Usage:
 *   {/* Uncontrolled — internal state *\/}
 *   <TalkingToCara onSend={() => submit()} />
 *
 *   {/* Controlled *\/}
 *   const [rec, setRec] = useState(false)
 *   <TalkingToCara
 *     recording={rec}
 *     onChange={setRec}
 *     onSend={() => submit()}
 *   />
 */

import { useState } from 'react'
import RoundFilledButton from './RoundFilledButton'
import TalkingIndicator from './TalkingIndicator'

export default function TalkingToCara({
  recording,
  defaultRecording = false,
  onChange,
  onSend,
  pausedAriaLabel = 'Start recording',
  recordingAriaLabel = 'Send recording',
  className = '',
}) {
  const isControlled = recording !== undefined
  const [internal, setInternal] = useState(defaultRecording)
  const isRecording = isControlled ? recording : internal

  const setRecording = (next) => {
    if (!isControlled) setInternal(next)
    onChange?.(next)
  }

  const handleClick = () => {
    if (isRecording) {
      // Recording → Send. Fire onSend, then drop back to paused so
      // the next tap starts a new recording. Parents that want to
      // keep the row in the recording state can ignore the toggle
      // by re-asserting `recording={true}` after `onSend`.
      onSend?.()
      setRecording(false)
    } else {
      // Paused → start recording. The indicator begins animating
      // and the button flips to the Send glyph.
      setRecording(true)
    }
  }

  return (
    <div className={`inline-flex items-center gap-[42px] ${className}`}>
      <TalkingIndicator
        animated={isRecording}
        frame={0}
      />
      <RoundFilledButton
        size={48}
        type={isRecording ? 'send' : 'speaking'}
        ariaLabel={isRecording ? recordingAriaLabel : pausedAriaLabel}
        onClick={handleClick}
      />
    </div>
  )
}
