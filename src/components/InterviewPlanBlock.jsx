/**
 * InterviewPlanBlock — Collapsible section card for the Interview-plan page
 * (Figma frame 14376-10010 "Interview plan blocks", 28 variants across
 * 7 types × 4 attributes).
 *
 * 1062px outer card with a 1px black border (ocean border is available via
 * the `highlighted` prop for the currently-focused section). Header shows
 * title + duration / goal on the left, 4 `IconActionButton` actions + a
 * 40px chevron on the right. When collapsed the card renders just the
 * header (96px tall); when expanded it reveals a body slot that consumers
 * fill with whatever composition the section needs — typically paired
 * `InterviewContentBlock` (question + follow-up) rows and `ScoringRubric`
 * strips.
 *
 * Rather than hard-code 28 type × attribute variants, the component
 * surfaces the four behaviour axes as independent props so a single
 * `<InterviewPlanBlock>` covers the whole matrix via composition:
 *
 *   type       Semantic intent (closed / introduction / screening / …).
 *              Today it only drives the default title; the outer shell
 *              is shared. Kept as a prop so future type-specific styling
 *              (e.g. a per-type lead icon) has a hook.
 *
 *   attribute  "default" | "noEdit" | "assignQuestion" | "questionAssigned"
 *              - default          → full edit row (Edit time / Move up /
 *                                   Move down / Delete) + chevron.
 *              - noEdit           → interviewer view. Edit icons hidden,
 *                                   chevron hidden.
 *              - assignQuestion   → same as default plus the body shows
 *                                   an "Assign question" CTA row
 *                                   (provided by the parent via
 *                                   `assignSlot`).
 *              - questionAssigned → shows the assignee info row below
 *                                   the header. Only rendered when
 *                                   `assignee` is supplied (multi-
 *                                   interviewer flow).
 *
 *   collapsed  Hides the body; leaves only the header. The Figma
 *              "Closed" type maps to any type with `collapsed=true`.
 *
 *   isFirst    When rendered in a sequence, hides the Move up icon
 *              (the first block after Introduction can't move up).
 *   isLast     Hides the Move down icon (the last block before Close
 *              out can't move down).
 *
 * Icons (all wrapped in `IconActionButton` so they share the lime-hover
 * + tooltip UX with the rest of the platform):
 *   ClockIcon    → tooltip "Edit time"
 *   ArrowDownIcon → tooltip "Move down"
 *   ArrowUpIcon   → tooltip "Move up"
 *   EraseIcon     → tooltip "Delete criteria"
 *
 * Body slot: `children` is any node. For the multi-section "Hiring
 * criteria" types, stack several `InterviewPlanBlock.Row` inside the
 * body, each wrapping a Question + Follow-up pair side by side.
 *
 * Atomic composition — every child primitive already exists:
 *   `IconActionButton`   Header actions (Edit time / Move up / Move
 *                        down / Delete criteria).
 *   `DropdownArrowDownIcon` / `DropdownArrowUpIcon`  Chevron glyphs.
 *   `InterviewContentBlock` / `ScoringRubric`         Typical body
 *                                                      building blocks.
 *
 * Props:
 *   title                string                       Section title — 18px H4 DemiBold
 *   duration             string                       e.g. "5 mins"
 *   goal                 string                       e.g. "Goal: Establish a good first impression"
 *   type                 "closed" | "introduction" | "screening" |
 *                        "screeningWithRubric" | "hiringCriteria" |
 *                        "closeOut"                   default: "introduction"
 *   attribute            "default" | "noEdit" | "assignQuestion" |
 *                        "questionAssigned"           default: "default"
 *
 *   collapsed            boolean                       Controlled expand state
 *   defaultCollapsed     boolean                       Uncontrolled fallback — default false
 *   onToggle             function(next)                Fires on chevron click
 *
 *   isFirst              boolean — hide Move up        default: false
 *   isLast               boolean — hide Move down      default: false
 *
 *   highlighted          boolean — use ocean border (auto-on for
 *                        assignQuestion / questionAssigned)  default: false
 *
 *   // assignQuestion — radio-button selector row shown between
 *   //                   header and body. Parent owns the selection.
 *   assigneeOptions      string[]                      Interviewer names — one radio per item
 *   selectedAssignee     string | null                 Currently selected name (or null)
 *   onAssigneeChange     function(name)                Fires when a radio is clicked
 *
 *   // questionAssigned — plain-text label shown between header and
 *   //                    body, format "Questions asked by: {name}".
 *   assigneeName         string                        The name to show
 *
 *   onEditTime / onMoveUp / onMoveDown / onDelete  function  Header action handlers
 *
 *   children             ReactNode                     Body content when expanded
 *   className            string
 *
 * Sub-components:
 *   `InterviewPlanBlock.Row` — flex row with 24px gap + 998px width for
 *                              side-by-side Question + Follow-up pairs.
 */

import { useCallback, useState } from 'react'
import IconActionButton from './IconActionButton'
import RadioButton from './RadioButton'
import {
  ClockIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  EraseIcon,
  DropdownArrowDownIcon,
  DropdownArrowUpIcon,
} from '../Icons'

const INNER_WIDTH = 998

export default function InterviewPlanBlock({
  title = '',
  duration = '',
  goal = '',
  type = 'introduction',
  attribute = 'default',

  collapsed: controlledCollapsed,
  defaultCollapsed = false,
  onToggle,

  isFirst = false,
  isLast = false,

  highlighted = false,

  assigneeOptions = [],
  selectedAssignee = null,
  onAssigneeChange,
  assigneeName = '',

  onEditTime,
  onMoveUp,
  onMoveDown,
  onDelete,

  children,
  className = '',
}) {
  // Controlled / uncontrolled `collapsed`. Parents that track state
  // elsewhere pass `collapsed` + `onToggle`. Otherwise the component
  // manages its own open/closed state.
  const [internalCollapsed, setInternalCollapsed] = useState(defaultCollapsed)
  const isCollapsed = controlledCollapsed ?? internalCollapsed

  const handleToggle = useCallback(() => {
    const next = !isCollapsed
    if (onToggle) onToggle(next)
    else setInternalCollapsed(next)
  }, [isCollapsed, onToggle])

  const noEdit = attribute === 'noEdit'
  const isAssignQuestion = attribute === 'assignQuestion'
  const isQuestionAssigned = attribute === 'questionAssigned'

  // Per Figma:
  //   default            → full action row (Edit time + Move up/down + Delete)
  //   noEdit             → no actions, no chevron
  //   assignQuestion     → Edit time ONLY (move/delete hidden)
  //   questionAssigned   → no actions at all (chevron still visible)
  const showActions = !noEdit && !isQuestionAssigned
  const showMoveAndDelete = showActions && !isAssignQuestion
  const showChevron = !noEdit

  // Border tone — Figma's `assignQuestion` and `questionAssigned`
  // variants use the ocean border by default, so we auto-apply
  // `highlighted` for those two attributes. Parents can still force
  // `highlighted` on any other attribute.
  const useOceanBorder =
    highlighted || isAssignQuestion || isQuestionAssigned
  const borderColour = useOceanBorder ? 'border-ocean' : 'border-black'

  return (
    <div
      // Figma uses `flex-col items-end` on expanded variants so the
      // chevron group hugs the right edge. `px-[32px] py-[24px]`
      // shared across collapsed + expanded.
      className={`w-[1062px] ${borderColour} border rounded-[5px] bg-white px-[32px] py-[24px] flex flex-col items-end ${className}`}
    >
      <div className="flex flex-col gap-[24px] items-start w-full" style={{ width: INNER_WIDTH }}>
        {/* ── Header row ─────────────────────────────────────────── */}
        <div className="flex items-center justify-between w-full">
          <div className="flex flex-col gap-[8px] items-start w-[600px]">
            <p className="text-h4 font-demibold leading-[21.9px] text-black">
              {title}
            </p>
            {(duration || goal) && (
              <div className="flex gap-[8px] items-start">
                {duration && (
                  <p className="text-sm font-regular leading-[18px] text-black whitespace-nowrap">
                    {duration}
                  </p>
                )}
                {duration && goal && (
                  // 1px vertical divider between duration and goal —
                  // same hairline pattern used across the meta rows.
                  <span className="w-px h-[15px] bg-black shrink-0 self-center" />
                )}
                {goal && (
                  <p className="text-sm font-regular leading-[18px] text-black w-[532px]">
                    {goal}
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="flex gap-[40px] items-center shrink-0">
            {showActions && (
              // Action row: 24px gap between the IconActionButtons.
              // `assignQuestion` hides Move/Delete (only Edit time
              // stays); `questionAssigned` hides everything (handled
              // by `showActions`); `noEdit` hides both the row and
              // the chevron. Hidden actions are dropped from the DOM
              // so the flex `gap-[24px]` collapses naturally — no
              // phantom spacing where a hidden icon used to sit.
              <div className="flex gap-[24px] items-center shrink-0">
                <IconActionButton
                  icon={<ClockIcon size={20} />}
                  label="Edit time"
                  onClick={onEditTime}
                />
                {showMoveAndDelete && !isLast && (
                  <IconActionButton
                    icon={<ArrowDownIcon size={20} />}
                    label="Move down"
                    onClick={onMoveDown}
                  />
                )}
                {showMoveAndDelete && !isFirst && (
                  <IconActionButton
                    icon={<ArrowUpIcon size={20} />}
                    label="Move up"
                    onClick={onMoveUp}
                  />
                )}
                {showMoveAndDelete && (
                  <IconActionButton
                    icon={<EraseIcon size={20} />}
                    label="Delete criteria"
                    onClick={onDelete}
                  />
                )}
              </div>
            )}

            {showChevron && (
              // 40px chevron toggle — hidden in the no-edit
              // (interviewer) view per Figma. The visible chevron
              // spans ~73% of the 40px box width (Figma uses
              // `inset-[13.33%]` horizontally, i.e. ~29px glyph),
              // so we render the icon at 32px rather than the
              // usual 24px — matching the Figma visual weight.
              <button
                type="button"
                onClick={handleToggle}
                aria-label={isCollapsed ? 'Expand section' : 'Collapse section'}
                aria-expanded={!isCollapsed}
                className="inline-flex size-[40px] items-center justify-center shrink-0"
              >
                {isCollapsed
                  ? <DropdownArrowDownIcon size={32} />
                  : <DropdownArrowUpIcon size={32} />}
              </button>
            )}
          </div>
        </div>

        {/* ── Assign-question row: "Questions asked by:" label + a
             list of radio-button + name checklist items. The parent
             owns the selection state via `selectedAssignee` +
             `onAssigneeChange`. ─────────────────────────────────── */}
        {!isCollapsed && isAssignQuestion && assigneeOptions.length > 0 && (
          <AssignQuestionRow
            options={assigneeOptions}
            selected={selectedAssignee}
            onChange={onAssigneeChange}
          />
        )}

        {/* ── Question-assigned row: "Questions asked by: {name}"
             rendered as plain 14px text with a DemiBold label and a
             Regular name — no avatar, no extra chrome. Matches the
             Figma multi-interviewer readout for the non-assignee
             viewer. ─────────────────────────────────────────────── */}
        {!isCollapsed && isQuestionAssigned && assigneeName && (
          <QuestionAssignedRow name={assigneeName} />
        )}

        {/* ── Body (expanded only) ────────────────────────────────── */}
        {!isCollapsed && children && (
          <div className="flex flex-col gap-[24px] items-start w-full">
            {children}
          </div>
        )}
      </div>
    </div>
  )
}

/* ─── Sub-components ─────────────────────────────────────────────── */

// Flex row for side-by-side body blocks — typically a Question
// `InterviewContentBlock` + its Follow-up counterpart at 487px each
// with a 24px gap (2 × 487 + 24 = 998 = the inner content width).
// Use inside `InterviewPlanBlock` children for every hiring-criteria
// sub-section.
function Row({ children, className = '' }) {
  return (
    <div className={`flex gap-[24px] items-start w-full ${className}`} style={{ width: INNER_WIDTH }}>
      {children}
    </div>
  )
}

InterviewPlanBlock.Row = Row

/* ─── Internal — Assign / Assigned rows ──────────────────────────── */

// `attribute="assignQuestion"` row (Figma node 14427-12718). 14px
// DemiBold "Questions asked by:" label + 16px gap + a list of
// `RadioButton` + name checklist items (24px gap between items, 8px
// gap between each radio and its label). RadioButton is the canonical
// 16px small radio from the design system.
function AssignQuestionRow({ options, selected, onChange }) {
  return (
    <div className="flex gap-[16px] items-center">
      <p className="text-sm-strong font-demibold leading-[18px] text-black whitespace-nowrap">
        Questions asked by:
      </p>
      <div className="flex gap-[24px] items-start">
        {options.map((name) => (
          <label
            key={name}
            className="flex gap-[8px] items-center cursor-pointer"
          >
            <RadioButton
              size="small"
              checked={selected === name}
              onChange={() => onChange?.(name)}
              name="interview-plan-block-assignee"
              value={name}
              ariaLabel={name}
            />
            <span className="text-xs font-medium leading-[14px] text-black whitespace-nowrap">
              {name}
            </span>
          </label>
        ))}
      </div>
    </div>
  )
}

// `attribute="questionAssigned"` row (Figma node 14578-29892). 14px
// DemiBold "Questions asked by:" label + 14px Regular `{name}` —
// both inline, 16px gap. Used when a question has already been
// assigned and someone other than the assignee is reading the plan.
function QuestionAssignedRow({ name }) {
  return (
    <div className="flex gap-[16px] items-center text-sm leading-[18px] text-black whitespace-nowrap">
      <p className="font-demibold">Questions asked by:</p>
      <p className="font-regular">{name}</p>
    </div>
  )
}
