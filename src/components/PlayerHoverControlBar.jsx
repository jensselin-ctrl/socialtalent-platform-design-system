/**
 * PlayerHoverControlBar — Player canvas hover control bar
 * (Figma 17355-28160)
 *
 * 1195px-wide composed action bar that overlays the player on hover.
 *
 * Layout (top → bottom):
 *   1. 3px progress track (`bg-frost #EBF5EB`) with a `bg-leaf #00A75D`
 *      filled portion sized by `progress` (0–100). Implemented as two
 *      stacked layers in the same grid cell.
 *   2. 64px action row on `bg-black/35` (overlay tint), `flex
 *      items-center justify-between px-[40px] py-[12px]` between two
 *      clusters with 40px gap inside each:
 *
 *      Left cluster:
 *        • 40px `RoundFilledButton` Play/Pause
 *        • Time label: "{currentTime} / {duration}" — `currentTime + " / "`
 *          renders DemiBold, `duration` renders Regular (16/20 white,
 *          per Figma).
 *        • `Volume` control (108px slot — our component is 111px which
 *          fills the same role).
 *
 *      Right cluster:
 *        • `Speed` control (20×20)
 *        • `CcLanguageChoice` control (24×24)
 *        • `Fullscreen` control (20×20)
 *
 * The composition is purely presentational — every state lives in the
 * caller. Defaults are provided for the showcase frame so the bar can
 * render statically without props.
 *
 * Props:
 *   playing             boolean   default false — RoundFilled type swaps
 *                                 between `pause` (true) / `play` (false)
 *   currentTime         string    default '0:34'
 *   duration            string    default '3:43'
 *   progress            number    default 21 — 0–100, drives the leaf fill
 *   volume              number    default 100
 *   muted               boolean   default false
 *   speed               number    default 1
 *   captionLanguage     string|null  default null (= captions off)
 *   fullscreen          boolean   default false
 *   onPlayPause         function
 *   onVolumeChange      (n) => void
 *   onToggleMute        () => void
 *   onSpeedChange       (n) => void
 *   onCaptionChange     (code|null) => void
 *   onToggleCaptionMenu () => void
 *   onToggleFullscreen  () => void
 *   captionsOpen        boolean   default false (controlled)
 *   className           string
 */

import RoundFilledButton from './RoundFilledButton'
import Volume from './Volume'
import Speed from './Speed'
import CcLanguageChoice from './CcLanguageChoice'
import Fullscreen from './Fullscreen'

export default function PlayerHoverControlBar({
  playing = false,
  currentTime = '0:34',
  duration = '3:43',
  progress = 21,
  volume = 100,
  muted = false,
  speed = 1,
  captionLanguage = null,
  fullscreen = false,
  onPlayPause,
  onVolumeChange,
  onToggleMute,
  onSpeedChange,
  onCaptionChange,
  onToggleCaptionMenu,
  captionsOpen = false,
  onToggleFullscreen,
  className = '',
}) {
  const clamped = Math.min(100, Math.max(0, progress))

  return (
    <div className={`flex flex-col items-start w-full ${className}`}>
      {/* Progress track */}
      <div className="relative w-full h-[3px] shrink-0">
        <div className="absolute inset-0 bg-frost" />
        <div
          className="absolute left-0 top-0 h-[3px] bg-leaf"
          style={{ width: `${clamped}%` }}
        />
      </div>

      {/* Action row */}
      <div className="flex items-center justify-between w-full bg-black/35 px-[40px] py-[12px]">
        {/* Left cluster */}
        <div className="flex items-center gap-[40px] shrink-0">
          <RoundFilledButton
            type={playing ? 'pause' : 'play'}
            size={40}
            onClick={onPlayPause}
          />
          <p className="text-white text-[16px] leading-[20px] whitespace-nowrap font-demibold">
            <span>{currentTime}{' / '}</span>
            <span className="font-regular">{duration}</span>
          </p>
          <Volume
            value={volume}
            muted={muted}
            onChange={onVolumeChange}
            onToggleMute={onToggleMute}
          />
        </div>

        {/* Right cluster */}
        <div className="flex items-center gap-[40px] shrink-0">
          <Speed value={speed} onChange={onSpeedChange} />
          <CcLanguageChoice
            value={captionLanguage}
            open={captionsOpen}
            onChange={onCaptionChange}
            onToggle={onToggleCaptionMenu}
          />
          <Fullscreen
            fullscreen={fullscreen}
            onClick={onToggleFullscreen}
          />
        </div>
      </div>
    </div>
  )
}
