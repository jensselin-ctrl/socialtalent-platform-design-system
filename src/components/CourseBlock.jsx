/**
 * CourseBlock — Player-page sidebar course block (Figma 878-3525)
 *
 * 316px wide collapsible row used in the player sidebar to group a course's
 * learning items. Three types — `start`, `current`, `completed` — drive the
 * leading 24px disc:
 *
 *   start      pastel ring + step number (use `progress=0`)
 *   current    pastel ring + emerald progress arc + step number
 *   completed  emerald-filled disc + white check
 *
 * Closed (default) shows just the header. When `open`, the same header sits on
 * a frost background and the body slot below it renders the per-item rows
 * (typically `<LearningItem />` instances).
 *
 * Backgrounds:
 *   closed + idle    white
 *   closed + hover   frost
 *   open + idle      frost header
 *   open + hover     pear  header
 *   body             white (per LearningItem hover)
 *
 * Set `isNew` to surface the "New ⭐" eyebrow above the title (eyebrow uses
 * 10px DemiBold + 12px filled star).
 *
 * Props:
 *   type       'start' | 'current' | 'completed'   default 'start'
 *   number     number  — step number in the disc   default 1
 *   progress   number  0–100 for current arc       default 0
 *   open       boolean                             default false
 *   hovered    boolean — force closed-hover frame  default false
 *   isNew      boolean                             default false
 *   title      string
 *   timeLabel  string  e.g. "22 mins" / "12 mins left"
 *   onToggle   function
 *   children   open-state body (LearningItem rows)
 *   className  string
 */

import CourseBlockNumberCircle from './CourseBlockNumberCircle'
import {
  CheckedFilledIcon,
  ClockIcon,
  StarFilledIcon,
  DropdownArrowDownIcon,
  DropdownArrowUpIcon,
} from '../Icons'

export default function CourseBlock({
  type = 'start',
  number = 1,
  progress = 0,
  open = false,
  hovered = false,
  isNew = false,
  title = 'Perspective One: Socio-Economic Status',
  timeLabel = '22 mins',
  onToggle,
  children,
  className = '',
}) {
  let headerBg
  if (open) {
    headerBg = hovered ? 'bg-pear' : 'bg-frost hover:bg-pear'
  } else {
    headerBg = hovered ? 'bg-frost' : 'bg-white hover:bg-frost'
  }

  const Disc =
    type === 'completed' ? (
      <CheckedFilledIcon size={24} className="shrink-0" />
    ) : (
      <CourseBlockNumberCircle
        number={number}
        progress={type === 'current' ? (progress || 50) : 0}
      />
    )

  const Chevron = open ? DropdownArrowUpIcon : DropdownArrowDownIcon

  return (
    <div className={`w-[316px] ${className}`}>
      <button
        type="button"
        onClick={onToggle}
        className={`flex w-full gap-[16px] items-center px-[20px] py-[8px] text-left transition-colors ${headerBg}`}
      >
        {Disc}

        <div className="flex flex-col gap-[6px] items-start min-w-0 flex-1">
          {isNew && (
            <div className="flex gap-[6px] items-center">
              <span className="text-[10px] leading-[14px] font-demibold text-black">
                New
              </span>
              <StarFilledIcon size={12} className="text-black" />
            </div>
          )}

          <span className="w-[200px] text-[14px] leading-[18px] font-regular text-black">
            {title}
          </span>

          <div className="flex gap-[6px] items-center">
            <ClockIcon size={12} className="text-black shrink-0" />
            <span className="text-[12px] leading-[14px] font-regular text-black whitespace-nowrap">
              {timeLabel}
            </span>
          </div>
        </div>

        <Chevron size={20} className="text-black shrink-0" />
      </button>

      {open && (
        <div className="flex flex-col items-start bg-white">
          {children}
        </div>
      )}
    </div>
  )
}
