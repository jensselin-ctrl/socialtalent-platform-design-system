import PauseFilledSvg from '../Icons/svg/pause-filled.svg?react'
import PlayFilledSvg  from '../Icons/svg/play-filled.svg?react'
import RecFilledSvg   from '../Icons/svg/rec-filled.svg?react'
import SlideLeftSvg   from '../Icons/svg/slide-left.svg?react'
import SlideRightSvg  from '../Icons/svg/slide-right.svg?react'

// Two-tone colour classes applied directly to the filled SVG
// The SVG provides its own circle background — the button has no bg of its own.
//
// circle + path icons (pause, play, moveLeft, moveRight):
//   Default:  outer circle = lime, inner path(s) = ocean
//   Hover:    outer circle = ocean, inner path(s) = lime
//
// rec icon (outer circle + inner circle, no paths):
//   Default:  first-child circle = lime, last-child circle = ocean
//   Hover:    first-child circle = ocean, last-child circle = lime

const CIRCLE_PATH =
  '[&_circle]:fill-lime [&_path]:fill-ocean ' +
  'group-hover:[&_circle]:fill-ocean group-hover:[&_path]:fill-lime'

const DUAL_CIRCLE =
  '[&_circle:first-child]:fill-lime [&_circle:last-child]:fill-ocean ' +
  'group-hover:[&_circle:first-child]:fill-ocean group-hover:[&_circle:last-child]:fill-lime'

const ICON_MAP = {
  pause:     { Svg: PauseFilledSvg, svgClasses: CIRCLE_PATH   },
  play:      { Svg: PlayFilledSvg,  svgClasses: CIRCLE_PATH   },
  rec:       { Svg: RecFilledSvg,   svgClasses: DUAL_CIRCLE   },
  moveLeft:  { Svg: SlideLeftSvg,   svgClasses: CIRCLE_PATH   },
  moveRight: { Svg: SlideRightSvg,  svgClasses: CIRCLE_PATH   },
}

// ── RoundFilledButton ────────────────────────────────────────────────────────
// 60×60 circular media-control button.
// Default:  lime circle background + ocean icon shape
// Hover:    ocean circle background + lime icon shape
// Disabled: 40% opacity, pointer-events disabled

export default function RoundFilledButton({
  type = 'pause',
  disabled = false,
  onClick,
  buttonType = 'button',
  className = '',
}) {
  const { Svg, svgClasses } = ICON_MAP[type] ?? ICON_MAP.pause

  return (
    <button
      type={buttonType}
      disabled={disabled}
      onClick={onClick}
      className={`group inline-flex items-center justify-center rounded-full w-[60px] h-[60px] overflow-hidden ${disabled ? 'opacity-40 pointer-events-none' : 'cursor-pointer'} ${className}`.trim()}
    >
      <Svg className={`w-[60px] h-[60px] transition-colors ${svgClasses}`} />
    </button>
  )
}
