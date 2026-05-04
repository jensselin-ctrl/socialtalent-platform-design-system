/**
 * MissionBlock — Player-sidebar mission card (Figma 881-4934)
 *
 * 316px wide collapsible card grouping the courses that make up a mission.
 *
 * Layout
 *   Closed (154/186px tall): white bg, mission info column on the left, 74px
 *   pastel `MissionBlockArrows` tile on the right (chevron right).
 *
 *   Open (524/556/576px tall): frost header with the same content + arrow
 *   tile (chevron up), then a black-10 1px divider, then the body slot
 *   rendered as alternating CourseBlock-like rows separated by 1px dividers,
 *   then a final divider and the optional `challenge` footer slot
 *   (typically a `ChallengeBlock`).
 *
 * Three `type` values drive the lower meta row icon and its default time
 * label:
 *   'start'      ClockIcon         "{timeLabel}"             — e.g. "22 mins"
 *   'current'    ClockIcon         "{timeLabel}"             — e.g. "12 mins left"
 *   'completed'  CheckedFilledIcon "{timeLabel}"             — e.g. "0 mins left"
 *
 * Set `isNew` or `isRefreshed` to surface the `InfoBar` badge between the
 * eyebrow and the title.
 *
 * Props:
 *   type           'start' | 'current' | 'completed'   default 'start'
 *   missionNumber  number                              default 1
 *   totalMissions  number                              default 4
 *   title          string
 *   courseCount    number                              default 4
 *   timeLabel      string  — defaults to "22 mins" / "12 mins left" / "0 mins left"
 *   open           boolean                             default false
 *   isNew          boolean                             default false
 *   isRefreshed    boolean                             default false
 *   arrowHovered   boolean — force pistache on the arrow tile
 *   onToggle       function
 *   children       open-state body (CourseBlock rows)
 *   challenge      optional footer node (typically <ChallengeBlock />)
 *   className      string
 */

import { Children, Fragment, isValidElement } from 'react'
import {
  MissionBadgeIcon,
  CourseIcon,
  ClockIcon,
  CheckedFilledIcon,
} from '../Icons'
import InfoBar from './InfoBar'
import MissionBlockArrows from './MissionBlockArrows'

const DEFAULT_TIME = {
  start: '22 mins',
  current: '12 mins left',
  completed: '0 mins left',
}

function Header({
  type,
  missionNumber,
  totalMissions,
  title,
  courseCount,
  timeLabel,
  isNew,
  isRefreshed,
}) {
  const TimeIcon = type === 'completed' ? CheckedFilledIcon : ClockIcon

  return (
    <div className="flex flex-col gap-[12px] items-start py-[16px] flex-1 min-w-0">
      <div className="flex flex-col gap-[6px] items-start">
        <div className="flex gap-[8px] items-start">
          <MissionBadgeIcon size={20} />
          <p className="text-[14px] leading-[18px] text-black whitespace-nowrap">
            Mission{' '}
            <span className="font-demibold">{missionNumber}</span>/{totalMissions}
          </p>
        </div>

        {isNew && <InfoBar type="new" size="small" />}
        {isRefreshed && <InfoBar type="refreshed" size="small" />}

        <p className="w-[210px] text-[16px] leading-[20px] font-demibold text-black">
          {title}
        </p>
      </div>

      <div className="flex flex-col gap-[12px] items-start w-[164px]">
        <div className="flex gap-[8px] items-center w-full">
          <CourseIcon size={16} />
          <span className="text-[12px] leading-[14px] text-black whitespace-nowrap">
            Contains {courseCount} Course{courseCount === 1 ? '' : 's'}
          </span>
        </div>
        <div className="flex gap-[8px] items-center">
          <TimeIcon size={16} className="text-black" />
          <span className="text-[10px] leading-[14px] text-black whitespace-nowrap">
            {timeLabel}
          </span>
        </div>
      </div>
    </div>
  )
}

const Divider = () => (
  <div className="h-[2px] w-[316px] bg-black-10 shrink-0" />
)

// Children.toArray does not unwrap nested Fragments, so callers using a
// `<>...</>` wrapper for the rows would arrive here as a single node.
// Flatten Fragments recursively so each course row gets its own divider.
function flattenChildren(children) {
  return Children.toArray(children).flatMap(child => {
    if (isValidElement(child) && child.type === Fragment) {
      return flattenChildren(child.props.children)
    }
    return child
  }).filter(Boolean)
}

export default function MissionBlock({
  type = 'start',
  missionNumber = 1,
  totalMissions = 4,
  title = 'A guide to inclusive language',
  courseCount = 4,
  timeLabel,
  open = false,
  isNew = false,
  isRefreshed = false,
  arrowHovered = false,
  onToggle,
  children,
  challenge,
  className = '',
}) {
  const resolvedTime = timeLabel ?? DEFAULT_TIME[type] ?? DEFAULT_TIME.start

  const headerInner = (
    <Header
      type={type}
      missionNumber={missionNumber}
      totalMissions={totalMissions}
      title={title}
      courseCount={courseCount}
      timeLabel={resolvedTime}
      isNew={isNew}
      isRefreshed={isRefreshed}
    />
  )

  const arrow = (
    <MissionBlockArrows
      open={open}
      hovered={arrowHovered}
      fillHeight
      onClick={onToggle}
    />
  )

  if (!open) {
    return (
      <div className={`flex gap-[12px] items-stretch w-[316px] bg-white pl-[20px] ${className}`}>
        {headerInner}
        {arrow}
      </div>
    )
  }

  const rows = flattenChildren(children)

  return (
    <div className={`flex flex-col items-start w-[316px] ${className}`}>
      <div className="flex gap-[12px] items-stretch w-full bg-frost pl-[20px]">
        {headerInner}
        {arrow}
      </div>

      <Divider />

      {rows.map((row, i) => (
        <Fragment key={i}>
          {row}
          <Divider />
        </Fragment>
      ))}

      {challenge}
    </div>
  )
}
