/**
 * LearningItem — Player sidebar list row (Figma 866-6145)
 *
 * 316×auto row inside the player navigation. Three semantic states drive
 * the leading icon and the title weight:
 *
 *   beginning   lime play circle, regular title — un-started item
 *   playing     ocean play circle, DemiBold title — currently playing
 *   completed   emerald check circle, regular title — finished item
 *
 * On hover the row picks up a frost background. In the beginning state the
 * play circle additionally inverts to ocean / lime so the affordance reads
 * as the same hover token used elsewhere on filled media controls.
 *
 * Title wraps to multiple lines automatically when it exceeds the 194px
 * column. The duration cell stays on a single line on the right.
 *
 * Props:
 *   state     'beginning' | 'playing' | 'completed'   default: 'beginning'
 *   title     string                                  default: 'Quiz'
 *   duration  string                                  default: '2:34'
 *   hovered   boolean — force the hover treatment (showcase use)
 *   onClick   function
 *   className string
 */

import PlayFilledSvg       from '../Icons/svg/play-filled.svg?react'
import ChecklistCircleSvg  from '../Icons/svg/checklist-circle.svg?react'

export default function LearningItem({
  state = 'beginning',
  title = 'Quiz',
  duration = '2:34',
  hovered = false,
  onClick,
  className = '',
}) {
  const isPlaying   = state === 'playing'
  const isCompleted = state === 'completed'

  const bgClass = hovered ? 'bg-frost' : 'hover:bg-frost'
  const titleWeight = isPlaying ? 'font-demibold' : 'font-regular'

  // Icon palette — beginning re-tints on hover; playing & completed are static.
  let iconColors
  if (isCompleted) {
    iconColors = '[&_circle]:fill-emerald [&_path]:fill-white'
  } else if (isPlaying) {
    iconColors = '[&_circle]:fill-ocean [&_path]:fill-lime'
  } else {
    iconColors = hovered
      ? '[&_circle]:fill-ocean [&_path]:fill-lime'
      : '[&_circle]:fill-lime [&_path]:fill-ocean ' +
        'group-hover:[&_circle]:fill-ocean group-hover:[&_path]:fill-lime'
  }

  const Icon = isCompleted ? ChecklistCircleSvg : PlayFilledSvg

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group flex gap-[20px] items-center w-[316px] min-h-[46px] px-[20px] py-[8px] text-left transition-colors ${bgClass} ${className}`}
    >
      <Icon
        width={20}
        height={20}
        aria-hidden="true"
        className={`shrink-0 transition-colors ${iconColors}`}
      />
      <span className={`w-[194px] text-[12px] leading-[14px] text-black ${titleWeight}`}>
        {title}
      </span>
      <span className="font-regular text-[12px] leading-[14px] text-black text-right whitespace-nowrap shrink-0 ml-auto">
        {duration}
      </span>
    </button>
  )
}
