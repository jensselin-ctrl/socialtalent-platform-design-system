/**
 * Volume — Player action-bar volume control (Figma 899-11062)
 *
 * Three frames captured by hover state × mute state:
 *
 *   Default                  108×32  Sound-on icon only — no slider, no
 *                                    tooltip. Slider is hidden/collapsed
 *                                    until the user hovers.
 *   Hover + volume on        111×32  Sound-on icon + 4px gap + 66px slider
 *                                    (white filled portion over gray track,
 *                                    white thumb at the value position) +
 *                                    "Volume {N}%" tooltip floating 38px
 *                                    above (PlayerChoice small frame).
 *   Hover + volume off       111×32  Sound-off icon (icon only differs) +
 *                                    same slider geometry with thumb at
 *                                    left:0 (no white fill) + "Volume 0%"
 *                                    tooltip.
 *
 * The icon is the click target for mute / unmute. The slider region listens
 * for click+drag (or accepts `value` from a parent).
 *
 * Props:
 *   value         number 0–100   default 100
 *   muted         boolean        default false — swaps SoundOn → SoundOff
 *                                  and overrides the displayed % to 0
 *   hovered       boolean        default false — force the slider+tooltip
 *                                  frame open (showcase use; real hover
 *                                  uses CSS :hover via the group wrapper)
 *   onChange      (value:number) => void  — slider drag/click
 *   onToggleMute  () => void              — icon click
 *   className     string
 */

import { useRef } from 'react'
import { SoundOnIcon, SoundOffIcon } from '../Icons'

export default function Volume({
  value = 100,
  muted = false,
  hovered = false,
  onChange,
  onToggleMute,
  className = '',
}) {
  const trackRef = useRef(null)
  const clamped = Math.min(100, Math.max(0, value))
  const displayValue = muted ? 0 : clamped
  const Icon = muted ? SoundOffIcon : SoundOnIcon

  const setFromEvent = e => {
    const rect = trackRef.current?.getBoundingClientRect()
    if (!rect || !onChange) return
    const ratio = (e.clientX - rect.left) / rect.width
    const next = Math.round(Math.min(1, Math.max(0, ratio)) * 100)
    onChange(next)
  }

  const handlePointerDown = e => {
    e.preventDefault()
    setFromEvent(e)
    const move = ev => setFromEvent(ev)
    const up = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
  }

  // Reveal logic: forced via `hovered`, else CSS :hover via the group.
  const revealClass = hovered
    ? 'opacity-100 pointer-events-auto'
    : 'opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto'

  return (
    <div className={`group relative h-[32px] w-[111px] ${className}`}>
      {/* Tooltip — PlayerChoice small frame floating 38px above the icon */}
      <div
        className={`absolute left-0 -top-[38px] flex items-center justify-center bg-black rounded-[4px] p-[8px] transition-opacity ${revealClass}`}
      >
        <span className="text-[10px] leading-[14px] font-medium text-white whitespace-nowrap">
          Volume {displayValue}%
        </span>
      </div>

      {/* Icon + slider row */}
      <div className="absolute inset-0 flex items-center gap-[4px]">
        <button
          type="button"
          onClick={onToggleMute}
          aria-label={muted ? 'Unmute' : 'Mute'}
          className="shrink-0 size-[32px] flex items-center justify-center text-white"
        >
          <Icon size={24.6} />
        </button>

        {/* Slider — visible only on hover (or when forced) */}
        <div
          ref={trackRef}
          onPointerDown={handlePointerDown}
          role="slider"
          aria-valuenow={displayValue}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Volume"
          tabIndex={0}
          className={`relative flex-1 h-[16px] cursor-pointer transition-opacity ${revealClass}`}
        >
          {/* Gray full track */}
          <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[2px] bg-black-50 rounded-full" />
          {/* White filled portion (0 → value) */}
          <div
            className="absolute left-0 top-1/2 -translate-y-1/2 h-[2px] bg-white rounded-full"
            style={{ width: `${displayValue}%` }}
          />
          {/* Thumb */}
          <div
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 size-[8px] rounded-full bg-white"
            style={{ left: `${displayValue}%` }}
          />
        </div>
      </div>
    </div>
  )
}
