/**
 * Player — Full video player surface (Figma 909-2390)
 *
 * Three sizes × six states. Sizes:
 *   large    1195×673 — 100px play button at `left-[95px] bottom-[76.5px]`
 *   normal    954×537 —  80px play button at `left-[76px] bottom-[66px]`
 *   feedback  845×476 —  70px play button at `left-[67px] bottom-[58px]`
 *                       (Figma 14988-28124 — feedback-page video tile, same
 *                        954/537 aspect as Normal scaled to 88.6%)
 *
 * States are derived from internal video state + hover:
 *
 *   Start          poster / first frame, idle (not started, not hovered)
 *   Start hover    poster + big lime `RoundFilledButton type="play"` at the
 *                  bottom-left (offsets per Figma)
 *   Playing        video playing, no overlay
 *   Playing hover  video playing + `PlayerHoverControlBar` at the bottom
 *   Paused         video paused, no overlay
 *   Paused hover   same control bar — the bar's RoundFilled flips to play
 *
 * The component composes:
 *   • a native `<video>` element (full size, `object-cover`)
 *   • `RoundFilledButton type="play"` overlay (Start hover)
 *   • `PlayerHoverControlBar` overlay (Playing/Paused hover)
 *   • optional `title` + `description` text overlay with vertical
 *     dark→transparent gradient — rendered on Start + Start-hover only
 *     (matches Figma 14988-28124 feedback-video tile).
 *
 * It owns the playback state (started, playing, currentTime, duration,
 * volume, muted, speed, captionLanguage, captionsOpen, fullscreen) and
 * keeps the `<video>` element in sync via refs. Volume / speed / mute
 * propagate to the element; captions are surfaced for UI only — they don't
 * load actual <track> elements (the Figma list is illustrative).
 *
 * Props:
 *   src         string — required, video URL (Vite-imported asset is fine)
 *   poster      string — optional poster frame (used for Start state)
 *   size        'large' | 'normal' | 'feedback'   default 'large'
 *   title       string — optional H3 caption shown over Start / Start-hover
 *                        (paired with the gradient overlay per Figma 14988-28124)
 *   description string — optional body caption shown beneath `title`
 *   className   string
 */

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react'
import RoundFilledButton from './RoundFilledButton'
import PlayerHoverControlBar from './PlayerHoverControlBar'

const DIMS = {
  large:    { w: 1195, h: 673, btn: 100, btnLeft: 95, btnBottom: 77 },
  normal:   { w: 954,  h: 537, btn:  80, btnLeft: 76, btnBottom: 66 },
  feedback: { w: 845,  h: 476, btn:  70, btnLeft: 67, btnBottom: 58 },
}

// Figma 14988-28124 — near-vertical dark-to-transparent gradient anchored
// at the bottom of the canvas. Drawn over poster + video so the title /
// description copy stays legible regardless of underlying content.
const FEEDBACK_OVERLAY = 'linear-gradient(-0.95deg, rgba(29,29,27,0.8) 1.43%, rgba(217,217,217,0) 84.48%)'

function formatTime(secs) {
  if (!Number.isFinite(secs)) return '0:00'
  const m = Math.floor(secs / 60)
  const s = Math.floor(secs % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}

export default function Player({
  src,
  poster,
  size = 'large',
  title,
  description,
  className = '',
}) {
  const videoRef = useRef(null)
  const wrapperRef = useRef(null)

  const [started, setStarted] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(100)
  const [muted, setMuted] = useState(false)
  const [speed, setSpeed] = useState(1)
  const [captionLanguage, setCaptionLanguage] = useState(null)
  const [captionsOpen, setCaptionsOpen] = useState(false)
  const [fullscreen, setFullscreen] = useState(false)

  const dims = DIMS[size] ?? DIMS.large

  // Sync volume / speed / muted with the underlying video element.
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    v.volume = muted ? 0 : volume / 100
    v.muted = muted
  }, [volume, muted])

  useEffect(() => {
    const v = videoRef.current
    if (v) v.playbackRate = speed
  }, [speed])

  // Track real fullscreen changes (esc key, system gestures).
  useEffect(() => {
    const handler = () => setFullscreen(document.fullscreenElement === wrapperRef.current)
    document.addEventListener('fullscreenchange', handler)
    return () => document.removeEventListener('fullscreenchange', handler)
  }, [])

  const startPlay = useCallback(() => {
    setStarted(true)
    const v = videoRef.current
    if (v) v.play().catch(() => {})
  }, [])

  const togglePlay = useCallback(() => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) v.play().catch(() => {})
    else v.pause()
  }, [])

  const toggleFullscreen = useCallback(() => {
    const el = wrapperRef.current
    if (!el) return
    if (document.fullscreenElement === el) document.exitFullscreen?.()
    else el.requestFullscreen?.().catch(() => {})
  }, [])

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0
  const showStartHover = !started && hovered
  const showControls   = started && hovered
  const showFeedbackOverlay = !started && (title || description)

  return (
    <div
      ref={wrapperRef}
      // No `group` class here — descendants like `CcLanguageChoice` use
      // `group-hover:` to reveal their own menus, and adding `group` to the
      // outer wrapper would make every player-canvas hover trigger those
      // menus (the captions menu opening when hovering the video itself).
      // `transition-[width,height]` lets the canvas grow/shrink smoothly
      // when `size` flips (used by `PlayerWithSidebar` to expand the player
      // when the sidebar collapses).
      className={`relative overflow-hidden bg-ocean transition-[width,height] duration-[400ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${size === 'feedback' && !fullscreen ? 'rounded-[20px]' : ''} ${className}`.trim()}
      style={{ width: dims.w, height: dims.h }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        playsInline
        // `preload="metadata"` so we get duration / dimensions without
        // streaming the whole file before the user actually starts.
        preload="metadata"
        className="absolute inset-0 w-full h-full object-cover"
        onPlay={() => { setPlaying(true); setStarted(true) }}
        onPause={() => setPlaying(false)}
        onTimeUpdate={() => setCurrentTime(videoRef.current?.currentTime ?? 0)}
        onLoadedMetadata={() => setDuration(videoRef.current?.duration ?? 0)}
        onClick={() => { if (started) togglePlay() }}
      />

      {/* Feedback-video text overlay — Figma 14988-28124. Rendered on Start
          and Start-hover frames only (gated to `!started`). The vertical
          gradient sits below the play button overlay so the play disc stays
          visible on top, and a 640px centred text column carries the H3
          title + 16/20 body description in frost. */}
      {showFeedbackOverlay && (
        <>
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{ backgroundImage: FEEDBACK_OVERLAY }}
          />
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] flex flex-col gap-[12px] items-center text-center text-frost pointer-events-none">
            {title && (
              <p className="text-h3 font-demibold leading-[29.3px] w-full">
                {title}
              </p>
            )}
            {description && (
              <p className="text-body font-regular leading-[20px] w-full">
                {description}
              </p>
            )}
          </div>
        </>
      )}

      {/* Big lime play button — Start hover frame. The big button is the
          ONLY way to begin playback (no canvas-wide click-to-start overlay,
          per Figma — clicking the video before it has started should not
          play it; the user must reach for the explicit play button). The
          left/bottom values transition alongside the canvas size so the
          button glides into its new offset when the player resizes. */}
      {showStartHover && (
        <div
          className="absolute transition-[left,bottom] duration-[400ms] ease-[cubic-bezier(0.4,0,0.2,1)]"
          style={{ left: dims.btnLeft, bottom: dims.btnBottom }}
        >
          <RoundFilledButton type="play" size={dims.btn} onClick={startPlay} />
        </div>
      )}

      {/* Hover control bar — Playing/Paused hover frames. */}
      {showControls && (
        <div className="absolute bottom-0 left-0 w-full">
          <PlayerHoverControlBar
            playing={playing}
            currentTime={formatTime(currentTime)}
            duration={formatTime(duration)}
            progress={progress}
            volume={volume}
            muted={muted}
            speed={speed}
            captionLanguage={captionLanguage}
            captionsOpen={captionsOpen}
            fullscreen={fullscreen}
            onPlayPause={togglePlay}
            onVolumeChange={setVolume}
            onToggleMute={() => setMuted(m => !m)}
            onSpeedChange={setSpeed}
            onCaptionChange={code => { setCaptionLanguage(code); setCaptionsOpen(false) }}
            onToggleCaptionMenu={() => setCaptionsOpen(o => !o)}
            onToggleFullscreen={toggleFullscreen}
          />
        </div>
      )}
    </div>
  )
}
