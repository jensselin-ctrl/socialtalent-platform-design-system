/**
 * InPersonInterviewBlock — In-person interview section card
 * (Figma frame 16341-58080 "In person interview block blocks", 16
 * variants = 8 types × 2 attributes).
 *
 * 1062px white shell used during the live in-person interview to
 * host the per-section question prompts, scoring rubric, and
 * note-taking. Sister of the prep-stage `InterviewPlanBlock`:
 *
 *   InterviewPlanBlock      — pre-interview, plan-editing view
 *                             (edit/move/delete header icons,
 *                              Question + Follow-up content rows,
 *                              4 attribute axes).
 *   InPersonInterviewBlock  — during the interview, read-only prompts
 *                             + per-question notes textareas. No
 *                             header action icons. 2 attribute axes.
 *
 * **Two header attributes:**
 *   - `noEdit`            — plain header (title + duration | goal +
 *                           chevron). Black border.
 *   - `questionAssigned`  — adds a "Questions asked by: {name}" row
 *                           above the body. Ocean border so the
 *                           assigned blocks visually stand out.
 *
 * **Eight body types** are reachable via composition through the
 * children slot — the parent passes whichever combination of
 * `InPersonHintBlock` + `InPersonNotes` + `ScoringRubric` matches
 * the section. Stock recipes (covered in the showcase):
 *
 *   - `closed`              — collapsed (header only, chevron down)
 *   - `introduction`        — single hint + full-width notes
 *   - `screening`           — N hints, each paired with notes (2-up
 *                             grid)
 *   - `screeningWithRubric` — same + `ScoringRubric` strip below
 *   - `hiringCriteria1/2/3` — 1, 2 or 3 hint+notes pairs (criteria
 *                             count varies)
 *   - `closeOut`            — single hint + full-width notes
 *   - `overallFeedback`     — full-width notes only
 *
 * Atomic composition: header chevron uses `DropdownArrowDownIcon` /
 * `DropdownArrowUpIcon` (32px glyph inside a 40px tap target,
 * matching `InterviewPlanBlock`). Body is fully slot-based — no
 * embedded variant logic. Border colour flips ocean for
 * `questionAssigned` per Figma spec.
 *
 * Collapse is controlled or uncontrolled (`collapsed` /
 * `defaultCollapsed` / `onToggle`).
 */

import { useState } from 'react'
import {
  DropdownArrowDownIcon,
  DropdownArrowUpIcon,
} from '../Icons'

export default function InPersonInterviewBlock({
  title = 'Section title',
  duration = '5 mins',
  goal = '',
  attribute = 'noEdit',
  assigneeName = '[User name]',
  collapsed,
  defaultCollapsed = false,
  onToggle,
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

  const isQuestionAssigned = attribute === 'questionAssigned'
  const borderClass = isQuestionAssigned ? 'border-ocean' : 'border-black'

  return (
    <div
      style={{ width }}
      className={`bg-white border ${borderClass} rounded-[5px] px-[32px] py-[24px] ${className}`}
    >
      <div className={`flex flex-col items-start w-full ${isCollapsed ? 'gap-0' : 'gap-[24px]'}`}>
        {/* Header */}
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
          <button
            type="button"
            onClick={toggle}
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

        {/* Body */}
        {!isCollapsed && (
          <>
            {isQuestionAssigned && (
              <div className="flex gap-[16px] items-center text-sm leading-[18px] text-black whitespace-nowrap">
                <span className="font-demibold">Questions asked by:</span>
                <span className="font-regular">{assigneeName}</span>
              </div>
            )}
            {children}
          </>
        )}
      </div>
    </div>
  )
}
