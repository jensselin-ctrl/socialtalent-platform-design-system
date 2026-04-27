/**
 * RecordingComponent — In-person interview recording control
 * (Figma node 16333-58033, two states: Paused / Recording).
 *
 * Left column: 12px Medium ocean label ("Recording" / "Recording
 * paused") above a `TalkingIndicator` — the indicator animates while
 * recording and rests on the Start frame when paused. Right side:
 * 48px `RoundFilledButton` — `rec` (green disc + red dot) when
 * paused, `pause` (lime disc + ocean bars) while recording. Tapping
 * the button toggles state.
 *
 * Atomic composition: pure assembly of `TalkingIndicator` +
 * `RoundFilledButton`. No new SVG assets or styling primitives — the
 * 48px size matches the existing `CalendarHeader` pattern of passing
 * a numeric `size` to `RoundFilledButton` (calendar uses 44).
 *
 * Controlled or uncontrolled — pass `recording` + `onChange` to drive
 * it externally, or omit and let the component manage its own state
 * via `defaultRecording`.
 */

import { useState } from 'react'
import RoundFilledButton from './RoundFilledButton'
import TalkingIndicator from './TalkingIndicator'

export default function RecordingComponent({
  recording,
  defaultRecording = false,
  onChange,
  recordingLabel = 'Recording',
  pausedLabel = 'Recording paused',
  className = '',
}) {
  const isControlled = recording !== undefined
  const [internal, setInternal] = useState(defaultRecording)
  const isRecording = isControlled ? recording : internal

  const toggle = () => {
    const next = !isRecording
    if (!isControlled) setInternal(next)
    onChange?.(next)
  }

  return (
    <div className={`inline-flex items-end gap-[42px] ${className}`}>
      <div className="flex flex-col items-center gap-[8px] w-[108px]">
        <p className="text-xs-semi font-medium leading-[14px] text-ocean w-full">
          {isRecording ? recordingLabel : pausedLabel}
        </p>
        <TalkingIndicator
          animated={isRecording}
          frame={0}
          className="w-full justify-center"
        />
      </div>
      <RoundFilledButton
        size={48}
        type={isRecording ? 'pause' : 'rec'}
        onClick={toggle}
        ariaLabel={isRecording ? 'Pause recording' : 'Resume recording'}
      />
    </div>
  )
}
