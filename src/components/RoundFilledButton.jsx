import PauseFilledSvg from '../Icons/svg/pause-filled.svg?react'
import PlayFilledSvg  from '../Icons/svg/play-filled.svg?react'
import RecFilledSvg   from '../Icons/svg/rec-filled.svg?react'
import SlideLeftSvg   from '../Icons/svg/slide-left.svg?react'
import SlideRightSvg  from '../Icons/svg/slide-right.svg?react'

// Two-tone colour classes applied directly to the filled SVG
const CIRCLE_PATH =
  '[&_circle]:fill-lime [&_path]:fill-ocean ' +
  'group-hover:[&_circle]:fill-ocean group-hover:[&_path]:fill-lime'

const DUAL_CIRCLE =
  '[&_circle:first-child]:fill-lime [&_circle:last-child]:fill-ocean ' +
  'group-hover:[&_circle:first-child]:fill-ocean group-hover:[&_circle:last-child]:fill-lime'

const ICON_MAP = {
  pause:     { Svg: PauseFilledSvg, svgClasses: CIRCLE_PATH, defaultLabel: 'Pause'    },
  play:      { Svg: PlayFilledSvg,  svgClasses: CIRCLE_PATH, defaultLabel: 'Play'     },
  rec:       { Svg: RecFilledSvg,   svgClasses: DUAL_CIRCLE, defaultLabel: 'Record'   },
  moveLeft:  { Svg: SlideLeftSvg,   svgClasses: CIRCLE_PATH, defaultLabel: 'Previous' },
  moveRight: { Svg: SlideRightSvg,  svgClasses: CIRCLE_PATH, defaultLabel: 'Next'     },
}

/**
 * RoundFilledButton — 60×60 circular media-control button.
 *
 * Props:
 *   type        "pause" | "play" | "rec" | "moveLeft" | "moveRight"   default: "pause"
 *   ariaLabel   string — overrides the default accessible label (WCAG 4.1.2)
 *   disabled    boolean
 *   onClick     function
 *   buttonType  string   default: "button"
 *   className   string
 */
export default function RoundFilledButton({
  type = 'pause',
  ariaLabel,
  disabled = false,
  onClick,
  buttonType = 'button',
  className = '',
}) {
  const { Svg, svgClasses, defaultLabel } = ICON_MAP[type] ?? ICON_MAP.pause

  return (
    <button
      type={buttonType}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel ?? defaultLabel}
      className={[
        'group inline-flex items-center justify-center rounded-full w-[60px] h-[60px] overflow-hidden',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-black',
        disabled ? 'opacity-40 pointer-events-none' : 'cursor-pointer',
        className,
      ].filter(Boolean).join(' ')}
    >
      <Svg className={`w-[60px] h-[60px] transition-colors ${svgClasses}`} />
    </button>
  )
}
