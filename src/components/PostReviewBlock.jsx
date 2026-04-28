/**
 * PostReviewBlock — Post-interview review section card
 * (Figma frame 15130-15968 "Post review blocks", 12 variants =
 * 6 types × 2 panel-attribute axes).
 *
 * 1062px white shell used during the post-interview review flow to
 * display every section captured during the live interview, in
 * read-only form. Sister of `InPersonInterviewBlock` (the live in-person
 * card) and `InterviewPlanBlock` (the prep-stage card):
 *
 *   InterviewPlanBlock     — pre-interview, plan-editing view
 *   InPersonInterviewBlock — during the interview, live read-only prompts
 *                            + per-question notes textareas
 *   PostReviewBlock        — after the interview, read-only review view —
 *                            AI summaries + interviewer notes + scoring
 *                            (no editing, no question-assignment row)
 *
 * **Six body types** are reachable via composition through the
 * `children` slot (the parent passes whichever combination of
 * `InterviewContentBlock` + `ScoringRubric` + read-only Q/A cards +
 * `InPersonHintBlock` panelist feedback matches the section):
 *
 *   - `closed`            — collapsed (header only, chevron down)
 *   - `intro/closeout`    — AI Summary + My notes (487px × 2)
 *   - `screening`         — AI Summary + N × Q/A cards (314px grid)
 *   - `criteria`          — AI Summary + My notes + `ScoringRubric`
 *   - `overallFeedback`   — uses `variant="overallFeedback"` instead;
 *                           H3 round-header + full-width notes block
 *   - `score`             — header-only with a closed-state right slot
 *                           (`ScoringBadge` filled smiley) before the chevron
 *   - `no score yet`      — header-only with a "Criteria has not been
 *                           scored yet" caption before the chevron
 *
 * **Two panel attributes** apply to every body type:
 *   - `panel="no"`  — single interviewer (no panelist feedback row)
 *   - `panel="yes"` — multi-interviewer panel: closed-state score variant
 *                     surfaces N `ScoringBadge`s with counts (one per
 *                     panelist); open-state body adds a row of pear
 *                     "General feedback from {name}" cards (one per
 *                     panelist) below the main body content.
 *
 * **Border colour** flips ocean for open expanded sections (closed +
 * `overallFeedback` variants always render the black border per Figma
 * spec — open Overall feedback included).
 *
 * Atomic composition: header chevron uses `DropdownArrowDownIcon` /
 * `DropdownArrowUpIcon` (32px glyph in a 40px tap target — same
 * geometry as `InPersonInterviewBlock` and `InterviewPlanBlock`).
 * Body is fully slot-based — no embedded variant logic.
 */

import { useState } from 'react'
import {
  DropdownArrowDownIcon,
  DropdownArrowUpIcon,
} from '../Icons'

export default function PostReviewBlock({
  // Header
  variant = 'default',           // 'default' | 'overallFeedback'
  title = 'Section title',
  duration = '5 mins',
  goal = '',
  description = '',              // overallFeedback variant — round description
  interviewer = '',              // overallFeedback variant — "Interviewer: {name}"

  // Closed-state right-cluster slot (rendered before the chevron when
  // collapsed). Use this for the score smiley, the "no score yet"
  // caption, or a row of panel-score badges.
  closedSummary,

  // Collapse
  collapsed,
  defaultCollapsed = false,
  onToggle,

  // Border colour override
  highlighted = false,

  width = 1062,
  children,
  className = '',
}) {
  const isControlled = collapsed !== undefined
  const [internal, setInternal] = useState(defaultCollapsed)
  const isCollapsed = isControlled ? collapsed : internal

  const toggle = () => {
    const next = !isCollapsed
    if (!isControlled) setInternal(next)
    onToggle?.(next)
  }

  const isOverallFeedback = variant === 'overallFeedback'

  // Border: ocean when open + non-overallFeedback. Black otherwise.
  // `highlighted` forces ocean.
  const useOcean = highlighted || (!isCollapsed && !isOverallFeedback)
  const borderClass = useOcean ? 'border-ocean' : 'border-black'

  // Overall feedback variant uses 32px outer padding (Figma `p-[32px]`)
  // vs the standard `px-[32px] py-[24px]` on the default header card.
  const padding = isOverallFeedback ? 'p-[32px]' : 'px-[32px] py-[24px]'

  return (
    <div
      style={{ width }}
      className={`bg-white border ${borderClass} rounded-[5px] ${padding} ${className}`}
    >
      <div className={`flex flex-col w-full ${isCollapsed ? 'gap-0' : 'gap-[24px]'} ${isOverallFeedback ? 'gap-[40px]' : ''}`}>
        {/* Header */}
        {isOverallFeedback ? (
          <OverallFeedbackHeader
            title={title}
            duration={duration}
            description={description}
            interviewer={interviewer}
          />
        ) : (
          <DefaultHeader
            title={title}
            duration={duration}
            goal={goal}
            isCollapsed={isCollapsed}
            onToggle={toggle}
            closedSummary={closedSummary}
          />
        )}

        {/* Body */}
        {!isCollapsed && children}
      </div>
    </div>
  )
}

function DefaultHeader({ title, duration, goal, isCollapsed, onToggle, closedSummary }) {
  return (
    <div className="flex items-center justify-between w-full">
      <div className="flex flex-col gap-[8px] items-start w-[600px]">
        <h3 className="text-h4 font-demibold leading-[21.9px] text-black">
          {title}
        </h3>
        <div className="flex gap-[8px] items-start">
          <span className="text-sm font-regular leading-[18px] text-black whitespace-nowrap">
            {duration}
          </span>
          <span className="self-stretch w-px bg-black" aria-hidden="true" />
          <span className="text-sm font-regular leading-[18px] text-black w-[532px]">
            {goal ? `Goal: ${goal}` : ''}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-[40px]">
        {closedSummary}
        <button
          type="button"
          onClick={onToggle}
          aria-label={isCollapsed ? 'Expand section' : 'Collapse section'}
          aria-expanded={!isCollapsed}
          className="size-[40px] inline-flex items-center justify-center text-black"
        >
          {isCollapsed ? (
            <DropdownArrowDownIcon size={32} />
          ) : (
            <DropdownArrowUpIcon size={32} />
          )}
        </button>
      </div>
    </div>
  )
}

function OverallFeedbackHeader({ title, duration, description, interviewer }) {
  // Round-level header (Figma "Screening Interview" example): H3 title +
  // a single-line meta row of description | duration | Interviewer: {name}
  // separated by 14px black hairlines. No chevron — Overall feedback is
  // always shown.
  return (
    <div className="flex flex-col gap-[4px] items-start w-full">
      <h3 className="text-h3 font-demibold leading-[29.3px] text-black whitespace-nowrap">
        {title}
      </h3>
      <div className="flex gap-[8px] items-start max-w-[998px] w-full text-sm font-regular leading-[18px] text-black">
        {description && <span className="whitespace-nowrap">{description}</span>}
        {description && duration && (
          <span className="self-stretch w-px bg-black" aria-hidden="true" />
        )}
        {duration && <span className="whitespace-nowrap">{duration}</span>}
        {interviewer && (
          <span className="self-stretch w-px bg-black" aria-hidden="true" />
        )}
        {interviewer && (
          <span className="whitespace-nowrap">Interviewer: {interviewer}</span>
        )}
      </div>
    </div>
  )
}
