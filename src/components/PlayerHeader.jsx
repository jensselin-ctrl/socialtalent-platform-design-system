/**
 * PlayerHeader — Player page top header showing learning content metadata
 *
 * Covers all 4 types × 3 states × Beta/CoBranding/NewTag modifiers from Figma
 * (node 865-4478). Layout zones:
 *
 *   [ Left zone ]     [ Right zone — column ]
 *                       Top: meta items (type label · clock+time · progress · ...)
 *                       Bottom: optional chips + H3 title + info icon
 *
 * Left zone is a 56px type icon by default. When `coBranding` is set, it
 * becomes a `PresentedByBadge` followed by a 40px vertical divider, and a
 * smaller 16px type icon is rendered inline at the start of the meta row.
 *
 * Type-specific meta:
 *   - learning-path / program → clock+time, progress+%, content+challenges, due-date
 *   - mission / course        → clock+time, progress+% only
 *
 * Completed state for learning-path / program: the type label gets its own
 * row above the meta row (with a divider) and the date item shows
 * "Completed: <date>" + a check circle. For mission / course completed,
 * layout matches start/ongoing (just a single meta row).
 *
 * Date strings auto-superscript ordinal suffixes (st/nd/rd/th).
 *
 * Props:
 *   type           'learning-path' | 'program' | 'mission' | 'course'
 *                  default: 'learning-path'
 *   state          'start' | 'ongoing' | 'completed'      default: 'start'
 *   title          string                                 default: 'Licensed Inclusive Leader'
 *   timeLeft       string  e.g. '3 hr 25 mins left'       default: '3 hr 25 mins left'
 *   progress       number 0–100                           default: 0
 *   challengesTotal      number                           default: 4
 *   challengesCompleted  number                           default: 0
 *   dueDate              string  e.g. '19th Dec 2023'     default: '19th Dec 2023'
 *   completedDate        string  e.g. '19th Dec 2023'     default: '19th Dec 2023'
 *   programIndex   number   index of LP within program    default: 1
 *   programTotal   number   total LPs in program          default: 4
 *   programLabel   string   trailing linked text          default: 'Program'
 *   beta           boolean                                 default: false
 *   newTag         boolean                                 default: false
 *   coBranding     null | 'ericsson' | 'accenture' | 'avanade' | 'cloudnova' | 'equinix'
 *                  default: null
 *   onInfoClick    function — fires when the (i) icon is clicked
 *   className      string
 */

import {
  LearningPathIcon, MissionBadgeIcon, CourseIcon,
  ClockIcon, ContentIcon, InfoIcon, BetaIcon,
} from '../Icons'
import ChecklistCircleSvg from '../Icons/svg/checklist-circle.svg?react'
import ProgressBar from './ProgressBar'
import InfoBar from './InfoBar'
import PresentedByBadge from './PresentedByBadge'

const TYPE_ICONS = {
  'learning-path': LearningPathIcon,
  'program':       LearningPathIcon, // a Program is presented as the LP within it
  'mission':       MissionBadgeIcon,
  'course':        CourseIcon,
}

const TYPE_LABELS = {
  'learning-path': 'Learning path',
  'mission':       'Mission',
  'course':        'Course',
}

// Auto-superscript ordinal suffixes inside a date string ("19th Dec 2023").
function FormatDate({ children }) {
  if (typeof children !== 'string') return children
  const parts = children.split(/(\d+)(st|nd|rd|th)\b/i)
  // parts: [before, num, suffix, after, num, suffix, after, ...]
  return parts.map((part, i) => {
    const slot = i % 3
    if (slot === 2) {
      // Native `<sup>` UA styles + Tailwind's `align-super` raise the
      // suffix ~0.5em above baseline — sitting above the cap-height
      // of the digits, too high vs Figma. Reset vertical-align to
      // baseline and use a small relative `-top` shift instead so
      // the top of the "th" lines up with the top of "19".
      return (
        <sup
          key={i}
          className="text-xxs-strong font-demibold leading-[14px] align-baseline relative top-[-3px]"
        >
          {part}
        </sup>
      )
    }
    return part
  })
}

function Divider() {
  return <div className="w-px h-[18px] bg-black-25 self-end" aria-hidden="true" />
}

function MetaRow({ children, className = '' }) {
  return (
    <div className={`flex gap-[16px] items-end ${className}`}>
      {children}
    </div>
  )
}

// "Learning path" / "Mission" / "Course" small label
function TypeLabel({ children }) {
  return (
    <p className="text-sm-strong font-demibold text-black-75 leading-[18px] whitespace-nowrap">
      {children}
    </p>
  )
}

// Program type label — "Learning Path 1 of 4 on my assigned Program"
// Program is underlined to indicate a link to the parent program.
function ProgramTypeLabel({ index, total, programLabel }) {
  return (
    <p className="text-sm-strong font-demibold text-black-75 leading-[18px] whitespace-nowrap">
      Learning Path {index} of {total} on my assigned <span className="underline">{programLabel}</span>
    </p>
  )
}

function ClockTimeProgress({ timeLeft, progress }) {
  return (
    <div className="flex gap-[8px] items-center">
      <div className="flex gap-[10px] items-center">
        <ClockIcon size={16} />
        <span className="text-sm-strong font-demibold text-black leading-[18px] whitespace-nowrap">
          {timeLeft}
        </span>
      </div>
      <ProgressBar progress={progress} className="w-[80px]" />
      <span className="text-sm-strong font-demibold text-black leading-[18px] whitespace-nowrap">
        {progress}%
      </span>
    </div>
  )
}

function ChallengesItem({ completed, total }) {
  return (
    <div className="flex gap-[8px] items-center">
      <ContentIcon size={16} />
      <span className="text-sm-strong font-demibold text-black leading-[18px] whitespace-nowrap">
        {completed}/{total} challenges completed
      </span>
    </div>
  )
}

function DueDateItem({ date }) {
  return (
    <span className="text-sm-strong font-demibold text-black leading-[18px] whitespace-nowrap">
      Complete before: <FormatDate>{date}</FormatDate>
    </span>
  )
}

function CompletedDateItem({ date }) {
  return (
    <div className="flex gap-[8px] items-center">
      <span className="text-sm-strong font-demibold text-black leading-[18px] whitespace-nowrap">
        Completed: <FormatDate>{date}</FormatDate>
      </span>
      {/* Raw SVG with fill overrides — `ChecklistCircleIcon` is `wrapFixed`
          (preserves baked-in #1D1D1B circle), so the canonical
          [&_circle]:fill-emerald + [&_path]:fill-white pattern is used
          here too (same as QuizQuestionResult). */}
      <ChecklistCircleSvg
        width={16}
        height={16}
        aria-hidden="true"
        className="shrink-0 [&_circle]:fill-emerald [&_path]:fill-white"
      />
    </div>
  )
}

export default function PlayerHeader({
  type = 'learning-path',
  state = 'start',
  title = 'Licensed Inclusive Leader',
  timeLeft = '3 hr 25 mins left',
  progress = 0,
  challengesTotal = 4,
  challengesCompleted = 0,
  dueDate = '19th Dec 2023',
  completedDate = '19th Dec 2023',
  programIndex = 1,
  programTotal = 4,
  programLabel = 'Program',
  beta = false,
  newTag = false,
  coBranding = null,
  onInfoClick,
  className = '',
}) {
  const TypeIcon = TYPE_ICONS[type] ?? LearningPathIcon
  const isLpOrProgram = type === 'learning-path' || type === 'program'
  const isCompleted = state === 'completed'
  // LP & Program in the completed state get a separate type-only top row;
  // Mission & Course completed reuse the single-row layout.
  const splitCompletedLayout = isCompleted && isLpOrProgram

  // Top-row label cell — shared between split and inline layouts.
  const labelNode = type === 'program'
    ? <ProgramTypeLabel index={programIndex} total={programTotal} programLabel={programLabel} />
    : <TypeLabel>{TYPE_LABELS[type]}</TypeLabel>

  // The full meta items (after the label). For completed LP/Program these
  // sit on their own row below the label row.
  const metaItems = (
    <>
      <ClockTimeProgress timeLeft={timeLeft} progress={progress} />
      {isLpOrProgram && (
        <>
          <Divider />
          <ChallengesItem completed={challengesCompleted} total={challengesTotal} />
          <Divider />
          {isCompleted
            ? <CompletedDateItem date={completedDate} />
            : <DueDateItem date={dueDate} />}
        </>
      )}
    </>
  )

  return (
    <div className={`flex gap-[29px] items-start ${className}`}>
      {/* ── Left zone ──────────────────────────────────────────────── */}
      {coBranding ? (
        <div className="flex gap-[29px] items-center">
          <PresentedByBadge logo={coBranding} />
          <div className="w-px h-[40px] bg-black-25" aria-hidden="true" />
        </div>
      ) : (
        <TypeIcon size={56} className="shrink-0" />
      )}

      {/* ── Right zone (column) ───────────────────────────────────── */}
      <div className="flex flex-col gap-[6px] items-start">
        {splitCompletedLayout ? (
          <>
            <MetaRow>
              {coBranding && <TypeIcon size={16} />}
              {labelNode}
              <Divider />
            </MetaRow>
            <MetaRow>{metaItems}</MetaRow>
          </>
        ) : (
          <MetaRow>
            {coBranding && <TypeIcon size={16} />}
            {labelNode}
            <Divider />
            {metaItems}
          </MetaRow>
        )}

        {/* Title row: optional chips + H3 + info icon */}
        <div className="flex gap-[10px] items-center">
          {beta && <BetaIcon />}
          {newTag && <InfoBar type="new" size="small" />}
          <h3 className="text-h3 font-demibold text-black leading-[29.3px] whitespace-nowrap">
            {title}
          </h3>
          <button
            type="button"
            onClick={onInfoClick}
            aria-label="More information"
            className="shrink-0 cursor-pointer focus:outline-none"
          >
            <InfoIcon size={24} />
          </button>
        </div>
      </div>
    </div>
  )
}
