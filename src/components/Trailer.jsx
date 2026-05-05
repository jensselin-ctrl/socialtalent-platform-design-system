/**
 * Trailer — end-of-Learning-Path "Congratulations" trailer card
 * (Figma node 927-4056, 4 variants = 2 sizes × 2 states).
 *
 *   size:   'large'  → 1195×673 (default)
 *           'normal' → 954×537
 *
 *   state:  'default' → static frame
 *           'hover'   → video player overlay (move-left / move-right /
 *                       pause / sound-on)
 *
 * Layout — same in both sizes, scaled typography:
 *   - Top-left  block: "Congratulations!" + completion sub-line + LP name
 *   - Bot-left  block: "Ready to continue learning?" + Explore sub-line
 *                     + LP name + "with {presenter}"
 *   - Right side stacked CTAs:
 *       • Primary "Watch this Learning Path" (with play-filled glyph)
 *       • Secondary "Explore more options" (with arrow-right)
 *
 *   The card is a still video frame: a poster image fills the card and
 *   a 119° dark→transparent overlay (rgba(29,29,27,0.8) → 0 at 85.5%)
 *   keeps the left-side text legible against any background.
 *
 * Hover overlays composition:
 *   - large: 60px `RoundFilledButton`s + 60px `SoundOnIcon`
 *   - normal: 40px `RoundFilledButton`s + 40px `SoundOnIcon`
 */

import RoundFilledButton from './RoundFilledButton'
import Button from './Button'
import { ArrowRightIcon, SoundOnIcon } from '../Icons'
import PlayFilledSvg from '../Icons/svg/play-filled.svg?react'
import lianneImg from '../prototype-images/LianneWeaver.png'

// Two-tone "Play filled" inside the emerald CTA — white circle + emerald
// play triangle to match Figma "Play filled + Union" composition
// (Figma renders the emerald CTA with an inverted lime/ocean colourway).
function PlayInCircle({ size = 16 }) {
  return (
    <PlayFilledSvg
      width={size}
      height={size}
      aria-hidden="true"
      className="[&_circle]:fill-white [&_path]:fill-emerald shrink-0"
    />
  )
}

const OVERLAY = 'linear-gradient(119deg, rgba(29, 29, 27, 0.8) 0%, rgba(217, 217, 217, 0) 85.5%)'

const SIZES = {
  large:  { w: 1195, h: 673 },
  normal: { w: 954,  h: 537 },
}

export default function Trailer({
  size = 'large',
  state = 'default',
  lpName = 'Moving Through Stress as a New Manager',
  presenter = 'Lianne Weaver',
  poster = lianneImg,
  onWatch,
  onExplore,
  onPlayPause,
  onMute,
  onPrev,
  onNext,
  className = '',
}) {
  const isLarge = size === 'large'
  const { w, h } = SIZES[size] ?? SIZES.large
  const isHover = state === 'hover'

  // ── Typography presets per size ───────────────────────────────────
  const congratsClass = isLarge
    ? 'text-h2 font-demibold leading-[48px]'                  // 40px
    : 'text-h3 font-demibold leading-[29.3px]'                // 24px
  const readyClass = 'text-h3 font-demibold leading-[29.3px]' // 24px both
  const subSmallClass = isLarge
    ? 'text-body font-regular leading-[20px]'                 // 16/20
    : 'text-sm font-regular leading-[18px]'                   // 14/18
  const lpClass = isLarge
    ? 'text-h3 font-demibold leading-[29.3px]'                // 24/29.3
    : 'text-h4 font-demibold leading-[21.9px]'                // 18/21.9

  // Position presets (matches Figma absolute coordinates)
  const topBlockTop      = isLarge ? 70  : Math.round(h * 0.1173)   // 63
  const topBlockLeft     = isLarge ? 75  : Math.round(w * 0.086)    // 82
  const bottomBlockTop   = isLarge ? 450 : Math.round(h * 0.6443)   // 346
  // CTAs share a vertical centre line at calc(50% + Δx); each button
  // is centre-anchored on it (translate(-50%, -50%)). The secondary
  // uses a 45px text↔icon gap so its width matches the primary —
  // verbatim Figma layout.
  const ctaCenterDx      = isLarge ? 403 : 274.5
  const ctaPrimaryDy     = isLarge ? 197.5 : 135.5
  const ctaSecondaryDy   = isLarge ? 245.5 : 183.5

  const lpLines = lpName.split(/(?<=as a)\s+/).length === 2
    ? lpName.split(/(?<=as a)\s+/)
    : [lpName]

  // ── Hover overlay positions ───────────────────────────────────────
  const ctlSize = isLarge ? 60 : 40
  const moveLeftLeft  = isLarge ? 70   : 78
  const moveRightLeft = isLarge ? 1065 : 837
  const pauseLeft     = isLarge ? 981  : 772
  const pauseTop      = isLarge ? 95   : 83   // calc(50% - 241.5/185.5)
  const soundLeft     = isLarge ? 1065 : 836
  const soundTop      = isLarge ? 65   : 63

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ width: w, height: h }}
    >
      {/* Video poster frame */}
      <img
        src={poster}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark left-side overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ backgroundImage: OVERLAY }}
      />

      {/* Top-left block — Congratulations + completion */}
      <div
        className="absolute flex flex-col gap-[16px] items-start text-white"
        style={{ left: topBlockLeft, top: topBlockTop }}
      >
        <p className={congratsClass}>Congratulations!</p>
        <div className="flex flex-col" style={{ width: 424 }}>
          <p className={subSmallClass}>You’ve completed your Learning Path:</p>
          {lpLines.map((line, i) => (
            <p key={i} className={lpClass}>{line}</p>
          ))}
        </div>
      </div>

      {/* Bottom-left block — Ready to continue learning */}
      <div
        className="absolute flex flex-col gap-[16px] items-start text-white"
        style={{ left: topBlockLeft, top: bottomBlockTop }}
      >
        <p className={readyClass}>Ready to continue learning?</p>
        <div className="flex flex-col" style={{ width: 424 }}>
          <p className={subSmallClass}>Explore our Learning Path:</p>
          {lpLines.map((line, i) => (
            <p key={i} className={lpClass}>{line}</p>
          ))}
          <p className={subSmallClass}>with {presenter}</p>
        </div>
      </div>

      {/* Right-side stacked CTAs — both centre-anchored at the same x
          (Figma left:calc(50%+Δx)). Secondary uses gap-[45px] between
          text and arrow so its width matches the primary, mirroring
          Figma 1:1. */}
      <div
        className="absolute"
        style={{
          left: `calc(50% + ${ctaCenterDx}px)`,
          top: `calc(50% + ${ctaPrimaryDy}px)`,
          transform: 'translate(-50%, -50%)',
        }}
      >
        <Button iconRight={<PlayInCircle />} onClick={onWatch}>
          Watch this Learning Path
        </Button>
      </div>
      <div
        className="absolute"
        style={{
          left: `calc(50% + ${ctaCenterDx}px)`,
          top: `calc(50% + ${ctaSecondaryDy}px)`,
          transform: 'translate(-50%, -50%)',
        }}
      >
        <Button
          variant="secondary"
          iconRight={<ArrowRightIcon />}
          onClick={onExplore}
          className="!gap-[45px]"
        >
          Explore more options
        </Button>
      </div>

      {/* Hover overlay — player controls */}
      {isHover && (
        <>
          <div
            className="absolute"
            style={{ left: moveLeftLeft, top: '50%', transform: 'translateY(-50%)' }}
          >
            <RoundFilledButton type="moveLeft" size={ctlSize} onClick={onPrev} />
          </div>
          <div
            className="absolute"
            style={{ left: moveRightLeft, top: '50%', transform: 'translateY(-50%)' }}
          >
            <RoundFilledButton type="moveRight" size={ctlSize} onClick={onNext} />
          </div>
          <div className="absolute" style={{ left: pauseLeft, top: pauseTop }}>
            <RoundFilledButton type="pause" size={ctlSize} onClick={onPlayPause} />
          </div>
          <button
            type="button"
            aria-label="Mute"
            onClick={onMute}
            className="absolute flex items-center justify-center text-white"
            style={{ left: soundLeft, top: soundTop, width: ctlSize, height: ctlSize }}
          >
            <SoundOnIcon size={ctlSize} />
          </button>
        </>
      )}
    </div>
  )
}
